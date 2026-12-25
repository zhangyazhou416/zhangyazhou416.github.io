/* =========================================================
 * 学术主页 — 站点内容配置文件（日常唯一需要编辑的文件）
 * ---------------------------------------------------------
 * 页面全部内容都在这里配置，由 assets/js/render.js 渲染进页面，
 * 日常更新不需要再改 index.html。
 *
 * 双语字段写法（三种形态任选）：
 *   1. { en: "English", zh: "中文" }  → 中英各一份，点导航按钮自动切换
 *   2. { en: "只有英文" }             → 只在该语言模式下显示（反之亦然）
 *   3. "纯字符串"                     → 不分语言，两种模式下都显示
 *                                      （作者、venue、按钮文字等不想翻译的内容）
 *
 * 注意：
 *   - 字段值可以内联 HTML（<strong> <a> <em> …），会原样插入，请自己保证写法正确；
 *   - 可选字段直接省略（或注释掉），对应行/块自动不渲染；
 *   - research / projects / teaching / talks 的 items 为空数组时，整个栏目连同导航入口一起隐藏；
 *   - bibtex 建议用反引号书写（内容里不能出现 ` 和 ${）；
 *   - nav 数组决定栏目与导航的顺序。
 * ========================================================= */

window.SITE_CONFIG = {

  /* ---------- 站点元信息（写入 <title> 与 <meta>，标题随语言切换） ---------- */
  meta: {
    title:       { en: "Yazhou Zhang", zh: "张亚州" },
    description: { en: "Academic homepage of Yazhou Zhang.", zh: "张亚州的学术主页。" },
    author:      "Yazhou Zhang",
  },

  /* ---------- 导航栏左侧品牌名 ---------- */
  brand: { en: "Academic homepage of Yazhou Zhang", zh: "张亚州的学术主页" },

  /* ---------- 栏目顺序（可用 id：bio / research / projects；可选 teaching / talks） ---------- */
  nav: ["bio", "research", "projects"],

  /* ---------- Bio 简介 ---------- */
  bio: {
    navLabel: { en: "Bio", zh: "简介" },  // 导航文案（Bio 栏没有大标题，单独配一份）

    portrait: {                            // 头像：建议 270×370 竖版（约 3:4）
      src: "assets/img/zhangyazhou.jpeg",
      alt: "Photo of Yazhou Zhang",
      width: 270,
      height: 370,
    },

    name:     { en: "Yazhou Zhang", zh: "张亚州" },
    degree:   { en: "Ph.D., Xinjiang Astronomical Observatory", zh: "新疆天文台 天文技术与方法博士" },
    role:     { en: "Engineer", zh: "中级工程师" },

    // 头像下方的社交图标（点击跳转）；icon 可选：
    //   zhihu / bilibili / github / gitlab / gitee / orcid / email / homepage / scholar
    // 不需要的整行删掉，href 换成你自己的主页链接
    social: [
      { icon: "zhihu",    href: "https://www.zhihu.com/people/zhangyazhou416", title: "知乎" },
      { icon: "bilibili", href: "https://space.bilibili.com/99076000", title: "哔哩哔哩" },
      { icon: "github",   href: "https://github.com/zhangyazhou416", title: "GitHub" },
      { icon: "gitlab",   href: "https://gitlab.com/zhangyazhou416", title: "GitLab" },
      { icon: "gitee",    href: "https://gitee.com/zhangyazhou416", title: "Gitee" },
      { icon: "orcid",    href: "https://orcid.org/0000-0001-6046-2950", title: "ORCID" },
    ],

    // 开头自我介绍段落（可多段）
    intro: [
      {
        en: "Hi! I'm Yazhou Zhang, an engineer at the Xinjiang Astronomical Observatory (XAO), Chinese Academy of Sciences, where I also received my Ph.D. in astronomical techniques and methods. As a researcher in radio astronomy technology, my current focus is ultra-wideband pulsar data processing pipelines, including coherent dedispersion of baseband data, highly parallel processing, and radio frequency interference (RFI) identification and mitigation.",
        zh: "你好！我是张亚州，中国科学院新疆天文台中级工程师，博士毕业于新疆天文台天文技术与方法专业。作为一名射电天文技术研究人员，我目前主要研究超宽带脉冲星数据处理流水线，工作涵盖基带数据相干消色散、高并行度数据处理、射频干扰（RFI）识别与消除等方向。",
      },
      {
        en: "Much of my work targets the ultra-wideband observing needs of the Nanshan 25-m radio telescope and the 110-m QiTai radio Telescope (QTT) under construction. I have designed and built several data processing systems and pipelines, including UWLPIPE (an ultra-wide bandwidth low-frequency pulsar data processing pipeline), PSRDP (a parallel processing method for pulsar baseband data), URANUS (a high-throughput archiving pipeline built on a shared ring buffer), and oversampled polyphase filter bank (OS-PFB) channelization algorithms for ultrawideband digital backends. I am also interested in applying deep learning to RFI identification.",
        zh: "我围绕南山 25 米射电望远镜以及建设中的 110 米奇台射电望远镜（QTT）的超宽带观测需求，设计并实现了多套数据处理系统与流水线：低频超宽带脉冲星数据处理流水线 UWLPIPE、脉冲星基带数据并行处理方法 PSRDP、基于共享环形缓冲的高速数据归档流水线 URANUS，以及超宽带数字后端中的过采样多相滤波器组（OS-PFB）信道化算法。我也对深度学习在射频干扰识别中的应用保持兴趣。",
      },
      {
        en: "As next-generation radio telescopes produce ever-growing data volumes, I aim to turn massive raw observations into science-ready products for pulsar timing research — efficiently and reliably.",
        zh: "新一代射电望远镜的数据量正快速增长。我希望通过更好的算法与系统工程，让海量观测数据高效、可靠地转化为脉冲星计时等科学研究可用的成果。",
      },
    ],

    // 联系方式（自动带前置分隔线），可省略
    email: {
      en: "<strong>Email</strong>: zhangyazhou <em>at</em> xao <em>dot</em> ac <em>dot</em> cn",
      zh: "<strong>邮箱</strong>：zhangyazhou <em>at</em> xao <em>dot</em> ac <em>dot</em> cn",
    },

    // 折叠面板（Education / Interests / News…），顺序即显示顺序，可增删
    accordions: [
      {
        title: { en: "Education", zh: "教育经历" },
        open: true,                        // 默认展开；省略则默认收起
        style: "edu",                      // "edu" = 学位 + 时间格式；"list" = 普通列表（默认）
        items: [
          {
            degree: { en: "PhD in Astronomical Techniques and Methods, Xinjiang Astronomical Observatory, CAS", zh: "中国科学院新疆天文台 天文技术与方法 博士" },
            time: "2022.9 – 2024.6", // 时间两种语言都显示
          },
          {
            degree: { en: "MEng in Astronomical Techniques and Methods, Xinjiang Astronomical Observatory, CAS", zh: "中国科学院新疆天文台 天文技术与方法 硕士" },
            time: "2019.9 – 2022.6",
          },
          {
            degree: { en: "BEng in Computer Science and Technology, Shenyang Aerospace University", zh: "沈阳航空航天大学 计算机科学与技术 学士" },
            time: "2015.9 – 2019.6",
          },
        ],
      },
      {
        title: { en: "Interests", zh: "研究兴趣" },
        items: [
          { en: "Computer Technology",        zh: "计算机技术" },
          { en: "GPU Acceleration",           zh: "GPU 加速" },
          { en: "High-performance computing", zh: "高性能计算" },
          { en: "Deep learning",              zh: "深度学习" },
          { en: "Pulsar",                     zh: "脉冲星" },
        ],
      },
    ],
  },

  /* ---------- Research 科研（论文列表） ---------- */
  research: {
    title: { en: "Research", zh: "科研" },
    items: [
      {
        title: "A UWB Digital Backend System Based on OS-PFB Algorithm for QTT",
        link: "https://doi.org/10.1088/1674-4527/aea0b4",
        venue: "Research in Astronomy and Astrophysics, 2027",
        authors: "Hai-Long Zhang, Ya-Zhou Zhang, Xin-Chen Ye, Shao-Cong Guo, Hao Yan, Jian-Ping Yuan, Na Wang, Qiao Meng, Jian Li, Jie Wang, Hong-Mei Tang, Xu Du, Wen-Na Cai, Ting Zhang, Yu-Yue Jiao",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/aea0b4" },
          { cite: true },
        ],
        bibtex: `@article{zhang2027uwb,
  title     = {A UWB Digital Backend System Based on OS-PFB Algorithm for QTT},
  author    = {Zhang, Hai-Long and Zhang, Ya-Zhou and Ye, Xin-Chen and Guo, Shao-Cong and Yan, Hao and Yuan, Jian-Ping and Wang, Na and Meng, Qiao and Li, Jian and Wang, Jie and Tang, Hong-Mei and Du, Xu and Cai, Wen-Na and Zhang, Ting and Jiao, Yu-Yue},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2027},
  month     = {03},
  doi       = {10.1088/1674-4527/aea0b4}
}`,
      },
      {
        title: "INGAD: Asynchronous acknowledgment channel decoupling for high-throughput data archiving in radio astronomy",
        link: "https://doi.org/10.1016/j.ascom.2026.101192",
        venue: "Astronomy and Computing, 2027",
        authors: "Jie Wang, Hai-long Zhang, Bo Wang, Xin-chen Ye, Ya-zhou Zhang, Hong-mei Tang, Ting Zhang, Wan-qiong Wang, Jia Li, Xu Du, Wen-na Cai, Yu-yue Jiao",
        links: [
          { label: "DOI", href: "https://doi.org/10.1016/j.ascom.2026.101192" },
          { cite: true },
        ],
        bibtex: `@article{wang2027ingad,
  title     = {INGAD: Asynchronous acknowledgment channel decoupling for high-throughput data archiving in radio astronomy},
  author    = {Wang, Jie and Zhang, Hai-long and Wang, Bo and Ye, Xin-chen and Zhang, Ya-zhou and Tang, Hong-mei and Zhang, Ting and Wang, Wan-qiong and Li, Jia and Du, Xu and Cai, Wen-na and Jiao, Yu-yue},
  journal   = {Astronomy and Computing},
  year      = {2027},
  month     = {01},
  doi       = {10.1016/j.ascom.2026.101192}
}`,
      },
      {
        title: "A heterogeneity-aware parallel method for radio astronomy data transfer",
        link: "https://doi.org/10.1016/j.ascom.2026.101219",
        venue: "Astronomy and Computing, 2027",
        authors: "Jie Wang, Hai-long Zhang, Bo Wang, Shi Su, Xin-chen Ye, Ya-zhou Zhang, Hong-mei Tang, Ting Zhang, Wan-qiong Wang, Jia Li, Wen-na Cai, Yu-yue Jiao",
        links: [
          { label: "DOI", href: "https://doi.org/10.1016/j.ascom.2026.101219" },
          { cite: true },
        ],
        bibtex: `@article{wang2027heterogeneity,
  title     = {A heterogeneity-aware parallel method for radio astronomy data transfer},
  author    = {Wang, Jie and Zhang, Hai-long and Wang, Bo and Su, Shi and Ye, Xin-chen and Zhang, Ya-zhou and Tang, Hong-mei and Zhang, Ting and Wang, Wan-qiong and Li, Jia and Cai, Wen-na and Jiao, Yu-yue},
  journal   = {Astronomy and Computing},
  year      = {2027},
  month     = {01},
  doi       = {10.1016/j.ascom.2026.101219}
}`,
      },
      {
        title: "A CAViT-UNet Hybrid Architecture Method for Radio Frequency Interference Segmentation",
        link: "https://doi.org/10.1088/1674-4527/aea1ef",
        venue: "Research in Astronomy and Astrophysics, 2027",
        authors: "Hongmei Tang, Hailong Zhang, Yuyue Jiao, Yazhou Zhang, Jie Wang, Xinchen Ye, Jia Li, Wanqiong Wang, Ting Zhang, Xu Du, Wenna Cai",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/aea1ef" },
          { cite: true },
        ],
        bibtex: `@article{tang2027cavit,
  title     = {A CAViT-UNet Hybrid Architecture Method for Radio Frequency Interference Segmentation},
  author    = {Tang, Hongmei and Zhang, Hailong and Jiao, Yuyue and Zhang, Yazhou and Wang, Jie and Ye, Xinchen and Li, Jia and Wang, Wanqiong and Zhang, Ting and Du, Xu and Cai, Wenna},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2027},
  month     = {01},
  doi       = {10.1088/1674-4527/aea1ef}
}`,
      },
      {
        title: "An Oversampled Polyphase Filter Bank Channelization Algorithm for Molecular Spectral Line Data",
        link: "https://doi.org/10.1088/1674-4527/ae6a78",
        venue: "Research in Astronomy and Astrophysics, 2026",
        authors: "Ting Zhang, Hai-Long Zhang, Ya-Zhou Zhang, Jie Wang, Hong-Mei Tang, Jian Li, Xin-Chen Ye, Xu Du, Wen-Na Cai, Yu-Yue Jiao",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ae6a78" },
          { cite: true },
        ],
        bibtex: `@article{zhang2026an,
  title     = {An Oversampled Polyphase Filter Bank Channelization Algorithm for Molecular Spectral Line Data},
  author    = {Zhang, Ting and Zhang, Hai-Long and Zhang, Ya-Zhou and Wang, Jie and Tang, Hong-Mei and Li, Jian and Ye, Xin-Chen and Du, Xu and Cai, Wen-Na and Jiao, Yu-Yue},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2026},
  month     = {11},
  doi       = {10.1088/1674-4527/ae6a78}
}`,
      },
      {
        title: "The Design and Implementation of an Ultrawideband Digital Backend Visualization Control System Based on gRPC",
        link: "https://doi.org/10.3847/1538-3881/ae7b35",
        venue: "The Astronomical Journal, 2026",
        authors: "Xin-chen Ye, Hai-long Zhang, Ya-zhou Zhang, Shao-cong Guo, Jie Wang, Hong-mei Tang, Jian Li, Xu Du, Wen-na Cai, Ting Zhang, Yu-yue Jiao",
        links: [
          { label: "DOI", href: "https://doi.org/10.3847/1538-3881/ae7b35" },
          { cite: true },
        ],
        bibtex: `@article{ye2026the,
  title     = {The Design and Implementation of an Ultrawideband Digital Backend Visualization Control System Based on gRPC},
  author    = {Ye, Xin-chen and Zhang, Hai-long and Zhang, Ya-zhou and Guo, Shao-cong and Wang, Jie and Tang, Hong-mei and Li, Jian and Du, Xu and Cai, Wen-na and Zhang, Ting and Jiao, Yu-yue},
  journal   = {The Astronomical Journal},
  year      = {2026},
  month     = {08},
  doi       = {10.3847/1538-3881/ae7b35}
}`,
      },
      {
        title: "Data Products and Retrieval Methods of 74 Pulsars from the Nanshan 25 m Radio Telescope",
        link: "https://doi.org/10.1088/1674-4527/ae5619",
        venue: "Research in Astronomy and Astrophysics, 2026",
        authors: "Hai-Long Zhang, Jie Wang, Jian-Ping Yuan, Ya-Zhou Zhang, Ju-Mei Yao, Na Wang, Xin-Chen Ye, Hong-Mei Tang, Wan-Qiong Wang, Jia Li, Xu Du, Wen-Na Cai, Ting Zhang, Yu-Yue Jiao, Bo Wang",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ae5619" },
          { cite: true },
        ],
        bibtex: `@article{zhang2026data,
  title     = {Data Products and Retrieval Methods of 74 Pulsars from the Nanshan 25 m Radio Telescope},
  author    = {Zhang, Hai-Long and Wang, Jie and Yuan, Jian-Ping and Zhang, Ya-Zhou and Yao, Ju-Mei and Wang, Na and Ye, Xin-Chen and Tang, Hong-Mei and Wang, Wan-Qiong and Li, Jia and Du, Xu and Cai, Wen-Na and Zhang, Ting and Jiao, Yu-Yue and Wang, Bo},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2026},
  month     = {07},
  doi       = {10.1088/1674-4527/ae5619}
}`,
      },
      {
        title: "URANUS: Ultra-wideband Radio Astronomy Novel Utility for Shared Ring Buffer Pipeline",
        link: "https://doi.org/10.3847/1538-3881/ae6066",
        venue: "The Astronomical Journal, 2026",
        authors: "Ya-Zhou Zhang, Hai-Long Zhang, Xin-Chen Ye, Shao-Cong Guo, Jie Wang, Hong-Mei Tang, Jian Li, Xu Du, Wen-Na Cai, Ting Zhang, Yu-Yue Jiao",
        links: [
          { label: "DOI", href: "https://doi.org/10.3847/1538-3881/ae6066" },
          { cite: true },
        ],
        bibtex: `@article{zhang2026uranus,
  title     = {URANUS: Ultra-wideband Radio Astronomy Novel Utility for Shared Ring Buffer Pipeline},
  author    = {Zhang, Ya-Zhou and Zhang, Hai-Long and Ye, Xin-Chen and Guo, Shao-Cong and Wang, Jie and Tang, Hong-Mei and Li, Jian and Du, Xu and Cai, Wen-Na and Zhang, Ting and Jiao, Yu-Yue},
  journal   = {The Astronomical Journal},
  year      = {2026},
  month     = {06},
  doi       = {10.3847/1538-3881/ae6066}
}`,
      },
      {
        title: "Research on Multiclassification Algorithm of Ultrawideband Pulsar RFI Based on MobileNetV2",
        link: "https://doi.org/10.3847/1538-3881/ae2ad5",
        venue: "The Astronomical Journal, 2026",
        authors: "Wenna Cai, Hailong Zhang, Yazhou Zhang, Jie Wang, Xu Du, Ting Zhang, Yuyue Jiao, Hongmei Tang, Xinchen Ye, Wanqiong Wang, Jia Li",
        links: [
          { label: "DOI", href: "https://doi.org/10.3847/1538-3881/ae2ad5" },
          { cite: true },
        ],
        bibtex: `@article{cai2026research,
  title     = {Research on Multiclassification Algorithm of Ultrawideband Pulsar RFI Based on MobileNetV2},
  author    = {Cai, Wenna and Zhang, Hailong and Zhang, Yazhou and Wang, Jie and Du, Xu and Zhang, Ting and Jiao, Yuyue and Tang, Hongmei and Ye, Xinchen and Wang, Wanqiong and Li, Jia},
  journal   = {The Astronomical Journal},
  year      = {2026},
  month     = {02},
  doi       = {10.3847/1538-3881/ae2ad5}
}`,
      },
      {
        title: "A Dual Polyphase Decomposition Overlapped Polyphase Filter Bank and Its Implementation in a Field-programmable Gate Array",
        link: "https://doi.org/10.3847/1538-4365/ade236",
        venue: "The Astrophysical Journal Supplement Series, 2025",
        authors: "Shaocong Guo, Qiao Meng, Hailong Zhang, Yazhou Zhang, Chenye Zhou, Gaojing Li, Jie Wu, Jianxun Shao",
        links: [
          { label: "DOI", href: "https://doi.org/10.3847/1538-4365/ade236" },
          { cite: true },
        ],
        bibtex: `@article{guo2025a,
  title     = {A Dual Polyphase Decomposition Overlapped Polyphase Filter Bank and Its Implementation in a Field-programmable Gate Array},
  author    = {Guo, Shaocong and Meng, Qiao and Zhang, Hailong and Zhang, Yazhou and Zhou, Chenye and Li, Gaojing and Wu, Jie and Shao, Jianxun},
  journal   = {The Astrophysical Journal Supplement Series},
  year      = {2025},
  month     = {08},
  doi       = {10.3847/1538-4365/ade236}
}`,
      },
      {
        title: "Research on Rationally Oversampled Channelization Algorithm for Ultra-wideband Signals",
        link: "https://doi.org/10.1088/1674-4527/adbb56",
        venue: "Research in Astronomy and Astrophysics, 2025",
        authors: "Xu Du, Hai-Long Zhang, Shao-Cong Guo, Ya-Zhou Zhang, Jie Wang, Xin-Chen Ye, Jian Li, Wen-Na Cai, Han Wu, Ting Zhang",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/adbb56" },
          { cite: true },
        ],
        bibtex: `@article{du2025research,
  title     = {Research on Rationally Oversampled Channelization Algorithm for Ultra-wideband Signals},
  author    = {Du, Xu and Zhang, Hai-Long and Guo, Shao-Cong and Zhang, Ya-Zhou and Wang, Jie and Ye, Xin-Chen and Li, Jian and Cai, Wen-Na and Wu, Han and Zhang, Ting},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2025},
  month     = {03},
  doi       = {10.1088/1674-4527/adbb56}
}`,
      },
      {
        title: "An Ultrawide Bandwidth Digital Backend System Based on PFB Algorithm for QTT",
        link: "https://doi.org/10.3847/1538-3881/ad7fe0",
        venue: "The Astronomical Journal, 2024",
        authors: "Hai-long Zhang, Ya-zhou Zhang, Shao-cong Guo, Xu Du, Na Wang, Jie Wang, Xin-chen Ye, Han Wu, Jian Li, Xin Pei, Qiao Meng",
        links: [
          { label: "DOI", href: "https://doi.org/10.3847/1538-3881/ad7fe0" },
          { cite: true },
        ],
        bibtex: `@article{zhang2024an,
  title     = {An Ultrawide Bandwidth Digital Backend System Based on PFB Algorithm for QTT},
  author    = {Zhang, Hai-long and Zhang, Ya-zhou and Guo, Shao-cong and Du, Xu and Wang, Na and Wang, Jie and Ye, Xin-chen and Wu, Han and Li, Jian and Pei, Xin and Meng, Qiao},
  journal   = {The Astronomical Journal},
  year      = {2024},
  month     = {11},
  doi       = {10.3847/1538-3881/ad7fe0}
}`,
      },
      {
        title: "Research on a Multi-source RFI Mitigation Algorithm Using a Reference Antenna Array",
        link: "https://doi.org/10.1088/1674-4527/ad86a9",
        venue: "Research in Astronomy and Astrophysics, 2024",
        authors: "Han Wu, Hai-Long Zhang, Ya-Zhou Zhang, Jie Wang, Xin-Chen Ye, Xu Du, Ting Zhang",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ad86a9" },
          { cite: true },
        ],
        bibtex: `@article{wu2024research,
  title     = {Research on a Multi-source RFI Mitigation Algorithm Using a Reference Antenna Array},
  author    = {Wu, Han and Zhang, Hai-Long and Zhang, Ya-Zhou and Wang, Jie and Ye, Xin-Chen and Du, Xu and Zhang, Ting},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2024},
  month     = {11},
  doi       = {10.1088/1674-4527/ad86a9}
}`,
      },
      {
        title: "UWLPIPE: Ultra-wide Bandwidth Low-frequency Pulsar Data Processing Pipeline",
        link: "https://doi.org/10.1088/1674-4527/ad4fc4",
        venue: "Research in Astronomy and Astrophysics, 2024",
        authors: "Ya-Zhou Zhang, Hai-Long Zhang, Jie Wang, Jian Li, Xin-Chen Ye, Shuang-Qiang Wang, Xu Du, Han Wu, Ting Zhang, Shao-Cong Guo",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ad4fc4" },
          { cite: true },
        ],
        bibtex: `@article{zhang2024uwlpipe,
  title     = {UWLPIPE: Ultra-wide Bandwidth Low-frequency Pulsar Data Processing Pipeline},
  author    = {Zhang, Ya-Zhou and Zhang, Hai-Long and Wang, Jie and Li, Jian and Ye, Xin-Chen and Wang, Shuang-Qiang and Du, Xu and Wu, Han and Zhang, Ting and Guo, Shao-Cong},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2024},
  month     = {07},
  doi       = {10.1088/1674-4527/ad4fc4}
}`,
      },
      {
        title: "A Cross-matching Service for Data Center of Xinjiang Astronomical Observatory",
        link: "https://doi.org/10.1088/1674-4527/ad08e8",
        venue: "Research in Astronomy and Astrophysics, 2024",
        authors: "Hai-Long Zhang, Jie Wang, Xin-Chen Ye, Wan-Qiong Wang, Jia Li, Ya-Zhou Zhang, Xu Du, Han Wu, Ting Zhang",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ad08e8" },
          { cite: true },
        ],
        bibtex: `@article{zhang2024a,
  title     = {A Cross-matching Service for Data Center of Xinjiang Astronomical Observatory},
  author    = {Zhang, Hai-Long and Wang, Jie and Ye, Xin-Chen and Wang, Wan-Qiong and Li, Jia and Zhang, Ya-Zhou and Du, Xu and Wu, Han and Zhang, Ting},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2024},
  month     = {01},
  doi       = {10.1088/1674-4527/ad08e8}
}`,
      },
      {
        title: "Research on Ultra-wide Bandwidth Low-frequency Signal Channelization for Xinjiang 110 m Radio Telescope",
        link: "https://doi.org/10.1088/1674-4527/ad0427",
        venue: "Research in Astronomy and Astrophysics, 2023",
        authors: "Hai-Long Zhang, Ya-Zhou Zhang, Meng Zhang, Jie Wang, Jian Li, Xin-Chen Ye, Xin Pei",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ad0427" },
          { cite: true },
        ],
        bibtex: `@article{zhang2023research,
  title     = {Research on Ultra-wide Bandwidth Low-frequency Signal Channelization for Xinjiang 110 m Radio Telescope},
  author    = {Zhang, Hai-Long and Zhang, Ya-Zhou and Zhang, Meng and Wang, Jie and Li, Jian and Ye, Xin-Chen and Pei, Xin},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2023},
  month     = {12},
  doi       = {10.1088/1674-4527/ad0427}
}`,
      },
      {
        title: "PSRDP: A parallel processing method for pulsar baseband data",
        link: "https://doi.org/10.1088/1674-4527/ad0e99",
        venue: "Research in Astronomy and Astrophysics, 2023",
        authors: "Ya-Zhou Zhang, Hai-Long Zhang, Jie Wang, Xin-Chen Ye, Shuang-Qiang Wang, Xu Du, Han Wu, Ting Zhang, Shao-Cong Guo, Meng Zhang",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ad0e99" },
          { cite: true },
        ],
        bibtex: `@article{zhang2023psrdp,
  title     = {PSRDP: A parallel processing method for pulsar baseband data},
  author    = {Zhang, Ya-Zhou and Zhang, Hai-Long and Wang, Jie and Ye, Xin-Chen and Wang, Shuang-Qiang and Du, Xu and Wu, Han and Zhang, Ting and Guo, Shao-Cong and Zhang, Meng},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2023},
  month     = {11},
  doi       = {10.1088/1674-4527/ad0e99}
}`,
      },
      {
        title: "The RFI Fast Mitigation Algorithm Based on Block LMS Filter",
        link: "https://doi.org/10.1088/1674-4527/ad05e9",
        venue: "Research in Astronomy and Astrophysics, 2023",
        authors: "Han Wu, Hai-Long Zhang, Ya-Zhou Zhang, Jie Wang, Xu Du, Ting Zhang, Xin-Chen Ye",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ad05e9" },
          { cite: true },
        ],
        bibtex: `@article{wu2023the,
  title     = {The RFI Fast Mitigation Algorithm Based on Block LMS Filter},
  author    = {Wu, Han and Zhang, Hai-Long and Zhang, Ya-Zhou and Wang, Jie and Du, Xu and Zhang, Ting and Ye, Xin-Chen},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2023},
  month     = {10},
  doi       = {10.1088/1674-4527/ad05e9}
}`,
      },
      {
        title: "Research on Channelization Techniques of Radio Astronomical Wideband Signal with Oversampled Polyphase Filter Banks",
        link: "https://doi.org/10.1088/1674-4527/acd73b",
        venue: "Research in Astronomy and Astrophysics, 2023",
        authors: "Meng Zhang, Hai-Long Zhang, Ya-Zhou Zhang, Jie Wang, Shao-Cong Guo, Qiao Meng",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/acd73b" },
          { cite: true },
        ],
        bibtex: `@article{zhang2023researchb,
  title     = {Research on Channelization Techniques of Radio Astronomical Wideband Signal with Oversampled Polyphase Filter Banks},
  author    = {Zhang, Meng and Zhang, Hai-Long and Zhang, Ya-Zhou and Wang, Jie and Guo, Shao-Cong and Meng, Qiao},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2023},
  month     = {08},
  doi       = {10.1088/1674-4527/acd73b}
}`,
      },
      {
        title: "Investigation of Traffic Classification Applied to an Astronomical Data Transmission Network of the XAO Using Deep Learning",
        link: "https://doi.org/10.1088/1674-4527/acafc5",
        venue: "Research in Astronomy and Astrophysics, 2023",
        authors: "Jie Wang, Hai-Long Zhang, Na Wang, Xin-Chen Ye, Wan-Qiong Wang, Jia Li, Meng Zhang, Ya-Zhou Zhang, Xu Du",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/acafc5" },
          { cite: true },
        ],
        bibtex: `@article{wang2023investigation,
  title     = {Investigation of Traffic Classification Applied to an Astronomical Data Transmission Network of the XAO Using Deep Learning},
  author    = {Wang, Jie and Zhang, Hai-Long and Wang, Na and Ye, Xin-Chen and Wang, Wan-Qiong and Li, Jia and Zhang, Meng and Zhang, Ya-Zhou and Du, Xu},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2023},
  month     = {03},
  doi       = {10.1088/1674-4527/acafc5}
}`,
      },
      {
        title: "Research on a Coherent Dedispersion Algorithm for Pulsar Baseband Data",
        link: "https://doi.org/10.1088/1674-4527/aca8ee",
        venue: "Research in Astronomy and Astrophysics, 2023",
        authors: "Hai-Long Zhang, Ya-Zhou Zhang, Meng Zhang, Jie Wang, Ting Zhang, Shuang-Qiang Wang, Jian-ping Yuan, Xin-Chen Ye, Jian Li",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/aca8ee" },
          { cite: true },
        ],
        bibtex: `@article{zhang2023researchc,
  title     = {Research on a Coherent Dedispersion Algorithm for Pulsar Baseband Data},
  author    = {Zhang, Hai-Long and Zhang, Ya-Zhou and Zhang, Meng and Wang, Jie and Zhang, Ting and Wang, Shuang-Qiang and Yuan, Jian-ping and Ye, Xin-Chen and Li, Jian},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2023},
  month     = {01},
  doi       = {10.1088/1674-4527/aca8ee}
}`,
      },
      {
        title: "Simulation Study of Network Reconfiguration and Load-balancing Method for the Xinjiang Astronomical Observatory Data Center",
        link: "https://doi.org/10.1088/1674-4527/ac846a",
        venue: "Research in Astronomy and Astrophysics, 2022",
        authors: "Jie Wang, Hailong Zhang, Na Wang, Xinchen Ye, Wanqiong Wang, Jia Li, Meng Zhang, Yazhou Zhang, Xu Du",
        links: [
          { label: "DOI", href: "https://doi.org/10.1088/1674-4527/ac846a" },
          { cite: true },
        ],
        bibtex: `@article{wang2022simulation,
  title     = {Simulation Study of Network Reconfiguration and Load-balancing Method for the Xinjiang Astronomical Observatory Data Center},
  author    = {Wang, Jie and Zhang, Hailong and Wang, Na and Ye, Xinchen and Wang, Wanqiong and Li, Jia and Zhang, Meng and Zhang, Yazhou and Du, Xu},
  journal   = {Research in Astronomy and Astrophysics},
  year      = {2022},
  month     = {09},
  doi       = {10.1088/1674-4527/ac846a}
}`,
      },
      {
        title: "The data center construction of the Xinjiang Astronomical Observatory based on virtual observatory standards",
        link: "https://doi.org/10.1016/j.ascom.2022.100578",
        venue: "Astronomy and Computing, 2022",
        authors: "H. Zhang, J. Wang, M. Demleitner, X. Ye, M. Zhang, Y. Zhang, W. Wang, J. Li, X. Du",
        links: [
          { label: "DOI", href: "https://doi.org/10.1016/j.ascom.2022.100578" },
          { cite: true },
        ],
        bibtex: `@article{zhang2022the,
  title     = {The data center construction of the Xinjiang Astronomical Observatory based on virtual observatory standards},
  author    = {Zhang, H. and Wang, J. and Demleitner, M. and Ye, X. and Zhang, M. and Zhang, Y. and Wang, W. and Li, J. and Du, X.},
  journal   = {Astronomy and Computing},
  year      = {2022},
  month     = {04},
  doi       = {10.1016/j.ascom.2022.100578}
}`,
      },
    ],
  },

  /* ---------- Projects 开源项目（个人 GitHub 项目介绍） ---------- */
  projects: {
    title: { en: "Projects", zh: "项目" },
    items: [
      {
        title: "Phametron",
        link: "https://github.com/zhangyazhou416/phametron",
        desc: {
          en: "A C++17 pulsar timing engine for residual computation and timing-model fitting, regression-tested against TEMPO2. It supports TEMPO2-compatible .par/.tim input, 13 binary models, and a trace mode that follows a single TOA through every correction stage.",
          zh: "C++17 脉冲星计时引擎，用于计算计时残差与拟合计时模型，回归测试与 TEMPO2 对齐。支持 TEMPO2 兼容的 .par/.tim 输入、13 种双星模型，以及追踪单个 TOA 各修正阶段的 --trace 模式。",
        },
        tags: ["C++17", "Pulsar timing", "TEMPO2"],
      },
      {
        title: "Phasotron",
        link: "https://github.com/zhangyazhou416/phasotron",
        desc: {
          en: "A C++17 DSP engine that turns search-mode observations into PSRFITS folded archives — a lighter rewrite of the DSPSR pipeline, with a declarative processing flow, deterministic multithreading and bit-level validation against DSPSR.",
          zh: "C++17 数字信号处理引擎，将搜索模式观测数据折叠为 PSRFITS 档案，是 DSPSR 流水线的轻量重写；具备声明式处理流程、确定性多线程，并与 DSPSR 做了逐比特数值验证。",
        },
        tags: ["C++17", "DSP", "PSRFITS", "DSPSR"],
      },
      {
        title: "Phasar",
        link: "https://github.com/zhangyazhou416/phasar",
        desc: {
          en: "A C++17 folded pulsar archive processing library and unified CLI toolkit inspired by PSRCHIVE, featuring a contiguous 4D profile tensor, PSRFITS I/O, plotting and PSRCHIVE-validated operations.",
          zh: "C++17 折叠脉冲星档案处理库与统一命令行工具集，设计上参考 PSRCHIVE；提供紧凑的 4D 轮廓张量、PSRFITS 读写、绘图以及与 PSRCHIVE 对齐的操作。",
        },
        tags: ["C++17", "PSRFITS", "PSRCHIVE"],
      },
      {
        title: "psrmcp",
        link: "https://github.com/zhangyazhou416/psrmcp",
        desc: {
          en: "An MCP server wrapping dspsr, PSRCHIVE, tempo2, psrcat and PINT for LLM agents — task-oriented tools, structured results and full provenance, covering everything from folding and RFI cleaning to timing fits.",
          zh: "面向 LLM Agent 的 MCP 服务器，封装 dspsr、PSRCHIVE、tempo2、psrcat 与 PINT，提供任务级工具、结构化结果和完整溯源，覆盖折叠、RFI 消除到计时拟合的全流程。",
        },
        tags: ["Python", "MCP", "Pulsar", "LLM"],
      },
      {
        title: "Eury",
        link: "https://github.com/zhangyazhou416/eury",
        desc: {
          en: "A Python package for frequency-resolved integrated pulse profiles based on frequency-dependent template profiles (“portraits”), aiming to measure TOAs and DMs simultaneously for wideband pulsar timing.",
          zh: "Python 包，基于频率依赖的模板轮廓（“portraits”）构建频率分辨的积分脉冲轮廓，目标是在宽频带脉冲星计时中同时测量 TOA 与 DM。",
        },
        tags: ["Python", "Pulsar timing", "Wideband"],
      },
      {
        title: "JuXue (剧学)",
        link: "https://github.com/zhangyazhou416/juxue",
        desc: {
          en: "A cross-platform local video player for learning English from American TV shows: sentence-level listening, click-to-look-up dictionary, vocabulary notebook and speech-shadowing practice.",
          zh: "跨平台本地英语学习视频播放器：支持美剧逐句精听、点词查询、生词本与跟读练习（Windows / macOS / Linux）。",
        },
        tags: ["C++17", "Qt", "Desktop"],
      },
      {
        title: "CoachPal (练伴)",
        link: "https://github.com/zhangyazhou416/coachpal",
        desc: {
          en: "An AI fitness coach app for HarmonyOS: voice/chat-based training and diet logging, calorie and macro tracking, and personalized workout plans.",
          zh: "HarmonyOS 上的 AI 健身教练应用：通过语音/对话记录训练与饮食，追踪热量与营养素，并生成个性化训练计划。",
        },
        tags: ["HarmonyOS", "ArkTS", "AI"],
      },
    ],
  },

  /* ---------- 页脚 ---------- */
  footer: {
    name: { en: "Yazhou Zhang", zh: "张亚州" },
    note: {
      en: "Yazhou Zhang's personal academic homepage",
      zh: "张亚州的个人学术主页",
    },
  },
};
