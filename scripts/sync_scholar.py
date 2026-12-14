#!/usr/bin/env python3
"""Sync Google Scholar profile metrics into the homepage data files.

Updates ONLY:
  - data/scholar-metrics.json
  - js/config.js (scholarMetrics fields)
  - js/papers.js (per-paper numeric citations matched by citation_for_view ID)
  - index.html (the 4 metric fallback values, #scholarUpdated date, and config/papers cache query)

Supports two sources:
  1. Official SerpApi Google Scholar Author API when SERPAPI_API_KEY is set.
  2. Standard HTTP GET against the public Google Scholar author profile page.

Never attempts to bypass CAPTCHAs or anti-bot challenges; if blocked, exits
without modifying any repository files.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONFIG_JS = ROOT / "js" / "config.js"
PAPERS_JS = ROOT / "js" / "papers.js"
INDEX_HTML = ROOT / "index.html"
METRICS_JSON = ROOT / "data" / "scholar-metrics.json"

DEFAULT_AUTHOR_ID = "ALuJTwMAAAAJ"
BEIJING_TZ = dt.timezone(dt.timedelta(hours=8))


def extract_author_id() -> str:
    env_id = os.environ.get("SCHOLAR_AUTHOR_ID", "").strip()
    if env_id:
        return env_id
    if CONFIG_JS.exists():
        text = CONFIG_JS.read_text(encoding="utf-8")
        m = re.search(r"scholar\.google\.com/citations\?[^'\"\s]*user=([A-Za-z0-9_-]+)", text)
        if m:
            return m.group(1)
    return DEFAULT_AUTHOR_ID


def count_local_papers() -> int:
    if not PAPERS_JS.exists():
        return 0
    text = PAPERS_JS.read_text(encoding="utf-8")
    return len(re.findall(r"^\s*id\s*:\s*\d+\s*,", text, flags=re.MULTILINE))


def http_get_text(url: str, timeout: int = 25) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/131.0.0.0 Safari/537.36"
            ),
            "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            charset = resp.headers.get_content_charset() or "utf-8"
            return resp.read().decode(charset, errors="replace")
    except urllib.error.HTTPError as exc:
        detail = ""
        try:
            body = exc.read().decode("utf-8", errors="replace")
            parsed = json.loads(body)
            if isinstance(parsed, dict) and parsed.get("error"):
                detail = f" — {parsed['error']}"
        except Exception:
            pass
        raise RuntimeError(f"HTTP Error {exc.code}: {exc.reason}{detail}") from None


def _extract_serpapi_article_citations(articles: list, target: dict[str, int]) -> None:
    for art in articles:
        if not isinstance(art, dict):
            continue
        cid = art.get("citation_id")
        if not isinstance(cid, str) or not cid.strip():
            continue
        cited = art.get("cited_by")
        val = cited.get("value") if isinstance(cited, dict) else None
        if isinstance(val, int) and val >= 0:
            target[cid.strip()] = val
        elif isinstance(val, str) and val.replace(",", "").isdigit():
            target[cid.strip()] = int(val.replace(",", ""))
        else:
            target[cid.strip()] = 0


def fetch_via_serpapi(author_id: str, api_key: str) -> dict:
    base = "https://serpapi.com/search.json"
    params = {
        "engine": "google_scholar_author",
        "author_id": author_id,
        "hl": "en",
        "num": "100",
        "start": "0",
        "api_key": api_key,
    }
    url = f"{base}?{urllib.parse.urlencode(params)}"
    data = json.loads(http_get_text(url))
    if "error" in data:
        raise RuntimeError(f"SerpApi error: {data['error']}")

    table = data.get("cited_by", {}).get("table", [])
    metrics: dict[str, object] = {}
    for row in table:
        if "citations" in row and "all" in row["citations"]:
            metrics["totalCitations"] = int(row["citations"]["all"])
        elif "h_index" in row and "all" in row["h_index"]:
            metrics["hIndex"] = int(row["h_index"]["all"])
        elif "i10_index" in row and "all" in row["i10_index"]:
            metrics["i10Index"] = int(row["i10_index"]["all"])

    paper_citations: dict[str, int] = {}
    articles = data.get("articles", [])
    pub_count = len(articles)
    _extract_serpapi_article_citations(articles, paper_citations)

    # Paginate if author has > 100 publications on Google Scholar
    page_guard = 0
    while (
        isinstance(data.get("serpapi_pagination"), dict)
        and data["serpapi_pagination"].get("next")
        and len(articles) == 100
        and page_guard < 5
    ):
        page_guard += 1
        params["start"] = str(page_guard * 100)
        next_url = f"{base}?{urllib.parse.urlencode(params)}"
        data = json.loads(http_get_text(next_url))
        articles = data.get("articles", [])
        pub_count += len(articles)
        _extract_serpapi_article_citations(articles, paper_citations)

    metrics["scholarPublications"] = pub_count
    metrics["paperCitations"] = paper_citations
    metrics["source"] = "serpapi-google-scholar"
    return metrics


def fetch_via_google_scholar(author_id: str) -> dict:
    cstart = 0
    pagesize = 100
    total_pubs = 0
    metrics: dict[str, object] = {}
    paper_citations: dict[str, int] = {}

    for page in range(6):
        url = (
            f"https://scholar.google.com/citations?"
            f"user={urllib.parse.quote(author_id)}&hl=en&cstart={cstart}&pagesize={pagesize}"
        )
        html = http_get_text(url)

        # Detect CAPTCHA / rate-limit block cleanly (never bypass)
        lowered = html.lower()
        if (
            "gs_captcha_ccl" in lowered
            or "sorry/index" in lowered
            or "unusual traffic from your computer network" in lowered
            or 'id="gsc_rsb_st"' not in html
        ):
            raise RuntimeError(
                "Google Scholar returned a rate-limit or CAPTCHA challenge page "
                "(common on cloud CI IPs). Existing metrics were left untouched. "
                "To make daily CI sync 100% immune to IP blocks, add a free "
                "SERPAPI_API_KEY secret in GitHub repository settings."
            )

        if page == 0:
            nums = re.findall(r'<td\s+class="gsc_rsb_std">([\d,]+)</td>', html)
            if len(nums) < 6:
                raise RuntimeError(f"Unexpected Google Scholar metrics table format: {nums!r}")
            # Order in #gsc_rsb_st: Citations (All, Since), h-index (All, Since), i10-index (All, Since)
            metrics["totalCitations"] = int(nums[0].replace(",", ""))
            metrics["hIndex"] = int(nums[2].replace(",", ""))
            metrics["i10Index"] = int(nums[4].replace(",", ""))

        row_blocks = re.findall(r'<tr\s+class="gsc_a_tr">(.*?)</tr>', html, flags=re.S)
        rows = len(row_blocks)
        total_pubs += rows

        for row_html in row_blocks:
            m_id = re.search(r"citation_for_view=([A-Za-z0-9_:-]+)", row_html)
            if not m_id:
                continue
            m_c = re.search(r'class="gsc_a_ac[^"]*"[^>]*>([\d,]*)</a>', row_html)
            c_raw = m_c.group(1).replace(",", "") if m_c else ""
            paper_citations[m_id.group(1)] = int(c_raw) if c_raw.isdigit() else 0

        more_disabled = bool(re.search(r'id="gsc_bpf_more"[^>]*\bdisabled\b', html))
        if more_disabled or rows < pagesize:
            break
        cstart += pagesize

    metrics["scholarPublications"] = total_pubs
    metrics["paperCitations"] = paper_citations
    metrics["source"] = "google-scholar"
    return metrics


def validate_metrics(m: dict) -> None:
    for key in ("totalCitations", "hIndex", "i10Index", "scholarPublications"):
        val = m.get(key)
        if not isinstance(val, int) or val < 0:
            raise ValueError(f"Invalid metric {key}={val!r}")
    if m["scholarPublications"] == 0:
        raise ValueError("Refusing to write zero publications from Google Scholar.")


def format_en_gb_medium(date_iso: str) -> str:
    d = dt.date.fromisoformat(date_iso)
    months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ]
    return f"{d.day} {months[d.month - 1]} {d.year}"


def update_config_js(payload: dict) -> bool:
    orig = CONFIG_JS.read_text(encoding="utf-8")
    updated = orig

    replacements = [
        (r"(totalCitations\s*:\s*)\d+", rf"\g<1>{payload['totalCitations']}"),
        (r"(hIndex\s*:\s*)\d+", rf"\g<1>{payload['hIndex']}"),
        (r"(i10Index\s*:\s*)\d+", rf"\g<1>{payload['i10Index']}"),
        (r"(publications\s*:\s*)\d+", rf"\g<1>{payload['publications']}"),
        (r"(lastUpdated\s*:\s*['\"])\d{4}-\d{2}-\d{2}(['\"])", rf"\g<1>{payload['lastUpdated']}\g<2>"),
    ]
    for pattern, repl in replacements:
        new_text, count = re.subn(pattern, repl, updated, count=1)
        if count != 1:
            raise RuntimeError(f"Failed to update pattern {pattern!r} in {CONFIG_JS}")
        updated = new_text

    if updated != orig:
        CONFIG_JS.write_text(updated, encoding="utf-8", newline="")
        return True
    return False


def update_papers_js(paper_citations: dict[str, int]) -> tuple[bool, int]:
    if not PAPERS_JS.exists() or not paper_citations:
        return False, 0

    orig = PAPERS_JS.read_text(encoding="utf-8")
    updated_count = 0

    pattern = re.compile(
        r"(citations\s*:\s*)(\d+|null)(,\s*\r?\n\s*scholarUrl\s*:\s*['\"][^'\"]*citation_for_view=([A-Za-z0-9_:-]+)[^'\"]*['\"])"
    )

    def _replace(match: re.Match[str]) -> str:
        nonlocal updated_count
        prefix, old_raw, suffix, cid = match.groups()
        if cid not in paper_citations:
            return match.group(0)
        new_val = str(paper_citations[cid])
        if old_raw != new_val:
            updated_count += 1
            return f"{prefix}{new_val}{suffix}"
        return match.group(0)

    updated = pattern.sub(_replace, orig)
    if updated != orig:
        PAPERS_JS.write_text(updated, encoding="utf-8", newline="")
        return True, updated_count
    return False, 0


def update_index_html(payload: dict) -> bool:
    orig = INDEX_HTML.read_text(encoding="utf-8")
    updated = orig

    metric_repls = [
        ("totalCitations", f"{payload['totalCitations']:,}"),
        ("hIndex", f"{payload['hIndex']:,}"),
        ("i10Index", f"{payload['i10Index']:,}"),
        ("publications", f"{payload['publications']:,}"),
    ]
    for key, formatted in metric_repls:
        pattern = rf'(<dd\s+data-metric="{key}">)[^<]*(</dd>)'
        new_text, count = re.subn(pattern, rf"\g<1>{formatted}\g<2>", updated, count=1)
        if count != 1:
            raise RuntimeError(f"Failed to update data-metric='{key}' in {INDEX_HTML}")
        updated = new_text

    date_iso = payload["lastUpdated"]
    date_display = format_en_gb_medium(date_iso)
    time_pattern = r'(<time\s+id="scholarUpdated"\s+datetime=")[^"]*(">)[^<]*(</time>)'
    updated, count = re.subn(
        time_pattern,
        rf"\g<1>{date_iso}\g<2>{date_display}\g<3>",
        updated,
        count=1,
    )
    if count != 1:
        raise RuntimeError(f"Failed to update #scholarUpdated in {INDEX_HTML}")

    # Bump js/config.js and js/papers.js cache-buster query strings to match sync date
    version_tag = date_iso.replace("-", "")
    updated, _ = re.subn(
        r'(<script\s+src="js/config\.js)\?v=[^"]*(")',
        rf"\g<1>?v={version_tag}\g<2>",
        updated,
        count=1,
    )
    updated, _ = re.subn(
        r'(<script\s+src="js/papers\.js)\?v=[^"]*(")',
        rf"\g<1>?v={version_tag}\g<2>",
        updated,
        count=1,
    )

    if updated != orig:
        INDEX_HTML.write_text(updated, encoding="utf-8", newline="")
        return True
    return False


def update_metrics_json(payload: dict) -> bool:
    METRICS_JSON.parent.mkdir(parents=True, exist_ok=True)
    compare_keys = (
        "authorId",
        "totalCitations",
        "hIndex",
        "i10Index",
        "publications",
        "scholarPublications",
        "paperCitations",
        "lastUpdated",
        "source",
    )
    if METRICS_JSON.exists():
        try:
            existing = json.loads(METRICS_JSON.read_text(encoding="utf-8"))
            if all(existing.get(k) == payload.get(k) for k in compare_keys):
                return False
        except (ValueError, OSError):
            pass
    new_content = json.dumps(payload, indent=2, ensure_ascii=False) + "\n"
    METRICS_JSON.write_text(new_content, encoding="utf-8", newline="\n")
    return True


def main() -> int:
    author_id = extract_author_id()
    serpapi_key = os.environ.get("SERPAPI_API_KEY", "").strip().strip("'\"")
    if serpapi_key.lower().startswith("api_key="):
        serpapi_key = serpapi_key.split("=", 1)[1].strip()

    try:
        if serpapi_key:
            print(f"Fetching Google Scholar metrics for {author_id} via SerpApi...")
            raw = fetch_via_serpapi(author_id, serpapi_key)
        else:
            print(f"Fetching Google Scholar metrics for {author_id} directly...")
            raw = fetch_via_google_scholar(author_id)
    except (urllib.error.URLError, TimeoutError, RuntimeError, ValueError) as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    validate_metrics(raw)

    local_papers = count_local_papers()
    # Keep publications consistent with the homepage list while still auto-incrementing
    # if Google Scholar indexes newer works before js/papers.js is updated.
    publications = max(raw["scholarPublications"], local_papers)

    now_bj = dt.datetime.now(BEIJING_TZ)
    last_updated = now_bj.date().isoformat()
    synced_at = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    paper_citations = dict(sorted(raw.get("paperCitations", {}).items()))

    payload = {
        "authorId": author_id,
        "totalCitations": raw["totalCitations"],
        "hIndex": raw["hIndex"],
        "i10Index": raw["i10Index"],
        "publications": publications,
        "scholarPublications": raw["scholarPublications"],
        "paperCitations": paper_citations,
        "lastUpdated": last_updated,
        "syncedAt": synced_at,
        "source": raw["source"],
    }

    changed_json = update_metrics_json(payload)
    changed_cfg = update_config_js(payload)
    changed_papers, papers_updated_count = update_papers_js(paper_citations)
    changed_html = update_index_html(payload)

    print(
        f"Synced ({payload['source']}): citations={payload['totalCitations']}, "
        f"hIndex={payload['hIndex']}, i10Index={payload['i10Index']}, "
        f"publications={payload['publications']} (scholar={payload['scholarPublications']}, "
        f"papers.js={local_papers}, matched_paper_citations={len(paper_citations)}, "
        f"papers_updated={papers_updated_count}), lastUpdated={payload['lastUpdated']}"
    )
    print(
        f"Files updated: json={changed_json}, config.js={changed_cfg}, "
        f"papers.js={changed_papers}, index.html={changed_html}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
