export type SignalLevel = "alert" | "watch" | "opportunity";
export type SignalPillar = "能源与通胀" | "利率与财政" | "AI 周期验证" | "市场拥挤度";

export interface RiskSignal {
  id: number;
  pillar: SignalPillar;
  name: string;
  level: SignalLevel;
  currentReading: string;
  triggerThreshold: string;
  playbookAction: string;
  source: string;
}

export const RISK_SIGNALS_2027: RiskSignal[] = [
  {
    id: 1,
    pillar: "能源与通胀",
    name: "布伦特油价与炼油裂解价差 (Crack Spreads)",
    level: "alert",
    currentReading: "美伊霍尔木兹航运风险未完全消除，油价维持高位震荡",
    triggerThreshold: "油价持续站稳 $100/桶以上且裂解价差走阔",
    playbookAction: "增配能源上游、实体基建与通胀挂钩债；缩短债券久期",
    source: "Barclays JAZZ #1 · PGIM · ING",
  },
  {
    id: 2,
    pillar: "能源与通胀",
    name: "化肥价格、食品通胀与强厄尔尼诺",
    level: "watch",
    currentReading: "美国气象机构预计今冬强厄尔尼诺概率 >90%，非耐用品 CPI 达 7%",
    triggerThreshold: "天然气与氮肥推高全球粮价并二次传导至核心服务通胀",
    playbookAction: "增持 TIPS 通胀保值债券，回避毛利承压的底层必选消费股",
    source: "Barclays JAZZ #2 · Neuberger",
  },
  {
    id: 3,
    pillar: "能源与通胀",
    name: "通胀涨幅超 3% 的消费品类占比",
    level: "opportunity",
    currentReading: "美联储重点跟踪的通胀广度指标仍高于舒适区间",
    triggerThreshold: "超 3% 品类占比连续 2–3 个月明确回落",
    playbookAction: "触发加仓长久期国债（7–10 年）的窗口信号，锁定资本利得",
    source: "Barclays JAZZ #3",
  },
  {
    id: 4,
    pillar: "利率与财政",
    name: "10 年期美债收益率与期限溢价拍卖",
    level: "watch",
    currentReading: "5.0%–5.5% 属高息常态区间，美债约 1/3 由价格敏感的海外私营持有",
    triggerThreshold: "10Y 美债逼近或突破 6.0% 警戒线，或拍卖屡现尾部流标",
    playbookAction: "6% 以下逢财政恐慌急跌分批建仓长债；突破 6% 则下调高估值成长股杠杆",
    source: "Invesco · Barclays JAZZ #4",
  },
  {
    id: 5,
    pillar: "利率与财政",
    name: "盈亏平衡通胀 vs 实际利率（财政主导信号）",
    level: "alert",
    currentReading: "美国赤字超 GDP 6%、年利息支出 $1T–$1.2T，Warsh 评估再缩表 $1T+",
    triggerThreshold: "通胀预期 (Breakeven) 上升同时实际利率意外回落",
    playbookAction: "典型财政主导信号：提高黄金（目标 $5,000–$5,500）与实物资产权重",
    source: "Barclays JAZZ #5 · UBS · Neuberger",
  },
  {
    id: 6,
    pillar: "利率与财政",
    name: "法德 10 年期国债利差（2027 年 4 月法国大选）",
    level: "alert",
    currentReading: "OAT-Bund 利差处于欧债危机以来偏宽区间",
    triggerThreshold: "4 月总统大选前夕利差继续走阔突破前高",
    playbookAction: "强化欧股高质量因子偏置，规避法国银行与财政敏感股，对冲欧元下行",
    source: "Barclays JAZZ #6 · GS Markets",
  },
  {
    id: 7,
    pillar: "AI 周期验证",
    name: "美国科技 IG 债 vs 大盘 IG 利差 (OAS)",
    level: "alert",
    currentReading: "2026 年 2 月首次转正，10 月升至 +12bp（20 年均值 -28bp）",
    triggerThreshold: "科技债相对大盘利差继续大幅走阔，或云大厂发债认购转弱",
    playbookAction: "回避高杠杆二线算力债；若现金流充裕的头部云厂债券被错杀则可逆向布局",
    source: "Barclays JAZZ #7 · Neuberger",
  },
  {
    id: 8,
    pillar: "AI 周期验证",
    name: "超大规模云营收增速 vs 资本开支 (Capex) 缺口",
    level: "watch",
    currentReading: "付费 Token 半年 +821%，HSBC 预计 2027 营收增速追上并反超 Capex",
    triggerThreshold: "云营收未能匹配 $1.4T–$1.8T Capex，或 2026 中期选举后政策约束致 2028 Capex 下修 10%–15%",
    playbookAction: "将 AI 仓位从硬件基建转向医疗健康、网络安全等应用降本受益行业",
    source: "Barclays JAZZ #8 · HSBC · Neuberger",
  },
  {
    id: 9,
    pillar: "AI 周期验证",
    name: "电力批发价格与电网并网排队时长",
    level: "opportunity",
    currentReading: "全球数据中心电力需求正从 82GW (2025) 增至 219GW (2030)",
    triggerThreshold: "核心算力区域电价跳涨、并网审批排队进一步拉长",
    playbookAction: "增配电网设备、核电/燃气调峰发电与液冷/水务基础设施",
    source: "Barclays JAZZ #9 · ING · UBS · DWS",
  },
  {
    id: 10,
    pillar: "市场拥挤度",
    name: "AI 龙头相关性与跨资产敞口重叠",
    level: "alert",
    currentReading: "美股前 10% 市值占 78%（DWS），EM 指数 30% 为亚洲三芯片股，私募 SaaS 贷超 $500B",
    triggerThreshold: "个股离散度骤降且 AI 股、债与私募资产相关性同步趋近 1",
    playbookAction: "按 JPMAM BID 原则审计并剔除跨资产重复押注，减仓拥挤敞口并配置保护",
    source: "Barclays JAZZ #10 · JPMAM BID · DWS",
  },
  {
    id: 11,
    pillar: "市场拥挤度",
    name: "股债相关性正负号切换",
    level: "watch",
    currentReading: "能源与财政供给冲击下股债相关性易由负转正，60/40 防御力减弱",
    triggerThreshold: "滚动股债相关性持续停留在正值区间",
    playbookAction: "降低传统长债依赖，用实体基建、黄金、对冲基金与期权补足防御层",
    source: "Barclays JAZZ #11 · PGIM",
  },
  {
    id: 12,
    pillar: "市场拥挤度",
    name: "股票隐含波动率 (VIX / 对冲成本)",
    level: "opportunity",
    currentReading: "宏观叙事切换间隙仍会周期性出现低波动窗口",
    triggerThreshold: "股市走高而隐含波动率回落至历史低分位",
    playbookAction: "趁保护成本便宜买入指数看跌期权或构建下行领口策略",
    source: "Barclays JAZZ #12",
  },
];
