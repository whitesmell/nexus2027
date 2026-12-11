"use client";

import React, { useMemo, useState } from "react";
import {
  Cpu,
  Landmark,
  Globe2,
  Flame,
  Briefcase,
  CheckCircle2,
  Ban,
  Quote,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Cell,
} from "recharts";
import {
  BOND_YIELD_COMPARISON,
  REGIONAL_EPS_GROWTH,
  HEDGE_FUND_ERAS,
  PORTFOLIO_6040_BOOST,
} from "@/data/chartsData";
import { useLang } from "@/context/LanguageContext";

type TabId = "ai" | "rates" | "broadening" | "geopolitics" | "alts";

const TABS: {
  id: TabId;
  labelZh: string;
  labelEn: string;
  icon: React.ElementType;
}[] = [
  { id: "ai", labelZh: "01 AI 变现与电力瓶颈", labelEn: "01 AI ROI & Power Grid", icon: Cpu },
  { id: "rates", labelZh: "02 高利率与固收配置", labelEn: "02 Higher Rates & Bonds", icon: Landmark },
  { id: "broadening", labelZh: "03 去集中度与区域轮动", labelEn: "03 Broadening & Factors", icon: Globe2 },
  { id: "geopolitics", labelZh: "04 地缘能源与实物资产", labelEn: "04 Energy & Real Assets", icon: Flame },
  { id: "alts", labelZh: "05 对冲基金与二级私募", labelEn: "05 Hedge Funds & Secondaries", icon: Briefcase },
];

export default function TrendPlaybooks() {
  const { lang, t } = useLang();
  const [activeTab, setActiveTab] = useState<TabId>("ai");

  const bondChartData = useMemo(
    () =>
      BOND_YIELD_COMPARISON.map((d) => ({
        ...d,
        displayAsset: lang === "zh" ? d.asset : d.assetEn,
      })),
    [lang]
  );

  const regionalChartData = useMemo(
    () =>
      REGIONAL_EPS_GROWTH.map((d) => ({
        ...d,
        displayIndex: lang === "zh" ? d.index : d.indexEn,
      })),
    [lang]
  );

  const hfChartData = useMemo(
    () =>
      HEDGE_FUND_ERAS.map((d) => ({
        ...d,
        displayEra: lang === "zh" ? d.era : d.eraEn,
      })),
    [lang]
  );

  const boostChartData = useMemo(
    () =>
      PORTFOLIO_6040_BOOST.map((d) => ({
        ...d,
        displayMetric: lang === "zh" ? d.metric : d.metricEn,
      })),
    [lang]
  );

  return (
    <section
      id="playbooks"
      className="py-16 lg:py-20 border-t border-ivory-200 dark:border-white/[0.06] bg-ivory-50/50 dark:bg-[#060A13]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-widest text-gold-600 dark:text-gold-400 mb-2">
            {t(
              "ALLOCATION PLAYBOOKS", "ALLOCATION PLAYBOOKS"
            )}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {t(
              "五大核心配置主线：数据图谱与取舍清单",
              "Five Core Allocation Playbooks: Data & Do / Avoid Lists"
            )}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {t(
              "按可落地的五大资产主线归整 18 份报告的核心数据、关键阈值及“优先配置 / 谨慎规避”清单。",
              "Organizing verified figures, regime thresholds, and concrete own-versus-avoid checklists across five actionable themes."
            )}
          </p>
        </div>

        {/* Playbook Tab Switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                  active
                    ? "bg-obsidian-950 text-gold-300 border-obsidian-950 dark:bg-gold-500 dark:text-obsidian-950 dark:border-gold-400 shadow-md"
                    : "glass-card text-slate-700 dark:text-slate-300 hover:border-gold-500/40"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{lang === "zh" ? tab.labelZh : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: AI Capital Structure & Risk-Reward Matrix */}
        {activeTab === "ai" && (
          <div className="space-y-6 animate-panel-swap">
            <div className="memo-sheet hud-specular rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-ivory-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-gold-700 dark:text-gold-400">
                    {t("CAPITAL-STRUCTURE SPLIT", "CAPITAL-STRUCTURE SPLIT")}
                  </span>
                  <h3 className="mt-0.5 text-base font-serif font-bold text-slate-900 dark:text-white">
                    {t(
                      "AI 资本结构分层：债权、实物基建与权益的赔率取舍",
                      "AI Capital-Structure Split: Credit, Physical Infra & Equity Risk-Reward"
                    )}
                  </h3>
                </div>
                <a
                  href="#ai-spotlight"
                  className="text-[11px] font-mono text-gold-700 dark:text-gold-400 hover:underline"
                >
                  {t("查看 AI 投资与电力完整图表 ↑", "View AI Capex & Power Charts ↑")}
                </a>
              </div>
              <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ivory-200 dark:divide-white/[0.08]">
                <div className="p-5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                    {t("01 · 优先债权与物理基建", "01 · SENIOR DEBT & INFRA")}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-gold-700 dark:text-gold-400 tabular-nums">
                    +12bp OAS / $32T Grid
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(
                      "云大厂发债约 $500B 推动美国科技 IG 利差 20 年来首次高出大盘；同时电网、调峰电源与液冷基建具备长期合约现金流，适合作为稳健底仓（JPM PB / UBS / Barclays）。",
                      "~$500B hyperscaler IG issuance pushed Tech OAS positive vs. broad IG for the first time in 20y; contracted power, grid, and cooling assets anchor steady carry (JPM PB / UBS / Barclays)."
                    )}
                  </p>
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                    {t("02 · ROIC 权益与二阶应用", "02 · ROIC EQUITY & ADOPTERS")}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                    +821% Tokens / 5Y Depr.
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(
                      "算力服务器约 5 年折旧周期要求以 ROIC 替代 ROE 评估盈利质量；非算力端优先配置医疗生物科技、AI 网络安全及中国开源与物理 AI 制造链（Neuberger / EFG / HSBC）。",
                      "Five-year compute depreciation requires ROIC over ROE screening; beyond chips, Healthcare/Biotech, AI Cybersecurity, and China open-source/physical AI lead adoption (Neuberger / EFG / HSBC)."
                    )}
                  </p>
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                    {t("03 · 拥挤估值与信用脆弱层", "03 · CROWDED & FRAGILE LAYER")}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                    6.6x VC / 19% SaaS Loans
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(
                      "晚期 AI VC 估值溢价达 6.6 倍，私募直贷 19%（超 $500B）暴露于受 AI 替代冲击的传统 SaaS；2026 年 11 月中期选举亦令 2028 年 10%–15% AI 支出面临政策审查（Barclays / Neuberger）。",
                      "Late-stage AI VC trades at 6.6x non-AI peers while 19% (>$500B) of private direct loans sit in AI-disrupted SaaS; post-midterm scrutiny also clouds 10%–15% of 2028 capex (Barclays / Neuberger)."
                    )}
                  </p>
                </div>
              </div>
            </div>

            <ActionPairGrid
              doTitle={t("AI 配置优先方向 (OWN)", "AI Playbook: PRIORITIZE (OWN)")}
              doItems={
                lang === "zh"
                  ? [
                      "物理瓶颈层：电网升级、燃气/核电调峰电源、冷却水资源与光纤骨干（Barclays / ING / UBS / DWS）",
                      "资本结构分层：债权端投向有长期合约现金流的 AI 基础设施，股权端精选具备定价权的云龙头与 AI 原生公司（JPM PB）",
                      "二阶应用赢家：AI 医疗与生物科技（Neuberger 头号非科技受益行业）、AI 网络安全（EFG）",
                      "估值筛选标准：以 ROIC 而非 ROE 检验扛得住 5 年算力折旧的盈利持久性（Neuberger）",
                    ]
                  : [
                      "Physical Bottlenecks: grid upgrades, nuclear/gas peaking power, cooling water & fiber backbones (Barclays / ING / UBS / DWS)",
                      "Capital-Structure Discipline: lend to contracted AI infrastructure while owning monetizing hyperscalers & AI-native winners (JPM PB)",
                      "Second-Order Adopters: AI Healthcare & Biotech (Neuberger's #1 non-tech AI pick) and AI Cybersecurity (EFG)",
                      "Valuation Discipline: screen on ROIC rather than ROE to withstand 5-year compute depreciation cycles (Neuberger)",
                    ]
              }
              avoidTitle={t("AI 配置谨慎规避 (AVOID)", "AI Playbook: AVOID")}
              avoidItems={
                lang === "zh"
                  ? [
                      "无差别买入高估值 AI 一篮子主题基金或 6.6x 溢价的晚期一级 AI 项目（Barclays）",
                      "忽视跨资产重叠：美股前 10% 市值集中度达 78%（165 家公司，DWS），EM 指数 30% 为亚洲三芯片商（Barclays），严防股/债/私募重复押注（JPMAM BID）",
                      "暴露于 AI 替代冲击的传统软件/SaaS 高杠杆私募直贷（规模超 $500B，占直贷 19%，Barclays）",
                      "忽视治理与政策约束：NVIDIA 关键人治理风险，以及 2026 年 11 月民主党赢下中期选举令 2028 年 AI 资本开支面临 10%–15% 政策约束风险（Neuberger）",
                    ]
                  : [
                      "Indiscriminate AI thematic baskets or late-stage private AI rounds at 6.6x non-AI multiples (Barclays)",
                      "Hidden Cross-Asset Overlap: top-decile US stocks = 78% of market cap across 165 firms (DWS) and 3 Asian chipmakers = 30% of MSCI EM (Barclays) — audit stacked exposure (JPMAM BID)",
                      "Leveraged Legacy SaaS Direct Lending: >$500B (19% of private direct loans) exposed to AI software disruption (Barclays)",
                      "Governance & Policy Tails: NVIDIA key-man risk and 10%–15% of 2028 AI capex exposed to policy scrutiny after the Nov 2026 Democratic midterm sweep (Neuberger)",
                    ]
              }
              quote={t(
                "“今天的配置不是‘AI 对抗一切’，而是通过有合约现金流的物理基建和筛选后的应用赢家来参与，同时避免跨资产重复押注。” — Barclays & JPM Private Bank",
                '"Investing today is not AI versus everything else; it is about owning AI through contracted physical infrastructure and vetted adopters without duplicating the same risk." — Barclays & JPM Private Bank'
              )}
            />
          </div>
        )}

        {/* Tab 2: Higher Rates & Bond Repricing */}
        {activeTab === "rates" && (
          <div className="space-y-6 animate-panel-swap">
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 glass-card hud-specular rounded-2xl p-5">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <div>
                    <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                      {t("MULTI-DECADE HIGH INCOME · 债市重回高票息区间", "MULTI-DECADE HIGH INCOME · BONDS RECLAIM PRICING POWER")}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {t(
                        "全球八大核心债类：当前到期收益率 vs 20 年历史均值 (%)",
                        "8 Core Fixed Income Sectors: Current Yield vs. 20-Year Average (%)"
                      )}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {t("来源：Bloomberg / Barclays Private Bank, Oct 2026", "Source: Bloomberg / Barclays Private Bank, Oct 2026")}
                  </span>
                </div>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      data={bondChartData}
                      margin={{ top: 10, right: 10, left: -16, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
                      <XAxis
                        dataKey="displayAsset"
                        tick={{ fontSize: 10.5, fill: "#94A3B8" }}
                        interval={0}
                        angle={-18}
                        textAnchor="end"
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#04070D",
                          borderColor: "rgba(16,185,129,0.4)",
                          borderRadius: "10px",
                          fontSize: "12px",
                          color: "#F8FAFC",
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }} />
                      <Bar dataKey="current" name={t("当前收益率 (%)", "Current Yield (%)")} fill="#10B981" radius={[4, 4, 0, 0]} />
                      <Line
                        type="monotone"
                        dataKey="mean20y"
                        name={t("20 年历史均值 (%)", "20Y Mean (%)")}
                        stroke="#D4AF37"
                        strokeWidth={2.5}
                        dot={{ r: 4, fill: "#D4AF37" }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="glass-card hud-specular rounded-2xl p-5 border-l-4 border-l-rose-500">
                  <span className="text-[11px] font-mono text-rose-500 font-bold">
                    AI CREDIT SIGNAL
                  </span>
                  <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {t("美国科技 IG 债 OAS 首次高于大盘 (+12bp)", "US Tech IG OAS Exceeds Broad IG (+12bp) for the First Time")}
                  </h4>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(
                      "云大厂集中发债引发供给压力：美国科技 IG 债利差 20 年来平均比大盘窄 -28bp，但于 2026 年 2 月首次转正并在 10 月升至 +12bp。Neuberger 估算云厂 IG 债存量约 $500B（占 IG 市场 10%）。",
                      "Heavy hyperscaler issuance has repriced tech credit: US Tech IG spreads averaged -28bp inside broad IG over 20 years, flipped positive in Feb 2026, and reached +12bp in Oct. Neuberger estimates ~$500B in hyperscaler IG debt (10% of IG)."
                    )}
                  </p>
                </div>

                <div className="glass-card hud-specular rounded-2xl p-5 border-l-4 border-l-gold-500">
                  <span className="text-[11px] font-mono text-gold-600 dark:text-gold-400 font-bold">
                    FED CHAIR KEVIN WARSH REVIEW
                  </span>
                  <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {t("2027 年初美联储框架评估：拟再缩表 $1T+", "Early-2027 Fed Framework Review: -$1T+ Balance Sheet")}
                  </h4>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(
                      "巴克莱指出 Fed 主席 Kevin Warsh 的专项工作组将于 2027 年初提交报告：方向包括精简资产负债表（拟再缩表 $1T+）、弱化点阵图与僵硬前瞻指引。固收配置需更注重票息与久期纪律。",
                      "Barclays notes Fed Chair Kevin Warsh's task forces report in early 2027 — pointing toward a smaller balance sheet (-$1T+) and less reliance on the dot plot and rigid forward guidance."
                    )}
                  </p>
                </div>
              </div>
            </div>

            <ActionPairGrid
              doTitle={t("固收配置优先方向 (OWN)", "Fixed Income: PRIORITIZE (OWN)")}
              doItems={
                lang === "zh"
                  ? [
                      "曲线腹部（3–6 年）高质量投资级企业债：美国 IG 5.86%、英镑 IG 6.16%，锁定高票息并控制长端利率波动",
                      "新兴市场美元主权及企业债（Barclays 6.88%、UBS ~7.1%）：基本面稳健且利差具吸引力",
                      "浮息 AAA 级 CLO 与较 2022 峰值折价约 20% 的私募房地产信贷（Invesco 重点推荐）",
                      "精选高品质高收益债（UBS 指出美高收益约 8.3%、60% 为 BB 级、违约率约 2%），但须严格自下而上筛选",
                    ]
                  : [
                      "Curve Belly (3–6y) Quality IG: US IG at 5.86% and GBP IG at 6.16% capture elevated carry while capping long-end volatility",
                      "EM USD Sovereign & Corporate Debt (6.88% Barclays / ~7.1% UBS): solid fundamentals and competitive carry",
                      "Floating-rate AAA CLOs and Private Real Estate Credit discounted ~20% below 2022 peaks (Invesco)",
                      "Highly selective quality HY (UBS notes ~8.3% US HY yield, 60% BB-rated, ~2% defaults), strictly bottom-up",
                    ]
              }
              avoidTitle={t("固收配置谨慎规避 (AVOID)", "Fixed Income: AVOID")}
              avoidItems={
                lang === "zh"
                  ? [
                      "在财政赤字超 6% 与 Warsh 缩表评估期间重仓无对冲 20–30 年超长期美债/法债（警惕 6.0% 美债阈值）",
                      "低评级垃圾债（CCC 级利差已率先走阔，2027 面临低息债到期再融资高峰）",
                      "条款宽松、过度集中于传统软件/SaaS 借款人的二线私募直贷基金",
                    ]
                  : [
                      "Heavy unhedged 20–30y USTs or French OATs amid >6% deficits, Warsh QT review, and the 6.0% US 10Y threshold",
                      "Lower-tier junk credit (CCC spreads are already widening ahead of the 2027 refinancing wall)",
                      "Covenant-lite Tier-2 private direct lending concentrated in legacy software/SaaS borrowers",
                    ]
              }
              quote={t(
                "“Your capital is in demand — set the terms. 主权与 AI 发债潮把定价权重新交还给了债券持有人。” — J.P. Morgan Private Bank & JPMAM",
                '"Your capital is in demand — set the terms. Heavy sovereign and AI debt issuance has returned pricing power to bondholders." — J.P. Morgan Private Bank & JPMAM'
              )}
            />
          </div>
        )}

        {/* Tab 3: Broadening & Regional Rotation */}
        {activeTab === "broadening" && (
          <div className="space-y-6 animate-panel-swap">
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 glass-card hud-specular rounded-2xl p-5">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <div>
                    <span className="text-[11px] font-mono text-indigo-500 dark:text-indigo-400">
                      GLOBAL EARNINGS BREADTH · 2026E VS 2027E
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {t(
                        "全球 12 大主要股指预期盈利增速对比 (Y/Y %)",
                        "Expected EPS Growth Across 12 Major Global Equity Indices (Y/Y %)"
                      )}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    {t("来源：FactSet / Barclays Private Bank, Oct 2026", "Source: FactSet / Barclays Private Bank, Oct 2026")}
                  </span>
                </div>
                <div className="h-[290px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={regionalChartData}
                      margin={{ top: 10, right: 10, left: -16, bottom: 24 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
                      <XAxis
                        dataKey="displayIndex"
                        tick={{ fontSize: 10.5, fill: "#94A3B8" }}
                        interval={0}
                        angle={-22}
                        textAnchor="end"
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#04070D",
                          borderColor: "rgba(129,140,248,0.4)",
                          borderRadius: "10px",
                          fontSize: "12px",
                          color: "#F8FAFC",
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }} />
                      <Bar dataKey="eps2026" name={t("2026E 盈利增速 (%)", "2026E EPS Growth (%)")} fill="#475569" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="eps2027" name={t("2027E 盈利增速 (%)", "2027E EPS Growth (%)")} fill="#D4AF37" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="glass-card hud-specular rounded-2xl p-5">
                  <span className="text-[11px] font-mono text-gold-600 dark:text-gold-400 font-bold">
                    15-YEAR FACTOR EVIDENCE
                  </span>
                  <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {t(
                      "巴克莱三因子组合：33% 质量 + 33% 动量 + 33% 低波",
                      "Barclays Factor Blend: 33% Quality + 33% Momentum + 33% Min-Vol"
                    )}
                  </h4>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(
                      "2011–2026 十五年回测显示，该等权三因子组合的单位风险收益比超过 1.03x，跑赢 MSCI 全球基准（~0.89x）、纯成长（~0.92x）与纯价值（~0.73x），适合高波动轮动环境。",
                      "2011–2026 backtests show this equal-weighted triad delivers a >1.03x return-per-unit-risk ratio — ahead of MSCI ACWI (~0.89x), pure Growth (~0.92x), and pure Value (~0.73x)."
                    )}
                  </p>
                </div>

                <div className="glass-card hud-specular rounded-2xl p-5">
                  <span className="text-[11px] font-mono text-cyan-500 font-bold">
                    REGIONAL OPPORTUNITIES
                  </span>
                  <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {t("非美三大结构性来源", "Three Non-US Structural Catalysts")}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <li>
                      • <strong>{t("日本：", "Japan: ")}</strong>
                      {t(
                        "高盛预计财政拉动 GDP +0.7pp；Neuberger 评为美国外盈利持久性最佳（ROE 8%–9%）；EFG 称“静默重置”。",
                        "GS models +0.7pp fiscal GDP lift; Neuberger's #1 ex-US durability market (8%–9% ROE); EFG's 'Quiet Reset'."
                      )}
                    </li>
                    <li>
                      • <strong>{t("德国与核心欧洲：", "Germany & Core Europe: ")}</strong>
                      {t(
                        "DAX 2027E 盈利提速至 14.5%，叠加德国财政刺激与养老金改革（DWS/UBS）。",
                        "DAX 2027E EPS accelerates to 14.5% on fiscal stimulus and pension reform (DWS/UBS)."
                      )}
                    </li>
                    <li>
                      • <strong>{t("中国与拉美：", "China & LatAm: ")}</strong>
                      {t(
                        "中国“AI 创新 + 高股息”杠铃（HSBC/UBS MSCI China 79）；墨西哥近岸与巴西软着陆（Santander）。",
                        "China 'AI Innovation + High-Dividend' barbell (HSBC / UBS MSCI CN 79); Mexico & Brazil (Santander)."
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <ActionPairGrid
              doTitle={t("权益轮动优先方向 (OWN)", "Equity Rotation: PRIORITIZE (OWN)")}
              doItems={
                lang === "zh"
                  ? [
                      "美股核心配置“质量 + 动量 + 低波”三因子或等权指数，平衡盈利兑现与集中度风险（Barclays / UBS）",
                      "行业偏好：医疗健康（政策扰动减弱 + AI 降本头号非科技受益板块）、工业与电力电气化（UBS / Barclays / Neuberger）",
                      "非美精选：德国 DAX（财政+国防）、日本治理改革、香港/中国“创新 + 高息”杠铃及拉美资源出口国",
                      "汇率配合：关注周期性弱美元下日元 (JPY) 与人民币 (CNY，UBS 看 6.45) 的升值贡献（Goldman Sachs / UBS）",
                    ]
                  : [
                      "Core US Equities: deploy the 33% Quality + 33% Momentum + 33% Min-Vol blend or S&P Equal Weight (Barclays / UBS)",
                      "Top Sectors: Healthcare (policy overhang easing + #1 non-tech AI winner) and Industrials/Electrification (UBS / Neuberger)",
                      "Selective Ex-US: German DAX (fiscal/defense), Japan governance reform, HK/China 'AI + High-Dividend' barbell & LatAm",
                      "FX Tailwind: capture cyclical USD softness via JPY and CNY appreciation (Goldman Sachs / UBS 6.45)",
                    ]
              }
              avoidTitle={t("权益轮动谨慎规避 (AVOID)", "Equity Rotation: AVOID")}
              avoidItems={
                lang === "zh"
                  ? [
                      "盲目押注“下一个七巨头”：Neuberger 提示 2027 不会出现新的 7–10 只垄断股，个股离散度显著扩大",
                      "4 月总统大选前的法国财政敏感股与脆弱欧洲金融股（OAT-Bund 利差处欧债危机后高位）",
                      "英国富时 100（2027E 盈利增速仅 4.4% 且高度受油价影响）及高融资成本下的亏损小盘股",
                    ]
                  : [
                      "Chasing the 'Next Mag 7': Neuberger warns no new 7–10 stock monopoly is emerging — single-stock dispersion will widen",
                      "French fiscal-sensitive equities and fragile EU banks ahead of April's election (wide OAT-Bund spreads)",
                      "UK FTSE 100 (only 4.4% 2027E EPS growth, heavy oil beta) and unprofitable small-caps exposed to high refinancing rates",
                    ]
              }
              quote={t(
                "“标普 500 盈利增速正由 2026 的 33%–36% 放缓至 2027 的 11%–16%——估值扩张空间收窄，盈利兑现与分散选股决定回报。” — Goldman Sachs & Invesco",
                '"S&P 500 EPS growth is downshifting from 33%–36% in 2026 to 11%–16% in 2027 — with narrow room for multiple expansion, earnings delivery and broadening drive returns." — Goldman Sachs & Invesco'
              )}
            />
          </div>
        )}

        {/* Tab 4: Geopolitics, Energy & Real Assets */}
        {activeTab === "geopolitics" && (
          <div className="space-y-6 animate-panel-swap">
            <div className="grid md:grid-cols-3 gap-5">
              <div className="glass-card hud-specular rounded-2xl p-5 border-t-4 border-t-amber-500">
                <span className="text-[11px] font-mono text-amber-500 font-bold">
                  ENERGY & STRAIT OF HORMUZ
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {t("$75 vs $120：油价左右政策上限", "$75 vs $120: Oil Sets the Policy Ceiling")}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(
                    "2026 年美伊冲突打破降息节奏。摩根士丹利（$75）与高盛（$78）预期供应缓和，但 PGIM 将 $90–$120 设为基准并给出 30% 全面战争尾部概率。上游能源与实物资产可作为低成本滞胀保护。",
                    "The 2026 US-Iran conflict interrupted rate cuts. Morgan Stanley ($75) & GS ($78) expect easing supply, while PGIM models $90–$120 base and a 30% all-out war tail. Upstream energy serves as asymmetric insurance."
                  )}
                </p>
              </div>

              <div className="glass-card hud-specular rounded-2xl p-5 border-t-4 border-t-gold-500">
                <span className="text-[11px] font-mono text-gold-600 dark:text-gold-400 font-bold">
                  GOLD $5,000 · COPPER $15,500/T
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {t("黄金对冲赤字，铜锚定 $32T 电气化", "Gold Hedges Deficits; Copper Anchors $32T Grid")}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(
                    "黄金获摩根士丹利与瑞银一致列为大宗首选（UBS 基准 $5,000、AI 退潮情景 $5,500，跌破 $4,000 逢低配置）；铜直接绑定未来 10 年 $32T 全球电力基建与数据中心需求（UBS 目标 $15,500/吨）。",
                    "Gold is the #1 commodity pick for Morgan Stanley & UBS ($5,000 base / $5,500 AI Bust; buy dips <$4,000), hedging >6% US deficits. Copper ties directly to $32T of 10-year global electrical infrastructure (UBS $15,500/t)."
                  )}
                </p>
              </div>

              <div className="glass-card hud-specular rounded-2xl p-5 border-t-4 border-t-cyan-500">
                <span className="text-[11px] font-mono text-cyan-500 font-bold">
                  FRONTIER REAL ASSETS (DWS / EFG)
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {t("国防、水资源与商业太空基建", "Defense, Water Infra & Commercial Space")}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(
                    "跨大西洋摩擦与多极格局（EFG“中等强国”）使国防安全、能源独立与制造业回流（JPM PB）成为中长期财政支点；DWS 则将水资源（数据中心冷却刚需）与商业太空通信单列为 2027 核心主题。",
                    "Transatlantic friction and multipolar 'Middle Powers' (EFG) lock in secular defense, energy sovereignty, and reshoring (JPM PB). DWS highlights Water Infrastructure (AI cooling) and Commercial Space as distinct 2027 themes."
                  )}
                </p>
              </div>
            </div>

            <ActionPairGrid
              doTitle={t("实物与地缘主线优先方向 (OWN)", "Real Assets: PRIORITIZE (OWN)")}
              doItems={
                lang === "zh"
                  ? [
                      "黄金（5%–10% 底仓）：同时对冲财政赤字、地缘升级与 AI 退潮衰退（UBS / MS / Barclays）",
                      "能源上游与能源独立产业链：防范中东局势推高油价突破 $100 时的滞胀风险（Barclays / PGIM / JPM PB）",
                      "铜、电网设备与水资源基建：承接 $32T 十年电力投资与 AI 数据中心液冷需求（UBS / DWS）",
                      "欧美军工国防、商业太空基建及拉美/中等强国战略矿产（ABN AMRO / DWS / EFG / Santander）",
                    ]
                  : [
                      "Gold (5%–10% core): all-weather hedge spanning fiscal deficits, geopolitical shock, and AI Bust recession (UBS / MS / Barclays)",
                      "Upstream Energy & Energy Sovereignty: low-cost stagflation protection if Brent breaks $100+ (Barclays / PGIM / JPM PB)",
                      "Copper, Grid Equipment & Water Infrastructure: leveraged to $32T electrification and AI liquid cooling (UBS / DWS)",
                      "US/EU Defense, Commercial Space & Strategic Minerals across Middle Powers / LatAm (ABN AMRO / DWS / EFG / Santander)",
                    ]
              }
              avoidTitle={t("实物与地缘主线谨慎规避 (AVOID)", "Real Assets: AVOID")}
              avoidItems={
                lang === "zh"
                  ? [
                      "重仓缺乏能源主权的欧洲高能耗化工与传统重工业（ING 提示结构性成本劣势）",
                      "把广义大宗商品指数等同于黄金：若中东达成停火，油价快速回落会拖累纯能源贝塔（Barclays）",
                      "忽视 >90% 概率强厄尔尼诺叠加化肥涨价对食品加工企业利润率的挤压",
                    ]
                  : [
                      "Heavy exposure to energy-dependent European chemicals and heavy industry facing structural cost headwinds (ING)",
                      "Conflating broad commodities with gold: a durable Middle East ceasefire would swiftly pull down pure energy beta (Barclays)",
                      "Ignoring >90%-probability strong El Niño + fertilizer spikes squeezing food-processor margins",
                    ]
              }
              quote={t(
                "“在高通胀供给冲击下，传统政府债券难以保护股票——唯有实物资产、通胀保值债与黄金能提供有效缓冲。” — Barclays & PGIM",
                '"In an inflationary supply shock, traditional sovereign bonds struggle to hedge equities — real assets, TIPS, and gold provide the real cushion." — Barclays & PGIM'
              )}
            />
          </div>
        )}

        {/* Tab 5: Alternatives, Hedge Funds & PE Secondaries */}
        {activeTab === "alts" && (
          <div className="space-y-6 animate-panel-swap">
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-6 glass-card hud-specular rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-[11px] font-mono text-gold-600 dark:text-gold-400">
                      HEDGE FUND REGIME SHIFT
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {t(
                        "对冲基金业绩回归：三阶段年化回报对比 (%)",
                        "Hedge Fund Revival: Annualized Return Across 3 Eras (%)"
                      )}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    Barclays PB, Oct 2026
                  </span>
                </div>
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hfChartData} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
                      <XAxis dataKey="displayEra" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#04070D",
                          borderColor: "rgba(212,175,55,0.4)",
                          borderRadius: "10px",
                          fontSize: "12px",
                          color: "#F8FAFC",
                        }}
                      />
                      <Bar dataKey="avgReturn" name={t("平均年化回报 (%)", "Avg Annual Return (%)")} radius={[6, 6, 0, 0]} barSize={54}>
                        {hfChartData.map((entry, index) => (
                          <Cell key={index} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {t(
                    "2026 年 Q2 全球对冲基金录得近 20 年最大单季净流入（约 $45B/季），全球宏观、股票市场中性与多策略平台在高离散度市场中表现突出。",
                    "Q2 2026 logged the largest quarterly hedge fund net inflow in ~20 years (~$45B/qtr), led by Global Macro, Equity Market Neutral, and Multi-Strategy platforms."
                  )}
                </p>
              </div>

              <div className="lg:col-span-6 glass-card hud-specular rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-[11px] font-mono text-emerald-500">
                      60/40 + 30% PRIVATE MARKETS (2000–2025)
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {t(
                        "纳入 30% 私募资产对传统 60/40 组合的增效实证",
                        "Empirical Impact: Adding 30% Private Markets to Classic 60/40"
                      )}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    Bloomberg / Preqin / Barclays
                  </span>
                </div>
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={boostChartData} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
                      <XAxis dataKey="displayMetric" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#04070D",
                          borderColor: "rgba(16,185,129,0.4)",
                          borderRadius: "10px",
                          fontSize: "12px",
                          color: "#F8FAFC",
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: "11px" }} />
                      <Bar dataKey="classic6040" name={t("传统 60/40 组合", "Classic 60/40")} fill="#64748B" radius={[6, 6, 0, 0]} barSize={44} />
                      <Bar dataKey="with30Private" name={t("加入 30% 私募资产", "+30% Private Markets")} fill="#10B981" radius={[6, 6, 0, 0]} barSize={44} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {t(
                    "在波动率接近的前提下，年化收益从 5.5% 提升至 6.7%，现金息率从 2.4% 升至 3.1%；巴克莱统计 72% 高净值客户已配置私募（2025 年为 50%），H1 2026 PE 二级市场成交 $121B 承接 32,000 家待退企业（Neuberger）。",
                    "With comparable volatility, annualized return rose 5.5% → 6.7% and cash yield 2.4% → 3.1%. Barclays notes 72% of HNWIs now invest in private markets (vs. 50% in 2025), while H1 2026 PE secondaries hit $121B across 32,000 backed firms (Neuberger)."
                  )}
                </p>
              </div>
            </div>

            <ActionPairGrid
              doTitle={t("另类资产优先方向 (OWN)", "Alternatives: PRIORITIZE (OWN)")}
              doItems={
                lang === "zh"
                  ? [
                      "核心实体基础设施（2025 募资增长 +58% 至 $200B）：自 2010 年以来 88% 时间跑赢 CPI + 400bp（Barclays）",
                      "PE 二级市场基金 (Secondaries)：以折价承接 32,000 家存量 PE 与超过 5 年龄基金的退出流动性需求（Neuberger / Barclays）",
                      "低相关性对冲基金：全球宏观、股票多空、市场中性与多策略平台，捕捉政策与个股高离散度（Barclays / EFG）",
                      "私募房地产与中小盘并购 PE：把握周期早期复苏与折价入场机会（PGIM / Invesco / JPMAM）",
                    ]
                  : [
                      "Core Real Infrastructure (2025 fundraising +58% to $200B): beat CPI + 400bp in 88% of periods since 2010 (Barclays)",
                      "PE Secondaries: capture discounts across 32,000 PE-backed companies and aged >5y funds seeking liquidity (Neuberger / Barclays)",
                      "Low-Beta Hedge Funds: Global Macro, L/S Equity, Market Neutral & Multi-Strat monetizing dispersion (Barclays / EFG)",
                      "Private Real Estate & Small/Mid-Market Buyout PE: early-cycle recovery entry points (PGIM / Invesco / JPMAM)",
                    ]
              }
              avoidTitle={t("另类资产谨慎规避 (AVOID)", "Alternatives: AVOID")}
              avoidItems={
                lang === "zh"
                  ? [
                      "收益率已较 2023 高点收窄 308bp 且集中于传统软件/SaaS 的普通直贷基金（Barclays）",
                      "忽视管理人离散度：2027 年私募与对冲基金头尾管理人业绩差距拉大，不宜配置二三线产品",
                      "将流动性偏低且高度绑定高估值 AI 初创企业的晚期 VC 仓位误当成低波动分散资产",
                    ]
                  : [
                      "Generalist direct-lending funds (yields compressed -308bp from 2023 highs) heavy in legacy SaaS (Barclays)",
                      "Ignoring manager dispersion: top-vs-bottom quartile gaps widen further in 2027 — avoid Tier-2/3 funds",
                      "Mistaking illiquid, AI-heavy late-stage VC exposure for 'low-volatility diversification'",
                    ]
              }
              quote={t(
                "“基建、PE 二级市场与对冲基金已从组合点缀升级为弥补传统 60/40 短板的核心稳定器。” — 12/18 机构超配共识",
                '"Infrastructure, PE secondaries, and hedge funds have moved from satellites to core stabilizers addressing static 60/40 limits." — 12/18 Overweight Consensus'
              )}
            />
          </div>
        )}
      </div>
    </section>
  );
}

function ActionPairGrid({
  doTitle,
  doItems,
  avoidTitle,
  avoidItems,
  quote,
}: {
  doTitle: string;
  doItems: string[];
  avoidTitle: string;
  avoidItems: string[];
  quote: string;
}) {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass-card hud-specular rounded-2xl p-5 border-emerald-500/25">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm mb-3">
            <CheckCircle2 className="w-4 h-4" />
            <span>{doTitle}</span>
          </div>
          <ul className="space-y-2.5">
            {doItems.map((item, idx) => (
              <li
                key={idx}
                className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2"
              >
                <span className="text-emerald-500 font-mono font-bold mt-0.5">
                  +
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card hud-specular rounded-2xl p-5 border-rose-500/25">
          <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-sm mb-3">
            <Ban className="w-4 h-4" />
            <span>{avoidTitle}</span>
          </div>
          <ul className="space-y-2.5">
            {avoidItems.map((item, idx) => (
              <li
                key={idx}
                className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2"
              >
                <span className="text-rose-500 font-mono font-bold mt-0.5">
                  −
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="glass-card rounded-xl px-5 py-3.5 flex items-center gap-3 border-l-4 border-l-gold-500">
        <Quote className="w-4 h-4 text-gold-500 flex-shrink-0" />
        <p className="text-xs italic text-slate-700 dark:text-slate-200">
          {quote}
        </p>
      </div>
    </div>
  );
}
