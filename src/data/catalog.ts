export interface DemoItem {
  id: string;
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
    id: 'googl-bqnt',
    date: '2026-12',
    tags: ['BQNT', 'Valuation', 'Support & Resistance', 'GOOGL'],
    company: 'Alphabet Inc. (GOOGL US)',
    zh: {
      title: 'Alphabet (GOOGL) 估值与支撑压力位交互看板（BQNT 版）',
      subtitle: '单公司静态快照演示：包含 DCF 敏感性/同业倍数估值与技术面关键支撑压力位可视化，支持实时参数调节。',
      badge: 'BQNT 成果展示'
    },
    en: {
      title: 'Alphabet (GOOGL) Valuation & Support/Resistance (BQNT)',
      subtitle: 'Single-company static snapshot: interactive DCF/multiples valuation and key technical support & resistance bands.',
      badge: 'BQNT Showcase'
    }
  },
  {
    id: 'allocation-60-40',
    date: '2026-12',
    tags: ['Asset Allocation', '60/40', 'Backtest', 'Portfolio'],
    company: 'Multi-Asset Benchmark',
    zh: {
      title: '60/40 资产配置实验室 · 动态权重与再平衡回测',
      subtitle: '实时拖动股债比例与切换再平衡频率，直观对比组合累计净值、年化收益、波动率、夏普比率与最大回撤。',
      badge: '组合配置 Demo'
    },
    en: {
      title: '60/40 Asset Allocation Lab · Weight & Rebalancing Simulator',
      subtitle: 'Adjust equity/bond weights and rebalancing cadence in real time to compare cumulative growth, Sharpe ratio, and drawdown.',
      badge: 'Portfolio Lab'
    }
  }
];

export const REPORTS: ReportItem[] = [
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
    date: '2026-12',
    tags: ['US Macro', 'FOMC', 'Cross-Asset', 'ASKB', 'HTML Report'],
    format: 'Interactive HTML',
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
    id: 'googl-us-ta',
    href: '/reports/googl-us-ta.html',
    date: 'Data as of 2026-12-01',
    tags: ['Bloomberg BQNT', 'BQL', 'GOOGL', 'Support & Resistance', 'Options IV'],
    format: 'Bloomberg BQNT · Interactive HTML',
    zh: {
      title: 'Alphabet (GOOGL) 支撑压力位、形态信号与期权隐含波动交互面板（Bloomberg BQNT 项目）',
      summary: '【Bloomberg BQNT 出品 · 数据截至 2026-12-01】基于 Bloomberg BQNT（BQuant）与 BQL 开发的个股技术面分析工具，以 GOOGL 实盘快照展示：包含 252 日 K 线逐日回放、37 个支撑/压力区域打分、25 条零未来函数形态信号、RSI/MACD 背离，以及 4 期限期权 ±1σ/±2σ 隐含波动区间。'
    },
    en: {
      title: 'Alphabet (GOOGL) S/R Zones, Pattern Signals & Options Implied Move (Built on Bloomberg BQNT)',
      summary: '[Built on Bloomberg BQNT · Data as of 2026-12-01] Developed on Bloomberg BQuant (BQNT) with BQL data, showcased via a static GOOGL snapshot: 252-bar daily/weekly replay, 37 scored S/R zones, 25 zero-lookahead signals, RSI/MACD divergences, and 4-tenor ±1σ/±2σ options implied ranges.'
    }
  },
  {
    id: 'googl-valuation',
    href: '/reports/googl-valuation.html',
    date: 'Data as of 2026-11-13',
    tags: ['Bloomberg BQNT', 'BQL', 'GOOGL', 'Valuation', 'EPS × P/E'],
    format: 'Bloomberg BQNT · Interactive HTML',
    zh: {
      title: 'Alphabet (GOOGL) 远期估值区间交互模型（Forward EPS × P/E Band · Bloomberg BQNT 项目）',
      summary: '【Bloomberg BQNT 出品 · 数据截至 2026-11-13】基于 Bloomberg BQNT（BQuant）与 BQL 调整后一致预期（is_comp_eps_adjusted）构建，以 GOOGL 实盘快照演示：支持 1Y/3Y/5Y 远期 P/E 窗口切换、手动调节估值带实时重算 FY2026/FY2027 3×3 目标价矩阵，含 261 周历史 P/E 曲线、一致预期修正与可靠性审计提示。'
    },
    en: {
      title: 'Alphabet (GOOGL) Forward Valuation Range (EPS × P/E Band · Built on Bloomberg BQNT)',
      summary: '[Built on Bloomberg BQNT · Data as of 2026-11-13] Built on Bloomberg BQuant (BQNT) with BQL adjusted consensus EPS (is_comp_eps_adjusted). Interactive GOOGL snapshot with 1Y/3Y/5Y P/E lookback toggles, live-editable P/E bands for FY2026/FY2027 3×3 scenario matrices, 261-week forward P/E history, revisions, and reliability flags.'
    }
  }
];
