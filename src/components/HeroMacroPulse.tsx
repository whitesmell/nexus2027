"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LayoutGrid,
  Columns2,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Download,
  Search,
  Pin,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { MACRO_GDP_FORECASTS } from "@/data/chartsData";
import { OPENING_ESSENTIAL_THESES } from "@/data/openingInsightsData";
import { useLang } from "@/context/LanguageContext";

interface HeroMacroPulseProps {
  onOpenCommand: () => void;
  onOpenDelivery: () => void;
}

const TELEMETRY_ANCHORS = [
  {
    code: "01",
    href: "#simulator",
    labelZh: "S&P 500 目标",
    labelEn: "S&P 500 Target",
    value: "8,200–8,700",
    noteZh: "UBS / MS · 退潮 5,500",
    noteEn: "UBS / MS · Bust 5,500",
  },
  {
    code: "02",
    href: "#ai-spotlight",
    labelZh: "全球 AI 投资",
    labelEn: "Global AI Capex",
    value: "$1.4T–$1.8T",
    noteZh: "付费 Token +821%",
    noteEn: "Paid Tokens +821%",
  },
  {
    code: "03",
    href: "#china-spotlight",
    labelZh: "中国 GDP / CNY",
    labelEn: "China GDP / CNY",
    value: "4.5% / 6.45",
    noteZh: "CPI 0.5–0.8% · 宽松窗口",
    noteEn: "CPI 0.5–0.8% · Easing Room",
  },
  {
    code: "04",
    href: "#matrix",
    labelZh: "布伦特油价分歧",
    labelEn: "Brent Oil Split",
    value: "$75 vs $120",
    noteZh: "MS/GS 缓和 vs PGIM 基准",
    noteEn: "MS/GS Base vs PGIM Base",
  },
  {
    code: "05",
    href: "#signals",
    labelZh: "10Y 美债区间",
    labelEn: "US 10Y Range",
    value: "4.75% / 6.0%",
    noteZh: "常态 5–5.5% · 6% 警戒",
    noteEn: "5–5.5% Norm · 6% Redline",
  },
  {
    code: "06",
    href: "#playbooks",
    labelZh: "黄金 / 铜目标",
    labelEn: "Gold / Copper",
    value: "$5,000 / $15.5k",
    noteZh: "UBS 基准 · 电网 $32T",
    noteEn: "UBS Base · $32T Grid",
  },
];

export default function HeroMacroPulse({
  onOpenCommand,
  onOpenDelivery,
}: HeroMacroPulseProps) {
  const { lang, t } = useLang();
  const [activeThesisId, setActiveThesisId] = useState(
    OPENING_ESSENTIAL_THESES[0].id
  );
  const [pinnedThesisId, setPinnedThesisId] = useState<string | null>(null);
  const [scanAll, setScanAll] = useState(false);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  // Intent-aware hover switch (85ms debounce prevents accidental flicker on diagonal sweeps)
  const handleThesisMouseEnter = (id: string) => {
    if (pinnedThesisId !== null) return;
    clearHoverTimer();
    if (id === activeThesisId) return;
    hoverTimerRef.current = setTimeout(() => {
      setActiveThesisId(id);
    }, 85);
  };

  const handleThesisClick = (id: string) => {
    clearHoverTimer();
    if (pinnedThesisId === id) {
      setPinnedThesisId(null);
    } else {
      setActiveThesisId(id);
      setPinnedThesisId(id);
    }
  };

  const activeThesis =
    OPENING_ESSENTIAL_THESES.find((item) => item.id === activeThesisId) ||
    OPENING_ESSENTIAL_THESES[0];

  const activeIndex = OPENING_ESSENTIAL_THESES.findIndex(
    (x) => x.id === activeThesis.id
  );
  const nextThesis =
    OPENING_ESSENTIAL_THESES[
      (activeIndex + 1) % OPENING_ESSENTIAL_THESES.length
    ];

  const chartData = MACRO_GDP_FORECASTS.map((d) => ({
    ...d,
    label: lang === "zh" ? d.region : d.regionEn,
  }));

  return (
    <section
      id="overview"
      className="relative pt-10 pb-16 lg:pt-14 lg:pb-20 overflow-hidden bg-dot-matrix"
    >
      {/* Dual Obsidian Precision Ambient Glows (Champagne Gold + Restrained Ice Cyan) */}
      <div className="pointer-events-none absolute -top-28 left-1/3 -translate-x-1/2 w-[780px] h-[300px] rounded-full bg-gold-500/[0.06] dark:bg-gold-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute top-12 right-0 w-[420px] h-[260px] rounded-full bg-cyan-500/[0.04] dark:bg-cyan-400/[0.05] blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tier 1: Editorial Masthead + Macro Benchmark Instrument */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/80 dark:bg-white/[0.04] border border-ivory-200 dark:border-white/[0.1] text-[11px] font-mono uppercase tracking-[0.14em] text-gold-700 dark:text-gold-400">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>
                {t(
                  "2027 机构投研终端 · 18 份机构展望研究 · 中英双语",
                  "2027 RESEARCH TERMINAL · 18 INSTITUTIONAL OUTLOOKS · ZH / EN"
                )}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.14] text-slate-900 dark:text-white">
              {t("2027 全球宏观与资产展望", "2027 Global Investment Outlook")}
              <br />
              <span className="dark:gold-gradient-text light-gold-text">
                {t(
                  "18 家机构共识、分歧与定价逻辑",
                  "Consensus, Divergence & Pricing Logic"
                )}
              </span>
            </h1>

            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {t(
                "整合摩根大通、高盛、摩根士丹利、瑞银、巴克莱、PGIM、景顺、纽伯格伯曼等 18 家全球投行与资管机构的 2027 年度展望原文，提炼跨报告核心判断、资产立场分歧、情景压测与可导出的决策简报。",
                "Synthesizing 18 original 2027 Outlook reports from J.P. Morgan, Goldman Sachs, Morgan Stanley, UBS, Barclays, PGIM, Invesco, Neuberger Berman and peers into core macro theses, cross-asset positioning, stress tests, and exportable executive briefings."
              )}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 no-print">
              <a
                href="#core-theses"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-obsidian-950 text-gold-300 hover:bg-slate-800 dark:bg-gold-500 dark:text-obsidian-950 dark:hover:bg-gold-400 transition-colors shadow-sm"
              >
                <Compass className="w-4 h-4" />
                <span>{t("阅读五大核心判断", "Read 5 Core Theses")}</span>
              </a>
              <button
                onClick={onOpenDelivery}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold glass-card hud-specular text-slate-800 dark:text-slate-100 hover:border-gold-500/50 transition-colors"
              >
                <Download className="w-4 h-4 text-gold-600 dark:text-gold-400" />
                <span>{t("导出决策简报", "Export Briefing")}</span>
              </button>
              <button
                onClick={onOpenCommand}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-mono font-medium bg-white/80 dark:bg-white/[0.04] border border-ivory-200 dark:border-white/[0.1] text-slate-600 dark:text-slate-300 hover:border-cyan-400/50 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Search className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
                <span>{t("检索 18 份报告", "Quick Search")}</span>
                <kbd className="px-1.5 py-0.5 rounded bg-ivory-100 dark:bg-white/[0.08] text-[10px] text-slate-500 dark:text-slate-400">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>

          {/* Right Panel: Precision Macro GDP vs CPI Instrument */}
          <div className="lg:col-span-5 glass-card hud-specular rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  <span>2027 MACRO BENCHMARK</span>
                </p>
                <h2 className="mt-0.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {t(
                    "主要经济体 2027F GDP 与 CPI 预测 (%)",
                    "Major Economies: 2027F GDP vs. CPI (%)"
                  )}
                </h2>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-ivory-100 dark:bg-white/[0.06] border border-ivory-200 dark:border-white/[0.08] text-slate-500 dark:text-slate-400">
                Barclays IB, Nov 2026
              </span>
            </div>
            <div className="h-[210px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 8, right: 6, left: -22, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.16)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10.5, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#04070D",
                      borderColor: "rgba(212,175,55,0.35)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "#F8FAFC",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: "11px", paddingTop: "6px" }}
                  />
                  <Bar
                    dataKey="gdp2027"
                    name={t("2027F GDP", "2027F GDP")}
                    fill="#D4AF37"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    dataKey="cpi2027"
                    name={t("2027F CPI", "2027F CPI")}
                    fill="#38BDF8"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {t(
                "欧美英 CPI 维持 2.8%–3.3%，制约央行宽松幅度；中国 CPI 仅 0.8%，是主要经济体中唯一具备独立降息空间的市场。",
                "Sticky 2.8%–3.3% CPI limits Western central banks, whereas China's 0.8% CPI preserves independent easing room."
              )}
            </p>
          </div>
        </div>

        {/* Tier 2: Interactive 6-Metric Specular Telemetry Strip (Click to Drill Down) */}
        <div className="mt-9 glass-card hud-specular rounded-xl overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-ivory-200 dark:divide-white/[0.07]">
            {TELEMETRY_ANCHORS.map((item) => (
              <a
                key={item.labelEn}
                href={item.href}
                className="group block px-4 py-3.5 hover:bg-ivory-50/90 dark:hover:bg-white/[0.035] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 font-medium truncate transition-colors">
                    {lang === "zh" ? item.labelZh : item.labelEn}
                  </span>
                  <span className="flex items-center gap-0.5 font-mono text-[9px] text-slate-400 dark:text-slate-600 group-hover:text-gold-600 dark:group-hover:text-gold-400 tabular-nums transition-colors">
                    <span>{item.code}</span>
                    <ArrowUpRight className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </div>
                <div className="mt-1 font-mono text-base sm:text-[17px] font-semibold tracking-tight tabular-nums text-slate-900 dark:text-white group-hover:text-gold-700 dark:group-hover:text-gold-300 transition-colors">
                  {item.value}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {lang === "zh" ? item.noteZh : item.noteEn}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Tier 3: Editorial Broadsheet — Five Core Theses */}
        <div id="core-theses" className="mt-14 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-ivory-200 dark:border-white/[0.1]">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gold-700 dark:text-gold-400">
                2027 CORE THESES
              </p>
              <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {t(
                  "2027 全球资产定价的五个核心判断",
                  "Five Structural Forces Shaping 2027 Pricing"
                )}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 no-print">
              {!scanAll && (
                <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {pinnedThesisId ? (
                    <button
                      onClick={() => setPinnedThesisId(null)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gold-500/15 border border-gold-500/35 text-gold-700 dark:text-gold-300 hover:bg-gold-500/20 transition-colors"
                    >
                      <Pin className="w-3 h-3" />
                      <span>
                        {t("已锁定当前条 · 点击恢复悬停切换", "Pinned · Click to unpin")}
                      </span>
                    </button>
                  ) : (
                    <span>
                      {t("鼠标悬停即切换 · 点击锁定精读", "Hover to preview · Click to pin")}
                    </span>
                  )}
                </div>
              )}

              <div className="inline-flex items-center p-1 rounded-lg bg-ivory-100/90 dark:bg-white/[0.04] border border-ivory-200 dark:border-white/[0.08] text-xs flex-shrink-0">
                <button
                  onClick={() => setScanAll(false)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
                    !scanAll
                      ? "bg-white dark:bg-white/[0.12] text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span>{t("逐条精读", "Focus")}</span>
                </button>
                <button
                  onClick={() => setScanAll(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
                    scanAll
                      ? "bg-white dark:bg-white/[0.12] text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{t("总览全部", "Overview")}</span>
                </button>
              </div>
            </div>
          </div>

          {!scanAll ? (
            /* Editorial Split Dossier: Intent-Aware Hover + Click-to-Pin */
            <div className="mt-6 memo-sheet rounded-xl overflow-hidden grid lg:grid-cols-12">
              {/* Left Index Rail (4 cols) */}
              <div
                className="lg:col-span-4 bg-ivory-50/70 dark:bg-white/[0.015] border-b lg:border-b-0 lg:border-r border-ivory-200 dark:border-white/[0.08] divide-y divide-ivory-200/80 dark:divide-white/[0.06]"
                onMouseLeave={clearHoverTimer}
              >
                {OPENING_ESSENTIAL_THESES.map((item) => {
                  const isActive = item.id === activeThesis.id;
                  const isPinned = item.id === pinnedThesisId;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => handleThesisMouseEnter(item.id)}
                      onFocus={() => {
                        if (pinnedThesisId === null) setActiveThesisId(item.id);
                      }}
                      onClick={() => handleThesisClick(item.id)}
                      className={`w-full text-left px-5 py-4 transition-colors relative flex items-start gap-3.5 ${
                        isActive
                          ? "bg-white dark:bg-white/[0.05]"
                          : "hover:bg-white/60 dark:hover:bg-white/[0.02]"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-gradient-to-b from-gold-400 to-cyan-400" />
                      )}
                      <span
                        className={`font-serif text-lg leading-none pt-0.5 tabular-nums ${
                          isActive
                            ? "text-gold-600 dark:text-gold-400 font-bold"
                            : "text-slate-400 dark:text-slate-600 font-medium"
                        }`}
                      >
                        {item.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                            {lang === "zh" ? item.categoryZh : item.categoryEn}
                          </span>
                          {isPinned && (
                            <span className="inline-flex items-center gap-1 text-[9px] font-mono text-gold-600 dark:text-gold-400">
                              <Pin className="w-2.5 h-2.5" />
                              <span>{t("锁定", "PIN")}</span>
                            </span>
                          )}
                        </div>
                        <div
                          className={`mt-1 text-[15px] font-serif leading-snug ${
                            isActive
                              ? "text-slate-950 dark:text-white font-bold"
                              : "text-slate-700 dark:text-slate-300 font-medium"
                          }`}
                        >
                          {lang === "zh"
                            ? item.shortTitleZh
                            : item.shortTitleEn}
                        </div>
                        <div className="mt-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {item.metrics[0].value}
                          <span className="mx-1.5 text-slate-300 dark:text-slate-700">
                            ·
                          </span>
                          {item.metrics[1].value}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Reading Canvas (8 cols) */}
              <div
                key={activeThesis.id}
                className="lg:col-span-8 p-6 sm:p-9 flex flex-col justify-between gap-7 animate-panel-swap"
              >
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em] text-gold-700 dark:text-gold-400">
                      <span>{activeThesis.num} / 05</span>
                      <span className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      <span>
                        {lang === "zh"
                          ? activeThesis.categoryZh
                          : activeThesis.categoryEn}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl sm:text-[28px] font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
                      {lang === "zh"
                        ? activeThesis.shortTitleZh
                        : activeThesis.shortTitleEn}
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                      {lang === "zh"
                        ? activeThesis.leadZh
                        : activeThesis.leadEn}
                    </p>
                  </div>

                  {/* Clean 3-Column Hairline Data Evidence Strip */}
                  <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ivory-200 dark:divide-white/[0.08] border-y border-ivory-200 dark:border-white/[0.08] py-4">
                    {activeThesis.metrics.map((m, i) => (
                      <div
                        key={m.value + i}
                        className={`${
                          i === 0
                            ? "pb-3 sm:pb-0 sm:pr-5"
                            : i === 1
                            ? "py-3 sm:py-0 sm:px-5"
                            : "pt-3 sm:pt-0 sm:pl-5"
                        }`}
                      >
                        <div className="font-mono text-xl sm:text-2xl font-bold tracking-tight tabular-nums text-gold-700 dark:text-gold-400">
                          {m.value}
                        </div>
                        <div className="mt-1 text-[11.5px] text-slate-500 dark:text-slate-400 leading-snug">
                          {lang === "zh" ? m.labelZh : m.labelEn}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Concise Analytical Body */}
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-[1.85]">
                    {lang === "zh"
                      ? activeThesis.analysisZh
                      : activeThesis.analysisEn}
                  </p>

                  {/* Restrained Two-Column Implications */}
                  <div className="grid sm:grid-cols-2 gap-6 pt-5 border-t border-ivory-200 dark:border-white/[0.08]">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 font-semibold mb-2">
                        {t("配置偏差", "POSITIONING GAP")}
                      </div>
                      <p className="text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                        {lang === "zh"
                          ? activeThesis.gapZh
                          : activeThesis.gapEn}
                      </p>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-gold-700 dark:text-gold-400 font-semibold mb-2">
                        {t("配置应对", "PORTFOLIO RESPONSE")}
                      </div>
                      <p className="text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
                        {lang === "zh"
                          ? activeThesis.actionZh
                          : activeThesis.actionEn}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Editorial Footer with Direct Delivery Handoff */}
                <div className="pt-4 border-t border-ivory-200/80 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-[11px]">
                  <span className="font-mono text-slate-400 dark:text-slate-500">
                    {t("数据来源：", "Sources: ")}
                    {activeThesis.sources}
                  </span>
                  <div className="flex items-center gap-4 no-print">
                    <button
                      onClick={onOpenDelivery}
                      className="inline-flex items-center gap-1.5 font-mono text-slate-500 dark:text-slate-400 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t("导出完整简报", "Export Brief")}</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveThesisId(nextThesis.id);
                        if (pinnedThesisId !== null) {
                          setPinnedThesisId(nextThesis.id);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
                    >
                      <span>
                        {t(
                          `下一条 · ${nextThesis.num} ${nextThesis.shortTitleZh}`,
                          `Next · ${nextThesis.num} ${nextThesis.shortTitleEn}`
                        )}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Editorial Broadsheet Overview (All 5) */
            <div className="mt-6 memo-sheet rounded-xl divide-y divide-ivory-200 dark:divide-white/[0.08]">
              {OPENING_ESSENTIAL_THESES.map((item) => (
                <article
                  key={item.id}
                  className="p-6 sm:p-7 grid lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-gold-700 dark:text-gold-400">
                      <span>{item.num}</span>
                      <span className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      <span>
                        {lang === "zh" ? item.categoryZh : item.categoryEn}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-950 dark:text-white leading-snug">
                      {lang === "zh" ? item.shortTitleZh : item.shortTitleEn}
                    </h3>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lang === "zh" ? item.leadZh : item.leadEn}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 pb-2.5 border-b border-ivory-200/80 dark:border-white/[0.06]">
                      {item.metrics.map((m, idx) => (
                        <div key={idx} className="flex items-baseline gap-1.5">
                          <span className="font-mono text-sm font-bold text-gold-700 dark:text-gold-400 tabular-nums">
                            {m.value}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {(lang === "zh" ? m.labelZh : m.labelEn)
                              .split("（")[0]
                              .split("(")[0]
                              .trim()}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {lang === "zh" ? item.analysisZh : item.analysisEn}
                    </p>
                  </div>

                  <div className="lg:col-span-3 lg:pl-5 lg:border-l border-ivory-200 dark:border-white/[0.07] space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-gold-700 dark:text-gold-400 font-semibold">
                      {t("配置应对", "PORTFOLIO RESPONSE")}
                    </div>
                    <p className="text-[12.5px] text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lang === "zh" ? item.actionZh : item.actionEn}
                    </p>
                    <div className="text-[10px] font-mono text-slate-400 pt-1">
                      {item.sources}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
