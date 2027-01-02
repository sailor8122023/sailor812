export interface DemoItem {
  id: string;
  href: string;
  date: string;
  tags: string[];
  company: string;
  zh: {
    title: string;
    subtitle: string;
    badge: string;
  };
  en: {
    title: string;
    subtitle: string;
    badge: string;
  };
}

export interface ReportItem {
  id: string;
  href: string;
  date: string;
  tags: string[];
  format: string;
  zh: {
    title: string;
    summary: string;
  };
  en: {
    title: string;
    summary: string;
  };
}

export const DEMOS: DemoItem[] = [
  {
    id: 'googl-us-ta',
    href: '/reports/googl-us-ta.html',
    date: 'Data as of 2026-12-01',
    tags: ['Bloomberg BQNT', 'BQL', 'GOOGL', 'Support & Resistance', 'Options IV'],
    company: 'Alphabet Inc. (GOOGL US)',
    zh: {
      title: 'Alphabet (GOOGL) 支撑压力位、形态信号与期权隐含波动交互面板',
      subtitle: '【Bloomberg BQNT 出品 · 数据截至 2026-12-01】基于 Bloomberg BQNT（BQuant）与 BQL 开发：包含 252 日 K 线逐日回放、37 个支撑/压力区域打分、25 条零未来函数形态信号、RSI/MACD 背离及 4 期限 ±1σ/±2σ 期权隐含波动区间。',
      badge: 'Bloomberg BQNT'
    },
    en: {
      title: 'Alphabet (GOOGL) S/R Zones, Pattern Signals & Options Implied Move',
      subtitle: '[Built on Bloomberg BQNT · Data as of 2026-12-01] Developed on Bloomberg BQuant (BQNT) with BQL: 252-bar replay, 37 scored S/R zones, 25 zero-lookahead signals, RSI/MACD divergences, and 4-tenor ±1σ/±2σ options ranges.',
      badge: 'Bloomberg BQNT'
    }
  },
  {
    id: 'googl-valuation',
    href: '/reports/googl-valuation.html',
    date: 'Data as of 2026-11-13',
    tags: ['Bloomberg BQNT', 'BQL', 'GOOGL', 'Valuation', 'EPS × P/E'],
    company: 'Alphabet Inc. (GOOGL US)',
    zh: {
      title: 'Alphabet (GOOGL) 远期估值区间交互模型（Forward EPS × P/E Band）',
      subtitle: '【Bloomberg BQNT 出品 · 数据截至 2026-11-13】基于 Bloomberg BQNT 与 BQL 调整后一致预期构建：支持 1Y/3Y/5Y 远期 P/E 窗口切换、手动调节估值带实时重算 FY2026/FY2027 3×3 目标价矩阵，含 261 周历史 P/E 曲线与审计提示。',
      badge: 'Bloomberg BQNT'
    },
    en: {
      title: 'Alphabet (GOOGL) Forward Valuation Range (EPS × P/E Band)',
      subtitle: '[Built on Bloomberg BQNT · Data as of 2026-11-13] Built on Bloomberg BQuant with BQL adjusted consensus EPS: 1Y/3Y/5Y P/E lookbacks, live-editable P/E bands for FY2026/FY2027 3×3 matrices, 261-week forward P/E chart, and reliability checks.',
      badge: 'Bloomberg BQNT'
    }
  }
];

export const REPORTS: ReportItem[] = [
  {
    id: 'ai-credit-off-bs-research',
    href: '/reports/ai-credit-off-bs-research.html',
    date: 'Data as of 2026-12-29',
    tags: ['AI Credit', 'Bloomberg BQNT', 'BQL', 'SPV Basis', 'CDS', 'Hyperscalers'],
    format: 'Bloomberg BQNT · Interactive Research',
    zh: {
      title: 'AI 算力信用与表外数据中心融资深度研究：Hyperscalers 表内 CDS vs. 9 笔表外 SPV 债与结构溢价复盘',
      summary: '【Bloomberg BQNT (BQL_LIVE) 实盘研究 · 数据截至 2026-12-29】覆盖 5 家 Hyperscalers + CoreWeave 基准锚、9 笔表外 SPV 债 ($69.92B)、5 笔 CoreWeave 直融债 ($10.04B) 与 3 笔 Oracle 私募银团贷 ($65.40B)；揭示 Google 组 +267 bps 完工背书裂差、CoreWeave -537~-651 bps 深度负基差及 Meta RVG 分层定价，支持租户联动筛选与四方关系穿透。'
    },
    en: {
      title: 'AI Compute Credit & Off-Balance-Sheet Data Center Financing: Hyperscaler CDS vs. SPV Basis Study',
      summary: '[Bloomberg BQNT BQL_LIVE · Data as of 2026-12-29] Tracks 5 Hyperscalers + CoreWeave anchors, 9 off-BS SPV bonds ($69.92B), 5 CoreWeave straight bonds ($10.04B), and 3 Oracle private syndicated loans ($65.40B)—featuring interactive tenant filters, sortable spreads, and 4-party credit-support drilldowns.'
    }
  },
  {
    id: 'googl-spacex-anthropic-research',
    href: '/reports/googl-spacex-anthropic-research.html',
    date: 'Data as of 2026-12-24',
    tags: ['GOOGL', 'SpaceX', 'Anthropic', 'SOTP', 'BLPAPI', 'ASKB'],
    format: 'Interactive Research HTML',
    zh: {
      title: 'Alphabet (GOOGL) 投资 SpaceX 与 Anthropic 深度复盘：含与不含投资 EPS 拆解、SOTP 核心 P/E 与历史估值分位',
      summary: '【SEC 13F/424B4 + Bloomberg BLPAPI & ASKB 闭环核验 · 数据截至 2026-12-24】实名核验 5.55 亿股 SpaceX ($86.12B) 与 17.75 亿股 Anthropic ($278.76B)，拆解 FY26/FY27 含与不含投资 EPS、内置交互式 SOTP 估值试算器、10 年历史 P/E 分位及 Mag 7 横评。'
    },
    en: {
      title: 'Alphabet (GOOGL) SpaceX & Anthropic Deep Dive: Incl./Excl. EPS, SOTP Core P/E & 10Y Valuation Percentile',
      summary: '[SEC 13F/424B4 + Bloomberg BLPAPI & ASKB · Data as of 2026-12-24] Verifies 555.0M SpaceX ($86.12B) & 1.775B Anthropic ($278.76B) stakes, decomposes FY26/FY27 EPS distortions, includes an interactive SOTP Core P/E calculator, 10Y P/E percentiles, and Mag 7 peer comps.'
    }
  },
  {
    id: 'fed-rate-cycles-1990-2026',
    href: '/reports/fed-rate-cycles-1990-2026.html',
    date: 'Data as of 2026-12-04',
    tags: ['US Macro', 'FOMC', 'Cross-Asset', 'ASKB', 'HTML Report'],
    format: 'Interactive Research HTML',
    zh: {
      title: '1990年代至今美联储15阶段加降息周期全复盘：本土传导链条、大类资产轮动与全球政策博弈',
      summary: '基于 Bloomberg ASKB (US Macro) 与 FOMC/FRED 官方档案的37年全周期实证：含15阶段 FOMC 日级筛选矩阵、22窗口六大类资产量化实证、全球五大经济体溢出与2026年底沃什重启加息定格。'
    },
    en: {
      title: 'Fed Rate Cycles Since 1990 (15 Phases): US Transmission, Cross-Asset Rotation & Global Spillovers',
      summary: '37-year empirical review built on Bloomberg ASKB (US Macro) and FOMC/FRED archives—featuring interactive 15-phase FOMC filters, 22-window cross-asset returns, and late-2026 global policy divergence.'
    }
  },
  {
    id: 'santa-claus-rally-20y',
    href: '/reports/santa-claus-rally-20y.html',
    date: 'Data as of 2026-12-16',
    tags: ['US Equities', 'Seasonality', 'BLPAPI', 'Sector ETFs', 'Visual Report'],
    format: 'Bloomberg BLPAPI · Visual Report',
    zh: {
      title: '美股圣诞行情 20 年实证统计图谱（2006–2025 + 2026 实时定位）',
      summary: '【Bloomberg BLPAPI 实证 · 数据截至 2026-12-16】覆盖过去 20 个完整广义圣诞窗口（12 月 15 日至次年 1 月第 2 交易日），内含 6 张高分辨率多维度统计图：年度收益分布、窗口内日度路径、波动率与量能不对称、11 个 GICS 行业 ETF 动量轮动热力图及 2026 实时切片。'
    },
    en: {
      title: 'U.S. Equity Santa Claus Rally: 20-Year Empirical Visual Report (2006–2025 + 2026 Live)',
      summary: '[Bloomberg BLPAPI Study · Data as of 2026-12-16] 20-year empirical study of the Broad Santa Window (Dec 15 to Jan T+2) with 6 high-resolution multi-panel charts covering yearly returns, intra-window paths, vol/volume asymmetry, 11 GICS Sector ETF momentum heatmaps, and 2026 live positioning.'
    }
  }
];
