export interface ThesisMetric {
  value: string;
  labelZh: string;
  labelEn: string;
}

export interface OpeningThesis {
  id: string;
  num: string;
  categoryZh: string;
  categoryEn: string;
  shortTitleZh: string;
  shortTitleEn: string;
  leadZh: string;
  leadEn: string;
  metrics: [ThesisMetric, ThesisMetric, ThesisMetric];
  analysisZh: string;
  analysisEn: string;
  gapZh: string;
  gapEn: string;
  actionZh: string;
  actionEn: string;
  sources: string;
}

export const OPENING_ESSENTIAL_THESES: OpeningThesis[] = [
  {
    id: "correlated-diversification",
    num: "01",
    categoryZh: "集中度风险",
    categoryEn: "CONCENTRATION",
    shortTitleZh: "跨资产分散的同源化",
    shortTitleEn: "Correlated Diversification",
    leadZh:
      "美股、新兴市场、投资级信用债与私募直贷正在共享同一项核心风险因子：美国 AI 资本开支周期。",
    leadEn:
      "US equities, EM stocks, investment-grade credit, and private direct lending now share the same underlying factor: the US AI capex cycle.",
    metrics: [
      {
        value: "78%",
        labelZh: "美股前 10% 市值占比（165 家 · DWS）",
        labelEn: "US top-decile equity share (165 firms · DWS)",
      },
      {
        value: "~30%",
        labelZh: "MSCI EM 三家亚洲芯片权重（Barclays）",
        labelEn: "3 Asian chipmakers in MSCI EM (Barclays)",
      },
      {
        value: "19%",
        labelZh: "私募直贷 SaaS 敞口（超 $500B · Barclays）",
        labelEn: "Direct lending in SaaS (>$500B · Barclays)",
      },
    ],
    analysisZh:
      "按传统资产类别划分的配置框架已难以隔离底层波动。除权益与私募直贷外，云巨头发债规模亦达约 $500B、占美国投资级债市 10%（Neuberger）。若 AI 资本开支增速放缓，四类资产存在同步回撤风险。",
    analysisEn:
      "Asset-class labels no longer guarantee low correlation. Beyond equities and SaaS direct loans, hyperscalers now account for roughly $500B (~10%) of the US IG bond market (Neuberger). An AI capex slowdown would transmit across all four buckets simultaneously.",
    gapZh:
      "家族办公室调研中 65% 将 AI 列为首要配置主题，但 79% 在基础设施领域为零配置——资金高度拥挤于 6.6 倍溢价的晚期 AI 股权，却低配合约现金流稳定的电网与发电环节。",
    gapEn:
      "In family office surveys, 65% prioritize AI yet 79% hold zero infrastructure — crowding into late-stage AI equity at 6.6x multiples while under-owning contracted power grids.",
    actionZh:
      "先做组合穿透式 AI 敞口核查，削减重叠的半导体与软件信用风险；通过电网基建、黄金、低相关性对冲基金及中国资产重建分散度。",
    actionEn:
      "Audit look-through AI exposure across equities, credit, and private funds; trim stacked silicon and software credit overlap, and rebuild uncorrelated return streams via grids, gold, hedge funds, and China.",
    sources: "DWS · Barclays PB · JPMAM · Neuberger Berman",
  },
  {
    id: "ai-capital-intensity",
    num: "02",
    categoryZh: "AI 资本周期",
    categoryEn: "AI CAPEX CYCLE",
    shortTitleZh: "AI 向重资产基建迁移",
    shortTitleEn: "AI's Shift to Heavy Capital",
    leadZh:
      "五大巨头承担约 80% 的 2027 年 AI 资本开支，盈利质量正受 5 年硬件折旧与开源降价双重约束。",
    leadEn:
      "Five firms fund ~80% of 2027 AI capex, shifting big-tech economics toward capital-heavy infrastructure constrained by 5-year depreciation and open-source pricing.",
    metrics: [
      {
        value: "$1.4T–$1.8T",
        labelZh: "2027 全球 AI 资本开支规模（UBS / GS）",
        labelEn: "2027 global AI capex range (UBS / GS)",
      },
      {
        value: "+12bp",
        labelZh: "美国科技 IG 利差首超 IG 大盘（均值 -28bp）",
        labelEn: "US Tech IG OAS vs. broad IG (20y avg -28bp)",
      },
      {
        value: "36% → 11%",
        labelZh: "标普 500 盈利增速放缓预期（GS）",
        labelEn: "S&P 500 EPS growth deceleration (GS)",
      },
    ],
    analysisZh:
      "科技龙头过去十年的估值溢价建立在低资本密集度之上；如今算力硬件约 5 年即需折旧更新，信用市场已先于股市重新定价。同时，中国低成本开源模型缩小性能差距，正压低基础模型定价权。",
    analysisEn:
      "Big Tech's historical multiple rested on minimal capital requirements. With compute hardware depreciating over roughly five years, bond spreads have already widened ahead of equities, while lower-cost Chinese open-source models compress foundation-model pricing.",
    gapZh:
      "权益市场仍多沿用历史 ROE 外推估值，低估了盈利减速与政策变量：2026 年 11 月美国中期选举结果使 2028 年 10%–15% 的 AI 支出面临监管审查风险（Neuberger）。",
    gapEn:
      "Equity multiples still extrapolate prior ROE while underpricing both slower EPS momentum and post-Nov 2026 midterm policy risk affecting 10%–15% of 2028 AI capex (Neuberger).",
    actionZh:
      "按资本结构拆分配置：数据中心与电力基建优先通过高级债权获取合约息差；股权仓位收缩至 ROIC 清晰、受开源降价冲击较小的医疗、网安及物理 AI 制造链。",
    actionEn:
      "Segment AI by capital structure: capture contracted cash flows in power and data centers via senior debt, while concentrating equity risk in ROIC-backed Healthcare, Cybersecurity, and physical AI manufacturing.",
    sources: "Barclays · Neuberger · Columbia Threadneedle · GS · UBS",
  },
  {
    id: "capital-scarcity-rates",
    num: "03",
    categoryZh: "利率与财政",
    categoryEn: "RATES & FISCAL",
    shortTitleZh: "资本稀缺抬升利率中枢",
    shortTitleEn: "Capital Scarcity & Higher r*",
    leadZh:
      "2027 年的估值上限不在降息时点，而在财政赤字、国防与 AI 投资共振推高的中性利率。",
    leadEn:
      "The 2027 valuation ceiling rests less on Fed cut timing than on higher neutral rates driven by fiscal deficits, defense, and AI investment competing for savings.",
    metrics: [
      {
        value: "$3.5T",
        labelZh: "美欧中 AI / 国防 / 能源投资总额（ABN AMRO）",
        labelEn: "US / EU / China capex troika (ABN AMRO)",
      },
      {
        value: "6.0%",
        labelZh: "10Y 美债权益估值警戒线（Invesco）",
        labelEn: "US 10Y equity valuation redline (Invesco)",
      },
      {
        value: "5.86%",
        labelZh: "美国投资级债收益率（EM 美元债 6.88%）",
        labelEn: "US IG bond yield (EM USD debt 6.88%)",
      },
    ],
    analysisZh:
      "2008–2021 年的储蓄过剩格局已经反转。美国超 6% 财政赤字与 $1T–$1.2T 年利息支出叠加美联储主席 Warsh 进一步缩表 $1T+ 评估，令央行宽松空间显著收窄；一旦 10Y 美债逼近 6.0%，无风险利率将直接压制估值。",
    analysisEn:
      "The post-2008 savings glut has reversed. US deficits above 6% ($1T–$1.2T annual interest) alongside Chair Warsh's -$1T+ balance-sheet review narrow central-bank easing room; near 6.0% on the 10Y Treasury, yields cap equity multiples directly.",
    gapZh:
      "高利率下的增长韧性常被单向解读为利好权益，却忽略了出资方重夺定价权后的债市赔率：3–6 年期优质信用债无需承担估值收缩风险即可提供可观实际票息。",
    gapEn:
      "Growth resilience at high rates is often read solely as bullish for stocks, overlooking improved fixed-income math: 3–6y quality IG credit now delivers strong real carry without equity multiple risk.",
    actionZh:
      "避免单边押注深幅降息的长久期敞口；以 3–6 年优质信用债、浮息 AAA CLO 与黄金为稳健底仓，仅在通胀广度确认回落时择机拉长久期。",
    actionEn:
      "Avoid one-way bets on deep cuts in long duration; anchor portfolios with 3–6y quality IG credit, floating AAA CLOs, and gold, extending duration only when >3% inflation breadth recedes.",
    sources: "ABN AMRO · JPM PB · Barclays · Invesco",
  },
  {
    id: "crude-oil-divider",
    num: "04",
    categoryZh: "能源分歧",
    categoryEn: "ENERGY REGIME",
    shortTitleZh: "原油成为宏观分水岭",
    shortTitleEn: "Crude Oil as Macro Divider",
    leadZh:
      "18 家机构乐观与防御阵营的真正分歧，在于布伦特原油回落至 $75–$80 还是停留在 $90–$120。",
    leadEn:
      "The decisive fault line separating bullish and defensive 2027 forecasts is whether Brent crude cools to $75–$80 or remains stuck at $90–$120.",
    metrics: [
      {
        value: "$75–$80",
        labelZh: "摩根士丹利 / 高盛 / 瑞银缓和基准",
        labelEn: "MS / GS / UBS easing base case",
      },
      {
        value: "$90–$120",
        labelZh: "PGIM 基准情景（30% 全面冲突概率）",
        labelEn: "PGIM base case (30% war tail risk)",
      },
      {
        value: "2.8%–3.3%",
        labelZh: "美欧英 2027F CPI 粘性区间（Barclays）",
        labelEn: "US / EU / UK 2027F CPI range (Barclays)",
      },
    ],
    analysisZh:
      "摩根士丹利标普 8,700、高盛 2.8% 全球增速与瑞银美债 4.75% 均默认原油回落；PGIM 则将高油价与 35% 美欧衰退概率直接写入基准。在西方通胀仍处高位时，能源价格决定了央行能否避免二次紧缩。",
    analysisEn:
      "Morgan Stanley's 8,700 S&P, Goldman's 2.8% global GDP, and UBS's 4.75% UST all depend on cheaper oil. PGIM instead builds $90–$120 crude and 35% US/EU recession odds into its base case. With sticky Western CPI, energy dictates policy room.",
    gapZh:
      "常规 60/40 组合缺乏针对能源供给冲击的缓冲机制：一旦油价突破 $100 带动通胀再起，股票与长期名义国债往往同步承压。",
    gapEn:
      "Static 60/40 portfolios carry minimal protection against a $100+ energy supply shock, under which equities and nominal long bonds tend to decline together.",
    actionZh:
      "配置 5%–10% 上游能源或实物基建，搭配 5%–10% 黄金与 TIPS：油价回落时核心权益受益，油价冲高时实物资产缓冲组合回撤。",
    actionEn:
      "Allocate 5%–10% to upstream energy or real infrastructure alongside 5%–10% in gold and TIPS: equities win if crude cools, while real assets cushion drawdowns if oil breaks $100.",
    sources: "PGIM · Morgan Stanley · Goldman Sachs · ING",
  },
  {
    id: "china-counter-cyclical",
    num: "05",
    categoryZh: "中国周期",
    categoryEn: "CHINA CYCLE",
    shortTitleZh: "中国的逆周期对冲价值",
    shortTitleEn: "China as Counter-Cyclical Hedge",
    leadZh:
      "中国的全球配置意义不在全面刺激预期，而在与西方高通胀及美系闭源 AI 的低相关性。",
    leadEn:
      "China's role in global portfolios lies less in broad stimulus bets than in low correlation to Western inflation and crowded US closed-source AI.",
    metrics: [
      {
        value: "0.5%–0.8%",
        labelZh: "中国 2027F CPI（大国中唯一宽松空间）",
        labelEn: "China 2027F CPI (lone easing major economy)",
      },
      {
        value: "6.45",
        labelZh: "瑞银 2027 年底 USDCNY 汇率目标",
        labelEn: "UBS year-end 2027 USDCNY target",
      },
      {
        value: "-0.3pp",
        labelZh: "中国出口竞争力对德国 GDP 预期拖累（GS）",
        labelEn: "China export drag on German GDP (GS)",
      },
    ],
    analysisZh:
      "当欧美受困于近 3% 通胀与高利率时，中国处于低通胀与政策宽松窗口；ING 认为通缩最严峻阶段已过，反内卷政策正逐步修复利润率。同时，贸易顺差支撑人民币走强，开源与物理 AI 制造正在改写全球科技利润分配。",
    analysisEn:
      "While Western economies navigate ~3% CPI and 20-year yield highs, China operates with low inflation and easing policy room; ING views the worst of deflation as past under anti-involution measures. Trade surpluses support CNY while open-source and physical AI reshape tech margins.",
    gapZh:
      "市场观点常在“期待全面强刺激”与“因地产拖累彻底零配”两极间摇摆，从而忽略了全球流动性市场中稀缺的低相关性配置工具。",
    gapEn:
      "Positioning tends to polarize between waiting for broad stimulus and holding zero weight over property drag — overlooking a rare liquid counter-cyclical diversifier.",
    actionZh:
      "放弃广义指数博弈，以“开源与物理 AI 创新 + 国企/金融高股息 + 人民币汇率敞口”的杠铃结构，对冲欧美滞胀与美股科技集中度风险。",
    actionEn:
      "Avoid broad beta bets; hold China via a barbell of open-source/physical AI and healthcare innovation paired with high-dividend cash flows and CNY exposure.",
    sources: "Goldman Sachs · UBS · ING · HSBC PB · Barclays",
  },
];
