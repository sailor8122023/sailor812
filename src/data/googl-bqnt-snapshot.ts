// Static single-company snapshot for Alphabet Inc. (GOOGL US Equity)
// Replace these numbers with your exact BQNT export JSON whenever ready.

export const GOOGL_SNAPSHOT = {
  ticker: 'GOOGL US Equity',
  company: 'Alphabet Inc.',
  asOfDate: 'BQNT Static Snapshot',
  spotPrice: 186.4,
  currency: 'USD',
  marketCapB: 2290,
  forwardPE: 21.4,
  evEbitda: 14.8,
  fcfYieldPct: 3.4,
  baseFcfB: 78.5,
  sharesOutB: 12.28,
  netCashB: 82.0,
  scenarios: {
    bear: { labelZh: '保守情景 (Bear)', labelEn: 'Bear Case', wacc: 10.2, growth: 2.5, fcfCagr: 8.0 },
    base: { labelZh: '基准情景 (Base)', labelEn: 'Base Case', wacc: 9.0, growth: 3.5, fcfCagr: 12.5 },
    bull: { labelZh: '乐观情景 (Bull)', labelEn: 'Bull Case', wacc: 8.2, growth: 4.2, fcfCagr: 16.0 }
  },
  peers: [
    { ticker: 'GOOGL', name: 'Alphabet', pe: 21.4, evEbitda: 14.8, revGrowth: 13.8, opMargin: 32.1, highlight: true },
    { ticker: 'MSFT', name: 'Microsoft', pe: 31.2, evEbitda: 22.1, revGrowth: 15.2, opMargin: 44.6, highlight: false },
    { ticker: 'META', name: 'Meta Platforms', pe: 24.6, evEbitda: 15.9, revGrowth: 19.4, opMargin: 41.2, highlight: false },
    { ticker: 'AMZN', name: 'Amazon', pe: 34.5, evEbitda: 16.7, revGrowth: 11.4, opMargin: 10.8, highlight: false },
    { ticker: 'AAPL', name: 'Apple', pe: 30.8, evEbitda: 23.4, revGrowth: 6.1, opMargin: 31.5, highlight: false }
  ],
  priceSeries: [
    { d: 'M-11', p: 154.2 },
    { d: 'M-10', p: 162.8 },
    { d: 'M-09', p: 171.5 },
    { d: 'M-08', p: 166.9 },
    { d: 'M-07', p: 178.4 },
    { d: 'M-06', p: 189.2 },
    { d: 'M-05', p: 172.0 },
    { d: 'M-04', p: 164.5 },
    { d: 'M-03', p: 174.8 },
    { d: 'M-02', p: 181.6 },
    { d: 'M-01', p: 192.3 },
    { d: 'Now', p: 186.4 }
  ],
  levels: [
    { id: 'R3', type: 'resistance', price: 204.0, labelZh: '强压力位 R3 (历史延伸位)', labelEn: 'Major Resistance R3 (Extension)' },
    { id: 'R2', type: 'resistance', price: 196.5, labelZh: '压力位 R2 (前高密集成交区)', labelEn: 'Resistance R2 (Prior High Supply)' },
    { id: 'R1', type: 'resistance', price: 191.2, labelZh: '短线压力位 R1', labelEn: 'Near Resistance R1' },
    { id: 'PIVOT', type: 'pivot', price: 184.5, labelZh: '多空枢轴线 Pivot', labelEn: 'Central Pivot Point' },
    { id: 'S1', type: 'support', price: 178.0, labelZh: '短线支撑位 S1 (50日均线附近)', labelEn: 'Near Support S1 (Near 50D MA)' },
    { id: 'S2', type: 'support', price: 170.5, labelZh: '强支撑位 S2 (筹码密集区)', labelEn: 'Key Support S2 (Volume Shelf)' },
    { id: 'S3', type: 'support', price: 161.0, labelZh: '趋势防守位 S3 (200日均线)', labelEn: 'Trend Support S3 (200D MA)' }
  ]
};
