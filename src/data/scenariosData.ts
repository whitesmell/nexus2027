export interface ScenarioConfig {
  id: string;
  name: string;
  enName: string;
  shortEn: string;
  probability: number;
  sourceAnchor: string;
  sourceAnchorEn: string;
  badgeColor: string;
  accentHex: string;
  mapX: number;
  mapY: number;
  summary: string;
  summaryEn: string;
  catalyst: string;
  catalystEn: string;
  playbook: string[];
  playbookEn: string[];
  avoid: string[];
  avoidEn: string[];
  targets: {
    sp500: string;
    us10y: string;
    fedRate: string;
    brent: string;
    brentEn: string;
    gold: string;
    worldGdp: string;
  };
  assetReturns: {
    usAiTech: number;
    globalBroadening: number;
    igBonds: number;
    realInfraEnergy: number;
    goldHedge: number;
    hedgePrivate: number;
  };
}

export const SCENARIOS_2027: ScenarioConfig[] = [
  {
    id: "base",
    name: "基准：温和韧性",
    enName: "Base: Sustained Resilience",
    shortEn: "Resilience",
    probability: 50,
    sourceAnchor: "UBS (50%) · Barclays (50%)",
    sourceAnchorEn: "UBS (50%) · Barclays (50%)",
    badgeColor: "emerald",
    accentHex: "#10B981",
    mapX: 54,
    mapY: 46,
    summary:
      "全球经济保持温和扩张，油价从高位回落带动整体通胀缓步降温；主要央行在 2026 年加息后进入较长平台期，AI 投入逐步向企业端收入与利润兑现。",
    summaryEn:
      "Global growth stays steady as energy prices normalize and headline inflation cools gradually. Central banks hold an extended pause after 2026 hikes while AI monetization broadens into adopter earnings.",
    catalyst: "能源通胀随基数回落 + 通胀超 3% 品类收窄 + 云厂商营收增速追上资本开支",
    catalystEn:
      "Energy base effects fade + share of CPI >3% narrows + hyperscaler revenue growth catches up to capex",
    playbook: [
      "权益核心采用 33% 质量 + 33% 动量 + 33% 低波因子，适度向 AI 应用端、医疗健康、欧日优质股及中国杠铃扩散",
      "债券锁定 3–6 年曲线腹部的高质量投资级企业债（5.86%）与新兴美元债（6.88%）",
      "配置电网/数据中心实体基建与低相关对冲基金，捕捉高离散度下的选股收益",
    ],
    playbookEn: [
      "Anchor equities in 33/33/33 Quality-Momentum-MinVol, broadening into AI adopters, Healthcare, EU/Japan, and China barbell",
      "Lock 3–6y belly carry via Quality IG corporate bonds (5.86%) and EM USD debt (6.88%)",
      "Allocate to contracted power/grid infrastructure and low-beta hedge funds to capture high dispersion",
    ],
    avoid: [
      "追高缺乏自由现金流支撑的纯概念算力标的",
      "过度持有低评级高收益债（CCC 级利差已率先走阔）",
    ],
    avoidEn: [
      "Chasing cash-burning AI narrative equities at stretched multiples",
      "Overweighting lower-tier HY credit where CCC spreads are already widening",
    ],
    targets: {
      sp500: "8,200",
      us10y: "4.75%",
      fedRate: "4.50%",
      brent: "$80/桶",
      brentEn: "$80/bbl",
      gold: "$5,000",
      worldGdp: "3.2%–3.5%",
    },
    assetReturns: {
      usAiTech: 11.5,
      globalBroadening: 12.0,
      igBonds: 6.2,
      realInfraEnergy: 10.5,
      goldHedge: 9.0,
      hedgePrivate: 9.5,
    },
  },
  {
    id: "goldilocks",
    name: "上行：AI 生产率加速",
    enName: "Upside: Productivity Acceleration",
    shortEn: "AI Upside",
    probability: 15,
    sourceAnchor: "UBS (20%) · Barclays (10%)",
    sourceAnchorEn: "UBS (20%) · Barclays (10%)",
    badgeColor: "cyan",
    accentHex: "#06B6D4",
    mapX: 82,
    mapY: 36,
    summary:
      "AI 生产力红利早于预期落地，利润扩张从科技巨头向医疗、工业和传统周期扩散，同时效率提升压低通胀，带来盈利与估值的同步改善。",
    summaryEn:
      "Phase 2 AI productivity arrives earlier than expected, lifting margins across healthcare, industrials, and cyclicals while disinflationary efficiency supports both earnings and multiples.",
    catalyst: "企业级 AI 付费部署提速 + 中东局势实质缓和油价跌向 $70 + 央行提前转鸽",
    catalystEn:
      "Enterprise AI rollout accelerates + Middle East de-escalation pulls Brent toward $70 + early dovish shift",
    playbook: [
      "提高权益仓位，增配美股等权、中小盘、后周期工业、金融及中国/新兴市场成长股",
      "降低现金与黄金仓位，减少防御性超长久期国债占比",
      "超配受益于并购与 IPO 窗口重启（Anthropic/OpenAI 接棒 SpaceX）的私募股权",
    ],
    playbookEn: [
      "Raise equity exposure via US equal-weight, mid-caps, cyclicals, financials, and China/EM growth leaders",
      "Trim excess cash, gold, and long-duration defensive sovereigns",
      "Overweight PE/secondaries benefiting from reopened M&A and Anthropic/OpenAI IPOs following SpaceX",
    ],
    avoid: [
      "现金与低弹性长债仓位过重导致踏空",
      "持续支付高昂的看跌期权对冲成本",
    ],
    avoidEn: [
      "Over-holding cash or low-convexity long sovereign bonds in a risk-on rally",
      "Overpaying for continuous downside put protection",
    ],
    targets: {
      sp500: "9,500",
      us10y: "4.00%–4.25%",
      fedRate: "4.00%",
      brent: "$72/桶",
      brentEn: "$72/bbl",
      gold: "$3,800",
      worldGdp: "3.9%+",
    },
    assetReturns: {
      usAiTech: 24.0,
      globalBroadening: 21.5,
      igBonds: 5.5,
      realInfraEnergy: 13.0,
      goldHedge: -8.0,
      hedgePrivate: 14.0,
    },
  },
  {
    id: "energy-shock",
    name: "下行 A：中东油价与滞胀",
    enName: "Downside A: Energy Shock & Stagflation",
    shortEn: "Energy Shock",
    probability: 15,
    sourceAnchor: "Barclays (15%) · PGIM (30% 全面战争尾部)",
    sourceAnchorEn: "Barclays (15%) · PGIM (30% All-Out War Tail)",
    badgeColor: "amber",
    accentHex: "#F59E0B",
    mapX: 28,
    mapY: 82,
    summary:
      "美伊冲突及霍尔木兹航运干扰升级，原油站上 $110–$120+，叠加超 90% 概率的强厄尔尼诺推高粮价，引发二次滞胀；央行被迫维持高利率压制需求。",
    summaryEn:
      "Escalating US-Iran and Strait of Hormuz disruptions send Brent to $110–$120+, compounded by a >90%-odds El Niño food shock. Central banks keep rates restrictive as a circuit breaker.",
    catalyst: "霍尔木兹海峡航运实质中断 + 炼油裂解价差与化肥粮价同步走高 + 股债相关性转正",
    catalystEn:
      "Hormuz transit disruption + widening crack spreads and fertilizer/food spike + positive stock-bond correlation",
    playbook: [
      "增配能源上游、通胀挂钩债券 (TIPS)、黄金与实体基础设施",
      "债券端缩短久期至 1–3 年短债及浮动利率 AAA CLO",
      "通过全球宏观对冲基金与商品趋势策略捕获单边波动",
    ],
    playbookEn: [
      "Add upstream energy, TIPS, gold, and inflation-linked real infrastructure",
      "Shorten bond duration decisively (1–3y front-end and floating-rate AAA CLOs)",
      "Use global macro hedge funds and commodity CTAs to capture trend moves",
    ],
    avoid: [
      "高能耗欧洲传统制造业与对燃料成本敏感的航空/可选消费",
      "裸持超长久期名义国债（容易遭遇股债同跌）",
    ],
    avoidEn: [
      "Energy-intensive European heavy industry, airlines, and discretionary margins",
      "Unhedged ultra-long nominal sovereigns during stock-bond positive-correlation drawdowns",
    ],
    targets: {
      sp500: "7,100",
      us10y: "5.40%",
      fedRate: "5.25%",
      brent: "$115/桶",
      brentEn: "$115/bbl",
      gold: "$5,200",
      worldGdp: "2.2%",
    },
    assetReturns: {
      usAiTech: -9.5,
      globalBroadening: -11.0,
      igBonds: -2.0,
      realInfraEnergy: 16.5,
      goldHedge: 14.0,
      hedgePrivate: 7.5,
    },
  },
  {
    id: "ai-bust",
    name: "下行 B：AI 投资回落",
    enName: "Downside B: AI Capex Pullback",
    shortEn: "AI Pullback",
    probability: 15,
    sourceAnchor: "UBS (20%) · Barclays (15%) · ABN AMRO 主要尾部风险",
    sourceAnchorEn: "UBS (20%) · Barclays (15%) · ABN AMRO Key Tail Risk",
    badgeColor: "rose",
    accentHex: "#F43F5E",
    mapX: 20,
    mapY: 20,
    summary:
      "云大厂资本开支回报低于预期，或受 2026 年民主党赢得中期选举后的政策收紧与中国开源模型降价竞争影响下调开支，科技债利差走阔并拖累全球增长。",
    summaryEn:
      "Hyperscaler ROI disappoints — pressured by post-midterm policy curbs or Chinese open-source competition — widening Tech IG spreads, stalling data-center financing, and dragging global growth.",
    catalyst: "云大厂下修 2028 Capex 指引 + 科技 IG 债利差扩大 + SaaS 私募直贷违约蔓延",
    catalystEn:
      "Hyperscalers cut 2028 capex + Tech IG OAS widens sharply + $500B SaaS private-credit defaults spread",
    playbook: [
      "高质量长久期主权国债恢复避险弹性，适时拉长美债与德债久期",
      "持有黄金（UBS 情景目标 $5,500）并在低波窗口预置指数看跌期权",
      "权益转向必选消费、公用事业、防御医疗及低相关性中国高股息资产",
    ],
    playbookEn: [
      "Extend duration into high-quality sovereigns (USTs/Bunds) as disinflationary recession hits",
      "Hold Gold (UBS AI-bust target $5,500) and monetize index puts bought in low-vol windows",
      "Rotate equities into staples, utilities, defensive healthcare, and low-correlation China dividend stocks",
    ],
    avoid: [
      "美股科技、亚洲芯片、科技债与数据中心四重叠加的隐形 AI 敞口",
      "无盈利高估值 AI 一级项目及低评级高收益债",
    ],
    avoidEn: [
      "Hidden 4x AI overlap across US mega-cap tech, Asian chips, tech credit, and speculative data centers",
      "Unprofitable late-stage AI VC (6.6x valuation premium) and leveraged SaaS direct loans",
    ],
    targets: {
      sp500: "5,500",
      us10y: "3.00%",
      fedRate: "2.00%",
      brent: "$65/桶",
      brentEn: "$65/bbl",
      gold: "$5,500",
      worldGdp: "1.6%",
    },
    assetReturns: {
      usAiTech: -31.0,
      globalBroadening: -15.5,
      igBonds: 14.5,
      realInfraEnergy: -3.5,
      goldHedge: 19.0,
      hedgePrivate: 3.5,
    },
  },
  {
    id: "fiscal-reset",
    name: "下行 C：财政与利率重定价",
    enName: "Downside C: Fiscal & Yield Reset",
    shortEn: "Yield Reset",
    probability: 10,
    sourceAnchor: "UBS (10%) · Barclays (10%) · Invesco 6% 阈值",
    sourceAnchorEn: "UBS (10%) · Barclays (10%) · Invesco 6% Threshold",
    badgeColor: "violet",
    accentHex: "#8B5CF6",
    mapX: 34,
    mapY: 64,
    summary:
      "美国赤字超 GDP 6%、法国 4 月大选引发欧债承压，叠加美联储主席 Warsh 推进精简资产负债表，私营买家要求更高期限溢价，10Y 美债升向 5.5%–6.0%。",
    summaryEn:
      "US >6% deficits, French April election stress, and Chair Warsh's leaner balance-sheet review force private buyers to demand steeper term premia, pushing US 10Y yields toward 5.5%–6.0%.",
    catalyst: "美债拍卖尾部走阔 + 法德 10Y 利差创新高 + 盈亏平衡通胀上升而实际利率回落",
    catalystEn:
      "Weak Treasury auction tails + wider OAT-Bund spreads + breakevens rising while real yields drop",
    playbook: [
      "债市坚守 3–5 年曲线腹部与浮息 AAA CLO，规避 20–30 年超长端主权债",
      "配置黄金与贵金属对冲主权财政信用稀释",
      "股票聚焦资产负债表稳健、低再融资需求的现金流质量龙头",
    ],
    playbookEn: [
      "Stay in 3–5y belly IG and floating-rate AAA CLOs; avoid 20–30y sovereign duration",
      "Hold gold and hard assets to hedge sovereign fiscal debasement",
      "Favor fortress-balance-sheet equities with low near-term refinancing needs",
    ],
    avoid: [
      "超长久期美债、法债与英国国债",
      "高度依赖低成本债务滚动的小盘亏损股与高杠杆上市 REITs",
    ],
    avoidEn: [
      "Ultra-long USTs, French OATs, and UK Gilts exposed to term-premium repricing",
      "Highly leveraged small-caps and public REITs facing refinancing walls",
    ],
    targets: {
      sp500: "7,000",
      us10y: "5.50%–5.85%",
      fedRate: "5.25%",
      brent: "$88/桶",
      brentEn: "$88/bbl",
      gold: "$4,400–$5,300",
      worldGdp: "2.4%",
    },
    assetReturns: {
      usAiTech: -12.0,
      globalBroadening: -8.5,
      igBonds: -5.5,
      realInfraEnergy: 4.5,
      goldHedge: 16.0,
      hedgePrivate: 6.5,
    },
  },
];

export interface PortfolioPreset {
  id: string;
  name: string;
  nameEn: string;
  desc: string;
  descEn: string;
  weights: {
    usAiTech: number;
    globalBroadening: number;
    igBonds: number;
    realInfraEnergy: number;
    goldHedge: number;
    hedgePrivate: number;
  };
}

export const PORTFOLIO_PRESETS: PortfolioPreset[] = [
  {
    id: "bid-institutional",
    name: "机构 BID 均衡配置",
    nameEn: "Institutional BID Balanced",
    desc: "综合 JPMAM BID、UBS 与 Barclays 建议：兼顾 AI 成长、非美扩散、腹部高息债、实物基建与黄金对冲",
    descEn:
      "Combines JPMAM BID, UBS, and Barclays: balances AI growth, ex-US broadening, belly IG income, real infra, and gold",
    weights: {
      usAiTech: 18,
      globalBroadening: 22,
      igBonds: 25,
      realInfraEnergy: 15,
      goldHedge: 10,
      hedgePrivate: 10,
    },
  },
  {
    id: "g2-dual-engine",
    name: "G2 双引擎（美AI + 中国杠铃）",
    nameEn: "G2 Dual-Engine (US AI + China Barbell)",
    desc: "美股高质量 AI/应用 + 中国与亚洲低相关扩散杠铃 + 电网能源 + 黄金财政对冲",
    descEn:
      "Selective US AI + counter-cyclical China/Asia barbell + grid/energy + gold fiscal hedge",
    weights: {
      usAiTech: 16,
      globalBroadening: 26,
      igBonds: 20,
      realInfraEnergy: 16,
      goldHedge: 12,
      hedgePrivate: 10,
    },
  },
  {
    id: "classic-6040",
    name: "传统 60/40 静态组合",
    nameEn: "Classic 60/40 Static",
    desc: "对照标杆：高美股权重 + 纯传统债券，零黄金与零实体基建，用于检验能源与财政冲击下的回撤",
    descEn:
      "Benchmark test: heavy US tech + traditional bonds with zero gold or real infra under stagflation/fiscal shocks",
    weights: {
      usAiTech: 38,
      globalBroadening: 22,
      igBonds: 40,
      realInfraEnergy: 0,
      goldHedge: 0,
      hedgePrivate: 0,
    },
  },
  {
    id: "ai-aggressive",
    name: "进取 AI 成长型",
    nameEn: "Aggressive AI Growth",
    desc: "高弹性贴近 Morgan Stanley (8,700) 与 HSBC 观点，但在 AI 投资回落情景下回撤最深",
    descEn:
      "High-beta stance aligned with Morgan Stanley (8,700) and HSBC — sharpest drawdown if AI capex slows",
    weights: {
      usAiTech: 48,
      globalBroadening: 20,
      igBonds: 8,
      realInfraEnergy: 12,
      goldHedge: 4,
      hedgePrivate: 8,
    },
  },
  {
    id: "income-fortress",
    name: "高息防御型",
    nameEn: "Defensive Income",
    desc: "偏向现金流与资本保全：锁定 5.8%–6.9% 优质债、黄金、实体基建与低相关对冲基金",
    descEn:
      "Income-first posture: locks 5.8%–6.9% IG/EM yields, gold, contracted infra, and low-beta hedge funds",
    weights: {
      usAiTech: 8,
      globalBroadening: 12,
      igBonds: 38,
      realInfraEnergy: 16,
      goldHedge: 14,
      hedgePrivate: 12,
    },
  },
];

export const ASSET_SLIDERS = [
  {
    key: "usAiTech",
    label: "美股科技与 AI 龙头",
    labelEn: "US Mega-Cap Tech & AI",
    color: "#38BDF8",
    aiExposureFactor: 0.95,
    hint: "高弹性，高估值敏感度",
    hintEn: "High beta and multiple sensitivity",
  },
  {
    key: "globalBroadening",
    label: "非美 / 中国杠铃 / 等权扩散股",
    labelEn: "Ex-US / China Barbell & Broadening",
    color: "#818CF8",
    aiExposureFactor: 0.25,
    hint: "中国前沿+高息 / 欧 / 日 / 美股中盘",
    hintEn: "China frontier+div / EU / Japan / US mid-cap",
  },
  {
    key: "igBonds",
    label: "投资级债 / EM 美元债 / 久期",
    labelEn: "Quality IG / EM USD Bonds",
    color: "#10B981",
    aiExposureFactor: 0.15,
    hint: "5.8%–6.9% 票息垫 + 衰退缓冲",
    hintEn: "5.8%–6.9% carry + recession cushion",
  },
  {
    key: "realInfraEnergy",
    label: "实体电网基建与能源",
    labelEn: "Power Grid Infra & Energy",
    color: "#F59E0B",
    aiExposureFactor: 0.45,
    hint: "数据中心电力 + 通胀/滞胀对冲",
    hintEn: "AI power bottleneck + stagflation hedge",
  },
  {
    key: "goldHedge",
    label: "黄金与主权信用对冲",
    labelEn: "Gold & Sovereign Fiscal Hedge",
    color: "#D4AF37",
    aiExposureFactor: 0.0,
    hint: "零 AI 相关性，抗财政与衰退",
    hintEn: "Zero AI beta; hedges deficits and downturns",
  },
  {
    key: "hedgePrivate",
    label: "对冲基金与 PE 二级市场",
    labelEn: "Hedge Funds & PE Secondaries",
    color: "#EC4899",
    aiExposureFactor: 0.2,
    hint: "高离散度阿尔法，低相关分散",
    hintEn: "High-dispersion alpha and low-beta buffer",
  },
] as const;
