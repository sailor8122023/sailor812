export type Lang = 'zh' | 'en';

export const SITE_META = {
  owner: 'Yang Wang',
  roleEn: 'Bloomberg Market Specialist',
  roleZh: 'Bloomberg Market Specialist · 彭博市场专家',
  email: 'ywang2242@bloomberg.net',
  linkedin: 'https://www.linkedin.com/in/yang-wang-70265927/',
  github: 'https://github.com'
};

export const UI_TEXT = {
  zh: {
    siteTitle: 'Yang Wang — Bloomberg Market Specialist',
    siteDescription: 'Yang Wang 的个人工作成果与量化研究展示站：BQNT 交互式分析 Demo、独立 HTML 研究报告与 AI/市场方法论笔记。',
    nav: {
      home: '首页',
      demos: '项目 Demo',
      reports: 'HTML 报告',
      articles: '研究笔记',
      about: '关于与联系',
      search: '搜索'
    },
    hero: {
      badge: 'Bloomberg Market Specialist · 个人成果与研究站',
      title: '用交互式数据与工程化方法，呈现市场研究与量化实践',
      subtitle: '这里汇集了我的代表性工作成果展示：包含基于单家公司静态快照构建的 BQNT 估值与支撑压力位交互 Demo、60/40 资产配置回测实验室、独立 HTML 交互研报，以及 ASKB 训练与实践笔记。',
      ctaDemos: '浏览交互项目 Demo',
      ctaReports: '查看 HTML 交互报告'
    },
    sections: {
      featuredDemos: '精选交互项目 Demo',
      featuredDemosDesc: '使用单公司脱敏/公开快照数据在浏览器端实时交互，无需后端，手机微信也可流畅体验。',
      latestReports: '独立 HTML 交互报告',
      latestReportsDesc: '原生 HTML 呈现动态图表与结构化结论，点击直接全屏阅读，告别僵硬的 PDF/Word。',
      latestArticles: 'Markdown 研究笔记与沉淀',
      latestArticlesDesc: '模型训练复盘、工具实践与市场分析方法论。',
      viewAll: '查看全部 →'
    },
    uuid: {
      title: '访客身份登记',
      subtitle: '欢迎访问 Yang Wang 的个人成果展示站。请输入你的专属访客编号（UUID 或任意代号）即可进入浏览，无需密码。',
      placeholder: '输入 UUID 或你的称呼（任意字符皆可）',
      submit: '进入展示站',
      hint: '输入一次后将保存在当前浏览器中，无需重复输入。',
      currentId: '当前访客 ID',
      switchId: '切换'
    },
    search: {
      placeholder: '搜索项目 Demo、HTML 报告或 Markdown 笔记...',
      empty: '输入关键词开始搜索（构建后由 Pagefind 提供全站秒级索引）。',
      close: '关闭'
    },
    footer: {
      disclaimer: '免责声明：本站所有展示数据均为单公司静态快照或示例数据，仅用于量化方法、工具能力与交互效果演示，不代表雇主立场，亦不构成任何投资建议。',
      rights: '© 2026 Yang Wang · Bloomberg Market Specialist'
    }
  },
  en: {
    siteTitle: 'Yang Wang — Bloomberg Market Specialist',
    siteDescription: 'Personal showcase of Yang Wang (Bloomberg Market Specialist): interactive BQNT project demos, standalone HTML research reports, and market/AI notes.',
    nav: {
      home: 'Home',
      demos: 'Demos',
      reports: 'Reports',
      articles: 'Notes',
      about: 'About',
      search: 'Search'
    },
    hero: {
      badge: 'Bloomberg Market Specialist · Portfolio & Research Hub',
      title: 'Interactive Market Analytics, BQNT Prototypes & Research Notes',
      subtitle: 'A curated showcase of work-related deliverables: single-company interactive BQNT valuation and support/resistance demos, a 60/40 asset allocation lab, standalone HTML reports, and ASKB training notes.',
      ctaDemos: 'Explore Interactive Demos',
      ctaReports: 'Open HTML Reports'
    },
    sections: {
      featuredDemos: 'Interactive Project Demos',
      featuredDemosDesc: 'Powered by static single-company snapshots for instant browser interaction—no backend required, mobile & WeChat ready.',
      latestReports: 'Standalone HTML Reports',
      latestReportsDesc: 'Rich interactive HTML deliverables instead of static PDFs. Opens full-screen with smooth mobile scrolling.',
      latestArticles: 'Markdown Notes & Write-ups',
      latestArticlesDesc: 'Training logs, workflow write-ups, and market methodology notes.',
      viewAll: 'View all →'
    },
    uuid: {
      title: 'Visitor Check-In',
      subtitle: 'Welcome to Yang Wang’s portfolio. Enter your visitor UUID or any identifier to continue—no password required.',
      placeholder: 'Enter UUID or any identifier...',
      submit: 'Enter Site',
      hint: 'Saved locally in your browser so you won’t be prompted again.',
      currentId: 'Visitor ID',
      switchId: 'Switch'
    },
    search: {
      placeholder: 'Search demos, HTML reports, or Markdown notes...',
      empty: 'Type keywords to search across all static pages (powered by Pagefind).',
      close: 'Close'
    },
    footer: {
      disclaimer: 'Disclaimer: All datasets shown are static single-company snapshots or illustrative samples for methodology and interactive UI demonstration only. Views are personal and do not constitute investment advice.',
      rights: '© 2026 Yang Wang · Bloomberg Market Specialist'
    }
  }
} as const;

export function getSwitchLangPath(pathname: string, targetLang: Lang): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (clean.startsWith('/zh/')) return clean.replace(/^\/zh\//, `/${targetLang}/`);
  if (clean.startsWith('/en/')) return clean.replace(/^\/en\//, `/${targetLang}/`);
  if (clean === '/zh' || clean === '/en' || clean === '/') return `/${targetLang}/`;
  return `/${targetLang}${clean}`;
}
