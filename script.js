/* ============================================
   XIAOTAO Portfolio — script.js
   Navigation · Scroll Animations · Data-Driven Rendering
   ============================================ */

// ============================================
// SITE CONFIG — All content in one place
// Edit this object to update the entire website
// ============================================
const siteConfig = {
  // ---- Hero ----
  hero: {
    greeting: 'Hello, I\'m',
    name: '陶嘉晨',
    nameEn: 'TAO JIACHEN',
    title: '广告数字营销 AE · AI赋能创意执行',
    tags: [
      { label: '执行力', icon: 'lightning' },
      { label: '学习力', icon: 'book' },
      { label: '逻辑力', icon: 'brain' }
    ]
  },

  // ---- About Timeline ----
  about: {
    profile: {
      name: '陶嘉晨',
      nameEn: 'Tao Jiachen',
      birthday: '2001.05.20',
      mbti: 'ENFP',
      education: '湖南大众传媒职业技术学院',
      major: '播音与主持艺术',
      bio: '从综艺执行导演到广告数字营销AE，始终相信"执行力+数据思维"是核心竞争力。在湖南卫视参与4档综艺/晚会制作，统筹2400+物料，擅长用AI工具提效、用数据分析驱动决策。'
    },
    photos: [
      { src: 'https://placehold.co/300x300/1e293b/38BDF8?text=Photo+1', alt: '工作照' },
      { src: 'https://placehold.co/300x300/1e293b/34D399?text=Photo+2', alt: '生活照' },
      { src: 'https://placehold.co/300x300/1e293b/06B6D4?text=Photo+3', alt: '活动照' },
      { src: 'https://placehold.co/300x300/1e293b/A78BFA?text=Photo+4', alt: '旅行照' }
    ],
    stats: [
      { number: '4', label: '档卫视节目' },
      { number: '2400+', label: '件物料统筹' },
      { number: 'AI', label: '核心驱动力' }
    ],
    timeline: [
      {
        year: '2022.07 - 2023.05',
        role: '维也纳酒店 · 新媒体运营',
        desc: '负责酒店抖音+小红书双平台内容策划与账号运营。策划内容方向、撰写脚本、剪辑视频，定期分析账号数据优化策略，账号浏览量提升40%。',
        tags: ['内容策划', '视频剪辑', '数据分析']
      },
      {
        year: '2024.09 - 2024.11',
        role: '湖南卫视 · 第一届全国青少年三大球运动会开幕式 执行导演',
        desc: '负责物料统筹（2400+件）、舞台设计协调、信息搜集。从5个维度分析受众画像设计舞台节目，统筹8家供应商，整体参与度提高75%。',
        tags: ['物料统筹', '受众分析', '供应商管理']
      },
      {
        year: '2024.11 - 2025.01',
        role: '湖南卫视 · 创业开放麦 执行导演',
        desc: '统筹1500+广告物料植入（水羊/文和友/小芒），协调10家供应商完成舞美布景设计，负责整体成本核算，为资金管控提供100%数据支持。',
        tags: ['广告植入', '舞美设计', '成本管控']
      },
      {
        year: '2025.01 - 2025.03',
        role: '湖南卫视 · 何以湘逢 执行/内容导演',
        desc: '抓取嘉宾资料细节协助台本撰写，内容利用率40%。实地勘察15+拍摄场地，制定拍摄流程表减少60%时间消耗，拍摄效率提升20%。',
        tags: ['台本撰写', '流程优化', '分镜拍摄']
      },
      {
        year: '2025.03 - 2025.04',
        role: '湖南卫视 · 消失的余额 内容导演',
        desc: '筛选50份候选人资料最终确定1位素人嘉宾。实地踩点适配节目道具与广告融入，融合度高达70%。研究受众画像撰写12个特色桥段台本。',
        tags: ['嘉宾统筹', '广告融入', '台本创作'],
        active: true
      }
    ]
  },

  // ---- AI Projects ----
  projects: [
    {
      name: 'AI辅助物料统筹管理系统',
      category: 'automation',
      categoryLabel: 'AI 自动化工具',
      problem: '综艺节目物料种类多（宣传物料、道具、舞美元素）、供应商分散，传统Excel管理易遗漏、难追溯，2400+件物料的手工管理效率低下。',
      solution: '利用AI工具（ChatGPT + Python脚本）搭建物料清单自动化模板系统，实现物料分类、供应商匹配、成本核算的一键生成，并通过AI辅助优化采购清单与预算分配。',
      result: '物料管理效率提升显著，6类开支10项物料花销实现100%可追溯，资金管控与决策调整获得完整数据支持。',
      image: ''
    },
    {
      name: '数据驱动的受众画像分析与节目策划',
      category: 'data',
      categoryLabel: 'AI 数据分析',
      problem: '综艺节目策划缺乏数据支撑，传统依赖编导经验判断受众偏好，从5个国内资讯平台、20家体育媒体、30个微信公众号渠道搜集信息耗时巨大。',
      solution: '结合AI信息搜集与整合工具，建立多维度资料收集与结构化整理流程。从受众画像5个维度展开分析，将原始素材转化为可执行的节目设计方案。',
      result: '信息收集效率大幅提升，基于数据画像设计的舞台节目使整体参与度提高75%，观众反馈显著优于上一届。',
      image: ''
    },
    {
      name: 'AI辅助台本创作工作流',
      category: 'creative',
      categoryLabel: 'AI 创意/文案',
      problem: '综艺节目台本创作需要深入研究嘉宾资料与受众偏好，手工分析50份候选人资料并逐一匹配桥段创意，耗时长且创意维度有限。',
      solution: '建立"AI资料分析 → 关键亮点提取 → 嘉宾-桥段匹配"的创作SOP。利用AI快速抓取嘉宾资料中的关键细节，结合受众画像生成个性化台本框架。',
      result: '台本内容利用率达40%，12个特色桥段精准匹配嘉宾特点，6位嘉宾对台本掌握度显著提升。',
      image: ''
    },
    {
      name: '社交媒体内容数据化运营体系',
      category: 'data',
      categoryLabel: 'AI 数据分析',
      problem: '酒店双平台（抖音+小红书）运营缺乏系统化数据分析框架，每周手动分析5组数据难以形成有效的内容优化策略。',
      solution: '搭建"竞品分析→内容策划→数据回收→策略迭代"的运营闭环。利用AI辅助分析竞品数据与旅游攻略200+篇，输出结构化内容方向建议。',
      result: '浏览量整体提升40%，潜在用户转化率约20%，形成可复用的酒店新媒体运营方法论。',
      image: ''
    }
  ],

  // ---- Ad Cases ----
  cases: [
    {
      industry: '湖南卫视 · 综艺IP',
      role: '执行导演',
      strategy: '《创业开放麦》——素人创业挑战类真人秀。围绕"湘"系创业主题，打造素人脱口秀+天使投资的创新节目形式，融合水羊、文和友、小芒三大品牌商业植入。',
      execution: '统筹1500+广告物料插入品牌露出，协调10家供应商完成舞美布景设计（5次迭代），统筹50%场地内整体搭配细节打磨，完成6类开支10项物料成本核算。',
      result: '品牌方广告融入效果落地，物料融合度高达70%，为资金管控与决策调整提供了100%数据支持。',
      metrics: [
        { value: '1500+', label: '物料统筹' },
        { value: '10家', label: '供应商协调' },
        { value: '70%', label: '广告融入度' }
      ]
    },
    {
      industry: '湖南卫视 · 大型晚会',
      role: '执行导演',
      strategy: '《第一届全国青少年三大球运动会开幕式》——全国25个省96支球队参与的青少年体育盛会。从受众画像出发，设计兼具体育热血与青春活力的舞台节目。',
      execution: '从5个维度分析受众群体画像，设计3个用户画像节目。围绕晚会亮点设计2400+物料，统筹8家供应商进行15次样品测试与优化。从5个资讯平台30个渠道收集整理关键信息。',
      result: '95%物料符合质量要求，整体参与度提高75%，成功完成全球直播的大型开幕式。',
      metrics: [
        { value: '2400+', label: '物料设计' },
        { value: '96支', label: '参赛球队' },
        { value: '95%', label: '质量达标率' }
      ]
    },
    {
      industry: '湖南卫视 · 纪录片',
      role: '执行/内容导演',
      strategy: '《何以湘逢》——聚焦10位在湖南九大新兴领域创业的大学生典范纪录片。以第一视角探寻创业轨迹，解析湖南创业扶持政策与城市包容性。',
      execution: '抓取嘉宾资料细节协助台本撰写，内容利用率40%。实地勘察15+拍摄场地，分析场所距离数据优化拍摄流程，减少60%时间消耗。根据场地独特性制定分镜需求表。',
      result: '拍摄效率提升20%，节目内容丰富度与视觉层次感提高30%，3期纪录片高质量交付。',
      metrics: [
        { value: '20%', label: '效率提升' },
        { value: '40%', label: '内容利用率' },
        { value: '15+', label: '拍摄场地' }
      ]
    },
    {
      industry: '湖南卫视 · 样片制作',
      role: '内容导演',
      strategy: '《消失的余额》——围绕消费主题的创新综艺样片。从嘉宾筛选到台本创作，打造具有强互动性与社会话题性的节目形式。',
      execution: '多渠道筛选50份候选人资料，深度对接最终确定1位素人嘉宾。实地踩点适配节目道具与广告融入场景，研究受众画像撰写包含12个特色桥段的台本，确保6位嘉宾精准掌握内容。',
      result: '道具与广告场景融合度高达70%，台本内容精准传达，为样片成功录制提供坚实保障。',
      metrics: [
        { value: '50份', label: '候选人筛选' },
        { value: '70%', label: '广告融合度' },
        { value: '12个', label: '特色桥段' }
      ]
    },
    {
      industry: '酒店行业 · 新媒体运营',
      role: '新媒体运营',
      strategy: '维也纳酒店——结合酒店特色与当地旅游市场，策划抖音+小红书双平台内容方向，以视频内容突出酒店亮点，打造线上种草闭环。',
      execution: '分析周边10家竞品酒店与200+旅游攻略，策划5个内容方向。撰写5期抖音短视频脚本和10篇小红书图文内容。运用剪映/PR完成视频后期，定期分析账号数据调整方向。',
      result: '小红书总浏览量2000+，抖音总浏览量3000+，转换潜在用户约20%，浏览量提升40%。',
      metrics: [
        { value: '5000+', label: '总浏览量' },
        { value: '40%', label: '浏览量提升' },
        { value: '20%', label: '用户转化率' }
      ]
    }
  ],

  // ---- Thoughts ----
  thoughts: [
    {
      title: '从湖南广电到广告公司：内容人如何用"执行思维"重新定义AE',
      summary: '综艺节目和广告项目是完全不同的两种战场。综艺讲究"现场救火"的临场应变，广告要求"全流程把控"的系统思维。转型最大的挑战不是技能，而是思维方式的根本切换——把创作者思维转化为服务者思维。',
      tags: ['职业成长', '媒体', '广告'],
      date: '2025.04'
    },
    {
      title: '2400件物料背后：综艺执行中的"数据思维"',
      summary: '在统筹三大球开幕式2400+件物料的过程中，我发现物料管理本质上是项目管理——供应商协调、成本核算、质量把控，每一个环节都需要数据支撑。用AI辅助物料管理后，我重新理解了"执行力"的含义。',
      tags: ['项目管理', '数据思维', 'AI提效'],
      date: '2025.03'
    },
    {
      title: '台本创作的秘密：不靠灵感靠"资料结构化"',
      summary: '在何以湘逢项目中，我从嘉宾采访视频里抓取20处细节，其中15处成为关键内容。这让我意识到：好的创作不是天马行空的灵感，而是对原始素材的结构化提取与重组。',
      tags: ['内容创作', '方法论', '综艺'],
      date: '2025.02'
    },
    {
      title: '酒店新媒体运营实战：从0到5000浏览量的方法论复盘',
      summary: '用10家竞品分析和200+旅游攻略作为数据基础，策划5个内容方向，最终实现双平台5000+浏览量、40%增长率。这次经历让我真正理解了"数据驱动内容"的价值。',
      tags: ['新媒体运营', '数据分析', '实战复盘'],
      date: '2024.12'
    },
    {
      title: '更多思考，正在路上...',
      summary: '持续记录对综艺制作、广告营销、AI工具应用的独立思考。保持学习，保持输出，保持对行业的好奇心。',
      tags: ['更多', '敬请期待'],
      date: 'Coming Soon'
    }
  ],

  // ---- Skills ----
  skills: {
    ai: {
      title: 'AI 工具能力',
      iconType: 'ai',
      items: [
        { name: 'ChatGPT / Claude 应用', level: 88 },
        { name: 'AI辅助文案创作', level: 85 },
        { name: 'AI数据分析整合', level: 80 },
        { name: 'Python + 自动化脚本', level: 72 },
        { name: 'AI Prompt Engineering', level: 83 }
      ]
    },
    marketing: {
      title: '营销专业能力',
      iconType: 'marketing',
      items: [
        { name: '沟通谈判 / 商务对接', level: 90 },
        { name: '项目全流程执行', level: 92 },
        { name: '物料统筹 / 供应商管理', level: 88 },
        { name: '内容策划 / 脚本撰写', level: 85 },
        { name: '台本创作 / 节目策划', level: 82 }
      ]
    },
    data: {
      title: '数据分析能力',
      iconType: 'data',
      items: [
        { name: '平台数据指标分析', level: 85 },
        { name: '受众画像分析', level: 82 },
        { name: '成本核算 / 预算管理', level: 88 },
        { name: '竞品分析研究', level: 80 },
        { name: '视频剪辑 (剪映/PR)', level: 78 }
      ]
    }
  },

  // ---- Contact ----
  contact: {
    message: '无论是项目合作、行业交流还是简单的打个招呼，都欢迎联系我。',
    links: [
      { label: 'Phone', icon: 'phone', value: '173-7437-2331' },
      { label: 'WeChat', icon: 'wechat', value: '17374372331' },
      { label: 'Email', icon: 'email', value: 'tjc20349839910@163.com' }
    ]
  }
};

// ============================================
// SVG ICONS
// ============================================
const icons = {
  lightning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  wechat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
  marketing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>',
  data: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  cake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 1 4 1 2.5-1 4-1 2.5 1 4 1 2.5-1 4-1"/><path d="M12 4a2 2 0 1 1 4 0c0 1.1-2 3-2 3s-2-1.9-2-3Z"/><path d="M17.5 11c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2Z"/><path d="M6.5 11c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2Z"/></svg>',
  mind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>',
  graduation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>'
};

// ============================================
// 1. NAVIGATION — Scroll & Mobile Toggle
// ============================================
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Active section highlight on scroll
  const observerOptions = {
    rootMargin: '-20% 0px -70% 0px'
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        allNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));
}

// ============================================
// 2. SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => revealObserver.observe(el));
}

// ============================================
// 3. RENDER — About Stats & Timeline
// ============================================
function renderAbout() {
  // Profile Info Card
  const profileContainer = document.getElementById('aboutProfile');
  if (profileContainer) {
    const p = siteConfig.about.profile;
    profileContainer.innerHTML = `
      <div class="about-profile-grid">
        <div class="about-profile-item">
          <span class="about-profile-icon">${icons.sparkles}</span>
          <div class="about-profile-info">
            <span class="about-profile-label">姓名</span>
            <span class="about-profile-value">${p.name}</span>
          </div>
        </div>
        <div class="about-profile-item">
          <span class="about-profile-icon">${icons.cake}</span>
          <div class="about-profile-info">
            <span class="about-profile-label">生日</span>
            <span class="about-profile-value">${p.birthday}</span>
          </div>
        </div>
        <div class="about-profile-item">
          <span class="about-profile-icon">${icons.mind}</span>
          <div class="about-profile-info">
            <span class="about-profile-label">MBTI</span>
            <span class="about-profile-value">${p.mbti}</span>
          </div>
        </div>
        <div class="about-profile-item">
          <span class="about-profile-icon">${icons.graduation}</span>
          <div class="about-profile-info">
            <span class="about-profile-label">学历</span>
            <span class="about-profile-value">${p.education}</span>
          </div>
        </div>
        <div class="about-profile-item">
          <span class="about-profile-icon">${icons.book}</span>
          <div class="about-profile-info">
            <span class="about-profile-label">专业</span>
            <span class="about-profile-value">${p.major}</span>
          </div>
        </div>
      </div>
      <div class="about-bio">
        <p>${p.bio}</p>
      </div>
    `;
  }

  // Photo Gallery
  const galleryContainer = document.getElementById('aboutGallery');
  if (galleryContainer && siteConfig.about.photos) {
    galleryContainer.innerHTML = `
      <h4 class="about-gallery-title">My Moments</h4>
      <div class="about-gallery-grid">
        ${siteConfig.about.photos.map(photo => `
          <div class="about-gallery-item">
            <img src="${photo.src}" alt="${photo.alt}" loading="lazy">
          </div>
        `).join('')}
      </div>
    `;
  }

  // Stats
  const statsContainer = document.getElementById('aboutStats');
  if (statsContainer) {
    statsContainer.innerHTML = siteConfig.about.stats.map(s => `
      <div class="about-stat">
        <span class="about-stat-number">${s.number}</span>
        <span class="about-stat-label">${s.label}</span>
      </div>
    `).join('');
  }

  // Timeline
  const timelineContainer = document.getElementById('aboutTimeline');
  if (timelineContainer) {
    timelineContainer.innerHTML = siteConfig.about.timeline.map(t => `
      <div class="timeline-item reveal">
        <div class="timeline-marker${t.active ? ' timeline-marker--active' : ''}"></div>
        <div class="timeline-content">
          <span class="timeline-year">${t.year}</span>
          <h3 class="timeline-role">${t.role}</h3>
          <p class="timeline-desc">${t.desc}</p>
          ${t.tags.map(tag => `<span class="timeline-tag">${tag}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }
}

// ============================================
// 4. RENDER — Project Cards
// ============================================
function renderProjects() {
  const grid = document.getElementById('projectGrid');
  const filters = document.querySelectorAll('.project-filter');
  let currentFilter = 'all';

  function createCard(project, index) {
    return `
      <div class="project-card reveal" data-category="${project.category}" style="transition-delay: ${index * 0.1}s">
        <span class="project-card-tag" data-category="${project.category}">${project.categoryLabel}</span>
        <h3 class="project-card-name">${project.name}</h3>
        <div class="project-card-section">
          <p class="project-card-label">Background</p>
          <p class="project-card-text">${project.problem}</p>
        </div>
        <div class="project-card-section">
          <p class="project-card-label">Solution</p>
          <p class="project-card-text">${project.solution}</p>
        </div>
        <div class="project-card-result">
          <span class="project-card-result-icon">${icons.check}</span>
          <span class="project-card-result-text">${project.result}</span>
        </div>
      </div>
    `;
  }

  function render(filter) {
    const filtered = filter === 'all'
      ? siteConfig.projects
      : siteConfig.projects.filter(p => p.category === filter);
    grid.innerHTML = filtered.map((p, i) => createCard(p, i)).join('');
    // Re-init reveal for new cards
    setTimeout(() => initScrollReveal(), 50);
  }

  // Initial render
  render('all');

  // Filter clicks
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      render(currentFilter);
    });
  });
}

// ============================================
// 5. RENDER — Ad Cases
// ============================================
function renderCases() {
  const list = document.getElementById('casesList');

  list.innerHTML = siteConfig.cases.map((c, i) => `
    <div class="case-card reveal" style="transition-delay: ${i * 0.15}s">
      <div class="case-card-header">
        <span class="case-card-industry">${c.industry}</span>
        <span class="case-card-role">我的角色：<strong>${c.role}</strong></span>
      </div>
      <div class="case-card-body">
        <div class="case-card-block">
          <h4 class="case-card-block-title">Strategy</h4>
          <p>${c.strategy}</p>
        </div>
        <div class="case-card-block">
          <h4 class="case-card-block-title">Execution</h4>
          <p>${c.execution}</p>
        </div>
        <div class="case-card-block">
          <h4 class="case-card-block-title">Result</h4>
          <p>${c.result}</p>
        </div>
      </div>
      <div class="case-metrics">
        ${c.metrics.map(m => `
          <div class="case-metric">
            <span class="case-metric-value">${m.value}</span>
            <span class="case-metric-label">${m.label}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// ============================================
// 6. RENDER — Thoughts
// ============================================
function renderThoughts() {
  const grid = document.getElementById('thoughtsGrid');

  grid.innerHTML = siteConfig.thoughts.map((t, i) => `
    <div class="thought-card reveal" style="transition-delay: ${i * 0.1}s">
      <span class="thought-card-date">${t.date}</span>
      <h3 class="thought-card-title">${t.title}</h3>
      <p class="thought-card-summary">${t.summary}</p>
      <div class="thought-card-tags">
        ${t.tags.map(tag => `<span class="thought-card-tag">${tag}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// ============================================
// 7. RENDER — Skills
// ============================================
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  const categories = ['ai', 'marketing', 'data'];

  grid.innerHTML = categories.map((key, i) => {
    const cat = siteConfig.skills[key];
    return `
      <div class="skill-category reveal" style="transition-delay: ${i * 0.15}s">
        <div class="skill-category-icon ${cat.iconType}">
          ${icons[cat.iconType]}
        </div>
        <h3 class="skill-category-title">${cat.title}</h3>
        ${cat.items.map(skill => `
          <div class="skill-item">
            <div class="skill-item-header">
              <span class="skill-item-name">${skill.name}</span>
              <span class="skill-item-level">${skill.level}%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-bar-fill ${cat.iconType}" data-level="${skill.level}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }).join('');

  // Animate skill bars on scroll
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.skill-bar-fill');
        bars.forEach(bar => {
          const level = bar.dataset.level;
          setTimeout(() => {
            bar.style.width = level + '%';
          }, 200);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-category').forEach(cat => {
    skillObserver.observe(cat);
  });
}

// ============================================
// 8. RENDER — Contact Links
// ============================================
function renderContact() {
  const container = document.getElementById('contactLinks');

  container.innerHTML = siteConfig.contact.links.map(link => `
    <a href="#" class="contact-link" onclick="event.preventDefault()">
      <span class="contact-link-icon">${icons[link.icon]}</span>
      ${link.label}
    </a>
  `).join('');
}

// ============================================
// 9. MOUSE GLOW EFFECT — Track cursor on cards
// ============================================
function initMouseGlow() {
  const cards = document.querySelectorAll('.project-card, .case-card, .thought-card, .skill-category');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    });
  });
}

// ============================================
// 10. INIT — Boot everything up
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderAbout();
  renderProjects();
  renderCases();
  renderThoughts();
  renderSkills();
  renderContact();
  // Scroll reveal must run after dynamic content is rendered
  setTimeout(() => {
    initScrollReveal();
    initMouseGlow();
  }, 100);
});
