// Illustrative annual total returns (%) for Equities (US Large Cap proxy) and Bonds (US Agg proxy)
// Used for interactive 60/40 Asset Allocation backtest demonstration.

export interface AnnualReturnPoint {
  year: number;
  equity: number;
  bond: number;
  regime: string;
}

export const ALLOCATION_SERIES: AnnualReturnPoint[] = [
  { year: 2015, equity: 1.4, bond: 0.6, regime: 'Flat / Rate Lift-off' },
  { year: 2016, equity: 12.0, bond: 2.6, regime: 'Reflation' },
  { year: 2017, equity: 21.8, bond: 3.5, regime: 'Low-Vol Expansion' },
  { year: 2018, equity: -4.4, bond: 0.0, regime: 'QT Drawdown' },
  { year: 2019, equity: 31.5, bond: 8.7, regime: 'Fed Pivot Rally' },
  { year: 2020, equity: 18.4, bond: 7.5, regime: 'COVID Shock & Recovery' },
  { year: 2021, equity: 28.7, bond: -1.5, regime: 'Post-COVID Boom' },
  { year: 2022, equity: -18.1, bond: -13.0, regime: 'Inflation / Dual Selloff' },
  { year: 2023, equity: 26.3, bond: 5.5, regime: 'AI & Disinflation' },
  { year: 2024, equity: 25.0, bond: 1.3, regime: 'Soft Landing' },
  { year: 2025, equity: 14.2, bond: 4.8, regime: 'Normalized Rates' }
];
