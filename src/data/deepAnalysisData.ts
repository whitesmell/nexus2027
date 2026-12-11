export interface MacroDriverEquation {
  id: string;
  code: string;
  formula: string;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  accent: string;
  chain: {
    stepZh: string;
    stepEn: string;
    detailZh: string;
    detailEn: string;
  }[];
  evidenceZh: string[];
  evidenceEn: string[];
  verdictZh: string;
  verdictEn: string;
}

export const MACRO_DRIVER_EQUATIONS: MacroDriverEquation[] = [
  {
    id: "capital-cost",
    code: "01",
    formula: "Valuation = f( ROIC − [ r* + Term Premium ] )",
    titleZh: "资本稀缺与“逆向挤出”",
    titleEn: "Capital Scarcity & Reverse Crowding-Out",
    subtitleZh: "AI 投资、国防开支与主权赤字同时争夺储蓄，廉价资金时代结束",
    subtitleEn:
      "AI capex, defense outlays, and fiscal deficits compete for the same pool of global savings",
    accent: "#D4AF37",
    chain: [
      {
        stepZh: "三项资本开支叠加",
        stepEn: "Capex Troika",
        detailZh: "美欧中三地 AI、国防与能源投资合计约 $3.5T（占合并 GDP 4.5%），直接抬升中性利率 r*",
        detailEn:
          "AI, defense, and energy capex across the US, Eurozone, and China totals ~$3.5T (4.5% of combined GDP), lifting r*",
      },
      {
        stepZh: "债市逆向挤出",
        stepEn: "Debt Supply Pressure",
        detailZh: "美国财政赤字超 6%（年利息 $1T–$1.2T），叠加云大厂 IG 债发行达 $500B（占 IG 市场 10%）",
        detailEn:
          "US deficits >6% ($1T–$1.2T annual interest) collide with ~$500B in hyperscaler IG issuance (10% of the IG market)",
      },
      {
        stepZh: "估值口径切换",
        stepEn: "ROE → ROIC Discipline",
        detailZh: "数据中心 5 年折旧期遇上 5% 以上无风险利率，市场从看重 ROE 转向严审 ROIC 与自由现金流",
        detailEn:
          "Five-year data-center depreciation and 5%+ yields force investors to screen on ROIC rather than levered ROE",
      },
      {
        stepZh: "定价权回到出资方",
        stepEn: "Lenders Set Terms",
        detailZh: "债券票息重新覆盖通胀，组合可采取“债权投基建拿高息、股权选高 ROIC 龙头”的分层配置",
        detailEn:
          "Real coupons compensate for inflation again: lend to contracted infrastructure while owning high-ROIC equities",
      },
    ],
    evidenceZh: [
      "ABN AMRO：美欧中三地资本开支对合并 GDP 形成 +0.9% 拉动，结构性推高实际中性利率 r*",
      "Barclays：美国科技 IG 债利差 2026 年 2 月首次高于大盘并升至 +12bp（20 年均值 -28bp）；Fed 主席 Warsh 评估再缩表 $1T+",
      "J.P. Morgan PB：资本从充裕转向稀缺，债券持有人与私募出资方重新掌握条款定价权",
    ],
    evidenceEn: [
      "ABN AMRO: The $3.5T US/EU/China capex troika delivers a +0.9% GDP impulse and pushes neutral rate r* higher",
      "Barclays: US Tech IG OAS widened to +12bp over broad IG (vs. -28bp 20y avg); Fed Chair Warsh is reviewing -$1T+ balance-sheet reduction",
      "J.P. Morgan PB: Capital scarcity restores pricing power and covenant discipline to bondholders and private lenders",
    ],
    verdictZh:
      "2027 年决定权益估值的关键不在央行何时降息，而在企业自身的投入资本回报率（ROIC）能否持续高于 5%–6% 的融资门槛。",
    verdictEn:
      "2027 equity valuations depend less on central-bank rate cuts than on whether corporate ROIC clears a 5%–6% cost-of-capital hurdle.",
  },
  {
    id: "physics-energy",
    code: "02",
    formula: "AI Output = Silicon × Power (GW) × Grid × Cooling",
    titleZh: "能源供给与电网物理上限",
    titleEn: "Energy Supply & Grid Constraints",
    subtitleZh: "软件可以低成本复制，但发电装机、电网审批、冷却水与原油航道受制于物理周期",
    subtitleEn:
      "Software scales rapidly; turbines, transformers, cooling water, and shipping lanes face hard physical lead times",
    accent: "#F59E0B",
    chain: [
      {
        stepZh: "用电需求翻倍扩张",
        stepEn: "Gigawatt Expansion",
        detailZh: "全球数据中心电力需求预计从 2025 年 82GW 增至 2030 年 219GW，对应约 $7T 基建投入",
        detailEn:
          "Global data-center electricity demand rises from 82 GW (2025) to 219 GW (2030), requiring ~$7T in capital",
      },
      {
        stepZh: "油价左右利率路径",
        stepEn: "Oil Sets Rate Ceiling",
        detailZh: "2026 年美伊冲突打破降息节奏；2027 油价分歧高达 $75 与 $120，决定央行是否继续收紧",
        detailEn:
          "The 2026 US-Iran energy shock revived hikes; 2027 Brent calls span $75 to $120, setting central-bank policy limits",
      },
      {
        stepZh: "并网排队与电价竞争",
        stepEn: "Grid & Tariff Friction",
        detailZh: "数据中心与传统工业、居民争夺电力额度，并网排队与高电价直接拖慢算力上线速度",
        detailEn:
          "Data centers compete with industry and households for capacity; interconnection queues cap deployment speed",
      },
      {
        stepZh: "配置缺口带来赔率",
        stepEn: "Under-Owned Bottleneck",
        detailZh: "65% 家族办公室重点关注 AI，却有 79% 未配置基础设施；实物瓶颈层现金流更稳且拥挤度低",
        detailEn:
          "65% of family offices prioritize AI yet 79% hold zero infrastructure, leaving contracted physical assets under-owned",
      },
    ],
    evidenceZh: [
      "UBS：未来 10 年全球电力基建需求约 $32T，全球电网年投资将由 2026 年 $500B 升至 2030 年 $3T；铜目标 $15,500/吨",
      "Barclays / ING：美伊冲突推高能源成本后，欧洲高能耗制造业承压，电网与调峰电源成为核心受益环节",
      "DWS：将水资源基础设施（数据中心冷却刚需）与商业太空通信纳入 2027 十大结构性主题",
    ],
    evidenceEn: [
      "UBS: $32T 10-year global electrical infrastructure need; grid spend scales from $500B (2026) to $3T/yr (2030); Copper target $15,500/t",
      "Barclays / ING: Post-Iran energy costs weigh on European industry while power grids and peaking generation gain pricing power",
      "DWS: Identifies water infrastructure (data-center cooling) and commercial space as under-appreciated 2027 themes",
    ],
    verdictZh:
      "在晚期 AI 股权估值已达非 AI 同行 6.6 倍的背景下，具备审批壁垒和长期合约现金流的电网、发电、铜与水务资产赔率更均衡。",
    verdictEn:
      "With late-stage AI private rounds priced at 6.6x non-AI peers, permitted grids, peaking power, copper, and water offer cleaner risk-reward.",
  },
  {
    id: "us-china-ai",
    code: "03",
    formula: "AI Equilibrium = US Frontier Capex ⇄ China Open-Source & Physical AI",
    titleZh: "中美 AI 双路径竞争",
    titleEn: "US–China Dual-Track AI Competition",
    subtitleZh: "美国依托云端重资本押注前沿算力，中国以低价开源压缩推理成本并切入硬件与机器人",
    subtitleEn:
      "The US concentrates trillions in frontier cloud capex; China compresses inference costs via open-source and scales physical hardware",
    accent: "#06B6D4",
    chain: [
      {
        stepZh: "美国：云端重资产投入",
        stepEn: "US: Hyperscaler Scale",
        detailZh: "Alphabet、Amazon、Meta、Microsoft 与 SpaceX 贡献 2027 年约 80% AI 支出，全球投资达 $1.4T–$1.8T",
        detailEn:
          "Alphabet, Amazon, Meta, Microsoft, and SpaceX drive ~80% of 2027 AI spend, pushing global capex to $1.4T–$1.8T",
      },
      {
        stepZh: "中国：开源拉低模型价格",
        stepEn: "China: Open-Source Compression",
        detailZh: "中国开源模型以中端价格交付接近美国高端模型的表现，直接压缩闭源云厂的长期定价权",
        detailEn:
          "Lower-cost Chinese open-source models rival high-end US AI at mid-tier pricing, pressuring closed-model margins",
      },
      {
        stepZh: "应用向物理世界外溢",
        stepEn: "Shift to Physical AI",
        detailZh: "依托“十五五”规划与“AI+”政策，中国在机器人、新能源车与智能硬件制造具备集群优势",
        detailEn:
          "Under the 15th Five-Year Plan and 'AI Plus', China holds manufacturing scale in robotics, EVs, and AI electronics",
      },
      {
        stepZh: "投资配置：双向对冲",
        stepEn: "Two-Sided Positioning",
        detailZh: "单边押注美系算力面临开源降价与折旧风险，组合需兼顾美国企业级应用与中国前沿制造",
        detailEn:
          "Pure US compute exposure carries pricing and depreciation risk; balance US software adopters with China physical AI",
      },
    ],
    evidenceZh: [
      "Columbia Threadneedle：明确提示中国低价开源 AI 对美国高成本闭源模型商业回报的挤压风险正在累积",
      "Barclays：中期看好中国在下一阶段物理 AI（机器人与 AI 终端硬件）中占据重要份额",
      "Morgan Stanley：指出 AI、先进制造与医疗创新三大产业正逐步改善中国企业盈利结构",
    ],
    evidenceEn: [
      "Columbia Threadneedle: Flags mounting ROI risk to US hyperscalers from cheaper Chinese open-source AI matching high-end US models",
      "Barclays: Constructive medium-term on China's position as AI expands into physical applications (robotics and AI electronics)",
      "Morgan Stanley: Expects China's frontier sectors — AI, advanced manufacturing, and healthcare innovation — to reshape earnings",
    ],
    verdictZh:
      "开源加速把基础模型变为通用基础设施，长期超额利润将向两端集中：掌握行业数据的美国应用龙头，以及具备成本和供应链优势的中国物理 AI 制造端。",
    verdictEn:
      "Open-source models commoditize raw intelligence; durable margins accrue to US vertical workflow owners and China's physical AI supply chain.",
  },
  {
    id: "macro-divergence",
    code: "04",
    formula: "Portfolio Balance = Western High Rates ⊕ China Counter-Cyclical Easing",
    titleZh: "货币周期错位与人民币重估",
    titleEn: "Monetary Divergence & CNY Revaluation",
    subtitleZh: "美欧英受制于 3% 左右粘性通胀与高利率，中国是唯一保持低通胀与宽松空间的经济体",
    subtitleEn:
      "Sticky ~3% inflation binds Western central banks near 20-year yield highs, while China holds <1% CPI and easing room",
    accent: "#10B981",
    chain: [
      {
        stepZh: "西方：高息与赤字并行",
        stepEn: "West: Sticky Inflation",
        detailZh: "美欧英 2027F CPI 仍在 2.8%–3.3%，央行降息空间受能源与财政赤字严格制约",
        detailEn:
          "With 2027F CPI at 2.8%–3.3% across the US, Eurozone, and UK, Western policy rates stay elevated",
      },
      {
        stepZh: "中国：独立宽松周期",
        stepEn: "China: Lone Easing Cycle",
        detailZh: "中国 CPI 仅 0.5%–0.8%，中国人民银行 (PBoC) 顶住全球紧缩维持定向宽松（2027 仍有 10bp 降息空间）",
        detailEn:
          "At 0.5%–0.8% CPI, the PBoC remains the only major central bank in easing mode (10bp cut scope plus targeted tools)",
      },
      {
        stepZh: "反内卷修复利润率",
        stepEn: "Anti-Involution Floor",
        detailZh: "ING 判断中国通缩压力最严峻阶段已过，反内卷治理遏制恶性价格战并推动行业整合",
        detailEn:
          "ING argues the worst of China's deflation has passed as anti-involution measures curb price wars and aid consolidation",
      },
      {
        stepZh: "贸易顺差支撑汇率",
        stepEn: "Trade Surplus & CNY",
        detailZh: "高盛看多人民币重估，瑞银给出 2027 年底美元兑人民币 6.45 目标；出口韧性对冲内需偏弱",
        detailEn:
          "Goldman Sachs expects further CNY appreciation and UBS targets USDCNY 6.45 by Dec 2027 on surging trade surpluses",
      },
    ],
    evidenceZh: [
      "ING：PBoC 维持温和宽松，反内卷政策与“十五五”转型推动物价温和回升，市场对通缩的悲观定价有望修正",
      "Goldman Sachs Macro & Markets：预计中国 2027 GDP 增长 4.5%（高于共识 4.4%），但提示内需偏弱、出口扩张将对德国造成 -0.3pp 增长拖累；坚定看好 CNY 升值",
      "HSBC PB / UBS：推荐中国“AI 创新 + 高股息”杠铃及中国医疗/金融板块，UBS 给出 MSCI China 79 点目标",
    ],
    evidenceEn: [
      "ING: PBoC stays accommodative; anti-involution policies and 15th FYP priorities support gradual reflation",
      "Goldman Sachs: Forecasts 4.5% China GDP (vs. 4.4% consensus) on exports while noting soft domestic demand and a -0.3pp drag on Germany; bullish CNY",
      "HSBC PB / UBS: Favor China 'AI Innovation + High-Dividend' barbell and China Healthcare/Financials; UBS targets MSCI China 79",
    ],
    verdictZh:
      "当西方股债共同暴露在通胀与财政风险之下时，具备独立宽松周期、低估值和人民币升值潜力的中国杠铃资产具备清晰的组合分散价值。",
    verdictEn:
      "When Western stocks and bonds share the same fiscal-inflation risk factor, China's independent policy cycle, low multiples, and CNY upside provide genuine diversification.",
  },
];

export interface AiValueLayer {
  layer: string;
  layerEn: string;
  nameZh: string;
  nameEn: string;
  crowding: "低拥挤 · 合约现金流" | "高拥挤 · 估值分化" | "利润检验 · 开源竞争" | "应用扩散 · 盈利兑现";
  crowdingEn: string;
  tone: "emerald" | "amber" | "rose" | "cyan";
  metricsZh: string;
  metricsEn: string;
  winnersZh: string;
  winnersEn: string;
  riskZh: string;
  riskEn: string;
  sources: string;
}

export const AI_VALUE_CHAIN_LAYERS: AiValueLayer[] = [
  {
    layer: "第一层 · 能源与物理基建",
    layerEn: "LAYER 01 · POWER & PHYSICAL INFRA",
    nameZh: "电力电网、冷却水资源、铜与数据中心实体基建",
    nameEn: "Power Grids, Cooling Water, Copper & Physical Data-Center Infra",
    crowding: "低拥挤 · 合约现金流",
    crowdingEn: "Under-Owned · Contracted Cash Flow",
    tone: "emerald",
    metricsZh: "82GW → 219GW (2030) · $32T 十年电力基建 · 79% 家办零配置",
    metricsEn: "82GW → 219GW (2030) · $32T 10y Grid Spend · 79% Family Offices at 0%",
    winnersZh: "电网设备、燃气/核电调峰、液冷与水资源处理、长期合约数据中心基建债权",
    winnersEn: "Grid equipment, gas/nuclear peakers, water cooling, contracted data-center credit & infra",
    riskZh: "并网审批延迟与高利率压制个别高杠杆数据中心项目回报",
    riskEn: "Interconnection delays and higher financing costs squeezing leveraged lease economics",
    sources: "UBS · Barclays · ING · DWS · JPM PB",
  },
  {
    layer: "第二层 · 算力与半导体供应链",
    layerEn: "LAYER 02 · COMPUTE & SILICON",
    nameZh: "AI 芯片、晶圆代工、半导体设备与先进封装",
    nameEn: "AI Accelerators, Foundries, Semi Equipment & Advanced Packaging",
    crowding: "高拥挤 · 估值分化",
    crowdingEn: "Crowded · High Dispersion",
    tone: "amber",
    metricsZh: "EM 指数 30% 为亚洲三芯片股 · 2026 年 6–10 月半导体指数曾回撤 >20% · Capex $1.4T–$1.8T",
    metricsEn: "3 Asian chipmakers = 30% of MSCI EM · Semi index fell >20% Jun–Oct 2026 · $1.4T–$1.8T Capex",
    winnersZh: "具备工艺壁垒的晶圆代工、先进封装与半导体设备核心供应商",
    winnersEn: "Leading-edge foundries, advanced packaging, and monopolistic semi-cap equipment",
    riskZh: "标普盈利增速由 36% 放缓至 11%（GS）、民主党赢下 2026 中期选举令 2028 Capex 有 10%–15% 政策约束风险及 NVIDIA 关键人治理风险（Neuberger）",
    riskEn: "S&P EPS slows 36%→11% (GS); Nov 2026 Democratic midterm sweep puts 10%–15% of 2028 capex under policy scrutiny; NVIDIA key-man risk (Neuberger)",
    sources: "GS Markets · Neuberger · DWS · Barclays",
  },
  {
    layer: "第三层 · 模型与云平台",
    layerEn: "LAYER 03 · MODELS & HYPERSCALERS",
    nameZh: "美国闭源超大规模云厂 vs 中国低成本开源模型",
    nameEn: "US Closed Hyperscalers vs. China Low-Cost Open-Source Models",
    crowding: "利润检验 · 开源竞争",
    crowdingEn: "ROI Test · Open-Source Pressure",
    tone: "rose",
    metricsZh: "云积压 $2.5T · 付费 Token +821% · 云厂 IG 债 $500B (占 IG 10%) · 科技 OAS +12bp",
    metricsEn: "$2.5T Cloud Backlog · Paid Tokens +821% · $500B IG Debt (10% of IG) · Tech OAS +12bp",
    winnersZh: "2027 销售增速有望反超 Capex 增速的头部云厂（HSBC）；SpaceX 之后 Anthropic/OpenAI IPO 窗口",
    winnersEn: "Hyperscalers whose 2027 sales growth surpasses capex growth (HSBC); Anthropic/OpenAI IPOs following SpaceX",
    riskZh: "中国低价开源模型逼近美国高端性能（CTI），叠加 5 年算力折旧压低 ROIC 及 SaaS $500B 私募直贷违约分化（Barclays）",
    riskEn: "Chinese open-source models compress closed-model pricing (CTI) + 5y depreciation + $500B SaaS direct-loan exposure (Barclays)",
    sources: "HSBC · Columbia Threadneedle · Neuberger · Barclays · Invesco",
  },
  {
    layer: "第四层 · 垂直应用与物理 AI",
    layerEn: "LAYER 04 · VERTICAL ADOPTERS & PHYSICAL AI",
    nameZh: "AI 医疗生物科技、网络安全、企业 Agent 与具身机器人",
    nameEn: "AI Healthcare/Biotech, Cybersecurity, Enterprise Agents & Robotics",
    crowding: "应用扩散 · 盈利兑现",
    crowdingEn: "Broadening · Margin Delivery",
    tone: "cyan",
    metricsZh: "医疗列为头号非科技受益行业（Neuberger） · 未来 5 年生产率年增 +0.10–0.25%（Barclays）",
    metricsEn: "Healthcare #1 non-tech AI play (Neuberger) · +0.10–0.25%/yr potential growth lift over 5y (Barclays)",
    winnersZh: "AI 新药研发与医院效率龙头、AI 网络安全、中美工业自动化与机器人硬件供应链",
    winnersEn: "AI drug discovery & managed-care adopters, AI cybersecurity, and US/China robotics hardware chains",
    riskZh: "传统按席位收费的通用 SaaS 软件面临 AI Agent 替代与估值重估（2026 年软件股一度 4 个月下跌 ~30%）",
    riskEn: "Seat-based legacy SaaS faces agent displacement (software stocks fell ~30% in 4 months during 2026)",
    sources: "Neuberger · EFG · Barclays · Morgan Stanley · JPMAM",
  },
];

export const CHINA_INSTITUTION_FORECASTS = [
  { institution: "UBS CIO", gdp2027: 4.6, cpi2027: 0.5, highlightZh: "MSCI China 目标 79；USDCNY 6.45；看好医疗与金融", highlightEn: "MSCI China 79; USDCNY 6.45; favors Healthcare & Financials" },
  { institution: "Goldman Sachs", gdp2027: 4.5, cpi2027: 0.7, highlightZh: "高于共识 4.4%；出口与顺差推升人民币，内需仍弱", highlightEn: "Above 4.4% consensus; export surplus lifts CNY while domestic demand lags" },
  { institution: "Consensus", gdp2027: 4.4, cpi2027: 0.8, highlightZh: "市场一致预期基准", highlightEn: "Market consensus baseline" },
  { institution: "Columbia TN", gdp2027: 4.3, cpi2027: 0.8, highlightZh: "渐进托底；中国低价开源 AI 冲击美国云厂回报", highlightEn: "Gradual policy floor; China open-source AI pressures US ROI" },
  { institution: "Barclays PB", gdp2027: 4.0, cpi2027: 0.8, highlightZh: "地产拖累 vs AI 出口与物理 AI/机器人中期利好", highlightEn: "Property drag vs. AI exports and physical AI/robotics upside" },
];

export const US_VS_CHINA_MATRIX = [
  {
    dimZh: "2027F GDP / 通胀组合",
    dimEn: "2027F GDP / CPI Mix",
    usZh: "GDP 2.1%–2.3% | CPI 2.3%–2.8%（通胀高于 2% 目标）",
    usEn: "GDP 2.1%–2.3% | CPI 2.3%–2.8% (Above 2% target)",
    chinaZh: "GDP 4.0%–4.6% | CPI 0.5%–0.8%（温和转正，无通胀束缚）",
    chinaEn: "GDP 4.0%–4.6% | CPI 0.5%–0.8% (Mild reflation, no inflation bind)",
  },
  {
    dimZh: "央行周期与政策空间",
    dimEn: "Central Bank & Policy Room",
    usZh: "Fed 主席 Warsh 2026 年 9 月重启加息，评估再缩表 $1T+；赤字超 6% 制约财政",
    usEn: "Fed Chair Warsh hiked Sep 2026 and reviews -$1T+ QT; >6% deficit constrains fiscal room",
    chinaZh: "PBoC 全球唯一维持宽松模式（2027 仍有 10bp 降息空间）与定向工具托底",
    chinaEn: "PBoC is the lone easing major central bank (10bp cut scope plus targeted easing)",
  },
  {
    dimZh: "AI 产业优势分工",
    dimEn: "AI Comparative Advantage",
    usZh: "闭源前沿算力 + $1.4T–$1.8T 资本开支 + 企业级云与软件变现（+0.6pp 真实 GDP 贡献）",
    usEn: "Closed frontier models + $1.4T–$1.8T capex + cloud monetization (+0.6pp US 'true' GDP lift)",
    chinaZh: "低成本开源模型 + “十五五”与“AI+” + 物理 AI（机器人、电动车与智能硬件制造）",
    chinaEn: "Low-cost open-source AI + 15th FYP / 'AI Plus' + Physical AI (robotics, EVs, smart hardware)",
  },
  {
    dimZh: "汇率与贸易平衡",
    dimEn: "Currency & Trade Flow",
    usZh: "多家机构预期美元周期性偏弱（GS / UBS / Invesco）；高关税带来财政收入与通胀扰动",
    usEn: "Cyclical USD softness expected (GS / UBS / Invesco); tariffs raise revenue but keep prices sticky",
    chinaZh: "贸易顺差走阔叠加汇率低估，高盛看多人民币升值，瑞银看 USDCNY 6.45；出口转向全球南方",
    chinaEn: "Expanding surplus + undervaluation support CNY (GS bullish, UBS 6.45); exports pivot to Global South",
  },
  {
    dimZh: "主要风险约束",
    dimEn: "Key Structural Risks",
    usZh: "前 10% 市值占全市场 78%（DWS）、科技债 OAS +12bp、民主党赢下中期选举制约 2028 Capex",
    usEn: "Top decile = 78% of market cap (DWS), Tech IG OAS +12bp, 2026 midterm shift risks 10–15% of 2028 capex",
    chinaZh: "地产消化尾声与居民预防性储蓄偏高导致内需偏弱；欧美“中国冲击 2.0”贸易摩擦升温",
    chinaEn: "Property overhang and soft domestic consumption; EU/US 'China Shock 2.0' tariff friction",
  },
  {
    dimZh: "2027 实操配置策略",
    dimEn: "2027 Allocation Play",
    usZh: "33% 质量 + 33% 动量 + 33% 低波三因子 + 电力基建 + AI 医疗/网安 + 3–5Y IG 债",
    usEn: "33/33/33 Quality-Momentum-MinVol + Power Infra + AI Healthcare/Cyber + 3–5Y IG credit",
    chinaZh: "汇丰“AI 创新 + 高股息”杠铃 + 医疗/金融（UBS 79 目标）+ 机器人先进制造 + 人民币分散",
    chinaEn: "HSBC 'AI Innovation + High-Dividend' barbell + Healthcare/Financials (UBS 79) + Robotics + CNY diversifier",
  },
];

export const CHINA_FOUR_PILLARS = [
  {
    id: "easing",
    badgeZh: "主线 01 · 货币与物价",
    badgeEn: "PILLAR 01 · MONETARY & PRICE CYCLE",
    titleZh: "全球唯一宽松央行与“反内卷”价格修复",
    titleEn: "Lone Easing Central Bank & Anti-Involution Margin Repair",
    bodyZh:
      "在美欧日利率处于 20 年高位的背景下，中国 CPI 保持在 0.5%–0.8%。ING 大中华区首席经济学家判断中国通缩最严峻阶段已过，随着官方推行“反内卷”遏制价格战并促进兼并整合，企业利润率有望触底改善，同时 PBoC 保留 10bp 降息及结构性工具空间。",
    bodyEn:
      "While Western yields sit at 20-year highs, China's CPI runs at 0.5%–0.8%. ING calls the worst of China deflation over as anti-involution measures curb price wars and encourage consolidation, while the PBoC keeps 10bp of cut room plus targeted easing.",
    sources: "ING · Barclays · PGIM · UBS",
    accent: "emerald",
  },
  {
    id: "ai-physical",
    badgeZh: "主线 02 · 开源与物理 AI",
    badgeEn: "PILLAR 02 · OPEN-SOURCE & PHYSICAL AI",
    titleZh: "低价开源模型外溢，前沿制造与机器人成新增长极",
    titleEn: "Low-Cost Open-Source Models & Physical AI Manufacturing Scale",
    bodyZh:
      "Columbia Threadneedle 指出中国低价开源模型正以中端定价交付接近美国高端模型的性能，对美系云厂投资回报构成竞争压力；Barclays、Morgan Stanley 与 Santander 均看好“十五五”规划和“AI+”带动中国在机器人、AI 硬件、新能源与创新药领域的盈利升级。",
    bodyEn:
      "Columbia Threadneedle highlights cheaper Chinese open-source AI rivaling high-end US models; Barclays, Morgan Stanley, and Santander cite the 15th Five-Year Plan and 'AI Plus' driving earnings in robotics, AI electronics, clean tech, and healthcare innovation.",
    sources: "Columbia Threadneedle · Barclays · Morgan Stanley · Santander",
    accent: "cyan",
  },
  {
    id: "cny-trade",
    badgeZh: "主线 03 · 顺差与汇率",
    badgeEn: "PILLAR 03 · TRADE SURPLUS & CNY",
    titleZh: "出口顺差支撑 4.5% 增长，机构看多人民币升值",
    titleEn: "Export Surplus Lifts GDP Call to 4.5% and Supports CNY Appreciation",
    bodyZh:
      "Goldman Sachs 宏观团队给出高于共识的 4.5% 中国 GDP 预测（共识 4.4%），但同步提示内需仍偏弱、强劲出口会对德国形成 -0.3pp 增长压力。外汇方面，高盛将做多人民币列为 2027 重点交易，瑞银给出年底 USDCNY 6.45 目标；Santander 与 ABN AMRO 则重点跟踪中国向全球南方的贸易再平衡及欧美贸易摩擦。",
    bodyEn:
      "Goldman Sachs forecasts 4.5% China GDP (vs. 4.4% consensus) led by exports while flagging weak domestic demand and a -0.3pp drag on Germany. GS backs further CNY appreciation and UBS targets USDCNY 6.45, while Santander and ABN AMRO track Global South trade pivots and EU-China tariff friction.",
    sources: "Goldman Sachs · UBS · Santander · ABN AMRO",
    accent: "gold",
  },
  {
    id: "barbell",
    badgeZh: "主线 04 · 组合落地",
    badgeEn: "PILLAR 04 · PORTFOLIO BARBELL",
    titleZh: "“AI 创新 + 高股息”杠铃：低相关性分散工具",
    titleEn: "AI Innovation + High-Dividend Barbell for Low-Correlation Balance",
    bodyZh:
      "主流外资已不再用非黑即白的“全面刺激”逻辑看待中国资产，而是转向结构配置：汇丰私行超配香港并推荐中国“AI 创新 + 高股息”杠铃；瑞银设 MSCI China 79 目标位并偏好中国医疗与金融；摩根大通资管则精选具备商业化兑现能力的中国科技标的，用于对冲美股集中度风险。",
    bodyEn:
      "Global CIOs favor precision over binary stimulus bets: HSBC PB overweights Hong Kong and runs a China 'AI Innovation + High-Dividend' barbell; UBS targets MSCI China 79 favoring Healthcare and Financials; JPMAM selectively owns monetizing Chinese tech to diversify US concentration.",
    sources: "HSBC PB · UBS CIO · JPMAM APAC · EFG",
    accent: "amber",
  },
];
