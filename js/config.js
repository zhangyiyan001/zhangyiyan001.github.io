// ===== Configuration File =====

// Social Media Links Configuration
const socialLinks = {
    github: 'https://github.com/zhangyiyan001',
    googleScholar: 'https://scholar.google.com/citations?user=ALuJTwMAAAAJ&hl=en',
    researchGate: 'https://www.researchgate.net/profile/Yiyan-Zhang-14/research',
    email: 'mailto:zhangyiyan@hhu.edu.cn'
};

// Google Scholar Metrics Configuration
const scholarMetrics = {
    totalCitations: 832,
    hIndex: 16,
    i10Index: 18,
    publications: 30,
    lastUpdated: '2026-11-26',
    scholarUrl: socialLinks.googleScholar
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { socialLinks, scholarMetrics };
} else {
    window.socialLinks = socialLinks;
    window.scholarMetrics = scholarMetrics;
}
