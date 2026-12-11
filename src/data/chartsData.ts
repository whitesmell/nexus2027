export const AI_CAPEX_DATA = [
  { year: "2025", ubs: 0.72, invesco: 0.65, gsNominal: 0.85, label: "2025" },
  { year: "2026E", ubs: 1.0, invesco: 0.92, gsNominal: 1.1, label: "2026E" },
  { year: "2027F", ubs: 1.4, invesco: 1.4, gsNominal: 1.8, label: "2027F" },
  { year: "2028F", ubs: 1.5, invesco: 1.55, gsNominal: 2.0, label: "2028F" },
];

export const DATA_CENTER_POWER_DATA = [
  { year: "2025", gw: 82 },
  { year: "2026E", gw: 104 },
  { year: "2027F", gw: 130 },
  { year: "2028F", gw: 158 },
  { year: "2029F", gw: 187 },
  { year: "2030F", gw: 219 },
];

export const BOND_YIELD_COMPARISON = [
  { asset: "美债 1-3年", assetEn: "US Treas 1-3Y", current: 4.71, mean20y: 1.9, peak2023: 5.25 },
  { asset: "欧元主权 1-3年", assetEn: "EUR Sov 1-3Y", current: 3.37, mean20y: 1.15, peak2023: 3.6 },
  { asset: "美国 IG 企业债", assetEn: "US IG Corp", current: 5.86, mean20y: 4.15, peak2023: 6.4 },
  { asset: "欧洲 IG 企业债", assetEn: "EU IG Corp", current: 4.26, mean20y: 2.7, peak2023: 4.7 },
  { asset: "英镑 IG 企业债", assetEn: "GBP IG Corp", current: 6.16, mean20y: 4.4, peak2023: 6.75 },
  { asset: "新兴美元债", assetEn: "EM USD Debt", current: 6.88, mean20y: 5.95, peak2023: 8.5 },
  { asset: "欧洲高收益债", assetEn: "EU High Yield", current: 6.97, mean20y: 6.3, peak2023: 8.3 },
  { asset: "美国高收益债", assetEn: "US High Yield", current: 8.16, mean20y: 7.5, peak2023: 9.5 },
];

export const REGIONAL_EPS_GROWTH = [
  { index: "NASDAQ", indexEn: "NASDAQ", eps2026: 53.0, eps2027: 27.9, region: "美国科技" },
  { index: "新兴市场 EM", indexEn: "MSCI EM", eps2026: 32.7, eps2027: 18.7, region: "新兴市场" },
  { index: "S&P 500", indexEn: "S&P 500", eps2026: 32.7, eps2027: 16.1, region: "美国大盘" },
  { index: "标普小盘 600", indexEn: "S&P 600", eps2026: 12.1, eps2027: 15.7, region: "美国小盘" },
  { index: "德国 DAX", indexEn: "DAX", eps2026: 11.6, eps2027: 14.5, region: "欧洲核心" },
  { index: "西班牙 IBEX", indexEn: "IBEX 35", eps2026: 12.5, eps2027: 13.1, region: "欧洲外围" },
  { index: "日经 225", indexEn: "Nikkei 225", eps2026: 17.6, eps2027: 12.5, region: "日本" },
  { index: "欧元区 50", indexEn: "EuroStoxx 50", eps2026: 18.4, eps2027: 11.6, region: "欧元区" },
  { index: "标普等权", indexEn: "S&P Equal Wt", eps2026: 17.0, eps2027: 10.1, region: "美股扩散" },
  { index: "法国 CAC 40", indexEn: "CAC 40", eps2026: 33.4, eps2027: 10.0, region: "法国" },
  { index: "恒生指数", indexEn: "Hang Seng", eps2026: 11.1, eps2027: 8.6, region: "香港/中国" },
  { index: "英国富时 100", indexEn: "FTSE 100", eps2026: 25.7, eps2027: 4.4, region: "英国" },
];

export const HEDGE_FUND_ERAS = [
  { era: "2000–2010", eraEn: "2000–2010", avgReturn: 7.28, fill: "#38BDF8" },
  { era: "2011–2019", eraEn: "2011–2019", avgReturn: 3.54, fill: "#64748B" },
  { era: "2020–2025", eraEn: "2020–2025", avgReturn: 8.02, fill: "#D4AF37" },
];

export const PORTFOLIO_6040_BOOST = [
  { metric: "年化收益率 (%)", metricEn: "Annual Return (%)", classic6040: 5.5, with30Private: 6.7 },
  { metric: "组合现金息率 (%)", metricEn: "Cash Yield (%)", classic6040: 2.4, with30Private: 3.1 },
];

export const MACRO_GDP_FORECASTS = [
  { region: "印度", regionEn: "India", gdp2027: 7.0, cpi2027: 5.3 },
  { region: "新兴市场", regionEn: "EM", gdp2027: 4.2, cpi2027: 2.4 },
  { region: "中国", regionEn: "China", gdp2027: 4.0, cpi2027: 0.8 },
  { region: "全球", regionEn: "World", gdp2027: 3.2, cpi2027: 2.7 },
  { region: "美国", regionEn: "US", gdp2027: 2.1, cpi2027: 2.8 },
  { region: "欧元区", regionEn: "Eurozone", gdp2027: 1.3, cpi2027: 3.2 },
  { region: "英国", regionEn: "UK", gdp2027: 1.3, cpi2027: 3.3 },
  { region: "巴西", regionEn: "Brazil", gdp2027: 1.0, cpi2027: 5.0 },
  { region: "日本", regionEn: "Japan", gdp2027: 0.7, cpi2027: 2.2 },
];
