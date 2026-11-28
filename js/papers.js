// ===== Publication Management System =====

// Bibliographic details use publisher records. Citation counts and profile links use the Google Scholar snapshot in config.js.
// Journal metrics use the 2026 JCR release and each journal's best JCR quartile.
const papersData = [
    {
        id: 12,
        title: "Seed-to-Semantics: Few-Shot Prototype-Guided Progressive Learning for Hyperspectral and LiDAR Classification",
        authors: "Yiyan Zhang, Hongmin Gao, Weiping Ding, Pedram Ghamisi, Chenkai Zhang, Zhonghao Chen, Bing Zhang",
        venue: "IEEE Transactions on Image Processing",
        venueUrl: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=83",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 15.3)",
        publicationDetails: "Vol. 35, pp. 7597–7611",
        year: 2026,
        type: "journal",
        doi: "10.1109/tip.2026.3709522",
        pdf: "https://ieeexplore.ieee.org/document/11602747",
        code: "https://github.com/zhangyiyan001/PGPL",
        // Model image fields
        featured: true,
        hasModelImage: true,
        modelImage: "images/models/seed-to-semantics.webp",
        modelThumb: "images/models/thumbs/seed-to-semantics.webp",
        modelImageAlt: "Seed-to-Semantics learning pipeline",
        citations: 11,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:Zph67rFs4hoC"
    },
    {
        id: 1,
        title: "Multimodal Transformer Network for Hyperspectral and LiDAR Classification",
        authors: "Yiyan Zhang, Shufang Xu, Danfeng Hong, Hongmin Gao, Chenkai Zhang, Meiqiao Bi, Chenming Li",
        venue: "IEEE Transactions on Geoscience and Remote Sensing",
        venueUrl: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=36",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        esiHighlyCited: true,
        publicationDetails: "Vol. 61, pp. 1–17",
        year: 2023,
        type: "journal",
        doi: "10.1109/tgrs.2023.3283508",
        pdf: "https://ieeexplore.ieee.org/document/10145469",
        code: "https://github.com/zhangyiyan001/MTNet",
        // Model image fields
        featured: true,
        hasModelImage: true,
        modelImage: "images/models/multimodal-transformer-architecture.webp",
        modelThumb: "images/models/thumbs/multimodal-transformer-architecture.webp",
        modelImageAlt: "Multimodal Transformer Network Architecture",
        citations: 83,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:Y0pCki6q_DkC"
    },
    {
        id: 2,
        title: "A dual-branch siamese spatial-spectral transformer attention network for Hyperspectral Image Change Detection",
        authors: "Yiyan Zhang, Tingting Wang, Chenkai Zhang, Shufang Xu, Hongmin Gao, Chenming Li",
        venue: "Expert Systems with Applications",
        venueUrl: "https://www.sciencedirect.com/journal/expert-systems-with-applications",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        publicationDetails: "Vol. 238, 122125",
        year: 2024,
        type: "journal",
        doi: "10.1016/j.eswa.2023.122125",
        pdf: "https://www.sciencedirect.com/science/article/pii/S0957417423026271",
        code: "https://github.com/zhangyiyan001/DBS3TAN",
        // Model image fields
        featured: true,
        hasModelImage: true,
        modelImage: "images/models/dbs3tan-architecture.webp",
        modelThumb: "images/models/thumbs/dbs3tan-architecture.webp",
        modelImageAlt: "DBS3TAN Network Architecture",
        citations: 57,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:Tyk-4Ss8FVUC"
    },
    {
        id: 3,
        title: "Depthwise separable convolutional autoencoders for hyperspectral image change detection",
        authors: "Yiyan Zhang, Yongfeng Zhou, Shufang Xu, Danfeng Hong, Hongmin Gao, Chenming Li, Qiqiang Zhong, Bing Zhang",
        venue: "IEEE Geoscience and Remote Sensing Letters",
        venueUrl: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=8859",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 4.8)",
        publicationDetails: "Vol. 20, pp. 1–5",
        year: 2023,
        type: "journal",    
        doi: "10.1109/lgrs.2023.3281335",
        pdf: "https://ieeexplore.ieee.org/document/10138748",
        code: null,
        // Model image fields
        hasModelImage: true,
        modelImage: "images/models/dsconv-autoencoder-architecture.png",
        modelImageAlt: "DSConv Autoencoder Architecture",
        citations: 33,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:zYLM7Y9cAGgC"
    },
    {
        id: 4,
        title: "A cross-modal feature aggregation and enhancement network for hyperspectral and LiDAR joint classification",
        authors: "Yiyan Zhang, Hongmin Gao, Jun Zhou, Chenkai Zhang, Pedram Ghamisi, Shufang Xu, Chenming Li, Bing Zhang",
        venue: "Expert Systems with Applications",
        venueUrl: "https://www.sciencedirect.com/journal/expert-systems-with-applications",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        publicationDetails: "Vol. 258, 125145",
        year: 2024,
        type: "journal",
        doi: "10.1016/j.eswa.2024.125145",
        pdf: "https://www.sciencedirect.com/science/article/pii/S0957417424020128",
        code: "https://github.com/zhangyiyan001/CMFAEN",
        // Model image fields
        featured: true,
        hasModelImage: true,
        modelImage: "images/models/cmfaen-architecture.webp",
        modelThumb: "images/models/thumbs/cmfaen-architecture.webp",
        modelImageAlt: "CMFAEN Network Architecture",
        citations: 62,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:YsMSGLbcyi4C"
    },
    {
        id: 5,
        title: "Adaptive multi-stage fusion of hyperspectral and LiDAR data via selective state space models",
        authors: "Yiyan Zhang, Hongmin Gao, Zhonghao Chen, Shuyu Fei, Jun Zhou, Pedram Ghamisi, Bing Zhang",
        venue: "Information Fusion",
        venueUrl: "https://www.sciencedirect.com/journal/information-fusion",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 17.4)",
        publicationDetails: "Vol. 125, 103488",
        year: 2026,
        type: "journal",
        doi: "10.1016/j.inffus.2025.103488",
        pdf: "https://www.sciencedirect.com/science/article/pii/S1566253525005615",
        code: "https://github.com/zhangyiyan001/AMSFN",
        // Model image fields
        featured: true,
        hasModelImage: true,
        modelImage: "images/models/amsfn-architecture.webp",
        modelThumb: "images/models/thumbs/amsfn-architecture.webp",
        modelImageAlt: "AMSFN Network Architecture",
        citations: 36,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:_FxGoFyzp5QC"
    },
    {
        id: 6,
        title: "E-Mamba: Efficient Mamba network for hyperspectral and LiDAR joint classification",
        authors: "Yiyan Zhang, Hongmin Gao, Zhonghao Chen, Chenkai Zhang, Pedram Ghamisi, Bing Zhang",
        venue: "Information Fusion",
        venueUrl: "https://www.sciencedirect.com/journal/information-fusion",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 17.4)",
        publicationDetails: "Vol. 126, 103649",
        year: 2026,
        type: "journal",
        doi: "10.1016/j.inffus.2025.103649",
        pdf: "https://www.sciencedirect.com/science/article/pii/S1566253525007213",
        code: "https://github.com/zhangyiyan001/E-Mamba",
        // Model image fields
        featured: true,
        hasModelImage: true,
        modelImage: "images/models/e-mamba-architecture.webp",
        modelThumb: "images/models/thumbs/e-mamba-architecture.webp",
        modelImageAlt: "E-Mamba Network Architecture",
        citations: 42,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:LkGwnXOMwfcC"
    },
    {
        id: 7,
        title: "AMSSE-Net: Adaptive multiscale spatial–spectral enhancement network for classification of hyperspectral and LiDAR data",
        authors: "Hongmin Gao, Hao Feng, Yiyan Zhang, Shufang Xu, Bing Zhang",
        venue: "IEEE Transactions on Geoscience and Remote Sensing",
        venueUrl: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=36",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        esiHighlyCited: true,
        publicationDetails: "Vol. 61, pp. 1–17",
        year: 2023,
        type: "journal",
        doi: "10.1109/tgrs.2023.3331486",
        pdf: 'https://ieeexplore.ieee.org/document/10313328',  // 如果有 PDF 链接，请在此更新
        code: 'https://github.com/haofeng0003/AMSSE-Net',  // 如果有代码仓库，请在此更新
        // Model image fields
        hasModelImage: true,
        modelImage: "images/models/amsse-net.png",
        modelImageAlt: "AMSSE-Net Network Architecture",
        citations: 93,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:W7OEmFMy1HYC"
    },
    {
        id: 8,
        title: "Interactive enhanced network based on multihead self-attention and graph convolution for classification of hyperspectral and LiDAR data",
        authors: "Hongmin Gao, Hao Feng, Yiyan Zhang, Shuyu Fei, Runhua Shen, Shufang Xu, Bing Zhang",
        venue: "IEEE Transactions on Geoscience and Remote Sensing",
        venueUrl: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=36",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        publicationDetails: "Vol. 62, pp. 1–16",
        year: 2024,
        type: "journal",
        doi: "10.1109/tgrs.2024.3467674",
        pdf: 'https://ieeexplore.ieee.org/document/10693614',  // 如果有 PDF 链接，请在此更新
        code: 'https://github.com/haofeng0003/MSA-GCN',  // 如果有代码仓库，请在此更新
        // Model image fields
        hasModelImage: true,
        modelImage: "images/models/msa-gcn.png",
        modelImageAlt: 'msa-gcn network architecture',
        citations: 42,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:eQOLeE2rZwMC"
    },
    {
        id: 9,
        title: "Global to local: A hierarchical detection algorithm for hyperspectral image target detection",
        authors: "Zhonghao Chen, Zhengtao Lu, Hongmin Gao, Yiyan Zhang, Jia Zhao, Danfeng Hong, Bing Zhang",
        venue: "IEEE Transactions on Geoscience and Remote Sensing",
        venueUrl: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=36",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        esiHighlyCited: true,
        publicationDetails: "Vol. 60, pp. 1–15",
        year: 2022,
        type: "journal",
        doi: "10.1109/tgrs.2022.3225902",
        pdf: 'https://ieeexplore.ieee.org/abstract/document/9968036',
        code: 'https://github.com/zhonghaochen/G2LHTD_Master',
        // Model image fields
        hasModelImage: true,
        modelImage: "images/models/g2lhtd.png",
        modelImageAlt: "G2LHTD network architecture",
        citations: 98,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:2osOgNQ5qMEC"
    },
    {
        id: 10,
        title: "Dual-feature attention-based contrastive prototypical clustering for multimodal remote sensing data",
        authors: "Shufang Xu, Xinchen Ding, Yiyan Zhang, Zhen Zhang, Hongmin Gao, Bing Zhang",
        venue: "IEEE Transactions on Geoscience and Remote Sensing",
        venueUrl: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=36",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        publicationDetails: "Vol. 62, pp. 1–13",
        year: 2024,
        type: "journal",
        doi: "10.1109/tgrs.2024.3492500",
        pdf: 'https://ieeexplore.ieee.org/document/10745565/',  // 如果有 PDF 链接，请在此更新
        code: 'https://github.com/RogsDing/DFCPC',  // 如果有代码仓库，请在此更新
        // Model image fields
        hasModelImage: true,
        modelImage: 'images/models/dfcpc.png',
        modelImageAlt: 'dfcpc network architecture',
        citations: 16,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:roLk4NBRz8UC"
    },
    {
        id: 11,
        title: "Strengthened residual graph and multiscale gated guided convolutional fusion network for hyperspectral change detection",
        authors: "Shufang Xu, Xiangfei Xia, Haiwei Li, Yiyan Zhang, Runhua Sheng, Hongmin Gao, Bing Zhang",
        venue: "IEEE Transactions on Geoscience and Remote Sensing",
        venueUrl: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=36",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        publicationDetails: "Vol. 62, pp. 1–14",
        year: 2024,
        type: "journal",
        doi: "10.1109/tgrs.2024.3508063",
        pdf: 'https://ieeexplore.ieee.org/document/10770276',  // 如果有 PDF 链接，请在此更新
        code: 'https://github.com/zhangyiyan001/srgmgn',  // 如果有代码仓库，请在此更新
        // Model image fields
        hasModelImage: true,
        modelImage: 'images/models/srgmgn.png',
        modelImageAlt: 'srgmgn network architecture',
        citations: 17,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:Se3iqnhoufwC"
    },
    {
        id: 13,
        title: "A multiscale dual-branch feature fusion and attention network for hyperspectral images classification",
        authors: "Hongmin Gao, Yiyan Zhang, Zhonghao Chen, Chenming Li",
        venue: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 6.3)",
        publicationDetails: "Vol. 14, pp. 8180–8192",
        year: 2021,
        type: "journal",
        doi: "10.1109/jstars.2021.3103176",
        pdf: "https://doi.org/10.1109/JSTARS.2021.3103176",
        code: null,
        hasModelImage: true,
        modelImage: "images/models/msdbfa-framework.gif",
        modelImageAlt: "Overall flowchart of the proposed MSDBFA",
        citations: 58,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:u5HHmVD_uO8C"
    },
    {
        id: 14,
        title: "Dynamic data augmentation method for hyperspectral image classification based on siamese structure",
        authors: "Hongmin Gao, Junpeng Zhang, Xueying Cao, Zhonghao Chen, Yiyan Zhang, Chenming Li",
        venue: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 6.3)",
        publicationDetails: "Vol. 14, pp. 8063–8076",
        year: 2021,
        type: "journal",
        doi: "10.1109/jstars.2021.3102610",
        pdf: "https://doi.org/10.1109/JSTARS.2021.3102610",
        code: null,
        hasModelImage: true,
        modelImage: "images/models/dynamic-data-augmentation-framework.gif",
        modelImageAlt: "Training framework of the dynamic data augmentation method",
        citations: 21,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:u-x6o8ySG0sC"
    },
    {
        id: 15,
        title: "Adaptively dictionary construction for hyperspectral target detection",
        authors: "Chenming Li, Weibo Zhang, Yiyan Zhang, Zhonghao Chen, Hongmin Gao",
        venue: "IEEE Geoscience and Remote Sensing Letters",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 4.8)",
        publicationDetails: "Vol. 20, pp. 1–5",
        year: 2023,
        type: "journal",
        doi: "10.1109/lgrs.2023.3247793",
        pdf: "https://doi.org/10.1109/LGRS.2023.3247793",
        code: null,
        citations: 20,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:d1gkVwhDpl0C"
    },
    {
        id: 16,
        title: "Multiscale spectral-spatial cross-extraction network for hyperspectral image classification",
        authors: "Hongmin Gao, Hongyi Wu, Zhonghao Chen, Yunfei Zhang, Yiyan Zhang, Chenming Li",
        venue: "IET Image Processing",
        journalInfo: "(SCIE, 2026 JCR Q3, IF: 2.4)",
        publicationDetails: "Vol. 16, No. 3, pp. 755–771",
        year: 2022,
        type: "journal",
        doi: "10.1049/ipr2.12382",
        pdf: "https://doi.org/10.1049/ipr2.12382",
        code: null,
        citations: 6,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:9yKSN-GCB0IC"
    },
    {
        id: 17,
        title: "Fusion network for local and global features extraction for hyperspectral image classification",
        authors: "Hongmin Gao, Hongyi Wu, Zhonghao Chen, Yiyan Zhang, Shufang Xu",
        venue: "International Journal of Remote Sensing",
        journalInfo: "(SCIE, 2026 JCR Q3, IF: 2.6)",
        publicationDetails: "Vol. 43, No. 10, pp. 3843–3867",
        year: 2022,
        type: "journal",
        doi: "10.1080/01431161.2022.2102952",
        pdf: "https://doi.org/10.1080/01431161.2022.2102952",
        code: null,
        citations: 6,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:qjMakFHDy7sC"
    },
    {
        id: 18,
        title: "A 3D-2D multibranch feature fusion and dense attention network for hyperspectral image classification",
        authors: "Hongmin Gao, Yiyan Zhang, Yunfei Zhang, Zhonghao Chen, Chenming Li, Hui Zhou",
        venue: "Micromachines",
        journalInfo: "(SCIE, 2026 JCR Q2, IF: 3.5)",
        publicationDetails: "Vol. 12, No. 10, 1271",
        year: 2021,
        type: "journal",
        doi: "10.3390/mi12101271",
        pdf: "https://doi.org/10.3390/mi12101271",
        code: null,
        hasModelImage: true,
        modelImage: "images/models/3d-2d-multibranch-framework.webp",
        modelImageAlt: "Overall architecture of the 3D-2D multibranch feature fusion network",
        citations: 5,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:UeHWp8X0CEIC"
    },
    {
        id: 19,
        title: "MDA-HTD: Mask-driven dual autoencoders meet hyperspectral target detection",
        authors: "Zhonghao Chen, Hongmin Gao, Zhengtao Lu, Yiyan Zhang, Yao Ding, Xin Li, Bing Zhang",
        venue: "Information Processing & Management",
        journalInfo: "(SCIE/SSCI, 2026 JCR Q1, IF: 8.1)",
        publicationDetails: "Vol. 62, No. 4, 104106",
        year: 2025,
        type: "journal",
        doi: "10.1016/j.ipm.2025.104106",
        pdf: "https://doi.org/10.1016/j.ipm.2025.104106",
        code: null,
        citations: 43,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:ufrVoPGSRksC"
    },
    {
        id: 20,
        title: "Airborne small target detection method based on multimodal and adaptive feature fusion",
        authors: "Shufang Xu, Xu Chen, Haiwei Li, Tianci Liu, Zhonghao Chen, Hongmin Gao, Yiyan Zhang",
        venue: "IEEE Transactions on Geoscience and Remote Sensing",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        publicationDetails: "Vol. 62, pp. 1–15",
        year: 2024,
        type: "journal",
        doi: "10.1109/tgrs.2024.3443856",
        pdf: "https://doi.org/10.1109/TGRS.2024.3443856",
        code: null,
        citations: 50,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:UebtZRa9Y70C"
    },
    {
        id: 21,
        title: "A novel 3D hyperchaotic map coupled with discrete tangent memristor: Dynamic analysis, DSP implementation, and image encryption application",
        authors: "Chenkai Zhang, Huibin Wang, Yiyan Zhang",
        venue: "Expert Systems with Applications",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 9.4)",
        publicationDetails: "Vol. 286, 128091",
        year: 2025,
        type: "journal",
        doi: "10.1016/j.eswa.2025.128091",
        pdf: "https://doi.org/10.1016/j.eswa.2025.128091",
        code: null,
        citations: 13,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:5nxA0vEk-isC"
    },
    {
        id: 22,
        title: "DualMamba: Joint Classification of Hyperspectral and LiDAR Data Using State Space Models",
        authors: "Yiyan Zhang, Hongmin Gao, Zhonghao Chen, Shuyu Fei, Shufang Xu, Jun Zhou",
        venue: "IGARSS 2025 - IEEE International Geoscience and Remote Sensing Symposium",
        journalInfo: "pp. 2160-2163",
        publicationDetails: "pp. 2160–2163",
        year: 2025,
        type: "conference",
        doi: "10.1109/igarss55030.2025.11314057",
        pdf: "https://doi.org/10.1109/IGARSS55030.2025.11314057",
        code: null,
        citations: 0,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:8k81kl-MbHgC"
    },
    {
        id: 23,
        title: "Dynamics analysis and DSP implementation of a new four-dimensional discrete memristor hyperchaotic map",
        authors: "Chenkai Zhang, Huibin Wang, Yiyan Zhang, Lili Zhang, Chunyan Ma",
        venue: "Integration",
        journalInfo: "(SCIE, 2026 JCR Q3, IF: 2.6)",
        publicationDetails: "Vol. 103, 102384",
        year: 2025,
        type: "journal",
        doi: "10.1016/j.vlsi.2025.102384",
        pdf: "https://doi.org/10.1016/j.vlsi.2025.102384",
        code: null,
        citations: 4,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:MXK_kJrjxJIC"
    },
    {
        id: 24,
        title: "Dynamics analysis of 3D hyperchaotic map based on discrete Hopfield neural network coupled discrete cosine memristor",
        authors: "Chenkai Zhang, Huibin Wang, Yiyan Zhang, Chunyan Ma",
        venue: "Integration",
        journalInfo: "(SCIE, 2026 JCR Q3, IF: 2.6)",
        publicationDetails: "Vol. 106, 102579",
        year: 2026,
        type: "journal",
        doi: "10.1016/j.vlsi.2025.102579",
        pdf: "https://doi.org/10.1016/j.vlsi.2025.102579",
        code: null,
        citations: 4,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:3fE2CSJIrl8C"
    },
    {
        id: 25,
        title: "Interactive Siamese spatial-spectral cross-layer fusion transformer for hyperspectral image change detection",
        authors: "Chenming Li, Xingyu Feng, Yiyan Zhang, Hongmin Gao, Zhonghao Chen, Shufang Xu",
        venue: "International Journal of Remote Sensing",
        journalInfo: "(SCIE, 2026 JCR Q3, IF: 2.6)",
        publicationDetails: "Vol. 45, No. 17, pp. 5737–5760",
        year: 2024,
        type: "journal",
        doi: "10.1080/01431161.2024.2379516",
        pdf: "https://doi.org/10.1080/01431161.2024.2379516",
        code: null,
        citations: 4,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:kNdYIx-mwKoC"
    },
    {
        id: 26,
        title: "Lightweight KAN Convolution Spectral-Spatial Network with Purification Window for Hyperspectral Anomaly Detection",
        authors: "Shufang Xu, Yifan Liu, Yiyan Zhang, Hongmin Gao",
        venue: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 6.3)",
        publicationDetails: "Vol. 19, pp. 6892–6906",
        year: 2026,
        type: "journal",
        doi: "10.1109/jstars.2026.3659858",
        pdf: "https://doi.org/10.1109/JSTARS.2026.3659858",
        code: null,
        hasModelImage: true,
        modelImage: "images/models/kssn-framework.gif",
        modelImageAlt: "Flowchart of the proposed KSSN method for hyperspectral anomaly detection",
        citations: 1,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:KlAtU1dfN6UC"
    },
    {
        id: 27,
        title: "AKAN-FSL: Adversarial Kolmogorov–Arnold Network for Cross-Domain Few-Shot Hyperspectral Image Change Detection",
        authors: "Hongmin Gao, Shuyu Fei, Shufang Xu, Yuanchao Su, Yiyan Zhang, Zhonghao Chen, Lianru Gao",
        venue: "IEEE Transactions on Image Processing",
        journalInfo: "(SCIE, 2026 JCR Q1, IF: 15.3)",
        publicationDetails: "Vol. 35, pp. 10079–10093",
        year: 2026,
        type: "journal",
        doi: "10.1109/tip.2026.3733415",
        pdf: "https://doi.org/10.1109/TIP.2026.3733415",
        code: null,
        citations: 0,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:YOwf2qJgpHMC"
    },
    {
        id: 28,
        title: "Enhanced feature fusion of graph convolutional network and collaborative attention CNN network for hyperspectral image classification",
        authors: "Chenming Li, Xuancheng Fan, Yiyan Zhang, Ruizhe Liu, Hongmin Gao, Shufang Xu",
        venue: "Optics & Laser Technology",
        journalInfo: "(SCIE)",
        publicationDetails: "Vol. 197, 114601",
        year: 2026,
        type: "journal",
        doi: "10.1016/j.optlastec.2025.114601",
        pdf: "https://doi.org/10.1016/j.optlastec.2025.114601",
        code: null,
        citations: 7,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&oe=ASCII&user=ALuJTwMAAAAJ&pagesize=100&citation_for_view=ALuJTwMAAAAJ:ULOm3_A8WrAC"
    },
    {
        id: 29,
        title: "Lightweight Models for Hyperspectral Image Classification",
        authors: "Hongmin Gao, Shufang Xu, Zhonghao Chen, Yiyan Zhang",
        venue: "Machine-Learning-Based Hyperspectral Image Processing",
        journalInfo: "Wiley Book Chapter",
        publicationDetails: "Ch. 17, pp. 425–451",
        year: 2026,
        type: "chapter",
        publisher: "Wiley",
        doi: "10.1002/9781394267880.ch17",
        pdf: "https://doi.org/10.1002/9781394267880.ch17",
        code: null,
        citations: null,
        scholarUrl: null
    },
    {
        id: 30,
        title: "Exploring the Collaboration Between Convolutional Neural Networks and Transformers in Hyperspectral Image Classification",
        authors: "Hongmin Gao, Yiyan Zhang, Zhonghao Chen, Hongyi Wu, Weibo Zhang, Chenming Li",
        venue: "2022 12th Workshop on Hyperspectral Imaging and Signal Processing: Evolution in Remote Sensing (WHISPERS)",
        journalInfo: "pp. 1–5",
        publicationDetails: "pp. 1–5",
        year: 2022,
        type: "conference",
        doi: "10.1109/whispers56178.2022.9955114",
        pdf: "https://doi.org/10.1109/WHISPERS56178.2022.9955114",
        code: null,
        citations: null,
        scholarUrl: null
    }
];

const priorityVenues = new Map([
    ["IEEE Transactions on Image Processing", "TIP"],
    ["IEEE Transactions on Geoscience and Remote Sensing", "TGRS"],
    ["Information Fusion", "INFFUS"],
    ["Expert Systems with Applications", "ESWA"]
]);
// Short venue labels shown next to each publication.
const venueAbbreviations = new Map([
    ...priorityVenues,
    ["IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing", "JSTARS"],
    ["IEEE Geoscience and Remote Sensing Letters", "GRSL"],
    ["Information Processing & Management", "IP&M"],
    ["International Journal of Remote Sensing", "IJRS"],
    ["Optics & Laser Technology", "OLT"],
    ["IET Image Processing", "IET-IPR"],
    ["Micromachines", "Micromachines"],
    ["Integration", "Integration"],
    ["IGARSS 2025 - IEEE International Geoscience and Remote Sensing Symposium", "IGARSS"],
    ["2022 12th Workshop on Hyperspectral Imaging and Signal Processing: Evolution in Remote Sensing (WHISPERS)", "WHISPERS"],
    ["Machine-Learning-Based Hyperspectral Image Processing", "Book Ch."]
]);

// ===== Helper function to check if Yiyan Zhang is first author =====
function isYiyanZhangFirstAuthor(authors) {
    return authors.split(",", 1)[0].trim() === "Yiyan Zhang";
}

// ===== Sort papers function =====
function sortPapers(papers) {
    const venueOrder = [...priorityVenues.keys()];

    function rank(paper) {
        if (!isYiyanZhangFirstAuthor(paper.authors)) return venueOrder.length + 1;
        const index = venueOrder.indexOf(paper.venue);
        return index === -1 ? venueOrder.length : index;
    }

    return papers.sort((a, b) =>
        rank(a) - rank(b) ||
        b.year - a.year ||
        (b.citations ?? 0) - (a.citations ?? 0) ||
        a.title.localeCompare(b.title, "en")
    );
}
