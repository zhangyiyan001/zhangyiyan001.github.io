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


def _parse_nonneg_int(val: object, field_name: str) -> int:
    if isinstance(val, bool):
        raise ValueError(f"Invalid boolean for {field_name}: {val!r}")
    if isinstance(val, int):
        if val < 0:
            raise ValueError(f"Negative integer for {field_name}: {val!r}")
        return val
    if isinstance(val, str):
        cleaned = val.strip().replace(",", "")
        if cleaned.isdigit():
            return int(cleaned)
    raise ValueError(f"Invalid integer for {field_name}: {val!r}")


def _extract_serpapi_article_citations(articles: list, target: dict[str, int]) -> None:
    if not isinstance(articles, list):
        raise RuntimeError(f"Unexpected SerpApi articles format: {type(articles).__name__}")
    for art in articles:
        if not isinstance(art, dict):
            raise RuntimeError(f"Unexpected SerpApi article entry: {art!r}")
        cid = art.get("citation_id")
        if not isinstance(cid, str) or not cid.strip():
            raise RuntimeError(f"Missing citation_id in SerpApi article: {art.get('title')!r}")
        cid = cid.strip()
        cited = art.get("cited_by")
        if cited is None:
            target[cid] = 0
            continue
        if not isinstance(cited, dict):
            raise ValueError(f"Unexpected cited_by format for {cid}: {cited!r}")
        val = cited.get("value")
        if val is None or (isinstance(val, str) and val.strip() == ""):
            target[cid] = 0
        else:
            target[cid] = _parse_nonneg_int(val, f"cited_by.value({cid})")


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
            metrics["totalCitations"] = _parse_nonneg_int(row["citations"]["all"], "totalCitations")
        elif "h_index" in row and "all" in row["h_index"]:
            metrics["hIndex"] = _parse_nonneg_int(row["h_index"]["all"], "hIndex")
        elif "i10_index" in row and "all" in row["i10_index"]:
            metrics["i10Index"] = _parse_nonneg_int(row["i10_index"]["all"], "i10Index")

    paper_citations: dict[str, int] = {}
    articles = data.get("articles", [])
    pub_count = len(articles)
    _extract_serpapi_article_citations(articles, paper_citations)

    # Paginate if author has > 100 publications on Google Scholar
    max_extra_pages = 5
    page_guard = 0
    while (
        isinstance(data.get("serpapi_pagination"), dict)
        and data["serpapi_pagination"].get("next")
        and len(articles) == 100
    ):
        if page_guard >= max_extra_pages:
            raise RuntimeError(
                "SerpApi pagination exceeded page limit; aborting to avoid truncated publication list."
            )
        page_guard += 1
        params["start"] = str(page_guard * 100)
        next_url = f"{base}?{urllib.parse.urlencode(params)}"
        data = json.loads(http_get_text(next_url))
        if "error" in data:
            raise RuntimeError(f"SerpApi pagination error (page {page_guard + 1}): {data['error']}")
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
    finished = False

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
            metrics["totalCitations"] = _parse_nonneg_int(nums[0], "totalCitations")
            metrics["hIndex"] = _parse_nonneg_int(nums[2], "hIndex")
            metrics["i10Index"] = _parse_nonneg_int(nums[4], "i10Index")

        row_blocks = re.findall(r'<tr\s+class="gsc_a_tr">(.*?)</tr>', html, flags=re.S)
        rows = len(row_blocks)
        total_pubs += rows

        for row_html in row_blocks:
            m_id = re.search(r'citation_for_view=([^&"\'\s<>]+)', row_html)
            if not m_id:
                raise RuntimeError("Missing citation_for_view ID in Google Scholar article row.")
            cid = urllib.parse.unquote(m_id.group(1)).strip()
            m_c = re.search(r'class="gsc_a_ac[^"]*"[^>]*>([\d,\s]*)</a>', row_html)
            if not m_c:
                raise RuntimeError(f"Missing citation cell markup for {cid} in Google Scholar HTML.")
            c_raw = m_c.group(1).strip()
            paper_citations[cid] = 0 if c_raw == "" else _parse_nonneg_int(c_raw, f"citations({cid})")

        more_disabled = bool(re.search(r'id="gsc_bpf_more"[^>]*\bdisabled\b', html))
        if more_disabled or rows < pagesize:
            finished = True
            break
        cstart += pagesize

    if not finished:
        raise RuntimeError(
            "Google Scholar pagination exceeded page limit; aborting to avoid truncated publication list."
        )

    metrics["scholarPublications"] = total_pubs
    metrics["paperCitations"] = paper_citations
    metrics["source"] = "google-scholar"
    return metrics


def validate_metrics(m: dict) -> None:
    for key in ("totalCitations", "hIndex", "i10Index", "scholarPublications"):
        val = m.get(key)
        if isinstance(val, bool) or not isinstance(val, int) or val < 0:
            raise ValueError(f"Invalid metric {key}={val!r}")
    if m["scholarPublications"] == 0:
        raise ValueError("Refusing to write zero publications from Google Scholar.")

    paper_citations = m.get("paperCitations")
    if not isinstance(paper_citations, dict):
        raise ValueError("Missing or invalid paperCitations mapping.")
    if len(paper_citations) != m["scholarPublications"]:
        raise ValueError(
            f"Incomplete paperCitations mapping: got {len(paper_citations)} unique IDs "
            f"for {m['scholarPublications']} publications."
        )
    for cid, count in paper_citations.items():
        if not isinstance(cid, str) or not cid.strip():
            raise ValueError(f"Invalid paper citation ID: {cid!r}")
        if isinstance(count, bool) or not isinstance(count, int) or count < 0:
            raise ValueError(f"Invalid paper citation count for {cid}: {count!r}")
    if m["totalCitations"] > 0 and sum(paper_citations.values()) == 0:
        raise ValueError(
            "Refusing to overwrite paper citations: totalCitations > 0 but all per-paper counts are 0."
        )


def format_en_gb_medium(date_iso: str) -> str:
    d = dt.date.fromisoformat(date_iso)
    months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ]
    return f"{d.day} {months[d.month - 1]} {d.year}"


def prepare_config_js(payload: dict) -> str | None:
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

    return updated if updated != orig else None


def prepare_papers_js(paper_citations: dict[str, int]) -> tuple[str | None, int]:
    if not PAPERS_JS.exists() or not paper_citations:
        return None, 0

    orig = PAPERS_JS.read_text(encoding="utf-8")
    updated_count = 0

    # Match each individual paper object block regardless of field order between citations & scholarUrl
    block_pattern = re.compile(r"\{[^{}]*\}", flags=re.S)
    url_pattern = re.compile(r"scholarUrl\s*:\s*['\"][^'\"]*citation_for_view=([^&'\"\s]+)[^'\"]*['\"]")
    cite_pattern = re.compile(r"(citations\s*:\s*)(\d+|null)")

    def _replace_block(match: re.Match[str]) -> str:
        nonlocal updated_count
        block = match.group(0)
        m_url = url_pattern.search(block)
        if not m_url:
            return block
        cid = urllib.parse.unquote(m_url.group(1)).strip()
        if cid not in paper_citations:
            return block
        new_val = str(paper_citations[cid])
        m_cite = cite_pattern.search(block)
        if not m_cite:
            return block
        if m_cite.group(2) == new_val:
            return block
        updated_count += 1
        return cite_pattern.sub(rf"\g<1>{new_val}", block, count=1)

    updated = block_pattern.sub(_replace_block, orig)
    return (updated if updated != orig else None), updated_count


def prepare_index_html(payload: dict) -> str | None:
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

    return updated if updated != orig else None


def prepare_metrics_json(payload: dict) -> str | None:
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
                return None
        except (ValueError, OSError):
            pass
    return json.dumps(payload, indent=2, ensure_ascii=False) + "\n"


def _write_atomic(path: Path, content: str, newline: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = path.with_name(f".{path.name}.tmp")
    tmp_path.write_text(content, encoding="utf-8", newline=newline)
    os.replace(tmp_path, path)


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

        # Prepare and validate ALL file edits in memory before writing anything to disk
        next_json = prepare_metrics_json(payload)
        next_cfg = prepare_config_js(payload)
        next_papers, papers_updated_count = prepare_papers_js(paper_citations)
        next_html = prepare_index_html(payload)
    except (urllib.error.URLError, TimeoutError, RuntimeError, ValueError) as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    if next_json is not None:
        _write_atomic(METRICS_JSON, next_json, newline="\n")
    if next_cfg is not None:
        _write_atomic(CONFIG_JS, next_cfg, newline="")
    if next_papers is not None:
        _write_atomic(PAPERS_JS, next_papers, newline="")
    if next_html is not None:
        _write_atomic(INDEX_HTML, next_html, newline="")

    print(
        f"Synced ({payload['source']}): citations={payload['totalCitations']}, "
        f"hIndex={payload['hIndex']}, i10Index={payload['i10Index']}, "
        f"publications={payload['publications']} (scholar={payload['scholarPublications']}, "
        f"papers.js={local_papers}, matched_paper_citations={len(paper_citations)}, "
        f"papers_updated={papers_updated_count}), lastUpdated={payload['lastUpdated']}"
    )
    print(
        f"Files updated: json={next_json is not None}, config.js={next_cfg is not None}, "
        f"papers.js={next_papers is not None}, index.html={next_html is not None}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
