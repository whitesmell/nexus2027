"use client";

import React from "react";
import {
  CHINA_INSTITUTION_FORECASTS,
  CHINA_FOUR_PILLARS,
  US_VS_CHINA_MATRIX,
} from "@/data/deepAnalysisData";
import { useLang } from "@/context/LanguageContext";
import {
  Globe,
  Scale,
  TrendingUp,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

const PILLAR_BORDER: Record<string, string> = {
  emerald: "border-t-emerald-500",
  cyan: "border-t-cyan-500",
  gold: "border-t-gold-500",
  amber: "border-t-amber-500",
};

const PILLAR_BADGE: Record<string, string> = {
  emerald: "text-emerald-600 dark:text-emerald-400",
  cyan: "text-cyan-600 dark:text-cyan-400",
  gold: "text-gold-600 dark:text-gold-400",
  amber: "text-amber-600 dark:text-amber-400",
};

export default function ChinaSpotlight() {
  const { lang, t } = useLang();

  return (
    <section
      id="china-spotlight"
      className="py-16 lg:py-20 border-t border-ivory-200 dark:border-white/[0.06] bg-ivory-50/50 dark:bg-[#060A13]/70 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -bottom-24 left-0 w-[520px] h-[420px] rounded-full bg-rose-500/10 dark:bg-rose-500/[0.06] blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-rose-600 dark:text-rose-400 mb-2 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span>
                {t(
                  "CHINA 2027 OUTLOOK",
                  "CHINA 2027 OUTLOOK"
                )}
              </span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {t(
                "逆周期宽松周期：反内卷、开源与物理 AI、人民币重估",
                "Counter-Cyclical Divergence: Anti-Involution, Open-Source & Physical AI, and CNY Revaluation"
              )}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
              {t(
                "18 家外资机构对中国已不再停留在单一地产视角：尽管内需偏弱与地产消化仍在延续，但 0.5%–0.8% 低通胀、PBoC 独立宽松、低成本开源模型与机器人制造以及顺差扩张，使中国成为 2027 全球组合中低相关性的结构配置选项。",
                "Across the 18 reports, China is no longer framed solely through property: despite soft domestic demand, 0.5%–0.8% CPI, lone PBoC easing, low-cost open-source & physical AI manufacturing, and wider trade surpluses make China a distinct low-correlation diversifier for 2027."
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-mono text-rose-700 dark:text-rose-300 flex-shrink-0">
            <TrendingUp className="w-4 h-4" />
            <span>
              {t(
                "2027F GDP 4.0%–4.6% · CPI 0.5%–0.8% · USDCNY 6.45 (UBS)",
                "2027F GDP 4.0%–4.6% · CPI 0.5%–0.8% · USDCNY 6.45 (UBS)"
              )}
            </span>
          </div>
        </div>

        {/* Top Row: China Multi-House GDP vs CPI Chart + Key Anchor Takeaways */}
        <div className="grid lg:grid-cols-12 gap-5 mb-6">
          <div className="lg:col-span-7 glass-card hud-specular rounded-2xl p-5">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <div>
                <span className="text-[11px] font-mono text-rose-600 dark:text-rose-400">
                  CROSS-INSTITUTION CHINA 2027 FORECASTS (%)
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t(
                    "主流外资机构中国 2027F GDP 增速 vs CPI 通胀预测",
                    "Major Global Houses: China 2027F GDP vs. CPI Forecasts"
                  )}
                </h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                UBS · GS · CTI · Barclays
              </span>
            </div>

            <div className="h-[245px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={CHINA_INSTITUTION_FORECASTS}
                  margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.16)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="institution"
                    tick={{ fontSize: 11, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                    domain={[0, 5.5]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#04070D",
                      borderColor: "rgba(244,63,94,0.45)",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#F8FAFC",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar
                    dataKey="gdp2027"
                    name={t("2027F GDP 增速 (%)", "2027F GDP Growth (%)")}
                    fill="#F43F5E"
                    radius={[5, 5, 0, 0]}
                    barSize={38}
                  />
                  <Line
                    type="monotone"
                    dataKey="cpi2027"
                    name={t("2027F CPI 通胀 (%)", "2027F CPI Inflation (%)")}
                    stroke="#D4AF37"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#D4AF37" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 glass-card hud-specular rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono text-gold-600 dark:text-gold-400 font-bold">
                {t("外资报告关键锚点", "INSTITUTIONAL CHINA ANCHORS")}
              </span>
              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {t(
                  "2027 全球组合中的中国角色",
                  "China's Role Inside a 2027 Global Portfolio"
                )}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {[
                  {
                    zh: "中美共同贡献全球 >75% 净资本开支脉冲（ABN AMRO）；高盛预计中国 GDP 4.5%（高于共识 4.4%），但出口扩张会对德国形成 -0.3pp 增长拖累。",
                    en: "US & China drive >75% of global net capex impulse (ABN AMRO); GS forecasts 4.5% China GDP (vs. 4.4% consensus) on exports while creating a -0.3pp drag on Germany.",
                  },
                  {
                    zh: "ING 判断中国通缩最严峻阶段已过，反内卷治理价格战叠加“十五五”规划，PBoC 仍保留 10bp 降息及定向宽松空间。",
                    en: "ING calls the worst of China deflation over as anti-involution policies curb price wars alongside the 15th FYP, with 10bp of PBoC easing room.",
                  },
                  {
                    zh: "UBS 给出 MSCI China 79 点与 USDCNY 6.45 目标，偏好医疗与金融；HSBC 超配香港并推荐中国“AI 创新 + 高股息”杠铃。",
                    en: "UBS targets MSCI China 79 and USDCNY 6.45 favoring Healthcare & Financials; HSBC overweights Hong Kong and runs China's AI + High-Dividend barbell.",
                  },
                  {
                    zh: "Goldman Sachs 将做多人民币列为 2027 重点外汇交易，认为顺差扩大与起始低估尚未被远期汇率充分定价。",
                    en: "Goldman Sachs backs long CNY as a top 2027 FX call, noting strong trade surpluses and deep starting undervaluation remain underpriced in forwards.",
                  },
                ].map((pt, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2 leading-relaxed"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 flex-shrink-0 mt-0.5" />
                    <span>{lang === "zh" ? pt.zh : pt.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-gold-500/10 border border-gold-500/25 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-gold-600 dark:text-gold-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-800 dark:text-slate-100 leading-relaxed">
                {t(
                  "配置思路：不必押注全面强刺激，可将中国作为对冲西方高利率压力和美系闭源 AI 估值拥挤的结构性杠铃底仓。",
                  "Positioning: Treat China not as a binary stimulus bet, but as a structural barbell hedging Western sticky-rate stress and US closed-AI crowding."
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Four Structural Pillars of China 2027 */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {CHINA_FOUR_PILLARS.map((p) => (
            <div
              key={p.id}
              className={`glass-card hud-specular rounded-2xl p-5 border-t-4 ${
                PILLAR_BORDER[p.accent]
              } flex flex-col justify-between gap-3`}
            >
              <div>
                <span
                  className={`text-[11px] font-mono font-bold ${
                    PILLAR_BADGE[p.accent]
                  }`}
                >
                  {lang === "zh" ? p.badgeZh : p.badgeEn}
                </span>
                <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                  {lang === "zh" ? p.titleZh : p.titleEn}
                </h4>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === "zh" ? p.bodyZh : p.bodyEn}
                </p>
              </div>
              <div className="text-[10px] font-mono text-slate-400 text-right pt-2 border-t border-slate-200/70 dark:border-white/[0.06]">
                {p.sources}
              </div>
            </div>
          ))}
        </div>

        {/* US vs China 6-Dimension Comparison Matrix */}
        <div className="glass-card hud-specular rounded-2xl overflow-hidden border border-gold-500/25">
          <div className="px-5 py-4 border-b border-ivory-200 dark:border-white/[0.08] flex items-center justify-between flex-wrap gap-2 bg-ivory-100/70 dark:bg-[#04070D]/90">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-gold-500" />
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                {t(
                  "中美 2027 六维结构对照（宏观 × AI × 配置）",
                  "US vs. China 2027: 6-Dimension Structural Comparison"
                )}
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              {t("互补驱动因子，非零和二选一", "Complementary return drivers, not binary bets")}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200/80 dark:border-white/[0.08] text-xs font-mono">
                  <th className="py-3 px-4 text-slate-500 dark:text-slate-400 w-[180px]">
                    {t("对比维度", "Dimension")}
                  </th>
                  <th className="py-3 px-4 text-cyan-700 dark:text-cyan-400">
                    {t("美国 · 高息算力引擎", "United States · High-Rate Compute")}
                  </th>
                  <th className="py-3 px-4 text-rose-700 dark:text-rose-400">
                    {t("中国 · 逆周期与物理 AI", "China · Counter-Cyclical & Physical AI")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-white/[0.06] text-xs">
                {US_VS_CHINA_MATRIX.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
                  >
                    <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-gold-300">
                      {lang === "zh" ? row.dimZh : row.dimEn}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lang === "zh" ? row.usZh : row.usEn}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lang === "zh" ? row.chinaZh : row.chinaEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
