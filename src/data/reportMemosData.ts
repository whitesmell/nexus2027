export interface ReportOnePageMemo {
  id: number;
  politeSayZh: string;
  politeSayEn: string;
  realSignalZh: string;
  realSignalEn: string;
  oneLineZh: string;
  oneLineEn: string;
  mechanismZh: string;
  mechanismEn: string;
  nonConsensusZh: string;
  nonConsensusEn: string;
  keyNumbers: {
    labelZh: string;
    labelEn: string;
    value: string;
  }[];
  portfolioMoveZh: string;
  portfolioMoveEn: string;
  blindSpotZh: string;
  blindSpotEn: string;
  falsificationZh: string;
  falsificationEn: string;
}

export const REPORT_ONE_PAGE_MEMOS: Record<number, ReportOnePageMemo> = {
  1: {
    id: 1,
    politeSayZh: "财政与企业投资维持韧性，AI 逐步从建设期转向广泛落地，债市提供良好配置价值。",
    politeSayEn: "Fiscal and corporate spending stays resilient as AI shifts from build-out to rollout and bonds regain appeal.",
    realSignalZh:
      "资本供需已由过剩转向偏紧，主权融资与 AI 资本开支令债市重获定价权；同时，新兴市场指数因亚洲芯片权重偏高，已难以独立承担去 AI 化的分散功能。",
    realSignalEn:
      "Capital surplus has shifted to capital scarcity as sovereign and AI borrowing restores bond-market pricing power; meanwhile, heavy Asian chip weights limit EM's ability to diversify US AI exposure.",
    oneLineZh: "债市因发债供给重夺定价权，AI 焦点从硬件基建转向应用落地；真分散应买欧股与非硬件美股，而非重仓 EM。",
    oneLineEn: "Heavy debt supply restores bondholder pricing power as AI shifts from build-out to rollout — diversify via Europe and broad US equities rather than hardware-heavy EM.",
    mechanismZh:
      "这一轮周期的底层变化是“全社会支出意愿取代了 2008 年后的储蓄过剩”。政府赤字和云大厂同时向市场要钱，无风险利率自然下不来；但因为供给预期已经充分定价、通胀边际放缓，债券在高息平台企稳，而股市估值扩张空间被锁死，收益只能靠 AI 从硬件建设外溢到全行业降本增效。",
    mechanismEn:
      "Active sovereign and corporate spending has replaced post-2008 excess savings. Because heavy issuance is now largely priced in and inflation is cooling at the margin, yields can stabilize at attractive carry while equity returns shift from AI hardware spending to broad corporate adoption.",
    nonConsensusZh:
      "正面泼了“买新兴市场就能分散美股科技风险”的冷水——明确偏好更分散的欧美股市而非 EM 基准，直指 EM 权重过度集中在亚洲 AI 硬件供应链。",
    nonConsensusEn:
      "Pushes back against buying EM to diversify US tech: prefers diversified US and European equities over the EM benchmark because EM is heavily concentrated in Asian AI hardware.",
    keyNumbers: [
      { labelZh: "美股 AI 相关权重", labelEn: "US AI-Related Weight", value: "~50%" },
      { labelZh: "区域优先顺序", labelEn: "Regional Tilt", value: "欧股 + 分散美股" },
      { labelZh: "AI 周期切换", labelEn: "AI Cycle Phase", value: "Build-out → Rollout" },
      { labelZh: "另类核心首选", labelEn: "Top Alt Picks", value: "核心基建 + 中小盘 PE" },
    ],
    portfolioMoveZh:
      "超配受德国财政拉动的欧洲股市与非硬件美股；固收端吃足高票息投资级债；另类端选核心基础设施与中小盘并购 PE，避开高杠杆 LBO 与低质商业地产。",
    portfolioMoveEn:
      "Overweight European equities (German fiscal boost) and diversified US stocks; lock in IG bond carry; allocate to core infrastructure and small/mid-market buyout PE while avoiding levered LBOs.",
    blindSpotZh:
      "对德国财政落地效率与欧债消化供给的节奏偏乐观，对法国政治及欧洲能源成本对欧股盈利的约束估计相对温和。",
    blindSpotEn:
      "Assumes smooth German fiscal execution and orderly European bond absorption, potentially underestimating French political and energy-cost headwinds.",
    falsificationZh:
      "若财政与 AI 发债再次引发长端期限溢价失控，或德国财政支出大幅低于预期，欧股与稳健债市逻辑需下修。",
    falsificationEn:
      "Broken if bond supply triggers another disorderly term-premium spike or German fiscal execution falls materially short.",
  },
  2: {
    id: 2,
    politeSayZh: "在韧性增长与 AI 投资带动下，高质量美股具备可观上行空间，建议减少现金拖累。",
    politeSayEn: "Resilient growth and AI investment support solid upside in quality US equities; reduce cash drag.",
    realSignalZh:
      "18 家机构中最看多美股的基准框架：标普 8,700（+15%）目标建立在布伦特油价回落至 $75、美元温和走强与信贷保持稳健三项顺风同步兑现之上。",
    realSignalEn:
      "The most bullish US equity framework across all 18 houses: the 8,700 S&P 500 (+15%) target relies on Brent easing to $75, a firmer dollar, and stable corporate credit.",
    oneLineZh: "全市场最坚定的美股多头：押注油价回落至 $75 与 $1.7T–$1.8T AI 投入推动标普迈向 8,700（+15%），逆势低配广义商品与现金。",
    oneLineEn: "Most bullish US equity call: intact credit, $1.7T–$1.8T AI capex, and $75 Brent lift the S&P 500 to 8,700 (+15%), funding an underweight in cash and broad commodities.",
    mechanismZh:
      "当企业盈利由真实资本开支与充裕信贷托底，且油价走低帮企业守住毛利率，美股根本不需要美联储大幅降息就能靠 EPS 消化高估值。在此路径下，持有高现金和广义大宗商品只会白白承受机会成本。",
    mechanismEn:
      "When earnings are backed by $1.7T–$1.8T of AI investment and open credit markets while $75 oil relieves cost pressure, quality US equities compound without deep rate cuts — making cash and broad commodities dead weight.",
    nonConsensusZh:
      "在多数机构看弱美元、唱多商品之际，逆势看美元温和走强并低配广义商品与现金；唯独把黄金留作大宗头号首选，同时敏锐点名中国 AI、先进制造与创新药正在改善盈利结构。",
    nonConsensusEn:
      "Contrarian underweight on broad commodities and cash with a modestly stronger USD view — yet keeps Gold as its #1 commodity pick and flags China's frontier industries (AI, advanced manufacturing, healthcare).",
    keyNumbers: [
      { labelZh: "S&P 500 12M 目标", labelEn: "S&P 500 12M Target", value: "8,700 (+15%)" },
      { labelZh: "2027 / 2028 AI 支出", labelEn: "AI Capex 27 / 28", value: "$1.7T / $1.8T" },
      { labelZh: "2027 年末布油", labelEn: "Late-2027 Brent", value: "$75/bbl" },
      { labelZh: "商品唯一首选", labelEn: "Top Commodity", value: "Gold (黄金)" },
    ],
    portfolioMoveZh:
      "重配高质量美股；固收端精选投资级公司债、英债与德债；压缩现金比例，大宗仓位聚焦黄金，并跟踪中国前沿制造与医疗创新。",
    portfolioMoveEn:
      "Overweight quality US equities; pair with IG corporate credit, UK Gilts, and German Bunds; cut cash drag, concentrate commodities in gold, and track China's frontier sectors.",
    blindSpotZh:
      "将中东冲突升级与 AI 资本开支回报不及预期视为小概率情景；若油价长期维持在 $100 上方，该盈利与估值模型敏感度最高。",
    blindSpotEn:
      "Assigns low probability to prolonged Middle East disruption or AI capex ROI disappointment; crude staying above $100 poses the largest downside sensitivity.",
    falsificationZh:
      "若油价滞留 $100 以上挤压利润率，或超大规模云厂在 2027H1 削减资本开支指引，8,700 点目标将失去盈利支撑。",
    falsificationEn:
      "Invalidated if Brent holds above $100/bbl compressing margins or hyperscalers trim 2027 capex guidance.",
  },
  3: {
    id: 3,
    politeSayZh: "全球经济保持韧性，但股票赔率趋于均衡，建议通过优质债券和大宗商品增强组合稳健性。",
    politeSayEn: "Global growth stays resilient, though balanced equity risk-reward favors leaning on quality bonds and commodities.",
    realSignalZh:
      "宏观判断维持增长韧性，但资产配置已将全球股票下调至中性：在瑞银的赔率测算中，标普基准上行约 +15%，而 20% 概率的 AI 退潮情景将把指数压至 5,500，风险回报不及 4.75%+ 优质债息、黄金与铜。",
    realSignalEn:
      "While maintaining a resilient growth baseline, UBS shifts global equities to Neutral: asymmetric payoffs (+15% upside vs. a 20% AI-bust path to 5,500) favor 4.75%+ quality bonds, gold, and copper.",
    oneLineZh: "将全球股票降至中性（债券与大宗 > 股票 > 现金），用欧洲、$32T 电网、黄金（$5,000）和铜（$15,500）换取更优不对称赔率。",
    oneLineEn: "Downgrades global equities to Neutral (Bonds & Commodities > Equities > Cash), favoring Eurozone, $32T power grids, gold ($5,000), and copper ($15,500/t).",
    mechanismZh:
      "标普前十大权重股占指数近 40%，盈利增速从 29% 滑向 15%，权益已进入“赢不多、输得起吗”的不对称区间。相比之下，中期债券锁息、全球电网年投资由 $500B 冲向 2030 年 $3T 的刚性铜需求，以及黄金在“AI 退潮 ($5,500)”下的爆发力，性价比全面胜出。",
    mechanismEn:
      "With the top-10 S&P stocks near 40% of the index and EPS decelerating from +29% to +15%, equity asymmetry has soured. Intermediate bond yields, copper-heavy electrification (grid spend $500B → $3T/yr), and gold's crisis convexity ($5,500 in AI bust) offer superior risk-adjusted returns.",
    nonConsensusZh:
      "在欧美私行普遍死守美股之际，果断将美股与亚太除日本降为中性、独宠欧元区；固收中逆势看好美国高收益债（~8.3%，60% 为 BB 级、违约率 ~2%）；并罕见给出精确交易刻度：USDCNY 6.45、黄金跌破 $4,000 坚决买。",
    nonConsensusEn:
      "Breaks with private-bank peers by neutralizing US equities and overweighting Eurozone (+15% EPS); constructively backs US HY (~8.3% yield, 60% BB) and sets crisp execution rules: USDCNY 6.45 and buy gold dips below $4,000.",
    keyNumbers: [
      { labelZh: "基准 S&P / 10Y", labelEn: "Base S&P / UST 10Y", value: "8,200 / 4.75%" },
      { labelZh: "黄金 / 铜目标", labelEn: "Gold / Copper Target", value: "$5,000 / $15.5k" },
      { labelZh: "全球电网 26→30", labelEn: "Grid Spend 26→30", value: "$500B → $3T/yr" },
      { labelZh: "MSCI China / CNY", labelEn: "MSCI CN / USDCNY", value: "79 / 6.45" },
    ],
    portfolioMoveZh:
      "超配欧元区、美股等权、工业与医疗；增配 2–10 年优质债、EM 债（~7.1%）与精选美高收益债；跌破 $4,000 分批买黄金，长线配铜、电网与长寿经济；亚洲精选中国医疗与金融。",
    portfolioMoveEn:
      "Overweight Eurozone, US equal-weight, Industrials, and Healthcare; own 2–10y IG, EM debt (~7.1%), and selective US HY; buy gold <$4,000, copper, grids, and China healthcare/financials.",
    blindSpotZh:
      "对欧元区股票（+15% 盈利预期）配置偏积极，与高盛、巴克莱及 ABN AMRO 提示的欧洲能源成本、法国大选及中国制造竞争形成明显分歧。",
    blindSpotEn:
      "Carries relatively high conviction in Eurozone equities (+15% EPS), diverging from Goldman, Barclays, and ABN AMRO warnings on energy costs, French elections, and Chinese competition.",
    falsificationZh:
      "若 20% 概率的 AI 生产率爆发提前实现（标普冲至 9,500、黄金回落至 $3,800），中性股票仓位将显著跑输。",
    falsificationEn:
      "Lags meaningfully if the 20% Goldilocks productivity boom sends S&P 500 to 9,500 and pulls gold down to $3,800.",
  },
  4: {
    id: 4,
    politeSayZh: "随着周期趋于成熟、盈利增速放缓，跨资产相关性改善，精选外汇与固收更具吸引力。",
    politeSayEn: "As the cycle matures and earnings moderate, improving correlations enhance selective FX and fixed income.",
    realSignalZh:
      "核心结论集中在两条线：美股盈利增速预计由 2026 年的 36% 回落至 2027 年的 11%；外汇端远期定价尚未充分反映人民币与日元的升值空间。",
    realSignalEn:
      "Two core takeaways anchor the outlook: S&P 500 EPS growth slows sharply from 36% to 11%, while forward FX markets underprice appreciation potential in CNY and JPY.",
    oneLineZh: "美股盈利增速由 36% 放缓至 11%，高质量债券重获股债对冲功能；外汇端最明确的多头是人民币 (CNY) 与日元。",
    oneLineEn: "S&P EPS decelerates from 36% to 11% as quality bonds reclaim equity-hedge value; long CNY and JPY stand out as top FX convictions.",
    mechanismZh:
      "企业利润占 GDP 已达历史峰值，AI 投资斜率一旦放缓，股市对任何增长裂痕都会格外敏感；此时只要能源价格回落，美债就会重新在股市回调时上涨。外汇端则回归经常账户硬账本：中国创纪录顺差叠加汇率起始显著低估，远期市场严重低估了人民币升值斜率。",
    mechanismEn:
      "With corporate profits at record GDP shares, moderating capex makes equities fragile to growth scares — just as cooling energy allows Treasuries to rally on risk-off days. In FX, record Chinese trade surpluses and deep starting undervaluation force CNY appreciation faster than forwards price.",
    nonConsensusZh:
      "直接把做多人民币与日元放上头牌，同时点破一个高赔率期权交易：在 2027 年 4 月法国总统大选前，欧元下行保护定价偏便宜。",
    nonConsensusEn:
      "Elevates long CNY and JPY to top conviction trades while highlighting cheap EUR downside protection ahead of France's April 2027 presidential election.",
    keyNumbers: [
      { labelZh: "S&P EPS 26→27", labelEn: "S&P EPS 26→27", value: "36% → 11%" },
      { labelZh: "顶级外汇多头", labelEn: "Top FX Longs", value: "CNY · JPY" },
      { labelZh: "政治风险窗口", labelEn: "Political Event", value: "法国 4 月总统大选" },
      { labelZh: "组合机制回归", labelEn: "Regime Shift", value: "债券重获负相关性" },
    ],
    portfolioMoveZh:
      "重新补齐高质量债券的对冲仓位；外汇端做多人民币与日元，4 月法国大选前布局欧元下行保护；股票端降低对 AI 资本开支线性扩张的依赖。",
    portfolioMoveEn:
      "Rebuild high-quality bond hedges; hold long CNY and JPY; buy EUR downside protection into April's French vote; cut linear bets on accelerating AI capex.",
    blindSpotZh:
      "债券重获股债对冲属性的前提是油价回落且二次通胀不再发生；若能源供给冲击重演，股债正相关性可能再度抬升。",
    blindSpotEn:
      "Bonds regaining equity-hedge properties depends on cooling crude and no second inflation wave; a renewed energy supply shock would undermine duration protection.",
    falsificationZh:
      "若能源价格再度冲高引发二次通胀，债券缓冲失效；若贸易摩擦升级迫使中方放弃汇率稳定，CNY 多头承压。",
    falsificationEn:
      "Invalidated if renewed energy inflation breaks bond hedging or trade escalation prompts Beijing to weaken CNY.",
  },
  5: {
    id: 5,
    politeSayZh: "在复杂多变的利率与地缘环境中，投资者需要保持灵活、以数据为依据管理分散度。",
    politeSayEn: "In a complex rate and geopolitical backdrop, stay agile and manage diversification empirically.",
    realSignalZh:
      "信用指标已先于权益发出谨慎信号：美国科技 IG 债利差 20 年来首次高出 IG 大盘（+12bp vs 均值 -28bp），同时私募直贷中超过 $500B（占比 19%）暴露于面临 AI 替代压力的 SaaS 资产。",
    realSignalEn:
      "Credit markets are flashing caution ahead of equities: US Tech IG OAS sits positive vs. broad IG (+12bp vs. -28bp 20y avg) for the first time, while >$500B (19%) of private direct loans sit in AI-exposed SaaS.",
    oneLineZh: "油价与利率决定 2027 节奏：拉响科技债 OAS +12bp 与 $500B SaaS 直贷双预警，用 33/33/33 三因子与 JAZZ 12 轨替代盲目分散。",
    oneLineEn: "Energy and cost of money rule 2027: surfaces +12bp Tech IG OAS and >$500B SaaS credit warnings, replacing label diversification with 33/33/33 factors and 12 JAZZ triggers.",
    mechanismZh:
      "美伊冲突迫使美联储主席 Warsh 与欧央行重启加息、把美英日长债推上 20 年高位。高息环境下，同一个 AI 周期同时寄生在美股、30% 的 MSCI EM（三家亚洲芯片商）、科技 IG 债和 SaaS 私募直贷里。不穿透底层风险因子、不提前写好触发阈值，盘中一定手忙脚乱。",
    mechanismEn:
      "Post-Iran inflation forced Chair Warsh and the ECB to hike, lifting sovereign yields to 20-year highs. At these rates, the same AI cycle sits inside US tech, 30% of MSCI EM, Tech IG credit, and SaaS direct loans — making factor-level risk control and pre-agreed triggers essential.",
    nonConsensusZh:
      "披露家办“65% 重视 AI 却 79% 零基建”的错配，并罕见同时低配欧洲与日本股市；用 15 年实证给出高波动市最优权益底座：33% 质量 + 33% 动量 + 33% 低波。",
    nonConsensusEn:
      "Exposes the 65%-vs-79% family-office AI infrastructure gap, cautiously underweights both Europe and Japan, and backs a 15-year empirically optimal 33/33/33 Quality-Momentum-MinVol equity core.",
    keyNumbers: [
      { labelZh: "科技 IG 债 OAS", labelEn: "Tech IG OAS vs Broad", value: "+12bp (均值 -28bp)" },
      { labelZh: "SaaS 私募直贷敞口", labelEn: "SaaS Direct Loans", value: ">$500B (占 19%)" },
      { labelZh: "对冲基金 20–25 年化", labelEn: "HF 20–25 Return", value: "8.02% (Q2 +$45B)" },
      { labelZh: "最优三因子配比", labelEn: "Optimal Equity Mix", value: "33质+33动+33低波" },
    ],
    portfolioMoveZh:
      "美股走三因子核心（超配科技/能源/医疗）；固收抓 IG（5.86%）与 EM 美元债（6.88%），美债久期压在 3–5 年；超配实体基建、PE 二级与对冲基金，严格按 12 项指标调仓。",
    portfolioMoveEn:
      "Run US equities via 33/33/33 factors (Tech/Energy/Healthcare); own IG (5.86%) & EM USD (6.88%) at 3–5y US duration; overweight real infra, PE secondaries, and hedge funds via 12-track discipline.",
    blindSpotZh:
      "将美债久期压缩在 3–5 年且同时低配欧日股市；若 Warsh 缩表推进温和或通胀超预期回落，长久期债券与非美估值修复阶段可能跑输。",
    blindSpotEn:
      "Short 3–5y US duration paired with caution on European and Japanese equities risks underperforming if Warsh's balance-sheet review proves mild or inflation falls faster.",
    falsificationZh:
      "若 2027 年初 Warsh 框架评估偏鸽叠加能源价格急跌，长久期主权债与欧日股市将跑赢该偏美股/短久期方案。",
    falsificationEn:
      "Challenged if Chair Warsh's early-2027 review proves dovish alongside falling oil, lifting long bonds and European/Japanese stocks.",
  },
  6: {
    id: 6,
    politeSayZh: "全球结构性资本需求保持旺盛，出资方应把握更有利的条款环境，平衡增长与安全。",
    politeSayEn: "Structural capital demand remains robust; capital providers can command better terms across growth and security.",
    realSignalZh:
      "资本供需逆转后，出资方重新掌握条款定价权：AI 与能源基础设施优先通过附带保护条款的高级债权获取固定息差，股权风险仅配置给现金流壁垒稳固的龙头企业。",
    realSignalEn:
      "With capital scarce, lenders regain term-setting power: AI and energy infrastructure are best accessed via protected senior credit, reserving equity risk for dominant cash-flow franchises.",
    oneLineZh: "资本从过剩逆转为稀缺，出资方重掌条款定价权：AI 领域执行“债权投基建、股权投龙头”，叠加国防/能源/回流主线。",
    oneLineEn: "Capital scarcity restores lender power: take covenanted credit exposure to AI infrastructure while reserving equity risk for hyperscalers, AI-native winners, and security themes.",
    mechanismZh:
      "累计超 $2T 的 AI 资本开支由仅 1% 的头部企业发动，同时主权国家大举扩张国防与能源独立投入，资本供需彻底逆转。资金稀缺时代，投资者不需要为了追收益而放弃风控条款，可以通过资本结构分层同时获取固定息差与龙头股权回报。",
    mechanismEn:
      "With >$2T in AI capex driven by just 1% of firms alongside sovereign defense and energy spending, capital has flipped from surplus to scarcity — allowing lenders to demand real yields and covenants rather than stretching down the quality curve.",
    nonConsensusZh:
      "在所有人争论“AI 是泡沫还是革命”时，跳出非黑即白的股票思维，给出最具机构实操性的资本结构套利法则：同一条产业链，上层拿股权、底层拿债权。",
    nonConsensusEn:
      "Bypasses the binary 'AI bubble vs. boom' debate with a sharp capital-structure play: own senior debt in capital-intensive infrastructure and equity only in cash-generative cloud and AI-native leaders.",
    keyNumbers: [
      { labelZh: "2026 AI 市值增量", labelEn: "2026 AI Mkt Cap", value: "+$7T" },
      { labelZh: "AI 累计资本开支", labelEn: "Cumulative AI Capex", value: ">$2T (1% 企业)" },
      { labelZh: "2026 原油脉冲", labelEn: "2026 Crude Surge", value: "+90% (伊朗冲突)" },
      { labelZh: "三大安全主线", labelEn: "3 Security Pillars", value: "国防 · 能源 · 回流" },
    ],
    portfolioMoveZh:
      "债权端锁定高息 IG 债与带强保护条款的 AI 基建私募信贷；股权端持有超大规模云厂、AI 原生公司以及国防、能源独立与制造业回流龙头。",
    portfolioMoveEn:
      "Pair high-grade bonds and covenanted AI-infrastructure private credit with equities in hyperscalers, AI-native leaders, defense, energy independence, and reshoring.",
    blindSpotZh:
      "对部分单一租户数据中心私募债的信用安全垫假设偏乐观；若 AI 变现节奏放缓触发租约重谈，相关债权仍面临估值折让风险。",
    blindSpotEn:
      "May overestimate downside protection in single-tenant data-center private debt if slower AI monetization forces lease renegotiations.",
    falsificationZh:
      "若云大厂资本开支收缩引发数据中心租约与再融资承压，私募基建债权将出现利差扩大与违约分化。",
    falsificationEn:
      "Vulnerable if hyperscaler capex cuts impair single-tenant data-center refinancing and widen private-infra spreads.",
  },
  7: {
    id: 7,
    politeSayZh: "通胀粘性与地缘供给冲击提高宏观不确定性，传统静态股债配置需要主动管理升级。",
    politeSayEn: "Sticky inflation and geopolitical supply shocks raise macro uncertainty, requiring active upgrades to static 60/40.",
    realSignalZh:
      "18 家机构中唯一将布伦特原油 $90–$120 直接写入基准的模型，同时给出 30% 中东全面冲突与 35% 美欧衰退概率；若能源供给冲击持续，静态 60/40 将面临股债同步回撤。",
    realSignalEn:
      "The only house embedding $90–$120 Brent into its base case alongside 30% regional war tail risk and 35% US/EU recession odds — leaving static 60/40 vulnerable to joint equity-bond drawdowns.",
    oneLineZh: "全市场最清醒的能源衰退派：中东泥潭令油价卡在 $90–$120（30% 全面战争尾部），美欧衰退概率 35%，逆势抄底私募房地产。",
    oneLineEn: "Most hawkish oil and macro call: a Middle East quagmire holds crude at $90–$120 (30% war tail) with 35% US/EU recession odds, while making an early contrarian bet on private real estate.",
    mechanismZh:
      "需求衰退时央行能降息救市，但供给冲击主导的油价冲高会制约央行政策空间于“控通胀还是保增长”的死胡同。利润受挤压 + 降息无望 = 股债同跌，唯有主动曲线管理、能源对冲和已经跌透的实物地产能扛过滞胀窗口。",
    mechanismEn:
      "Central banks rescue demand recessions, not supply shocks. $90–$120 oil squeezes margins while trapping CPI above 2%, flipping stock-bond correlation positive and rewarding energy hedges, active credit, and washed-out private real estate.",
    nonConsensusZh:
      "与高盛（$78）和摩根士丹利（$75）针锋相对；同时在市场仍对地产心有余悸之际，率先把经历充分出清的私募房地产列为 2027 早期复苏延伸机会。",
    nonConsensusEn:
      "Squarely contradicts GS ($78) and MS ($75) on crude, while making a distinct contrarian call that repriced private real estate is entering an early recovery extension.",
    keyNumbers: [
      { labelZh: "基准油价区间", labelEn: "Base Oil Range", value: "$90–$120/bbl" },
      { labelZh: "全面战争概率", labelEn: "All-Out War Odds", value: "30%" },
      { labelZh: "美 / 欧 / 中衰退概率", labelEn: "Recession Odds", value: "35% / 35% / 30%" },
      { labelZh: "数据中心支出", labelEn: "Data Center Capex", value: ">$800B" },
    ],
    portfolioMoveZh:
      "放弃机械 60/40，增配能源与通胀对冲；公开债市转向主动曲线与利差策略；私募端做私募信贷/ABF 相对价值并逢低布局私募房地产。",
    portfolioMoveEn:
      "Ditch static 60/40 for energy/inflation hedges, active fixed income, private credit/ABF relative value, and discounted early-cycle private real estate.",
    blindSpotZh:
      "若地缘局势超预期缓和、油价跌破 $80，偏重防御、能源与通胀保护的配置将在风险偏好回升行情中落后于成长股。",
    blindSpotEn:
      "Should geopolitical tensions ease and Brent fall below $80, a defensive, energy-heavy stance would lag a growth-led risk rally.",
    falsificationZh:
      "若中东达成实质停火、油价迅速回落至 $70–$80 区间，滞胀交易将迅速逆转。",
    falsificationEn:
      "Reverses sharply if a Middle East ceasefire sends oil back to $70–$80 and restarts global multiple expansion.",
  },
  8: {
    id: 8,
    politeSayZh: "鉴于美股集中度高企，建议把握欧洲结构性改革、AI 产业链外溢与另类实物主题带来的分散机遇。",
    politeSayEn: "Given elevated US concentration, diversify into European reforms, broader AI ecosystems, and real-asset themes.",
    realSignalZh:
      "美股前 10% 公司（165 家）占全市场 78% 市值，半导体指数 2026 年下半年已出现逾 20% 回调。配置重点由高拥挤度芯片转向欧洲结构改革、电网、水冷与商业太空基建。",
    realSignalEn:
      "With 165 companies holding 78% of US equity value and semis already down >20% in H2 2026, capital should rotate from crowded chips toward European reforms, grids, water cooling, and space infrastructure.",
    oneLineZh: "美股前 10% 市值集中度达 78%（165 家公司）：转向“新欧洲”国防与德国养老金改革，并独辟水资源与商业太空基建。",
    oneLineEn: "Top-decile US market cap hits 78% across 165 firms — pivot into New Europe's defense/pension catalysts plus water infrastructure and commercial space.",
    mechanismZh:
      "指数表面分散、实质高度绑定同一条算力周期（半导体 6–10 月 >20% 回撤就是预演）。真正能脱离美国科技贝塔的，只有带制度硬催化的区域重估（德国养老金与国防电气化）以及 AI 扩张绕不开的物理配套（数据中心冷却水、低轨商业太空）。",
    mechanismEn:
      "Headline US indices mask extreme single-factor risk (previewed by the >20% June–Oct 2026 chip pullback). Escaping US tech beta requires institutional catalysts (German pension & defense spend) and non-consensus physical bottlenecks (water cooling, commercial space).",
    nonConsensusZh:
      "反常识判断跨大西洋裂痕不会击垮欧洲，反而推动“新欧洲”加速自主整合；且是 18 家中唯一把“水资源”和“商业太空”单列为年度核心资产主题的机构。",
    nonConsensusEn:
      "Argues transatlantic friction galvanizes rather than breaks Europe ('New Europe'), and stands alone among the 18 houses in elevating Water and Commercial Space into top-10 themes.",
    keyNumbers: [
      { labelZh: "美股前 10% 市值占比", labelEn: "Top Decile US Cap", value: "78% (165 家公司)" },
      { labelZh: "半导体 6–10 月回撤", labelEn: "Semi Pullback", value: ">20% (Jun–Oct 26)" },
      { labelZh: "欧洲结构催化", labelEn: "Europe Catalyst", value: "德国养老金 + 国防" },
      { labelZh: "差异化实物主题", labelEn: "Unique Themes", value: "水资源 · 商业太空" },
    ],
    portfolioMoveZh:
      "超配“新欧洲”电气化/国防龙头与新兴市场；AI 仓位向瓶颈供应商、Agent 软件与网安扩散；加配水务基建、商业太空与转型期美国商业地产。",
    portfolioMoveEn:
      "Overweight New Europe (electrification, defense, German reform) and EM; broaden AI into bottlenecks, agents, and cyber; add water, commercial space, and selective US real estate.",
    blindSpotZh:
      "对欧洲改革与盈利兑现的预期偏向积极，对欧洲立法节奏、法国财政摩擦及中国制造业竞争的制约估计相对克制。",
    blindSpotEn:
      "Carries constructive domestic conviction on Europe, potentially underestimating legislative delays, French fiscal friction, and Chinese export competition.",
    falsificationZh:
      "若德国养老金立法延期或美欧关税全面升级，“新欧洲”重估窗口将明显延后。",
    falsificationEn:
      "Delayed if German pension reform stalls or transatlantic tariffs escalate faster than European domestic spending.",
  },
  9: {
    id: 9,
    politeSayZh: "AI 商业化加速与亚洲基本面改善将带来多元增长与收益机会，建议保持均衡配置。",
    politeSayEn: "Accelerating AI commercialization and resilient Asian fundamentals create balanced growth and income opportunities.",
    realSignalZh:
      "预计 2027 年云大厂营收增速将首次超过资本开支增速，缓解市场对 AI 资本回报的担忧；大中华区配置以“中国 AI 创新 + 高股息”杠铃结构为主，减少对全面刺激的博弈。",
    realSignalEn:
      "Projects hyperscaler revenue growth overtaking capex growth in 2027 to validate AI ROI, while framing Greater China around a barbell of AI innovation and high-dividend cash flows.",
    oneLineZh: "AI 迎来商业化盈利拐点（2027 云营收增速反超 Capex），亚洲明确超配日韩港与中国“AI 创新 + 高股息”杠铃。",
    oneLineEn: "AI hits a commercialization inflection as 2027 cloud sales outgrow capex; overweight Japan, Korea, Hong Kong, and China's AI + dividend barbell.",
    mechanismZh:
      "Token 推理成本快速下降正把企业采用率从低基数推向加速期，使头部云厂营收增速有望在 2027 反超资本开支，缓解“只烧钱不赚钱”的估值压制。同时半导体股的剧烈波动表明，必须用高股息、债券和黄金给科技仓位装减震器。",
    mechanismEn:
      "Falling token costs unlock enterprise adoption from a low base, allowing 2027 cloud revenues to outpace capex and calm ROI fears — while recent semiconductor volatility proves tech exposure needs dividend, bond, and gold stabilizers.",
    nonConsensusZh:
      "当多数欧美行对港股和中国维持观望时，汇丰旗帜鲜明超配香港、日本、韩国，并将中国包装成兼顾进攻与收息的“AI 创新 + 高股息”杠铃，而非赌全面复苏。",
    nonConsensusEn:
      "Breaks with cautious Western peers by explicitly overweighting Hong Kong alongside Japan and Korea, framing China as a precision AI + high-dividend barbell rather than a macro gamble.",
    keyNumbers: [
      { labelZh: "2027 商业化拐点", labelEn: "2027 Inflection", value: "云营收增速 > Capex" },
      { labelZh: "2030 AI 基建累计", labelEn: "AI Infra by 2030", value: ">$6T" },
      { labelZh: "亚洲明确超配", labelEn: "Asia Overweights", value: "日本 · 韩国 · 香港" },
      { labelZh: "中国核心打法", labelEn: "China Playbook", value: "AI 创新 + 高股息" },
    ],
    portfolioMoveZh:
      "超配美股科技与日/韩/港股市；中国执行“AI 创新 + 高股息”杠铃；配置电力、国防与战略材料基建，用高息股、优质债和黄金构建多元现金流。",
    portfolioMoveEn:
      "Overweight US tech plus Japan, Korea, and Hong Kong; run China's AI + high-dividend barbell; own power/defense infra and diversify income across dividends, bonds, and gold.",
    blindSpotZh:
      "对美国云厂商 2027 年营收反超资本开支的判断较具信心，但未充分纳入中国低成本开源模型对云 API 定价的潜在挤压。",
    blindSpotEn:
      "Relies on US hyperscaler sales overtaking capex without fully pricing potential API margin compression from lower-cost Chinese open-source models.",
    falsificationZh:
      "若 2027H1 云大厂财报显示营收增速仍落后于 Capex，或亚洲出口遭遇新一轮惩罚性关税，需下调科技与亚洲敞口。",
    falsificationEn:
      "Challenged if H1 2027 cloud earnings show revenue still trailing capex or new tariffs disrupt Asian exports.",
  },
  10: {
    id: 10,
    politeSayZh: "尽管利率维持高位，全球增长仍具韧性，欧洲一体化、拉美改革与亚洲转型带来长期机遇。",
    politeSayEn: "Global activity holds up despite higher yields, with institutional progress in Europe, LatAm, and Asia.",
    realSignalZh:
      "强调“高名义增长支撑利率与股市同步抬升”的逻辑，将视线从美股扩展至制度改革红利区域：欧洲共同债券（Eurobonds）、阿根廷 RIGI、巴西软着陆与中国“十五五”转型。",
    realSignalEn:
      "Highlights nominal growth supporting both higher rates and equities, extending focus beyond US stocks toward structural catalysts in Eurobonds, Argentina's RIGI, Brazil, and China's 15th Five-Year Plan.",
    oneLineZh: "拆解“股市涨 + 收益率升”悖论，系统绘制欧洲金融一体化、拉美资源/改革周期与中国“十五五 + AI+”路线图。",
    oneLineEn: "Decodes the rising-yields/rising-equities paradox while mapping overlooked structural catalysts in Eurobonds, LatAm reforms, and China's 15th Five-Year Plan.",
    mechanismZh:
      "只要名义增长与盈利韧性跑赢粘性通胀带来的贴现率抬升，股市和长端利率就能同步上行。当美股估值拥挤、资金寻找新去处时，具备制度深化（欧洲银行业联盟/Eurobonds、阿根廷 RIGI 投资法案）和全球南方贸易枢纽地位的经济体将承接溢出资本。",
    mechanismEn:
      "Equities and yields climb together as long as nominal earnings resilience outruns higher discount rates. With US valuations crowded, capital flows toward institutional reforms (European Banking Union/Eurobonds, Argentina's RIGI) and Global South trade hubs.",
    nonConsensusZh:
      "唯一把拉美（墨西哥近岸、巴西降息软着陆、智利/秘鲁铜矿、阿根廷能源改革）和欧洲联合债制度放在与中美同等战略高度系统拆解的报告。",
    nonConsensusEn:
      "Uniquely puts LatAm structural plays (Mexico nearshoring, Brazil soft landing, Andean copper, Argentina energy) and Eurobonds on equal strategic footing with the US and China.",
    keyNumbers: [
      { labelZh: "核心市场悖论", labelEn: "Core Paradox", value: "股涨 + 利率升并存" },
      { labelZh: "欧洲制度进展", labelEn: "EU Catalysts", value: "Eurobonds + 银行业联盟" },
      { labelZh: "拉美核心配置方向", labelEn: "LatAm Catalysts", value: "阿根廷RIGI · 巴西 · 墨西哥" },
      { labelZh: "中国政策主轴", labelEn: "China Policy Anchor", value: "十五五 + AI+" },
    ],
    portfolioMoveZh:
      "在核心欧美仓位之外，配置欧洲金融一体化受益标的与拉美精选（墨西哥出口、巴西利率下行、智利/秘鲁铜矿、阿根廷能源），并跟踪中国向全球南方贸易再平衡。",
    portfolioMoveEn:
      "Supplement core holdings with European financials/integration plays and selective LatAm (Mexico, Brazil, Chile/Peru copper, Argentina energy) alongside China's Global South pivot.",
    blindSpotZh:
      "拉美与欧洲外围资产对全球美元流动性高度敏感；若长端美债利率因财政压力失控上行，此类市场往往率先承压。",
    blindSpotEn:
      "Latin American and peripheral European allocations remain sensitive to global dollar liquidity if long-end Treasury yields spike.",
    falsificationZh:
      "若粘性通胀导致美债长端失控刺破估值悖论，拉美与欧洲周期资产将面临美元回流冲击。",
    falsificationEn:
      "Breaks if runaway long-end US yields snap the equity-yield paradox and trigger capital flight back into USD.",
  },
  11: {
    id: 11,
    politeSayZh: "全球经济在 2027 年有望加速至 2.8%，AI 投资与能源缓和构成主要顺风，但欧洲仍面临结构阻力。",
    politeSayEn: "Global growth should accelerate to 2.8% in 2027 on AI investment and easing energy, while Europe lags.",
    realSignalZh:
      "两项核心定量测算决定 2027 年节奏：$1.8T 名义 AI 投资脉冲预计在 2027 上半年见顶，随后增速斜率放缓；中国 4.5% 增长由强出口支撑，预计对德国 GDP 形成 -0.3pp 拖累。",
    realSignalEn:
      "Two quantitative calls shape 2027 pacing: the $1.8T nominal AI capex impulse peaks in H1 2027 before moderating, while China's export-led 4.5% growth trims German GDP by roughly -0.3pp.",
    oneLineZh: "全球 GDP 2.8%、布油年底 $78；$1.8T AI 支出拉动美真实 GDP +0.6pp（脉冲 H1 见顶），中国 4.5% 强出口对德国形成 -0.3pp 拖累。",
    oneLineEn: "Global GDP hits 2.8% as Brent cools to $78; $1.8T AI capex lifts US 'true' GDP +0.6pp (impulse peaking H1 2027), while China's export-led 4.5% growth shaves -0.3pp off Germany.",
    mechanismZh:
      "2027 宏观动能来自“油价回落至 $78 消除成本拖累 + 前置式 $1.8T AI 投资（同比暴增 $700B）+ 春季关税通胀基数消退”。这一组合利好美、日（财政拉动 +0.7pp）、英及韩台芯片出口，却把欧洲夹在滞后能源成本与中国制造竞争之间。",
    mechanismEn:
      "Normalizing oil ($78/bbl), front-loaded $1.8T AI capex (+$700B YoY), and fading US spring tariff base effects lift the US, Japan (+0.7pp fiscal boost), UK, Korea, and Taiwan — while squeezing Europe between delayed energy pass-through and Chinese industrial competition.",
    nonConsensusZh:
      "罕见用宏观模型直接量化“中国制造出口对欧洲的负溢出”（德国 -0.3pp、中欧 -0.2pp），同时确认民主党赢下 2026 年 11 月中期选举后会逆转 2025 法案部分支出削减。",
    nonConsensusEn:
      "Explicitly quantifies China's export spillover onto Europe (-0.3pp Germany, -0.2pp Central Europe) and notes the Nov 2026 Democratic midterm sweep will reverse parts of the 2025 spending cuts.",
    keyNumbers: [
      { labelZh: "全球 / 中国 GDP", labelEn: "Global / China GDP", value: "2.8% / 4.5%" },
      { labelZh: "名义 AI 投资 26→27", labelEn: "Global AI 26→27", value: "$1.1T → $1.8T" },
      { labelZh: "AI 拉动全球 / 美 GDP", labelEn: "AI GDP Lift", value: "+0.4pp / +0.6pp" },
      { labelZh: "年底布油 / 日本财政", labelEn: "Brent / JP Fiscal", value: "$78 / +0.7pp" },
    ],
    portfolioMoveZh:
      "宏观超配美、日、英及受益于 AI 出口的韩台；低配欧洲（德国竞争压力 + 法国赤字）；把握春季美国关税基数消退带来的债市做多窗口。",
    portfolioMoveEn:
      "Tilt macro exposure to the US, Japan, UK, Korea, and Taiwan; underweight Europe (German export squeeze, French deficit); watch spring US disinflation for bond entry.",
    blindSpotZh:
      "基准情景高度依赖布伦特原油回落至 $78，且假设 AI 带来的白领岗位替代不会在 2027 年提前反映到失业率中。",
    blindSpotEn:
      "The baseline depends heavily on Brent falling to $78 and assumes AI-related labor displacement does not materially lift unemployment during 2027.",
    falsificationZh:
      "若伊朗局势反复令油价滞留高位，或 AI 裁员替代提前冲击消费，2.8% 全球增长基准将全面下修。",
    falsificationEn:
      "Broken if renewed Iran oil spikes keep crude elevated or earlier AI job displacement hits US consumption.",
  },
  12: {
    id: 12,
    politeSayZh: "随着私营部门韧性延续与盈利扩散，投资者应超越高度集中的科技巨头，寻找更广泛的价值与收益机会。",
    politeSayEn: "As private-sector resilience continues, look beyond concentrated mega-cap tech for broader equity and income returns.",
    realSignalZh:
      "给出清晰的利率估值标尺：10Y 美债在 5.0%–5.5% 属常态区间，6.0% 为估值承压警戒线；过去 6 个月付费 AI Token 增长 +821% 验证了真实需求，但收益正从算力巨头向软件及非美市场扩散。",
    realSignalEn:
      "Establishes a clear rate threshold — 5.0%–5.5% US 10Y is normal, 6.0% is the valuation redline — while +821% 6-month paid AI token growth confirms real demand broadening beyond mega-cap chips.",
    oneLineZh: "付费 AI Token 过去 6 个月增长 +821% 验证真实需求，但巨头分化加剧；守住 10Y 美债 6.0% 红线，向美股中盘、非美、AAA CLO 与折价地产债扩散。",
    oneLineEn: "+821% 6-month paid AI token growth validates real demand while hyperscaler correlations break; track the 6.0% US 10Y redline and broaden into mid-caps, ex-US, AAA CLOs, and discounted CRE credit.",
    mechanismZh:
      "当私营部门资产负债表健康、油价回稳至 $70–$90 且加息接近尾声，市场不再为少数算力巨头的资本开支故事给溢价，而是按资本回报率重新定价。只要 10Y 美债不破 6.0%，弱美元与巨大估值折价就会把资金推向美股中盘、价值和非美市场。",
    mechanismEn:
      "Healthy private balance sheets, $70–$90 oil, and peaking policy rates shift returns from capex spenders to broader value, mid-caps, and ex-US markets — provided US 10Y yields remain inside the 5.0%–5.5% band below 6.0%.",
    nonConsensusZh:
      "拒绝把 5%+ 美债妖魔化，清晰区分“5–5.5% 常态带”与“6.0% 警戒线”；另类收益端独辟蹊径推荐浮息 AAA CLO 搭配较 2022 峰值折价约 20% 的私募房地产信贷。",
    nonConsensusEn:
      "Refuses to panic over 5%+ Treasury yields by separating a 5.0%–5.5% normal band from a 6.0% danger line, while pairing equity broadening with floating AAA CLOs and private CRE debt ~20% off 2022 peaks.",
    keyNumbers: [
      { labelZh: "付费 Token 半年增速", labelEn: "Paid Tokens (6M)", value: "+821%" },
      { labelZh: "美 AI 基建 26→27", labelEn: "US AI Capex", value: ">$900B → $1.4T" },
      { labelZh: "10Y 美债常态 / 警戒", labelEn: "US 10Y Band / Alert", value: "5–5.5% / 6.0%" },
      { labelZh: "私募地产信贷折价", labelEn: "CRE Debt Discount", value: "~20% vs 2022" },
    ],
    portfolioMoveZh:
      "从超大盘科技向美股中盘、价值及欧/日/新兴市场扩散；AI 内部转向软件与数据平台；收益端配曲线腹部债、浮息 AAA CLO 与折价私募地产信贷。",
    portfolioMoveEn:
      "Rotate from mega-cap tech into US mid-caps, value, Europe, Japan, and EM; shift AI toward software/data platforms; capture yield via belly bonds, AAA CLOs, and private CRE credit.",
    blindSpotZh:
      "盈利扩散策略对两类风险敏感：一是 10Y 美债突破 6.0% 引发全市场估值收缩，二是债务驱动型 AI 支出减速波及韩台芯片与新兴市场。",
    blindSpotEn:
      "Broadening trades remain vulnerable if 10Y yields breach 6.0% or if debt-financed AI capex slows and weighs on Asian semiconductor suppliers.",
    falsificationZh:
      "若 10Y 美债突破 6.0% 或债务融资型 AI 投资大幅回撤波及韩台链，扩散逻辑将切换为全面避险。",
    falsificationEn:
      "Invalidated if US 10Y breaches 6.0% or an AI capex pullback triggers broad risk-off across the US, Korea, and Taiwan.",
  },
  13: {
    id: 13,
    politeSayZh: "欧美央行面临能源与增长的微妙平衡，中国则在政策托底与结构改革中逐步企稳。",
    politeSayEn: "Western central banks face a delicate energy-growth balance while China stabilizes through targeted policy and reform.",
    realSignalZh:
      "欧美受能源与通胀粘性制约，央行仍需防范二次紧缩；中国则处于相反的宏观周期位置——ING 判断通缩最严峻阶段已过，反内卷政策与定向宽松正推动价格温和修复。",
    realSignalEn:
      "Western central banks remain constrained by energy and sticky inflation, whereas China sits in the opposite cycle: ING views the worst of deflation as past under anti-involution and targeted easing.",
    oneLineZh: "油价与数据中心抢电决定欧美央行是否充当“熔断器”；中国最坏通缩期已过，反内卷治理叠加 PBoC 独立宽松成最大反差。",
    oneLineEn: "Oil and data-center power bottlenecks decide if Western central banks act as a circuit breaker; China's worst deflation is over under anti-involution and lone PBoC easing.",
    mechanismZh:
      "2027 年的增长上限不在需求端，而在能源与电网弹性。数据中心与工业/居民抢电加剧了欧洲本就脆弱的工业能源劣势；反观中国，既没有能源通胀束缚，又在推进“反内卷”抑制恶性价格战，使 PBoC 成为唯一可以定向宽松的主要央行。",
    mechanismEn:
      "Power and energy supply elasticity caps Western growth, worsening Europe's industrial disadvantage as data centers compete for electricity. China has no inflation bind — allowing anti-involution margin repair alongside lone PBoC easing.",
    nonConsensusZh:
      "在主流外资仍对中国物价前景偏谨慎时，最旗帜鲜明地押注中国“通缩见底 + 反内卷修复盈利”，直接挑战市场对中国的惯性悲观定价。",
    nonConsensusEn:
      "Stands out among Western banks by explicitly calling the end of China's worst deflation phase as anti-involution curbs price wars and restores corporate margins.",
    keyNumbers: [
      { labelZh: "欧美政策核心开关", labelEn: "Western CB Switch", value: "油价 → 央行熔断器" },
      { labelZh: "物理瓶颈主战场", labelEn: "Physical Bottleneck", value: "数据中心电网抢电" },
      { labelZh: "PBoC 宽松空间", labelEn: "PBoC Easing Scope", value: "定向工具 + 10bp" },
      { labelZh: "中国盈利催化", labelEn: "China Margin Trigger", value: "反内卷 + 十五五" },
    ],
    portfolioMoveZh:
      "超配电网升级、发电装机与储能基建；回避缺乏能源主权的欧洲高能耗传统工业；在亚洲布局中国反内卷受益行业与政策宽松托底板块。",
    portfolioMoveEn:
      "Overweight grid upgrades, power generation, and storage; avoid energy-intensive European heavy industry; own China's anti-involution consolidation beneficiaries.",
    blindSpotZh:
      "自上而下治理“反内卷”的传导进度存在不确定性；若地产与居民消费修复偏慢，中国价格回升斜率可能低于预期。",
    blindSpotEn:
      "Top-down anti-involution policies may transmit more gradually than forecast if property stabilization and household consumption lag.",
    falsificationZh:
      "若高油价迫使欧美央行大幅加息触发衰退，或中国反内卷落地不及预期导致 PPI 再度转弱，逻辑需修正。",
    falsificationEn:
      "Challenged if sticky energy triggers a Western central-bank-led recession or China's producer prices slip back into deeper deflation.",
  },
  14: {
    id: 14,
    politeSayZh: "围绕拓宽机会、锁定收益与强化分散（BID）三大原则，审慎应对 2027 市场波动。",
    politeSayEn: "Stay anchored to Broaden, Income, and Diversification (BID) to navigate 2027 market volatility.",
    realSignalZh:
      "跨资产组合普遍存在隐性 AI 敞口重叠：股票、信用债、私募信贷与部分基建仓位均受同一轮美国 AI 投资周期支配，配置前必须先完成穿透式敞口审计。",
    realSignalEn:
      "Portfolios carry substantial hidden AI beta across equities, IG credit, private lending, and infrastructure; a look-through exposure audit must precede any rebalancing.",
    oneLineZh: "围绕 BID（拓宽、收益、真分散）重构组合：首要任务是穿透审计并削减跨股/债/私募的隐形 AI 敞口重叠。",
    oneLineEn: "Rebuild around BID (Broaden, Income, Diversification): first audit and trim hidden AI exposure stacked across equities, credit, private debt, and data-center infra.",
    mechanismZh:
      "金融产品越丰富，底层风险因子反而越容易趋同。高利率给了债券与亚太高息股足够厚的票息垫，组合管理的胜负手不再是赌单一风格，而是剥离同源 AI 贝塔、重建真正低相关的收益底仓，同时紧盯美国就业市场作为衰退晴雨表。",
    mechanismEn:
      "Modern multi-asset sleeves easily mask single-factor concentration. With yields elevated across bonds and APAC dividends, outperformance comes from stripping out duplicated AI beta and anchoring on genuine low-correlation income while watching US labor data.",
    nonConsensusZh:
      "把“跨资产 AI 重叠审计”放在所有配置建议的第一位，并在中国判断上精准切割：制造供应链强劲 vs 内需偏弱，拒绝一刀切看多或看空。",
    nonConsensusEn:
      "Elevates cross-asset AI overlap auditing to rule #1, and splits China cleanly into resilient manufacturing supply chains versus softer domestic demand rather than making a blunt macro call.",
    keyNumbers: [
      { labelZh: "核心行动框架", labelEn: "Core Framework", value: "BID (拓宽·收益·分散)" },
      { labelZh: "第一风控动作", labelEn: "First Risk Audit", value: "穿透 AI 跨资产重叠" },
      { labelZh: "宏观衰退晴雨表", labelEn: "Macro Barometer", value: "美国就业市场" },
      { labelZh: "亚太收益亮点", labelEn: "APAC Anchor", value: "高息股 + 日本改革" },
    ],
    portfolioMoveZh:
      "先测算穿透式 AI 敞口并压降重复仓位；向欧日、亚太高息股与美股价值板块拓宽；用高质量收益债与非 AI 实物资产稳固现金流。",
    portfolioMoveEn:
      "Audit look-through AI beta first; broaden into Europe, Japan, APAC dividends, and US value; anchor cash flow with high-grade bonds and non-AI real assets.",
    blindSpotZh:
      "高度分散的 BID 框架在震荡与下行期回撤控制突出，但若市场再度出现少数美股科技巨头单边领涨，短期相对基准表现可能承压。",
    blindSpotEn:
      "A broadly diversified BID framework limits drawdowns in volatile markets but may trail benchmarks if narrow US mega-cap leadership resumes.",
    falsificationZh:
      "若市场重演极端单边抱团、仅少数美国 AI 巨头领涨而其余板块停滞，分散策略短期跑输基准。",
    falsificationEn:
      "Lags temporarily if narrow US mega-cap concentration reasserts itself while ex-US and value sectors stall.",
  },
  15: {
    id: 15,
    politeSayZh: "市场广度扩大与资本成本抬升将拉大企业分化，主动管理与私募二级市场凸显配置价值。",
    politeSayEn: "Wider dispersion and higher capital costs favor active fundamental selection and private equity secondaries.",
    realSignalZh:
      "提出三项直接影响定价的结构判断：难以重演新一轮“七巨头”高度集中行情；约 5 年硬件折旧正将科技巨头估值锚从 ROE 拉回 ROIC（同时提示 NVIDIA 关键人风险）；32,000 家待退出 PE 企业为二级市场带来折价配置窗口。",
    realSignalEn:
      "Highlights three pricing realities: no repeat of narrow Mag-7 dominance; ~5-year server depreciation shifts valuation focus from ROE to ROIC (noting NVIDIA key-person risk); and 32,000 PE exit-backlog firms create secondary discounts.",
    oneLineZh: "不会再有下一个七巨头：5 年算力折旧迫使估值从 ROE 转向 ROIC，中期选举威胁 2028 AI 支出，32,000 家待退 PE 催生二级市场机会。",
    oneLineEn: "No next Mag 7: 5-year AI depreciation shifts valuation from ROE to ROIC, midterm policy threatens 10%–15% of 2028 capex, and 32,000 PE-backed firms fuel a Secondaries boom.",
    mechanismZh:
      "重资产算力投入（5 年折旧）遇上美国 $1T–$1.2T 年利息成本，历史 ROE 彻底失真，只有高 ROIC 且盈利持久的企业才能保住估值；同时底层非耐用品通胀高达 7%（远超 3.1% 工资增速），K 型消费分化加剧。一级市场则因 IPO 通道拥堵形成 32,000 家待退存量，买方定价权空前强大。",
    mechanismEn:
      "Asset-heavy compute spend (5-year depreciation) colliding with $1T–$1.2T US interest expense renders ROE obsolete versus ROIC, while 7% nondurables CPI vs. 3.1% wage growth deepens K-shaped consumer stress. In private markets, 32,000 exit-starved PE companies hand deep discounts to Secondaries buyers.",
    nonConsensusZh:
      "直指 2026 年 11 月民主党横扫中期选举可能削减 10%–15% 的 2028 AI Capex、公开质疑 NVIDIA 关键人治理风险；同时鲜明给出两大冠军——医疗健康（头号非科技 AI 受益者）与日本（美国外盈利持久性第一）。",
    nonConsensusEn:
      "Calls out post-Nov 2026 Democratic midterm risk to 10%–15% of 2028 AI capex and NVIDIA key-man governance risk, while naming Healthcare (#1 non-tech AI winner) and Japan (#1 ex-US durability).",
    keyNumbers: [
      { labelZh: "美债利息 / 云 IG 债", labelEn: "US Interest / Cloud IG", value: "$1–1.2T / $500B" },
      { labelZh: "待退出 PE 存量", labelEn: "PE Exit Backlog", value: "~32,000 家企业" },
      { labelZh: "2028 AI 政策风险", labelEn: "2028 Capex Risk", value: "10%–15% (中期选举)" },
      { labelZh: "非耐用品 CPI / 工资", labelEn: "Nondurables / Wages", value: "7.0% vs 3.1%" },
    ],
    portfolioMoveZh:
      "按 ROIC 主动精选盈利持久标的，重配医疗健康、日本股市与流动性阿尔法策略；私募端主攻 PE 二级市场 (Secondaries) 与联合投资，远离二线高杠杆算力债。",
    portfolioMoveEn:
      "Screen actively on ROIC; overweight Healthcare, Japan, and liquid alpha diversifiers; prioritize PE Secondaries and co-investments while avoiding speculative neocloud debt.",
    blindSpotZh:
      "基于主动管理与私募二级视角，对大型被动指数龙头凭借现金流与生态壁垒维持超额盈利的韧性评估相对保守。",
    blindSpotEn:
      "Reflects an active and private-secondary lens that may understate the durability of mega-cap index leaders' cash-flow moats.",
    falsificationZh:
      "若云大厂在不牺牲营收增速的前提下顺利压降 Capex 强度，且新国会监管温和，巨头 ROIC 担忧将显著缓和。",
    falsificationEn:
      "Eased if hyperscalers taper capex intensity without slowing revenue growth and post-midterm regulation stays light.",
  },
  16: {
    id: 16,
    politeSayZh: "全球经济将在资本开支驱动下展现韧性，但区域分化加剧，欧洲面临更温和的增长与政策转折。",
    politeSayEn: "Global growth stays resilient on capital spending, though regional divergence leaves Europe softer into a late-2027 policy pivot.",
    realSignalZh:
      "美欧中 $3.5T 资本开支（AI、国防与能源转型）抬高了全球中性利率并支撑名义增长，但欧元区基础增速已放缓至 0.7%，预计欧央行将在 2027 年四季度降息；AI 投资骤停构成最大尾部风险。",
    realSignalEn:
      "A $3.5T US/EU/China capex impulse lifts r* and sustains global growth, yet Eurozone underlying growth cools to 0.7% — prompting an ECB cut by Q4 2027 — with an abrupt AI capex halt as the primary tail risk.",
    oneLineZh: "美欧中 $3.5T 三驾马车投资抬升中性利率 r*，欧元区基础增速降至 0.7% 促使欧央行 Q4 降息，AI 投资骤停是主要尾部风险。",
    oneLineEn: "A $3.5T US/EU/China capex troika raises neutral rate r*, Eurozone underlying growth slows to 0.7% forcing Q4 2027 ECB cuts, and an AI bust is the sole shock large enough to break resilience.",
    mechanismZh:
      "AI、国防与能源转型三路投资同时发力，为美欧中提供 +0.9% GDP 脉冲（中美占全球净增 >75%），结构性拉高了实际中性利率 r*，因此看似严厉的政策利率实际紧缩度远低于以往。但欧洲财政退坡叠加能源成本与中国制造竞争（“中国冲击 2.0”），基本面明显弱于美国。",
    mechanismEn:
      "Simultaneous AI, defense, and energy capex ($3.5T; +0.9% GDP impulse, >75% from US and China) pushes r* higher, blunting tight rates. Europe still falters as fiscal support fades alongside energy costs and 'China Shock 2.0' competition.",
    nonConsensusZh:
      "正面反驳瑞银与 DWS 的欧洲复兴叙事（预测欧元区基础增速从 1.2% 降至 0.7%），大胆预判欧央行在 2026 年 12 月与 2027 年 3 月最后加息后，将于 2027Q4 掉头降息。",
    nonConsensusEn:
      "Directly counters UBS and DWS's Europe optimism (forecasting EU underlying growth falling 1.2% → 0.7%) and calls a decisive ECB pivot to rate cuts in Q4 2027 after final hikes in Dec 2026 and Mar 2027.",
    keyNumbers: [
      { labelZh: "美欧中三驾马车投资", labelEn: "Capex Troika", value: "$3.5T (+0.9% GDP)" },
      { labelZh: "中美占全球净脉冲", labelEn: "US+China Impulse", value: ">75%" },
      { labelZh: "欧元区基础增速 26→27", labelEn: "Eurozone GDP 26→27", value: "1.2% → 0.7%" },
      { labelZh: "欧央行转鸽降息", labelEn: "ECB Cut Pivot", value: "2027 Q4" },
    ],
    portfolioMoveZh:
      "欧美之间坚定偏重美国，低配欧元区并防法国财政波动；持有高质量主权债既能对冲 AI 骤停尾部，又可提前埋伏 2027 年末欧央行转鸽。",
    portfolioMoveEn:
      "Favor the US over the Eurozone and hedge French fiscal stress; hold high-grade sovereign duration both as AI-bust insurance and for late-2027 ECB cuts.",
    blindSpotZh:
      "若能源或服务业通胀粘性超预期，欧央行即便面对 0.7% 的低增长也可能被迫推迟降息，拉长滞胀窗口。",
    blindSpotEn:
      "Stickier services or energy inflation could delay ECB easing despite 0.7% underlying growth, prolonging European stagflation pressure.",
    falsificationZh:
      "若德国财政支出与欧洲消费超预期令欧元区维持 1.3%–1.5% 增速，或粘性通胀阻断 Q4 降息，偏空欧洲的判断需修正。",
    falsificationEn:
      "Challenged if German outlays hold Eurozone growth near 1.5% or sticky CPI blocks Q4 2027 ECB easing.",
  },
  17: {
    id: 17,
    politeSayZh: "多极化与技术演进推动资产表现分化，建议挖掘垂直行业机遇与主动管理人的超额收益。",
    politeSayEn: "Multipolar shifts and technological evolution widen dispersion, favoring vertical themes and active alpha.",
    realSignalZh:
      "多极化格局下，印度、东盟、中东与拉美等“中等强国”因多边贸易与资本承接能力获得更高议价权；AI 投资由算力硬件延伸至确定性更高的网络安全与生物科技应用层。",
    realSignalEn:
      "In a multipolar order, middle powers across India, ASEAN, the Middle East, and LatAm gain strategic leverage, while AI returns extend from chips toward higher-visibility cybersecurity and biotech adoption.",
    oneLineZh: "多极世界抬升“中等强国”议价力，AI 外溢锁定网络安全与生物科技，日本推进“静默重置”，对冲基金回归核心。",
    oneLineEn: "Middle Powers gain leverage in a multipolar order; AI spreads into cybersecurity and biotech while Japan's quiet reset and hedge funds move to core.",
    mechanismZh:
      "双强竞争常态化让中等强国在供应链重构、资本引入和资源定价上同时享受两边红利；而高融资成本与政策分化把企业基本面差距彻底拉大，被动买大盘贝塔的性价比下滑，主动对冲基金和垂直行业龙头重新跑出超额收益。",
    mechanismEn:
      "Entrenched superpower competition lets Middle Powers capture supply-chain and resource optionality from both sides, while high financing costs widen corporate dispersion — rewarding vertical AI winners and active hedge funds over passive beta.",
    nonConsensusZh:
      "罕见公开晒出自己 2026 十大主题 8.5/10 的命中复盘背书纪律，并将 AI 网络安全、AI 生物科技与日本“收入+通胀+治理”静默重置并列为核心配置方向。",
    nonConsensusEn:
      "Backs its tactical process with a transparent 8.5/10 2026 scorecard, pairing AI Cybersecurity and AI Biotech with Japan's wage-and-governance 'Quiet Reset.'",
    keyNumbers: [
      { labelZh: "2026 十大主题命中", labelEn: "2026 Scorecard", value: "8.5 / 10" },
      { labelZh: "AI 二阶首选", labelEn: "2nd-Order AI", value: "网安 · 生物科技" },
      { labelZh: "结构受益区域", labelEn: "Regional Winners", value: "中等强国 · 日本" },
      { labelZh: "高离散度工具", labelEn: "Dispersion Tool", value: "对冲基金 · 私募阿尔法" },
    ],
    portfolioMoveZh:
      "美国高质量成长作底仓，卫星重配 AI 网安、AI 生物科技、日本及中等强国市场；另类端严选头部私募与对冲基金，债市保持灵活久期。",
    portfolioMoveEn:
      "Anchor in US quality growth; add satellites in AI cybersecurity, biotech, Japan, and Middle Powers; deploy top-quartile private funds and hedge funds with flexible bond duration.",
    blindSpotZh:
      "中等强国受益逻辑建立在美中维持可控竞争、未触发全面次级制裁的前提之上；若贸易摩擦升级为排他性阵营对抗，相关估值溢价将承压。",
    blindSpotEn:
      "Middle-power outperformance assumes managed US-China competition without sweeping secondary sanctions that force binary alignment.",
    falsificationZh:
      "若大国冲突升级并动用全面次级制裁迫使中等强国二选一，其供应链双向套利逻辑将被削弱。",
    falsificationEn:
      "Weakened if geopolitical escalation forces Middle Powers into binary sanctions camps, eroding their trade optionality.",
  },
  18: {
    id: 18,
    politeSayZh: "技术进步的顺风与地缘及利率逆风并存，需基于最新长期资本市场假设重新校准多元配置。",
    politeSayEn: "Technological tailwinds meet geopolitical and rate headwinds, warranting a recalibration of long-term asset assumptions.",
    realSignalZh:
      "2026 年 9 月即基于霍尔木兹危机重估 23 类资产的 5 年长期资本市场假设，并明确指出中国低成本开源模型缩小性能差距，正对美国云大厂长期资本开支回报率构成实质竞争。",
    realSignalEn:
      "Updated 5-year capital market assumptions across 23 asset classes in Sep 2026 following Hormuz tensions, flagging lower-cost Chinese open-source AI as a direct competitive check on US hyperscaler ROI.",
    oneLineZh: "科技顺风迎头撞上地缘逆风：全市场最早预警中国低价开源 AI 挤压美厂 ROI，并重算 23 类全球资产长期回报 (CMA)。",
    oneLineEn: "Tech tailwind meets geopolitical headwind: earliest warning that cheaper Chinese open-source AI threatens US hyperscaler ROI, paired with a full 23-asset CMA reset.",
    mechanismZh:
      "霍尔木兹航运与能源安全事件打破全球降息幻想，所有资产的折现率中枢被迫上移，必须用新 CMA 重排风险回报。而在科技内部，一旦低价开源模型能交付接近前沿闭源的性能，高资本开支云大厂的盈利壁垒与长期 ROIC 就会遭遇估值重估。",
    mechanismEn:
      "Hormuz energy security risks ended the smooth easing narrative and raised discount rates across all 23 asset classes. Inside tech, low-cost open-source models matching frontier closed models structurally threaten hyperscaler margins and payback periods.",
    nonConsensusZh:
      "领先同行两个月把“中国低价开源 AI 竞争”写进跨资产风险核心，迫使多资产模型主动压降对单一美系高成本闭源科技链的依赖。",
    nonConsensusEn:
      "Two months ahead of peers in elevating Chinese open-source AI competition into a core multi-asset valuation risk, trimming single-track exposure to high-cost US closed models.",
    keyNumbers: [
      { labelZh: "重算资产类别数", labelEn: "Updated CMA Scope", value: "23 类全球资产" },
      { labelZh: "核心竞争提示", labelEn: "Key Tech Risk", value: "中国低价开源 AI" },
      { labelZh: "地缘逆风源头", labelEn: "Geopolitical Drag", value: "霍尔木兹能源安全" },
      { labelZh: "中国 GDP 基准", labelEn: "China GDP Call", value: "4.3% (渐进托底)" },
    ],
    portfolioMoveZh:
      "依据最新 23 类资产 CMA 运行杠铃配置：进攻端严选具客户粘性与成本优势的科技应用，防御端配置短中久期高息债、能源/黄金及多元另类对冲地缘紧缩。",
    portfolioMoveEn:
      "Run a 23-asset CMA barbell: pair moat-backed tech adopters with short-to-intermediate quality yield, energy/gold, and diversifying alternatives hedging geopolitical tightening.",
    blindSpotZh:
      "成文于 2026 年 9 月（早于 11 月美国中期选举及年末财报季），对 2027 短期政策节奏与春季通胀基数的刻画不如 11 月报告细密。",
    blindSpotEn:
      "Published in September 2026 (prior to November US midterms and year-end earnings), offering less granular short-term 2027 tactical timing than November releases.",
    falsificationZh:
      "若闭源前沿模型凭借企业生态锁定保住高毛利，且中东局势迅速缓和重启降息，美国头部云厂仍将主导超额收益。",
    falsificationEn:
      "Offset if enterprise lock-in protects closed-model margins while Middle East calm restores central-bank easing.",
  },
};
