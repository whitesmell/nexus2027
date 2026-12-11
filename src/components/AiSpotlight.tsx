"use client";

import React, { useState } from "react";
import { AI_VALUE_CHAIN_LAYERS } from "@/data/deepAnalysisData";
import { AI_CAPEX_DATA, DATA_CENTER_POWER_DATA } from "@/data/chartsData";
import { useLang } from "@/context/LanguageContext";
import {
  Cpu,
  Zap,
  AlertTriangle,
  Layers,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

const TONE_BADGE = {
  emerald:
    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35",
  amber:
    "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35",
  rose: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35",
  cyan: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/35",
};

export default function AiSpotlight() {
  const { lang, t } = useLang();
  const [phaseView, setPhaseView] = useState<"phase1" | "phase2">("phase1");

  return (
    <section
      id="ai-spotlight"
      className="py-16 lg:py-20 border-t border-ivory-200 dark:border-white/[0.06] relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-10 right-0 w-[480px] h-[420px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/[0.06] blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>
                {t(
                  "AI INVESTMENT CYCLE",
                  "AI INVESTMENT CYCLE"
                )}
              </span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {t(
                "AI 下半场：从 $1.8T 算力投入走向电网瓶颈、开源竞争与盈利兑现",
                "AI Phase Two: From $1.8T Capex to Grid Limits, Open-Source Competition & Monetization"
              )}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
              {t(
                "18 份报告全部把 AI 视作 2027 核心主线，但内部分歧显著扩大：高盛提示全球名义 AI 投资脉冲将于 2027H1 见顶，巴克莱披露科技 IG 债利差升至 +12bp，哥伦比亚线程针预警中国低价开源模型挤压美厂回报，汇丰与景顺则强调付费 Token +821% 与云营收拐点。",
                "All 18 outlooks place AI at the center of 2027, yet views have split: Goldman Sachs expects the AI capex GDP impulse to peak in H1 2027, Barclays highlights US Tech IG OAS widening to +12bp, Columbia Threadneedle warns of Chinese open-source competition, while HSBC and Invesco point to +821% paid token demand."
              )}
            </p>
          </div>

          {/* Two-Phase Macro Toggle */}
          <div className="inline-flex p-1 rounded-xl glass-card text-xs flex-shrink-0">
            <button
              onClick={() => setPhaseView("phase1")}
              className={`px-3.5 py-2 rounded-lg font-semibold transition-all ${
                phaseView === "phase1"
                  ? "bg-obsidian-950 text-cyan-300 dark:bg-cyan-500 dark:text-obsidian-950"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {t("阶段一：通胀型基建投入", "Phase 1: Inflationary Build-Out")}
            </button>
            <button
              onClick={() => setPhaseView("phase2")}
              className={`px-3.5 py-2 rounded-lg font-semibold transition-all ${
                phaseView === "phase2"
                  ? "bg-obsidian-950 text-emerald-300 dark:bg-emerald-500 dark:text-obsidian-950"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {t("阶段二：生产率与应用兑现", "Phase 2: Adoption & Rollout")}
            </button>
          </div>
        </div>

        {/* Two-Phase Macro Mechanics Banner */}
        <div className="glass-card hud-specular rounded-2xl p-5 mb-6 border-l-4 border-l-cyan-500">
          {phaseView === "phase1" ? (
            <div key="phase1" className="grid md:grid-cols-3 gap-4 animate-panel-swap">
              <div>
                <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 font-bold">
                  {t("宏观传导 · 阶段一 (2026–2027H1)", "MACRO MECHANICS · PHASE 1 (2026–2027H1)")}
                </span>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                  {t("AI 建设期在短期偏通胀，抬升中性利率 r*", "AI Build-Out Is Near-Term Inflationary, Lifting r*")}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(
                    "高盛、巴克莱与荷兰银行共识：第一阶段由 $1.4T–$1.8T 资本开支拉动 GDP（高盛测算拉动全球 +0.4pp、美国真实 GDP +0.6pp），但电力与芯片供给受限推高通胀粘性与 r*，约束央行降息节奏。",
                    "GS, Barclays, and ABN AMRO agree: $1.4T–$1.8T capex lifts GDP (+0.4pp globally and +0.6pp 'true' US GDP per GS), yet constrained power and silicon keep inflation sticky and neutral rate r* higher."
                  )}
                </p>
              </div>
              <div className="rounded-xl p-3.5 bg-rose-500/[0.08] border border-rose-500/25">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{t("信用市场率先亮黄灯", "CREDIT SIGNAL TURNS CAUTIOUS")}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {t(
                    "云大厂发债约 $500B（占 IG 市场 10%；巴克莱统计截至 2026 年 9 月云大厂与 SpaceX 新发债 ~$280B），美国科技 IG 债 OAS 升至 +12bp（20 年均值 -28bp）；5 年算力折旧迫使估值转向 ROIC。",
                    "Hyperscaler IG debt (~$500B, 10% of IG; ~$280B issued through Sep 2026 incl. SpaceX per Barclays) pushed US Tech IG OAS to +12bp vs. -28bp 20y avg; 5-year depreciation shifts scrutiny from ROE to ROIC."
                  )}
                </p>
              </div>
              <div className="rounded-xl p-3.5 bg-amber-500/[0.08] border border-amber-500/25">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                  <Zap className="w-3.5 h-3.5" />
                  <span>{t("资金配置结构失衡", "ALLOCATION MISMATCH")}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {t(
                    "65% 家族办公室将 AI 列为重点主题，却有 79% 未配置基础设施；大量资金集中在 6.6x 估值溢价的晚期 AI VC 与少数算力股，而电网与发电资产明显低配。",
                    "65% of family offices prioritize AI yet 79% hold zero infrastructure — crowding into 6.6x late-stage AI VC multiples while power grids remain under-owned."
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div key="phase2" className="grid md:grid-cols-3 gap-4 animate-panel-swap">
              <div>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  {t("宏观传导 · 阶段二 (2027H2–2030)", "MACRO MECHANICS · PHASE 2 (2027H2–2030)")}
                </span>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                  {t("需求验证：付费 Token +821% 与云营收追平 Capex", "Demand Check: +821% Paid Tokens & Sales > Capex")}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(
                    "景顺监测过去 6 个月付费 AI Token 用量增长 +821%（推理模型与 Agent 驱动）；瑞银统计云订单积压达 $2.5T；汇丰预计 2027 年超大规模云厂营收增速反超资本开支增速。",
                    "Invesco tracks a +821% 6-month rise in paid AI tokens (agents & reasoning); UBS cites $2.5T in cloud backlog; HSBC expects 2027 hyperscaler sales growth to surpass capex growth."
                  )}
                </p>
              </div>
              <div className="rounded-xl p-3.5 bg-emerald-500/[0.08] border border-emerald-500/25">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{t("行业应用进入利润表", "ADOPTER EARNINGS IMPACT")}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {t(
                    "巴克莱测算生成式 AI 未来 5 年每年为潜在增长贡献 +0.10–0.25%；纽伯格伯曼与 EFG 均将医疗健康/生物科技和 AI 网络安全列为头号非算力受益方向。",
                    "Barclays estimates +0.10–0.25% annual potential growth lift over 5 years; Neuberger and EFG highlight Healthcare/Biotech and AI Cybersecurity as top non-chip winners."
                  )}
                </p>
              </div>
              <div className="rounded-xl p-3.5 bg-cyan-500/[0.08] border border-cyan-500/25">
                <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t("开源降价与物理 AI 扩展", "OPEN-SOURCE & PHYSICAL AI")}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {t(
                    "中国低价开源模型加速拉平基础智力价格（Columbia Threadneedle），推动 AI 从云端软件延伸至机器人、自动驾驶与智能硬件等物理应用场景（Barclays）。",
                    "Cheaper Chinese open-source models commoditize raw intelligence (Columbia Threadneedle), accelerating expansion from cloud software into robotics and physical AI hardware (Barclays)."
                  )}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Dual Charts Row */}
        <div className="grid lg:grid-cols-12 gap-5 mb-6">
          <div className="lg:col-span-7 glass-card hud-specular rounded-2xl p-5">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <div>
                <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400">
                  GLOBAL AI INVESTMENT TRAJECTORY ($ TRILLIONS)
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t(
                    "三大机构口径对比：全球 AI 投资升至 $1.4T–$1.8T",
                    "3-House Comparison: Global AI Investment Scales to $1.4T–$1.8T"
                  )}
                </h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                UBS · Invesco · Goldman Sachs
              </span>
            </div>
            <div className="h-[245px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={AI_CAPEX_DATA}
                  margin={{ top: 8, right: 10, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.16)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 12, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                    unit="T"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#04070D",
                      borderColor: "rgba(6,182,212,0.45)",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#F8FAFC",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar
                    dataKey="ubs"
                    name={t("UBS 全球 AI 投资 ($T)", "UBS AI Capex ($T)")}
                    fill="#38BDF8"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="invesco"
                    name={t("景顺美国 AI 基建 ($T)", "Invesco US AI Infra ($T)")}
                    fill="#818CF8"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="gsNominal"
                    name={t("高盛全球名义 AI ($T)", "GS Nominal Global AI ($T)")}
                    fill="#D4AF37"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 glass-card hud-specular rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
                PHYSICAL BOTTLENECK · GIGAWATT DEMAND
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t(
                  "全球数据中心电力需求：82GW → 219GW (2030)",
                  "Global Data-Center Power Demand: 82GW → 219GW (2030)"
                )}
              </h3>
            </div>
            <div className="h-[190px] mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={DATA_CENTER_POWER_DATA}
                  margin={{ top: 10, right: 10, left: -16, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="aiSpotGw" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.16)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 11, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                    unit="GW"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#04070D",
                      borderColor: "rgba(245,158,11,0.45)",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#F8FAFC",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="gw"
                    name={t("电力需求 (GW)", "Power Demand (GW)")}
                    stroke="#F59E0B"
                    strokeWidth={2.5}
                    fill="url(#aiSpotGw)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t(
                "来源：Barclays / McKinsey 数据中心需求模型（至 2030 年需约 $7T 数据中心投资；UBS 测算全球电网年投资由 $500B 升至 2030 年 $3T）。",
                "Source: Barclays / McKinsey model (~$7T data-center spend by 2030; UBS sees annual global grid spend scaling from $500B to $3T by 2030)."
              )}
            </p>
          </div>
        </div>

        {/* 4-Layer AI Value Chain Matrix */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-4 h-4 text-cyan-500" />
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {t(
                "AI 四层产业链拥挤度与风险回报拆解",
                "4-Layer AI Value Chain: Crowding, Risk & Positioning"
              )}
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {AI_VALUE_CHAIN_LAYERS.map((item) => (
              <div
                key={item.layer}
                className="glass-card hud-specular rounded-2xl p-5 flex flex-col justify-between gap-3 hover:border-cyan-500/40 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {lang === "zh" ? item.layer : item.layerEn}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                        TONE_BADGE[item.tone]
                      }`}
                    >
                      {lang === "zh" ? item.crowding : item.crowdingEn}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === "zh" ? item.nameZh : item.nameEn}
                  </h4>
                  <div className="mt-2 px-3 py-1.5 rounded-lg bg-ivory-50 dark:bg-white/[0.04] text-[11px] font-mono text-gold-700 dark:text-gold-300">
                    {lang === "zh" ? item.metricsZh : item.metricsEn}
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="text-slate-700 dark:text-slate-200">
                    <strong className="text-emerald-600 dark:text-emerald-400">
                      {t("主要受益环节：", "Beneficiaries: ")}
                    </strong>
                    {lang === "zh" ? item.winnersZh : item.winnersEn}
                  </div>
                  <div className="text-slate-700 dark:text-slate-200">
                    <strong className="text-rose-600 dark:text-rose-400">
                      {t("核心风险点：", "Key Risk: ")}
                    </strong>
                    {lang === "zh" ? item.riskZh : item.riskEn}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/70 dark:border-white/[0.06] text-[10px] font-mono text-slate-400 text-right">
                  {item.sources}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
