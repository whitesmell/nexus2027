export type Stance = "OW" | "N" | "UW" | "SEL";

export type InstitutionCategory = "投行研究" | "私人银行" | "资产管理";

export interface ReportRecord {
  id: number;
  code: string;
  institution: string;
  institutionEn: string;
  category: InstitutionCategory;
  titleEn: string;
  titleZh: string;
  publishDate: string;
  publishDateEn: string;
  pagesLabel: string;
  sourceUrl: string;
  tagline: string;
  taglineEn: string;
  coreThesis: string;
  keyMetrics: string[];
  actionablePlay: string;
  watchRisk: string;
  themes: string[];
  stances: {
    usEquity: Stance;
    euEquity: Stance;
    asiaJapan: Stance;
    emEquity: Stance;
    igDuration: Stance;
    hyPrivateCredit: Stance;
    goldCommodities: Stance;
    infraAlts: Stance;
  };
  stanceNotes: {
    usEquity: string;
    euEquity: string;
    asiaJapan: string;
    emEquity: string;
    igDuration: string;
    hyPrivateCredit: string;
    goldCommodities: string;
    infraAlts: string;
  };
}

export const REPORTS_DATA: ReportRecord[] = [
  {
    id: 1,
    code: "01",
    institution: "摩根大通资管 (Global)",
    institutionEn: "J.P. Morgan Asset Management",
    category: "资产管理",
    titleEn: "2027 Investment Outlook: Still up, but a bumpier path",
    titleZh: "依然上行，但波动加剧",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "2.4MB PDF",
    sourceUrl:
      "https://cdn.jpmorganfunds.com/content/dam/jpm-am-aem/global/en/insights/market-insights/investment-outlook-2027.pdf",
    tagline: "政府与 AI 发债竞争资本，定价权重新回到债券持有人手中",
    taglineEn: "Heavy sovereign and AI bond supply shifts pricing power back to bondholders",
    coreThesis:
      "政府与企业资本开支将在 2027 年托住全球增长，随通胀缓和消费有望接力扩散。固收端，巨额主权与 AI 融资令资本竞争成为主线，但高票息区间趋稳；权益端，AI 关注点从基建建设（Build-out）转向应用落地（Rollout），偏好更分散的美股与受益于德国财政扩张的欧股，而非硬件权重过重的新兴市场基准。",
    keyMetrics: [
      "AI 投资重心从 Build-out 转向 Rollout，AI 相关股票已占美股约 50%",
      "偏好更分散的美股及受德国财政刺激支撑的欧股，相对谨慎硬件集中的 EM 基准",
      "另类资产偏好实体基建与中小盘并购 PE，谨慎高杠杆 LBO 与低质商业地产",
    ],
    actionablePlay:
      "权益端布局分散化美股与德国财政扩张受益欧股；固收端锁定高票息投资级债；另类端配置基础设施与中小盘并购 PE。",
    watchRisk: "财政与 AI 发债供给继续超预期推升长端波动，以及单一 AI 硬件权重集中风险。",
    themes: ["AI变现", "欧洲复苏", "资本成本", "实体基建"],
    stances: {
      usEquity: "SEL",
      euEquity: "OW",
      asiaJapan: "SEL",
      emEquity: "SEL",
      igDuration: "OW",
      hyPrivateCredit: "SEL",
      goldCommodities: "N",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "相对硬件占比过高的 EM 基准更偏好分散化美股，主动管理单一板块集中度",
      euEquity: "受益于 AI 应用扩散行业权重及德国财政刺激，盈利修复空间大",
      asiaJapan: "精选治理改善与资本开支受益标的",
      emEquity: "对硬件权重集中的 EM 基准保持精选与克制",
      igDuration: "发债潮将定价权交回债券持有人，高票息趋稳具配置价值",
      hyPrivateCredit: "谨慎高杠杆并购债，精选资产质量稳健主体",
      goldCommodities: "整体中性，关注供给约束分化",
      infraAlts: "超配核心实体基础设施与中小盘并购 PE，谨慎低质地产",
    },
  },
  {
    id: 2,
    code: "02",
    institution: "摩根士丹利",
    institutionEn: "Morgan Stanley",
    category: "投行研究",
    titleEn: "2027 Investment Outlook: Embrace Risk, but Favor Quality",
    titleZh: "拥抱风险，坚守质量",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "6页 PDF",
    sourceUrl:
      "https://www.morganstanley.com/insights/articles/stock-market-investment-outlook-2027",
    tagline: "看高标普 500 至 8,700 点（+15%），油价看回 $75，黄金居商品首位",
    taglineEn: "S&P 500 targeted at 8,700 (+15%); Brent easing to $75; Gold top commodity",
    coreThesis:
      "在 18 家机构中最偏向权益进攻，认为充裕信贷与完整 AI 投资周期（云厂及相关 Capex 2027 年 $1.7T、2028 年 $1.8T）将推动标普 500 未来 12 个月上涨约 15% 至 8,700 点。预计油价在 2027 年末回落至 $75/桶，美元温和走强，黄金位列大宗首选；同时指出中国 AI、先进制造与医疗创新等前沿产业将改善企业盈利。",
    keyMetrics: [
      "S&P 500 12 个月目标 8,700 点（较 2026 年 11 月中旬约 +15%）",
      "布伦特油价 2027 年末回落至 $75/桶；下调广义大宗与现金至低配",
      "固收看好投资级公司债、英国国债与德国国债；黄金为大宗首选",
    ],
    actionablePlay:
      "超配高质量美股；固收端配置投资级公司债、英债与德债；以黄金作为主要大宗配置，关注中国前沿产业升级。",
    watchRisk: "若 AI 盈利不及预期或油价未能回落至 $75 附近，高权益权重组合承压较大。",
    themes: ["美股多头", "质量因子", "油价回落", "中国前沿产业"],
    stances: {
      usEquity: "OW",
      euEquity: "N",
      asiaJapan: "SEL",
      emEquity: "N",
      igDuration: "N",
      hyPrivateCredit: "SEL",
      goldCommodities: "UW",
      infraAlts: "N",
    },
    stanceNotes: {
      usEquity: "看高 S&P 500 至 8,700 点（+15%），坚持高质量因子",
      euEquity: "相对美股保持中性，侧重盈利确定性",
      asiaJapan: "关注中国 AI、先进制造与医疗创新等前沿行业",
      emEquity: "美元温和走强背景下整体中性",
      igDuration: "整体中性，重点看好投资级信用债、英国国债和德国国债",
      hyPrivateCredit: "偏好高质量信用主体",
      goldCommodities: "低配广义大宗商品（油价看至 $75），但黄金居大宗首选",
      infraAlts: "中性配置，股票风险收益比更具优势",
    },
  },
  {
    id: 3,
    code: "03",
    institution: "瑞银财富管理 CIO",
    institutionEn: "UBS Global Wealth Management CIO",
    category: "私人银行",
    titleEn: "Year Ahead 2027: Sustaining resilience",
    titleZh: "延续韧性：债与商品优于股票",
    publishDate: "2026年11月18日",
    publishDateEn: "Nov 18, 2026",
    pagesLabel: "68页 PDF",
    sourceUrl:
      "https://www.ubs.com/global/en/wealthmanagement/insights/chief-investment-office/house-view/daily/2026/latest-18112026.html",
    tagline: "全球股票下调至中性，设四大情景定量锚：黄金 $5,000、铜 $15,500、USDCNY 6.45",
    taglineEn: "Global equities at Neutral; Bonds & Commodities lead; Gold $5,000, Copper $15,500/t",
    coreThesis:
      "将跨资产排序调整为“债券与大宗商品 > 股票（中性）> 现金”。全球 AI 投资由 2026 年 $1.0T 增至 2027 年 $1.4T（约 80% 来自 Alphabet、Amazon、Meta、Microsoft 与 SpaceX），云订单积压达 $2.5T，但仍需防范 20% 概率的 AI 投资退潮；区域偏好欧元区（EPS +15%），并给出 MSCI China 79、USDCNY 6.45 及 $32T 十年电力基建预测。",
    keyMetrics: [
      "基准 (50%): S&P 8,200 / 10Y 美债 4.75% / 黄金 $5,000 (逢低于 $4,000 买入) / 铜 $15,500/吨",
      "全球 AI 投资 $1.0T (2026) → $1.4T (2027) → $1.5T (2028)；3Q26 云营收同比 +57%",
      "未来 10 年全球电力基建需求 $32T；电网年投入由 $500B (2026) 升至 $3T (2030)；USDCNY 目标 6.45",
    ],
    actionablePlay:
      "超配欧元区股票、美股等权、工业与医疗健康；增配优质债、EM 债 (~7.1%)、精选美高收益债 (~8.3%) 与黄金/铜；亚洲看好中国医疗与中日新金融股。",
    watchRisk: "20% 概率触发 AI Bust（S&P 500 跌至 5,500、Fed 降息至 2.00%、黄金升至 $5,500）。",
    themes: ["情景定量", "欧洲复苏", "电力基建", "黄金与铜"],
    stances: {
      usEquity: "N",
      euEquity: "OW",
      asiaJapan: "SEL",
      emEquity: "SEL",
      igDuration: "OW",
      hyPrivateCredit: "SEL",
      goldCommodities: "OW",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "全球股票下调至中性，美股偏好等权指数、工业与医疗健康",
      euEquity: "核心超配区域，预计 2027 年欧元区 EPS 增长 +15%",
      asiaJapan: "MSCI 亚洲除日本 EPS 预计 +20%；看好中国医疗与中日新金融股",
      emEquity: "MSCI China 目标 79，USDCNY 6.45；整体中性偏精选",
      igDuration: "债券与大宗排在股票之前，偏好 2–10 年中等久期与 EM 债 (~7.1%)",
      hyPrivateCredit: "看好美国高收益债 (~8.3% 收益，60% 为 BB 级)，私募债保持中性",
      goldCommodities: "黄金基准目标 $5,000（跌破 $4,000 买入）、铜 $15,500/吨、布油 $80",
      infraAlts: "围绕 $32T 电力基建、长寿经济 ($8T) 及低相关核心基建与对冲基金配置",
    },
  },
  {
    id: 4,
    code: "04",
    institution: "高盛全球市场部",
    institutionEn: "Goldman Sachs Global Markets",
    category: "投行研究",
    titleEn: "Global Markets Outlook 2027: Growing Pains",
    titleZh: "成长的烦恼：盈利换挡与债券回归",
    publishDate: "2026年11月12日",
    publishDateEn: "Nov 12, 2026",
    pagesLabel: "12页 PDF",
    sourceUrl:
      "https://www.goldmansachs.com/insights/goldman-sachs-research/global-markets-outlook-growing-pains",
    tagline: "标普 EPS 增速从 36% 回落至 11%，债券重获对冲功能，看好日元与人民币升值",
    taglineEn: "S&P EPS slows from 36% to 11%; bonds regain hedge value; bullish JPY & CNY",
    coreThesis:
      "周期进入成熟阶段，标普 500 盈利增速将由 2026 年的 36% 回落至 2027 年的 11%（仍属稳健）。在能源价格走低与增长斜率放缓下，高质量债券重新具备对冲股市回调的宏观功能；外汇端看好周期性弱美元及人民币 (CNY)、日元 (JPY) 升值，同时提示法国 4 月总统大选前欧元下行保护具性价比。",
    keyMetrics: [
      "S&P 500 盈利增速由 36% (2026) 放缓至 11% (2027)",
      "中国贸易顺差持续扩张叠加初始低估，远期市场低估 CNY 升值空间",
      "法国大选前法债利差承压，做空欧元下行波动具备吸引力",
    ],
    actionablePlay:
      "重新纳入高质量债券以恢复股债平衡；外汇端做多日元与人民币、对冲法国大选前欧元下行风险；股票端降低对 AI Capex 增速的线性外推。",
    watchRisk: "盈利增速换挡叠加法国财政与选举风险引发欧股和汇率波动。",
    themes: ["盈利换挡", "债券对冲", "亚洲汇市", "法国大选"],
    stances: {
      usEquity: "N",
      euEquity: "UW",
      asiaJapan: "OW",
      emEquity: "SEL",
      igDuration: "OW",
      hyPrivateCredit: "N",
      goldCommodities: "N",
      infraAlts: "SEL",
    },
    stanceNotes: {
      usEquity: "盈利增速由 36% 回落至 11%，标普盈利占 GDP 处历史高位，需防估值消化",
      euEquity: "法国 4 月大选及财政利差构成欧元与欧股下行风险",
      asiaJapan: "看好日元 (JPY) 与人民币 (CNY) 重估带来的亚洲跨资产弹性",
      emEquity: "周期性弱美元支撑出口型新兴市场，精选布局",
      igDuration: "周期成熟阶段债券重新夺回组合对冲功能",
      hyPrivateCredit: "利差处偏低分位，整体中性",
      goldCommodities: "中性，预计能源价格逐步企稳",
      infraAlts: "精选低相关性与防御性策略",
    },
  },
  {
    id: 5,
    code: "05",
    institution: "巴克莱私人银行",
    institutionEn: "Barclays Private Bank",
    category: "私人银行",
    titleEn: "Outlook 2027: Until the music stops",
    titleZh: "乐曲未止：能源价格、资金成本与 JAZZ 框架",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "52页 PDF",
    sourceUrl: "https://privatebank.barclays.com/insights/outlook-2027-11-2026/",
    tagline: "12 项 JAZZ 跟踪指标 + 美国科技 IG 债 OAS 首次转正 (+12bp) 预警",
    taglineEn: "12 JAZZ risk tracks + US Tech IG OAS flips positive (+12bp) for the first time",
    coreThesis:
      "2026 年 2 月末美伊冲突重启通胀，美联储主席 Kevin Warsh 于 9 月加息、欧央行两度加息，美英日 10 年期国债收益率创 20 年新高。2027 年须按“收益驱动因子”而非“资产标签”做分散（EM 指数约 30% 为亚洲三芯片股，与美股 AI 高度重叠），并以 JAZZ 12 项量化指标设定事前调仓纪律。",
    keyMetrics: [
      "美国科技 IG 债 OAS 2026 年 2 月首次转正并升至 +12bp（20 年均值 -28bp）；云厂+SpaceX 已发债 ~$280B",
      "65% 家办看重 AI 但 79% 零基建配置；对冲基金 2020–2025 年化 8.02%（2026Q2 流入 ~$45B）",
      "2027F GDP: 全球 3.2% / 美国 2.1% / 欧元区 1.3% / 中国 4.0% (CPI 0.8%) / 印度 7.0%",
    ],
    actionablePlay:
      "超配美股（科技/能源/医疗）与“33% 质量 + 33% 动量 + 33% 低波”三因子；债市选投资级 (5.86%) 与新兴美元债 (6.88%)，美债久期控在 3–5 年；超配实体基建、私募与对冲基金。",
    watchRisk: "私募信贷向 SaaS 放贷超 $500B（占直贷 19%），软件股 4 个月下跌 ~30%；Warsh 评估再缩表 $1T+。",
    themes: ["JAZZ风控", "AI信用预警", "对冲基金", "实体基建"],
    stances: {
      usEquity: "OW",
      euEquity: "UW",
      asiaJapan: "UW",
      emEquity: "N",
      igDuration: "SEL",
      hyPrivateCredit: "UW",
      goldCommodities: "UW",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "前瞻 P/E 由 22.4 降至 19.0，超配科技、能源与医疗健康",
      euEquity: "低配欧元区：法国政治财政压力叠加工业能源成本拖累",
      asiaJapan: "低配日本：与美股 AI 敞口重叠且日本央行路径不确定",
      emEquity: "中性：三大亚洲芯片股占指数 ~30%；中期看好中国物理 AI 与机器人",
      igDuration: "超配 IG 与 EM 美元债；发达主权债谨慎，美债久期 3–5 年、欧英 4–6 年",
      hyPrivateCredit: "谨慎高收益债，警惕 $500B SaaS 私募直贷违约分化",
      goldCommodities: "大宗整体谨慎，经历 >25% 回调后保留部分黄金对冲财政信用风险",
      infraAlts: "超配实体基建（$7T 数据中心需求）、私募市场与对冲基金",
    },
  },
  {
    id: 6,
    code: "06",
    institution: "摩根大通私人银行",
    institutionEn: "J.P. Morgan Private Bank",
    category: "私人银行",
    titleEn: "Outlook 2027: The Price of Progress",
    titleZh: "进步的代价：高资本成本下的定价权",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "18.3MB PDF",
    sourceUrl:
      "https://www.jpmorgan.com/content/dam/jpmorgan/documents/wealth-management/outlook-2027.pdf",
    tagline: "资本从过剩转向稀缺：债权投向 AI 基建，股权聚焦云龙头与 AI 原生企业",
    taglineEn: "Your capital is in demand — lend to AI infra, own hyperscalers and AI natives",
    coreThesis:
      "AI 建设（累计 Capex 超 $2T，由 1% 的企业主导）、地缘碎片化（2026 年美伊冲突曾推高原油 +90%）与粘性通胀共同抬升资本成本。2027 年核心策略是“Your capital is in demand – set the terms”：用债权为 AI 基础设施提供融资获取条款保护与高息，用股权持有具备现金流壁垒的超大规模云厂与 AI 原生新秀。",
    keyMetrics: [
      "2026 复盘：AI 市值新增 +$7T，美伊冲突推高原油一度大涨 90%",
      "AI 资本开支累计超 $2T，由约 1% 企业主导，金融市场开始审视新增基建融资",
      "三大安全主线：国防安全、能源独立与战略制造业回流 (Reshoring)",
    ],
    actionablePlay:
      "执行债股分层：债权端通过优质债和结构化私募信贷向 AI 基建放贷并锁定强条款，股权端持有头部云厂、AI 原生企业及国防/能源独立受益龙头。",
    watchRisk: "高融资成本下，缺乏长期合约保障的二线算力与基础设施项目面临重估。",
    themes: ["资本成本", "国防安全", "能源独立", "债股分层"],
    stances: {
      usEquity: "OW",
      euEquity: "SEL",
      asiaJapan: "SEL",
      emEquity: "SEL",
      igDuration: "OW",
      hyPrivateCredit: "OW",
      goldCommodities: "OW",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "超配超大规模云厂、AI 原生企业及战略制造业回流龙头",
      euEquity: "聚焦欧洲国防与能源安全供应链",
      asiaJapan: "精选全球供应链重组受益企业",
      emEquity: "精选近岸制造与关键资源供应国",
      igDuration: "资本稀缺下，高质量债券票息已充分覆盖通胀损耗",
      hyPrivateCredit: "通过带强保护条款的私募信贷向 AI 基建放贷",
      goldCommodities: "配置能源独立、战略大宗与实物资产对冲通胀",
      infraAlts: "重点配置电力/数字基建及一级市场 AI 原生创新者",
    },
  },
  {
    id: 7,
    code: "07",
    institution: "PGIM (保德信)",
    institutionEn: "PGIM",
    category: "资产管理",
    titleEn: "2027 Global Market Outlook: Growth Without Goldilocks",
    titleZh: "没有“金发姑娘”的增长：中东泥潭与 $90–$120 油价",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "4.8MB PDF",
    sourceUrl: "https://www.pgim.com/us/en/institutional/exp/2027-year-ahead",
    tagline: "基准油价设在 $90–$120（30% 全面战争尾部），美欧衰退概率各 35%",
    taglineEn: "Base oil $90–$120/bbl (30% all-out war tail); 35% US & Eurozone recession odds",
    coreThesis:
      "与主流油价回落预期分歧最大：将中东“长期泥潭（Prolonged Quagmire）”作为基准情景，预计原油维持 $90–$120/桶，并赋予全面战争冲击 30% 概率；评估未来 12 个月美/欧/中衰退概率分别为 35%、35%、30%。数据中心资本开支将超 $800B，但高利率与供给冲击削弱传统 60/40 防御力，建议转向主动固收、私募信贷相对价值与早期复苏的私募房地产。",
    keyMetrics: [
      "原油基准 $90–$120/桶；全面冲突尾部概率 30%（截至 2026 年 10 月）",
      "未来 12 个月衰退概率：美国 35% / 欧元区 35% / 中国 30%",
      "数据中心资本开支超 $800B；私募房地产处于早期周期复苏延伸阶段",
    ],
    actionablePlay:
      "弱化静态 60/40，增配通胀与能源对冲资产；固收回归主动久期与曲线管理，私募端聚焦私募信贷相对价值及折价入场的私募房地产。",
    watchRisk: "中东战事全面外溢令油价突破 $120，引发通胀二次冲高与美联储过度紧缩。",
    themes: ["能源冲击", "60/40承压", "私募地产", "主动固收"],
    stances: {
      usEquity: "SEL",
      euEquity: "UW",
      asiaJapan: "N",
      emEquity: "SEL",
      igDuration: "SEL",
      hyPrivateCredit: "OW",
      goldCommodities: "OW",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "加息背景下估值难以扩张，聚焦 AI 需求耐久性与主动选股",
      euEquity: "能源高度依赖进口且衰退概率达 35%，维持低配",
      asiaJapan: "能源进口压力与制造业韧性并存，保持中性",
      emEquity: "显著分化：能源出口国占优，进口国承压",
      igDuration: "回归正常周期，依赖主动久期与利差管理而非被动持有",
      hyPrivateCredit: "挖掘私募信贷与资产支持融资 (ABF) 的相对价值",
      goldCommodities: "超配能源与通胀对冲型实物大宗商品",
      infraAlts: "看好私募房地产早期周期复苏延伸与实物资产",
    },
  },
  {
    id: 8,
    code: "08",
    institution: "DWS (德意志资管)",
    institutionEn: "DWS (Deutsche AM)",
    category: "资产管理",
    titleEn: "10 Investment Themes for 2027",
    titleZh: "2027 十大主题：“新欧洲”、水资源与商业太空",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "22页 PDF",
    sourceUrl:
      "https://www.deutsche-am.com/en-us/insights/cio-view/macro/10-themes-for-the-year-ahead/",
    tagline: "美股前 10% 市值占 78%（仅 165 家公司）；押注德国养老金改革、水与太空",
    taglineEn: "US top decile = 78% of market cap (165 firms); backs New Europe, water & space",
    coreThesis:
      "廉价资金终结，美欧贸易摩擦反而强化“新欧洲”在国防、电气化与基建上的自主投入，德国养老金改革有望推动储蓄转向资本市场。提示美股集中度逼近历史高位（2026 年 7 月前 10% 市值占全市场 78%，仅 165 家公司；半导体指数 6–10 月曾回撤超 20%），AI 利润正向 Agent 软件与瓶颈环节外溢，并将水资源与商业太空列为非共识结构主题。",
    keyMetrics: [
      "2026 年 7 月美股前 10% 市值占总市值 78%（仅 165 家公司）；半导体指数 6–10 月回撤 >20%",
      "欧洲主线：“新欧洲”电气化/国防/基建 + 德国养老金改革",
      "差异化主题：水资源基础设施（数据中心冷却）+ 商业太空基建 + 美国地产转型",
    ],
    actionablePlay:
      "布局“新欧洲”电气化/国防龙头与新兴市场增长；AI 仓位向瓶颈环节、Agent 软件与网安扩散，并配置水资源与商业太空降低组合相关性。",
    watchRisk: "高实际利率持续收紧金融条件，以及美欧关税摩擦与美国商业地产转型阵痛。",
    themes: ["新欧洲", "水与太空", "AI瓶颈", "德国改革"],
    stances: {
      usEquity: "SEL",
      euEquity: "OW",
      asiaJapan: "SEL",
      emEquity: "OW",
      igDuration: "N",
      hyPrivateCredit: "N",
      goldCommodities: "SEL",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "前 10% 市值集中度达 78%，构建不过度依赖单一 AI 叙事的韧性组合",
      euEquity: "看好“新欧洲”自主投入、电气化国防及德国养老金改革红利",
      asiaJapan: "肯定中国 AI/先进制造规模、台湾先进芯片与新加坡 AI 基建优势",
      emEquity: "新兴市场仍是全球增长核心引擎，估值与成长兼具",
      igDuration: "廉价资金结束，债市保持中性精选",
      hyPrivateCredit: "更高实际收益率收紧融资条件，保持中性",
      goldCommodities: "重点关注水资源与能源转型关键资源",
      infraAlts: "超配水资源基建、商业太空基建与转型期美国地产",
    },
  },
  {
    id: 9,
    code: "09",
    institution: "汇丰私人银行",
    institutionEn: "HSBC Global Private Banking",
    category: "私人银行",
    titleEn: "Think Future 2027",
    titleZh: "预见未来 2027：AI 商业化拐点与亚洲杠铃",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "1.5MB PDF",
    sourceUrl:
      "https://www.hsbc.com.my/content/dam/hsbc/en/docs/wealth-insights/market-outlook/investment-outlook/think-future-2027.pdf",
    tagline: "预计 2027 云厂销售增速反超 Capex 增速，亚洲力推中国“AI 创新 + 高股息”杠铃",
    taglineEn: "Hyperscaler sales growth overtakes capex in 2027; China AI + high-dividend barbell",
    coreThesis:
      "全球 CIO Willem Sels 指出，2026 年半导体板块回调表明单一 AI 环节集中风险上升，生态内部轮动将延续；随 Token 成本下降，AI 正从算力建设转向商业化部署（预计 2027 年云厂销售增速反超 Capex 增速，2030 年全球 AI 基建投资超 $6T），并在机器人、医疗与生命科学加速落地。区域上重点看好日、韩、港股及中国“创新 + 高股息”杠铃。",
    keyMetrics: [
      "2027 年超大规模云厂销售增速预计反超资本开支增速",
      "全球 AI 基础设施累计资本开支到 2030 年预计超 $6T",
      "亚洲重点超配日本、韩国、香港，中国采用“AI 创新 + 高股息”杠铃",
    ],
    actionablePlay:
      "权益端超配美股科技与日/韩/港股，中国组合采用“AI 创新 + 高股息”杠铃；收入端超越纯债券，结合高息股、优质债、黄金与另类资产。",
    watchRisk: "亚洲出口若受关税升级冲击，或云厂商业化兑现节奏慢于预期。",
    themes: ["AI变现", "亚洲配置", "中国杠铃", "战略基建"],
    stances: {
      usEquity: "OW",
      euEquity: "N",
      asiaJapan: "OW",
      emEquity: "OW",
      igDuration: "OW",
      hyPrivateCredit: "SEL",
      goldCommodities: "SEL",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "看好 AI 从算力向商业化部署轮动，云厂营收增速追上开支",
      euEquity: "整体中性，精选工业、国防与电力战略产能",
      asiaJapan: "超配日本、韩国、香港及中国“AI 创新 + 高股息”杠铃",
      emEquity: "亚洲领衔盈利改善，整体偏积极",
      igDuration: "构建超越纯债券的多元高息收益引擎",
      hyPrivateCredit: "精选高质量信用债与亚洲高息标的",
      goldCommodities: "配置黄金与电力/国防战略材料以稳定波动",
      infraAlts: "围绕 2030 年超 $6T 的 AI 与电力基础设施浪潮布局",
    },
  },
  {
    id: 10,
    code: "10",
    institution: "桑坦德银行",
    institutionEn: "Banco Santander",
    category: "投行研究",
    titleEn: "The Year Ahead 2027: From resilience to growth",
    titleZh: "从韧性走向增长：拆解市场悖论与拉美/欧洲图谱",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "13.0MB PDF",
    sourceUrl:
      "https://www.santander.com/content/dam/santander-com/es/contenido-paginas/sala-de-comunicacion/the-year-ahead-2027/the-year-ahead-2027-report.pdf",
    tagline: "剖析“股市大涨 + 收益率走高”悖论，系统梳理欧洲金融一体化、中国十五五与拉美",
    taglineEn: "Unpacks rising yields + rising equities; deep dive into Eurobonds, LatAm & China 15th FYP",
    coreThesis:
      "核心分析“股市创高与长债收益率上行并存”的市场悖论。在欧美之外，提供 18 家中最完整的欧洲一体化（Eurobonds 制度设计与银行业联盟）、拉美投资版图（阿根廷 RIGI 投资法案、巴西软着陆、墨西哥出口韧性、智利/秘鲁铜矿）及中国章节（“十五五”规划、“AI+”生产力转型与贸易流向改善）。",
    keyMetrics: [
      "核心议题：股市上涨、长债收益率走高与通胀粘性并存的市场悖论",
      "欧洲催化剂：Eurobonds 制度设计讨论推进 + 银行业联盟转向增长引擎",
      "拉美与新兴：阿根廷 RIGI 法案、巴西软着陆、墨西哥近岸制造与中国“十五五 / AI+”",
    ],
    actionablePlay:
      "在欧美核心仓位之外，借道欧洲金融一体化与拉美（墨西哥、巴西、智利/秘鲁资源及阿根廷改革）获取低相关收益，并跟踪中国贸易再定向。",
    watchRisk: "粘性通胀迫使长端收益率继续上行，打破风险资产与利率并存的脆弱平衡。",
    themes: ["拉美市场", "欧洲金融", "中国十五五", "贸易再平衡"],
    stances: {
      usEquity: "N",
      euEquity: "OW",
      asiaJapan: "N",
      emEquity: "OW",
      igDuration: "SEL",
      hyPrivateCredit: "SEL",
      goldCommodities: "OW",
      infraAlts: "SEL",
    },
    stanceNotes: {
      usEquity: "增长仍有韧性，但需警惕高利率与高估值的张力",
      euEquity: "看好欧洲银行业联盟、Eurobonds 进展及西班牙等高景气经济体",
      asiaJapan: "聚焦中国向生产力与“AI+”转型及贸易流向再平衡",
      emEquity: "重点看好拉美（墨西哥、巴西、阿根廷 RIGI、智利秘鲁）",
      igDuration: "兼顾粘性通胀与主权分化，精选金融与优质主权债",
      hyPrivateCredit: "精选欧洲与拉美高息信用主体",
      goldCommodities: "看好智利/秘鲁铜矿与能源转型金属",
      infraAlts: "关注拉美能源基建与欧洲转型基础设施",
    },
  },
  {
    id: 11,
    code: "11",
    institution: "高盛宏观研究",
    institutionEn: "Goldman Sachs Research (Macro)",
    category: "投行研究",
    titleEn: "The Global Economy Is Forecast to Grow 2.8% in 2027 as Oil Prices Decline",
    titleZh: "2027 全球增长 2.8%：油价回落至 $78 与 $1.8T 名义 AI 投资",
    publishDate: "2026年11月13日",
    publishDateEn: "Nov 13, 2026",
    pagesLabel: "5页 PDF",
    sourceUrl:
      "https://www.goldmansachs.com/insights/articles/the-global-economy-is-forecast-to-grow-2-point-8-percent-in-2027-as-oil-prices-decline",
    tagline: "AI 投资从 $1.1T 升至 $1.8T（拉动全球 GDP +0.4pp），中国 4.5%、美日英跑赢共识",
    taglineEn: "Global GDP 2.8%, Brent $78, AI spend $1.1T → $1.8T (+0.4pp global GDP); China 4.5%",
    coreThesis:
      "首席经济学家 Jan Hatzius 预计 2027 年全球 GDP 增长 2.8%（2026 年 2.7%），布伦特原油年底回落至 $78/桶缓解通胀。全球名义 AI 投资从 2026 年 $1.1T 增至 2027 年 $1.8T（增速脉冲于 2027H1 见顶），拉动全球 GDP +0.4pp、美国“真实”GDP +0.6pp；日本财政刺激拉动 +0.7pp；中国 GDP 预计 4.5%（高于 4.4% 共识），但以出口为主、内需偏弱，对德国造成 -0.3pp 拖累。",
    keyMetrics: [
      "2027 全球 GDP 2.8%，美/日/英跑赢共识；日本财政刺激拉动 GDP +0.7pp",
      "全球名义 AI 投资 $1.1T (2026) → $1.8T (2027)，拉动全球 GDP +0.4pp / 美国 +0.6pp",
      "布油年底目标 $78/桶；中国 GDP 4.5%（出口驱动，对德国产生 -0.3pp 逆风）",
    ],
    actionablePlay:
      "宏观配置偏向美、日、英及受 AI 出口带动的韩台；对欧洲维持谨慎（高能源传导 + 中国出口竞争 + 法国赤字）；利用油价回落预期平衡通胀担忧。",
    watchRisk: "预测风险明显偏下行：伊朗战事升级、法国财政赤字、AI Capex 不及预期及 2028–2029 年 AI 就业替代。",
    themes: ["宏观基准", "AI投资", "油价回落", "中国出口"],
    stances: {
      usEquity: "OW",
      euEquity: "UW",
      asiaJapan: "OW",
      emEquity: "N",
      igDuration: "SEL",
      hyPrivateCredit: "N",
      goldCommodities: "UW",
      infraAlts: "SEL",
    },
    stanceNotes: {
      usEquity: "美国增长跑赢共识，AI 投资拉动真实 GDP +0.6pp，11 月民主党赢得中期选举后部分削支或逆转",
      euEquity: "欧洲金融条件收紧、冬季能源传导滞后且面临中国出口竞争 (-0.3pp 德国)",
      asiaJapan: "日本财政刺激拉动 +0.7pp，韩台继续受益强劲 AI 出口",
      emEquity: "中国预计 4.5%（出口强、内需弱），整体中性",
      igDuration: "油价回落与关税基数消退利好美国春季去通胀，精选利率债",
      hyPrivateCredit: "宏观风险天平偏向下行，保持中性",
      goldCommodities: "基准看跌布伦特油价至 $78/桶，LNG 同步正常化",
      infraAlts: "关注 2027H1 见顶前后的 AI 硬件与电力基建节奏",
    },
  },
  {
    id: 12,
    code: "12",
    institution: "景顺投资",
    institutionEn: "Invesco",
    category: "资产管理",
    titleEn: "2027 Annual Investment Outlook: Beyond concentration",
    titleZh: "超越集中度：风格扩散与 6% 美债警戒线",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "15页 PDF",
    sourceUrl:
      "https://www.invesco.com/content/dam/invesco/hk/en/pdf/insights/2026/november/invesco-2027-investment-outlook-beyond-concentration-november-2027.pdf",
    tagline: "付费 AI Token 半年增 +821%，紧盯 10Y 美债 6.0% 警戒线，布局风格扩散",
    taglineEn: "Paid AI tokens +821% in 6m; US 10Y 6.0% warning line; re-engage broadening trade",
    coreThesis:
      "AI 需求高度真实（过去 6 个月付费 Token 用量增长 +821%，美国 AI 基建开支从 2026 年超 $900B 升至 2027 年 $1.4T），但开支增速开始放缓且五大云厂股价相关性下降。预计油价回落至 $70–$90、美元结构性走弱，市场风格将从超大盘科技向美股中盘/价值/后周期、非美发达与新兴市场扩散；明确提出 10Y 美债 5.0%–5.5% 属常态，6.0% 为关键警戒阈值。",
    keyMetrics: [
      "过去 6 个月付费 AI Token 用量 +821%；美国 AI 基建 Capex >$900B (2026) → $1.4T (2027)",
      "10Y 美债 5.0%–5.5% 属正常区间，>=6.0% 触发股债相关性转正与估值承压",
      "布油基准 $70–$90；收益端主推 AAA 级 CLO 与较 2022 峰值折价 ~20% 的私募地产信贷",
    ],
    actionablePlay:
      "减持高集中度巨头，增配美股中盘/价值/后周期、欧日及新兴市场（含中国先进制造与反内卷）；收益端配置曲线腹部债券、AAA CLO 与折价私募地产信贷。",
    watchRisk: "10Y 美债突破 6.0%、能源滞胀重现、债务融资型 AI 资本开支收缩或法国春季大选危机。",
    themes: ["超越集中度", "Token增长", "6%美债阈值", "AAA CLO"],
    stances: {
      usEquity: "SEL",
      euEquity: "OW",
      asiaJapan: "OW",
      emEquity: "OW",
      igDuration: "SEL",
      hyPrivateCredit: "OW",
      goldCommodities: "N",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "从超大盘科技向美股中盘、价值与后周期扩散；AI 关注软件与数据平台",
      euEquity: "受益于德国财政开支与储蓄率下降，欧股扩散具备吸引力",
      asiaJapan: "日本 TSE 改革叠加东证盈利修复；中国政策托底与反内卷支撑结构机会",
      emEquity: "美元趋弱叠加低估值，新兴市场（含印度逢调布局）弹性上升",
      igDuration: "10Y 美债 5%–5.5% 恢复票息安全垫，偏好曲线腹部与 AAA CLO",
      hyPrivateCredit: "重点推荐较 2022 峰值折价约 20% 的资产支持私募地产信贷",
      goldCommodities: "布油预计 $70–$90，工业与贵金属作为组合分散配置",
      infraAlts: "超配私募地产信贷与浮息私募资产",
    },
  },
  {
    id: 13,
    code: "13",
    institution: "荷兰国际集团",
    institutionEn: "ING",
    category: "投行研究",
    titleEn: "ING Global Outlook 2027: Power play",
    titleZh: "电力博弈：央行“熔断器”与中国反内卷",
    publishDate: "2026年11月3日",
    publishDateEn: "Nov 3, 2026",
    pagesLabel: "3.3MB PDF",
    sourceUrl: "https://think.ing.com/reports/ing-global-outlook-power-play-report/",
    tagline: "AI 算力抢电与能源成本定调西方政策，中国通缩最坏期已过且 PBoC 保持宽松",
    taglineEn: "Power grids & energy prices bind Western CBs; China's worst deflation is over",
    coreThesis:
      "“Power Play”既指地缘博弈，也指数据中心与居民、工业对电力的直接竞争。若能源价格回落，2027 年将比市场担忧的更为平稳；反之通胀抬头将迫使央行充当“熔断器”继续加息，欧洲高能耗工业首当其冲。中国方面明确指出“最严峻的通缩期已过”，反内卷政策抑制价格战，“十五五”聚焦科技自立，PBoC 是全球唯一维持宽松（仍有 10bp 降息空间）的主要央行。",
    keyMetrics: [
      "能源价格决定欧美央行是否启动“熔断器”再度加息",
      "AI 数据中心建设外溢至电网与电力成本，放大欧洲结构性能源劣势",
      "中国：通缩最坏阶段已过，反内卷治理 + PBoC 维持定向宽松（10bp 降息空间）",
    ],
    actionablePlay:
      "超配电网、发电与储能基建；回避缺乏能源成本优势的欧洲高能耗制造业；关注中国反内卷受益行业的利润率筑底修复。",
    watchRisk: "中东能源冲击持续迫使美联储与欧央行主动收紧至经济失速。",
    themes: ["电力瓶颈", "央行熔断器", "中国反内卷", "欧洲能源"],
    stances: {
      usEquity: "SEL",
      euEquity: "UW",
      asiaJapan: "N",
      emEquity: "N",
      igDuration: "SEL",
      hyPrivateCredit: "UW",
      goldCommodities: "OW",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "能源自给与数据中心投资支撑增长，精选电力与高质量企业",
      euEquity: "低配：结构性能源成本劣势持续挤压欧洲传统工业",
      asiaJapan: "中性，密切跟踪能源进口成本与亚洲汇率",
      emEquity: "中国反内卷与 PBoC 宽松提供独立缓冲，整体分化",
      igDuration: "油价回落则利好债市；若触发央行熔断器则长端承压",
      hyPrivateCredit: "高利率叠加能源成本压缩高杠杆企业安全边际",
      goldCommodities: "电力金属、能源与供应链稀缺资源具战略溢价",
      infraAlts: "超配电网升级、发电装机与储能基础设施",
    },
  },
  {
    id: 14,
    code: "14",
    institution: "摩根大通资管 (APAC)",
    institutionEn: "J.P. Morgan Asset Management (APAC)",
    category: "资产管理",
    titleEn: "2027 Market Outlook: A year to stay BID",
    titleZh: "坚守 BID：警惕跨资产隐形 AI 重叠风险",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "1.3MB PDF",
    sourceUrl:
      "https://am.jpmorgan.com/content/dam/jpm-am-aem/asiapacific/regional/en/insights/market-insights/market-outlook-2027/MI-Market%20Outlook%202027.pdf",
    tagline: "BID = Broaden (拓宽) + Income (收益) + Diversification (真分散)",
    taglineEn: "Stay BID: Broaden exposure, harvest Income, audit hidden cross-asset AI overlap",
    coreThesis:
      "围绕亚太与全球配置提出 BID 行动框架（Broaden, Income, Diversification）。核心风险提示在于“隐形集中度”：投资者往往同时在美股、科技信用债、私募信贷与数据中心基建中暴露于同一 AI 资本周期，一旦需求不及预期四类资产将同步回撤。2027 年需把就业市场作为核心观察锚，通过亚太高息资产与非美市场实现真正分散。",
    keyMetrics: [
      "核心框架：BID = 跨区域/板块拓宽 + 多元现金流收益 + 低相关性真分散",
      "截至 2026 年 11 月 6 日 AI 相关行业权重高企，需排查股/债/私募隐形重叠",
      "中国复苏呈结构分化：制造业供应链韧性显著强于内需消费",
    ],
    actionablePlay:
      "先对现有组合做 AI 总敞口穿透审计，降低重复暴露；增配亚太高息股、日本企业治理改善标的与高质量收益债，并以非 AI 驱动资产补齐分散度。",
    watchRisk: "误将跨资产标签等同于分散，在 AI 周期降温时遭遇多类资产同步回撤。",
    themes: ["BID框架", "AI敞口审计", "亚太收益", "真分散"],
    stances: {
      usEquity: "SEL",
      euEquity: "OW",
      asiaJapan: "OW",
      emEquity: "SEL",
      igDuration: "OW",
      hyPrivateCredit: "SEL",
      goldCommodities: "SEL",
      infraAlts: "SEL",
    },
    stanceNotes: {
      usEquity: "将敞口从单一科技巨头拓宽至价值与高质量现金流板块",
      euEquity: "跨区域拓宽以分散美股高集中度风险",
      asiaJapan: "看好亚太高息股、日本治理改革及亚洲多元收益",
      emEquity: "精选内需与低 AI 重叠市场；关注中国制造供应链与精选 AI 变现股",
      igDuration: "高收益票息成为 2027 年组合回报重要基石",
      hyPrivateCredit: "严格排查私募信贷与直贷基金中的科技/AI 集中度",
      goldCommodities: "纳入非 AI 驱动的实物资产完善低相关分散",
      infraAlts: "区分传统公用基建与高弹性 AI 数据中心风险",
    },
  },
  {
    id: 15,
    code: "15",
    institution: "纽伯格伯曼",
    institutionEn: "Neuberger Berman",
    category: "资产管理",
    titleEn: "Solving for 2027",
    titleZh: "2027 解题：从 ROE 转向 ROIC 与 32,000 家 PE 退出潮",
    publishDate: "2026年11月16日",
    publishDateEn: "Nov 16, 2026",
    pagesLabel: "29页 PDF",
    sourceUrl: "https://www.nb.com/insights/webinar-replay-solving-for-2027",
    tagline: "没有下一个七巨头；民主党已横扫中期选举、警惕 2028 Capex 与 32,000 家 PE 退出",
    taglineEn: "No next Mag 7; ROE → ROIC shift; $500B cloud IG supply & 32,000 PE exits",
    coreThesis:
      "五大 CIO 联合提出 2027 五大支柱：生产率落地、高资本成本（美国年利息 $1T–$1.2T 与国防开支相当，Fed 利率 3.875%）、盈利持久性（科技巨头由轻资产转重资产，数据中心 5 年折旧迫使估值锚从 ROE 切向 ROIC）、韧性基建（6 家云巨头占公开 AI 债发行 90%，总规模 ~$500B 占 IG 市场 10%）与市场加速冲击（32,000 家待退出 PE 推动二级市场大增）。同时明确指出 2026 年 11 月民主党横扫中期选举可能令 2028 年 AI Capex 有 10%–15% 政策收缩风险。",
    keyMetrics: [
      "美国年利息支出 $1T–$1.2T；云厂 IG 债 ~$500B（占 IG 市场 10%）；非耐用品 CPI 7% vs 工资 3.1%",
      "约 32,000 家 PE 被投企业未来 5 年需退出，催生 Secondaries 与流动性解决方案；SpaceX 已顺利 IPO",
      "头号非科技 AI 受益行业为医疗健康；美国以外盈利持久性最佳市场为日本（ROE 8%–9% 改善）",
    ],
    actionablePlay:
      "用 ROIC 严选高盈利持久性公司；重点配置医疗健康、日本股市、流动性阿尔法分散策略及 PE 二级市场基金 (Secondaries)；避开高杠杆二线算力债与治理集中风险。",
    watchRisk: "数据中心 5 年折旧侵蚀利润率、民主党中期选举大胜后对 2028 年 AI 资本开支形成政策约束及 NVIDIA 关键人治理风险。",
    themes: ["ROIC估值", "PE二级市场", "医疗AI", "日本盈利"],
    stances: {
      usEquity: "SEL",
      euEquity: "N",
      asiaJapan: "OW",
      emEquity: "SEL",
      igDuration: "SEL",
      hyPrivateCredit: "SEL",
      goldCommodities: "N",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "“不会再有下一批 7–10 只垄断股”，转向主动选股与医疗等非科技 AI 赢家",
      euEquity: "整体中性，关注法国等财政赤字压力，精选高 ROIC 龙头",
      asiaJapan: "评日本为美国外盈利持久性最佳市场（企业改革推升 ROE 突破 8%–9%）",
      emEquity: "精选结构性盈利改善标的",
      igDuration: "6 家现金充裕云厂占公开 AI 债 90%，但 $500B 供给改善 IG 利差",
      hyPrivateCredit: "区分优质主体与高杠杆二线云/软件借款人",
      goldCommodities: "整体中性，关注中东“不完美僵局”下的粘性油价",
      infraAlts: "重配 PE 二级市场 (Secondaries，承接 32,000 退出潮) 与韧性基建",
    },
  },
  {
    id: 16,
    code: "16",
    institution: "荷兰银行",
    institutionEn: "ABN AMRO",
    category: "投行研究",
    titleEn: "Global Outlook 2027: How resilient is resilience?",
    titleZh: "韧性究竟有多韧？$3.5T 资本开支与欧央行年末转鸽",
    publishDate: "2026年11月10日",
    publishDateEn: "Nov 10, 2026",
    pagesLabel: "596KB PDF",
    sourceUrl:
      "https://www.abnamro.com/research/en/our-research/global-outlook-how-resilient-is-resilience",
    tagline: "美欧中 $3.5T 投资三驾马车拉动 GDP +0.9%，欧元区增速放缓至 0.7%，AI Bust 是头号风险",
    taglineEn: "$3.5T US/EU/China capex troika lifts r*; Eurozone slows to 0.7%; AI bust #1 tail risk",
    coreThesis:
      "系统测算美、欧、中“AI + 国防 + 能源转型”投资三驾马车约 $3.5T（占合并 GDP 4.5%，拉动 GDP +0.9%），中美贡献全球净脉冲超 75% 并推升中性利率 r*。预计欧元区基础增速将从 2026 年 1.2% 放缓至 2027 年 0.7%（欧央行于 2026 年 12 月与 2027 年 3 月再加息后，预计 2027Q4 重启降息），同时警示中欧“中国冲击 2.0”贸易摩擦与法国财政风险，并定性 AI 投资骤停是全球经济韧性面临的最主要下行冲击。",
    keyMetrics: [
      "美欧中 AI + 国防 + 能源资本开支达 $3.5T（+0.9% GDP 脉冲），抬升中性利率 r*",
      "欧元区基础增速 1.2% (2026) → 0.7% (2027)；ECB 预计 2026 年 12 月/2027 年 3 月加息后于 2027Q4 降息",
      "核心尾部预警：AI Bust（头号系统性风险）、法国财政危机与中欧贸易摩擦（China Shock 2.0）",
    ],
    actionablePlay:
      "欧美之间继续超配美国（国防 + AI 投资支撑），低配欧元区并警惕法国风险；为组合配置应对 AI 骤停的优质长债或看跌保护，跟踪 2027 下半年央行降息拐点。",
    watchRisk: "AI 资本开支突然反转导致美股财富效应逆转，叠加法国财政失控与中欧关税升级。",
    themes: ["投资三驾马车", "中性利率", "欧洲放缓", "AI退潮风险"],
    stances: {
      usEquity: "OW",
      euEquity: "UW",
      asiaJapan: "N",
      emEquity: "N",
      igDuration: "OW",
      hyPrivateCredit: "UW",
      goldCommodities: "N",
      infraAlts: "SEL",
    },
    stanceNotes: {
      usEquity: "美国受国防与 AI 资本开支双轮支撑，增速保持趋势附近",
      euEquity: "低配：欧元区基础增速放缓至 0.7%，且受法国财政与中欧贸易摩擦夹击",
      asiaJapan: "中性，观察全球资本开支周期与汇率",
      emEquity: "全球投资潮支撑中国增长，但失衡加剧欧美贸易紧张",
      igDuration: "优质主权债既对冲 AI Bust，又可提前布局 2027Q4 央行重启降息",
      hyPrivateCredit: "若韧性破裂高收益信用最先承压，保持谨慎",
      goldCommodities: "中性，能源冲击预计缓慢消退",
      infraAlts: "精选国防、电网与能源转型基建",
    },
  },
  {
    id: 17,
    code: "17",
    institution: "EFG 盈丰银行",
    institutionEn: "EFG International",
    category: "私人银行",
    titleEn: "Outlook 2027: Top 10 Themes",
    titleZh: "2027 十大主题：中等强国、AI 网安与日本静默重置",
    publishDate: "2026年11月",
    publishDateEn: "Nov 2026",
    pagesLabel: "3.0MB PDF",
    sourceUrl: "https://www.efginternational.com/us/insights/outlook-2027.html",
    tagline: "2026 复盘得分 8.5/10；2027 聚焦中等强国、AI 网安/生物科技与日本重置",
    taglineEn: "8.5/10 2026 scorecard; highlights Middle Powers, AI cyber/biotech & Japan quiet reset",
    coreThesis:
      "在 2026 年十大主题自评获 8.5/10 后，给出 2027 十大配置线索：美中仍是全球唯二超级大国，但印度、东盟、中东与拉美等“中等强国”议价力显著提升；AI 投资正外溢至网络安全、医疗/生物科技与能源主权；日本持续推进收入、通胀与治理“静默重置”；高资金成本与基本面分化重新放大私募阿尔法与对冲基金策略价值。",
    keyMetrics: [
      "2026 预测实绩复盘得分 8.5 / 10",
      "AI 二阶细分主线：AI 网络安全 + AI 医疗/生物科技 + 能源主权",
      "区域结构机会：多极格局下的“中等强国”与日本“静默重置 (Quiet Reset)”",
    ],
    actionablePlay:
      "核心保持高质量美国成长股，卫星配置 AI 网络安全与生物科技、日本及中等强国市场；另类端通过精选管理人的私募资本与对冲基金捕获基本面分化。",
    watchRisk: "高主权债务压制债市风险收益比，以及地缘碎片化与规模化网络攻击风险。",
    themes: ["AI网安", "AI生物科技", "中等强国", "日本重置"],
    stances: {
      usEquity: "SEL",
      euEquity: "N",
      asiaJapan: "OW",
      emEquity: "OW",
      igDuration: "SEL",
      hyPrivateCredit: "SEL",
      goldCommodities: "OW",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "强调美股质量与成长核心，精选 AI 网络安全与生物科技龙头",
      euEquity: "整体中性，精选能源主权与高端制造",
      asiaJapan: "看好日本收入、通胀与治理“静默重置”",
      emEquity: "超配受益于多极重构的“中等强国”（印度/东盟/中东/拉美）",
      igDuration: "高政府债务背景下需审慎权衡债券收益率与久期风险",
      hyPrivateCredit: "高融资成本下高度依赖私募管理人筛选与估值纪律",
      goldCommodities: "配置能源主权相关战略商品与黄金",
      infraAlts: "超配私募基础设施与低相关对冲基金",
    },
  },
  {
    id: 18,
    code: "18",
    institution: "哥伦比亚线程针",
    institutionEn: "Columbia Threadneedle",
    category: "资产管理",
    titleEn:
      "Multi-Asset Investment Outlook 2027: Technological tailwind, geopolitical headwind",
    titleZh: "科技顺风与地缘逆风：中国开源 AI 警示与 23 类资产 CMA",
    publishDate: "2026年9月",
    publishDateEn: "Sep 2026",
    pagesLabel: "4.6MB PDF",
    sourceUrl:
      "https://docs.columbiathreadneedle.com/documents/Multi-Asset%20Investment%20Outlook%202027%20-%20Technological%20tailwind,%20geopolitical%20headwind.pdf?inline=true",
    tagline: "率先警示中国低价开源 AI 冲击美国云厂回报，重估 23 类资产长期回报假设",
    taglineEn: "Flags China open-source AI pressure on US hyperscaler ROI; updates 23-asset CMAs",
    coreThesis:
      "发布于 2026 年 9 月，提炼 2027 核心张力——科技顺风对抗地缘逆风。霍尔木兹海峡与能源安全问题令全球降息预期逆转、欧央行已重启加息；科技板块内部分化加剧，报告明确警示中国低价开源 AI 正以中端价格交付美国高端模型性能，威胁美国云大厂的投资回报假设；并据此全面更新了 23 类资产资本市场假设（CMA）。",
    keyMetrics: [
      "发布于 2026 年 9 月，全面更新 23 类跨资产长期资本市场回报假设 (CMA)",
      "直指中国低价开源 AI 对美国高成本闭源云厂商 ROI 的竞争冲击",
      "霍尔木兹航运与能源安全逆转全球宽松路径，强化跨资产动态分散需求",
    ],
    actionablePlay:
      "采用杠铃式多元资产配置：一端精选科技盈利顺风（防范单一高成本模型敞口），另一端用高票息短中债、大宗能源与另类资产对冲地缘加息逆风。",
    watchRisk: "霍尔木兹局势恶化引发二次能源通胀，或开源竞争导致美国超大规模云厂资本回报下修。",
    themes: ["中国开源AI", "霍尔木兹冲击", "23类资产CMA", "多元资产"],
    stances: {
      usEquity: "SEL",
      euEquity: "UW",
      asiaJapan: "SEL",
      emEquity: "SEL",
      igDuration: "SEL",
      hyPrivateCredit: "N",
      goldCommodities: "OW",
      infraAlts: "OW",
    },
    stanceNotes: {
      usEquity: "科技内部分化加剧，警惕中国开源模型对高估值云厂回报的挤压",
      euEquity: "受能源安全冲击与欧央行紧缩压制，偏谨慎",
      asiaJapan: "中国经济预计 4.3% 渐进托底，科技开源生态崛起；区域内精选配置",
      emEquity: "依据更新后的 23 类资产 CMA 精选风险收益比最优市场",
      igDuration: "利率重定价后短中久期高质量票息更具吸引力",
      hyPrivateCredit: "中性，防范紧缩环境下信用利差回升",
      goldCommodities: "超配能源安全资产与黄金对冲地缘供应风险",
      infraAlts: "运用多元另类资产平滑股债相关性上升时的组合波动",
    },
  },
];

export const STANCE_COLUMNS = [
  { key: "usEquity", label: "美股", shortLabel: "美股" },
  { key: "euEquity", label: "欧股", shortLabel: "欧股" },
  { key: "asiaJapan", label: "日本/亚太", shortLabel: "日亚" },
  { key: "emEquity", label: "新兴/中国", shortLabel: "新兴" },
  { key: "igDuration", label: "IG债/久期", shortLabel: "优质债" },
  { key: "hyPrivateCredit", label: "高收益/私募债", shortLabel: "高息债" },
  { key: "goldCommodities", label: "黄金/大宗", shortLabel: "金/商品" },
  { key: "infraAlts", label: "基建/另类", shortLabel: "基建另类" },
] as const;

export const CLASH_DUELS = [
  {
    id: "us-vs-eu",
    title: "美股盈利核心 vs 资金轮动至欧股与扩散板块",
    subtitle: "区域与集中度分歧",
    sideA: {
      label: "坚持美股与高质量核心",
      institutions: "Morgan Stanley · Barclays · GS Macro · ABN AMRO",
      argument:
        "美股前瞻 P/E 已由 22.4 消化至 19.0，能源自给、AI 投资（拉动真实 GDP +0.6pp）与国防预算提供支撑；Morgan Stanley 看高 S&P 500 至 8,700（+15%）；ABN AMRO 预计欧元区增速放缓至 0.7%，Barclays 与高盛提示法国 4 月大选及能源传导拖累欧洲。",
    },
    sideB: {
      label: "降低集中度，转向欧股/非美/中盘扩散",
      institutions: "UBS CIO · Invesco · DWS · JPMAM Global · Santander",
      argument:
        "UBS 将全球股票降至中性并超配欧元区（预期 EPS +15%）；DWS 提示美股前 10% 市值占 78%，看好“新欧洲”电气化/国防及德国养老金改革；Invesco 认为市场将向美股中盘、价值与非美发达市场扩散。",
    },
    investorVerdict:
      "实操建议：采用核心—卫星结构。核心保留高质量美股（33% 质量 + 33% 动量 + 33% 低波因子），卫星配置德国工业/国防、日本治理改革与中国杠铃，并在 4 月大选前规避法国财政敏感资产。",
  },
  {
    id: "oil-shock",
    title: "油价回落至 $75–$80 vs 中东泥潭维持 $90–$120",
    subtitle: "2027 宏观最大变量",
    sideA: {
      label: "油价温和回落，通胀自然缓和",
      institutions: "Morgan Stanley · GS Macro · UBS CIO · Invesco",
      argument:
        "基准假设中东局势不进一步全面升级，供应弹性将推动 2027 年底布伦特原油回落至 $75（MS）、$78（GS）、$80（UBS）或 $70–$90 区间（Invesco），为去通胀和增长打开空间。",
    },
    sideB: {
      label: "长期泥潭与高油价，央行被迫保持强硬",
      institutions: "PGIM · Columbia Threadneedle · ING · Barclays",
      argument:
        "PGIM 将 $90–$120 设为基准并赋予全面战争 30% 概率；Barclays 与 Columbia Threadneedle 指出 2026 年美伊冲突已迫使美联储（Warsh）与欧央行重启加息，ING 警示高油价将迫使央行充当“熔断器”。",
    },
    investorVerdict:
      "实操建议：将能源上游与通胀挂钩资产作为低成本滞胀保险（配置 5%–10%）。若油价回落，权益主仓受益；若油价站上 $100+，能源与黄金可对冲股债双杀。",
  },
  {
    id: "ai-cycle",
    title: "AI 商业化拐点 vs Capex 增速见顶与信用预警",
    subtitle: "科技与信贷分歧",
    sideA: {
      label: "真实需求起量，2027 销售增速追上 Capex",
      institutions: "HSBC PB · Invesco · EFG · JPM PB",
      argument:
        "付费 AI Token 半年增长 +821%（Invesco），云订单积压达 $2.5T（UBS）；HSBC 预计 2027 年超大规模云厂销售增速将超过资本开支增速，受益面正向医疗生物科技与网络安全扩散。",
    },
    sideB: {
      label: "脉冲放缓、科技债利差走阔与中国开源竞争",
      institutions: "GS Markets · Barclays · Neuberger · CTI · ABN AMRO",
      argument:
        "GS 预计 S&P EPS 增速从 36% 降至 11%；Barclays 发现科技 IG 债利差首次转正至 +12bp；Neuberger 提示 2026 年民主党赢得中期选举令 10%–15% 的 2028 Capex 承压；CTI 警示中国低价开源模型挤压美系云厂 ROI。",
    },
    investorVerdict:
      "实操建议：放弃笼统押注算力，改用三层配置——① 合约现金流的电网与实体基建；② 医疗与网安等应用降本赢家；③ 中国开源/物理 AI 对冲，同时审计组合内的跨资产 AI 重叠。",
  },
  {
    id: "bonds-vs-fiscal",
    title: "高票息债券恢复对冲功能 vs 财政赤字与缩表压制长端",
    subtitle: "固收久期抉择",
    sideA: {
      label: "债券重新掌握定价权，配置顺位靠前",
      institutions: "UBS CIO · GS Markets · JPMAM · JPM PB",
      argument:
        "UBS 将债券排在股票之前，4.75%+ 收益提供厚安全垫；GS Markets 认为周期成熟后债券重新恢复对冲股市下跌的能力；JPM PB 指出资本稀缺让债券持有人重新决定条款。",
    },
    sideB: {
      label: "严控长久期，防范 Warsh 缩表与 6% 阈值",
      institutions: "Barclays · Invesco · Neuberger · PGIM",
      argument:
        "美国赤字超 6%、年利息 $1T–$1.2T 且云厂发债 $500B 占 IG 市场 10%；Barclays 建议美债久期控在 3–5 年防范 Warsh 评估再缩表 $1T+；Invesco 指出 10Y 美债 6.0% 为关键风险阈值。",
    },
    investorVerdict:
      "实操建议：在 3–6 年曲线腹部锁定优质投资级企业债（5.86%）、EM 美元债（6.88%）与浮息 AAA CLO；保留拉长久期的机动资金，待通胀广度明显回落或财政恐慌砸出高息买点再加仓长债。",
  },
];
