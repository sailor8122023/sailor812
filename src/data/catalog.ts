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
    id: 'googl-bqnt-report',
    href: '/reports/googl-bqnt-report.html',
    date: '2026-12',
    tags: ['HTML Report', 'BQNT', 'GOOGL', 'Valuation'],
    format: 'Interactive HTML',
    zh: {
      title: 'Alphabet (GOOGL) 估值与支撑压力位综合研究报告（BQNT 快照版）',
      summary: '独立交互式 HTML 最终报告，手机微信端直接全屏流畅阅读，内含估值区间结论、同业对比表与关键点位图谱。'
    },
    en: {
      title: 'Alphabet (GOOGL) Valuation & Technical Levels Report (BQNT Snapshot)',
      summary: 'Standalone interactive HTML research deliverable optimized for mobile & WeChat reading—featuring valuation bands, peer comps, and technical zones.'
    }
  }
];
