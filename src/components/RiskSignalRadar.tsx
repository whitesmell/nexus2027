"use client";

import React, { useMemo, useState } from "react";
import {
  RISK_SIGNALS_2027,
  type SignalLevel,
  type SignalPillar,
} from "@/data/signalsData";
import { useLang } from "@/context/LanguageContext";
import { copyToClipboard } from "@/lib/exportUtils";
import {
  Activity,
  AlertOctagon,
  Eye,
  CheckCircle,
  ArrowRight,
  Copy,
  Check,
} from "lucide-react";

const LEVEL_STYLES: Record<
  SignalLevel,
  {
    zh: string;
    en: string;
    badge: string;
    dot: string;
    icon: React.ElementType;
  }
> = {
  alert: {
    zh: "高警戒",
    en: "Alert",
    badge:
      "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35",
    dot: "bg-rose-500",
    icon: AlertOctagon,
  },
  watch: {
    zh: "持续观察",
    en: "Watch",
    badge:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35",
    dot: "bg-amber-500",
    icon: Eye,
  },
  opportunity: {
    zh: "观察窗口",
    en: "Window",
    badge:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35",
    dot: "bg-emerald-500",
    icon: CheckCircle,
  },
};

const PILLAR_EN: Record<SignalPillar, string> = {
  能源与通胀: "Energy & Inflation",
  利率与财政: "Rates & Fiscal",
  "AI 周期验证": "AI Cycle Check",
  市场拥挤度: "Market Crowding",
};

const SIGNALS_EN: Record<
  number,
  { name: string; current: string; trigger: string; action: string }
> = {
  1: {
    name: "Brent Crude & Refining Crack Spreads",
    current:
      "US-Iran Hormuz shipping risk keeps crude elevated and volatile.",
    trigger:
      "Brent holds above $100/bbl while refining crack spreads widen further.",
    action:
      "Add upstream energy, real infrastructure & TIPS; shorten nominal bond duration.",
  },
  2: {
    name: "Fertilizer Prices, Food Inflation & Strong El Niño",
    current:
      "US meteorological models put strong winter El Niño odds >90%; nondurables CPI at 7%.",
    trigger:
      "Gas & nitrogen fertilizer spikes pass food inflation into core services.",
    action:
      "Increase TIPS exposure and avoid margin-squeezed low-end consumer staples.",
  },
  3: {
    name: "Share of CPI Basket Running Above 3%",
    current:
      "Inflation breadth monitored by the Fed remains above its comfort zone.",
    trigger:
      "Share of >3% CPI items declines clearly for 2–3 consecutive months.",
    action:
      "Window opens to extend duration into 7–10y sovereigns and capture rate-drop gains.",
  },
  4: {
    name: "US 10Y Treasury Yield & Auction Term-Premium Tails",
    current:
      "5.0%–5.5% is the new normal; 1/3 of USTs are held by price-sensitive foreign private buyers.",
    trigger:
      "US 10Y approaches or breaches the 6.0% threshold, or auctions repeatedly tail.",
    action:
      "Scale into duration on fiscal-scare spikes below 6%; trim high-multiple equity leverage above 6%.",
  },
  5: {
    name: "Breakeven Inflation vs. Real Yields (Fiscal Dominance)",
    current:
      "US deficit >6% GDP, $1–$1.2T annual interest, Warsh reviewing -$1T+ balance-sheet cuts.",
    trigger:
      "Inflation breakevens rise simultaneously while real yields unexpectedly drop.",
    action:
      "Fiscal-dominance warning: overweight Gold ($5,000–$5,500) & hard assets.",
  },
  6: {
    name: "France–Germany 10Y OAT-Bund Spread (April 2027 Election)",
    current:
      "OAT-Bund spread hovers near its widest levels since the Eurozone debt crisis.",
    trigger:
      "Spreads break new highs heading into April's French presidential election.",
    action:
      "Tilt EU equities toward Quality, avoid French banks/fiscal beta, hedge EUR downside.",
  },
  7: {
    name: "US Tech IG OAS vs. Broad US IG Index",
    current:
      "Flipped positive in Feb 2026 for the first time ever and hit +12bp in Oct (20y avg -28bp).",
    trigger:
      "Tech IG spreads widen sharply vs. broad IG or hyperscaler issuance meets weak demand.",
    action:
      "Financing alert active: avoid leveraged Tier-2 compute debt; buy dislocated blue-chip cloud IG selectively.",
  },
  8: {
    name: "Hyperscaler Revenue Growth vs. Capex Gap",
    current:
      "Paid AI tokens +821% in 6m; HSBC sees 2027 sales growth overtaking capex growth.",
    trigger:
      "Cloud sales lag $1.4T–$1.8T capex or post-Nov 2026 Democratic midterm policy weighs on 10%–15% of 2028 capex.",
    action:
      "Rotate AI weight from hardware picks-and-shovels into Healthcare & Cybersecurity adopters.",
  },
  9: {
    name: "Wholesale Power Prices & Grid Interconnection Queues",
    current:
      "Global data-center power demand rising from 82GW (2025) toward 219GW (2030).",
    trigger:
      "Regional power prices jump and grid-connection delays lengthen around compute hubs.",
    action:
      "Physical bottlenecks hold pricing power: add grid upgrades, nuclear/gas peaking & liquid-cooling infra.",
  },
  10: {
    name: "AI Leader Concentration & Cross-Asset Overlap",
    current:
      "Top decile = 78% of US market cap across 165 firms (DWS); 3 Asian chipmakers = 30% of MSCI EM; >$500B SaaS direct loans (19%).",
    trigger:
      "Single-stock dispersion collapses while AI equities, credit & private loans correlate toward 1.",
    action:
      "Audit look-through AI overlap per JPMAM BID; trim stacked exposure and add uncorrelated hedges.",
  },
  11: {
    name: "Stock–Bond Correlation Regime Sign",
    current:
      "Supply-side energy & fiscal shocks keep stock-bond correlation prone to turning positive.",
    trigger: "Rolling stock-bond correlation stays persistently positive.",
    action:
      "Reduce reliance on nominal long bonds; strengthen defense via real infra, gold, hedge funds & options.",
  },
  12: {
    name: "Equity Implied Volatility (VIX / Protection Cost)",
    current:
      "Calm intervals between macro narrative shifts periodically compress volatility.",
    trigger:
      "Equities test highs while implied volatility drops to lower historical percentiles.",
    action:
      "Use calm stretches to buy inexpensive index puts or structured downside collars.",
  },
};

export default function RiskSignalRadar() {
  const { lang, t } = useLang();
  const [pillarFilter, setPillarFilter] = useState<"ALL" | SignalPillar>("ALL");
  const [levelFilter, setLevelFilter] = useState<"ALL" | SignalLevel>("ALL");
  const [copiedChecklist, setCopiedChecklist] = useState(false);

  const filtered = useMemo(() => {
    return RISK_SIGNALS_2027.filter((s) => {
      if (pillarFilter !== "ALL" && s.pillar !== pillarFilter) return false;
      if (levelFilter !== "ALL" && s.level !== levelFilter) return false;
      return true;
    });
  }, [pillarFilter, levelFilter]);

  const handleCopyChecklist = async () => {
    const isZh = lang === "zh";
    const lines = [
      isZh
        ? `### NEXUS 2027 风险与调仓跟踪清单（${filtered.length} 项）`
        : `### NEXUS 2027 Rebalancing Watchlist (${filtered.length} Triggers)`,
      "",
      ...filtered.map((sig) => {
        const en = SIGNALS_EN[sig.id];
        const lv = isZh ? LEVEL_STYLES[sig.level].zh : LEVEL_STYLES[sig.level].en;
        return isZh
          ? `- [ ] **[#${String(sig.id).padStart(2, "0")} · ${lv}] ${sig.name}** — 阈值：${sig.triggerThreshold} ｜ 应对：${sig.playbookAction}（${sig.source}）`
          : `- [ ] **[#${String(sig.id).padStart(2, "0")} · ${lv}] ${en.name}** — Trigger: ${en.trigger} | Action: ${en.action} (${sig.source})`;
      }),
    ];
    const ok = await copyToClipboard(lines.join("\n"));
    if (ok) {
      setCopiedChecklist(true);
      setTimeout(() => setCopiedChecklist(false), 2000);
    }
  };

  return (
    <section
      id="signals"
      className="py-16 lg:py-20 border-t border-ivory-200 dark:border-white/[0.06] bg-ivory-50/50 dark:bg-[#060A13]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gold-700 dark:text-gold-400 mb-2">
              REBALANCING WATCHLIST
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Activity className="w-8 h-8 text-gold-500 flex-shrink-0" />
              <span>
                {t(
                  "12 项风险与调仓跟踪指标",
                  "12 Macro & Credit Indicators for Rebalancing"
                )}
              </span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              {t(
                "整合巴克莱 JAZZ 12 项监测框架、景顺 6.0% 美债阈值与纽伯格伯曼政策观察点，以事前触发规则替代盘中情绪决策。",
                "Combining Barclays' JAZZ 12-track framework, Invesco's 6.0% US 10Y threshold, and Neuberger's policy triggers to anchor pre-agreed rebalancing discipline."
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl glass-card text-xs">
              {(
                [
                  "ALL",
                  "能源与通胀",
                  "利率与财政",
                  "AI 周期验证",
                  "市场拥挤度",
                ] as const
              ).map((p) => (
                <button
                  key={p}
                  onClick={() => setPillarFilter(p)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                    pillarFilter === p
                      ? "bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {p === "ALL"
                    ? t("全部四维", "All Pillars")
                    : lang === "zh"
                    ? p
                    : PILLAR_EN[p]}
                </button>
              ))}
            </div>

            <div className="inline-flex gap-1 p-1 rounded-xl glass-card text-xs">
              {(["ALL", "alert", "watch", "opportunity"] as const).map((lv) => (
                <button
                  key={lv}
                  onClick={() => setLevelFilter(lv)}
                  className={`px-2.5 py-1.5 rounded-lg font-medium transition-all ${
                    levelFilter === lv
                      ? "bg-slate-900 text-white dark:bg-white/15 dark:text-white"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {lv === "ALL"
                    ? t("全状态", "All")
                    : lang === "zh"
                    ? LEVEL_STYLES[lv].zh
                    : LEVEL_STYLES[lv].en}
                </button>
              ))}
            </div>

            <button
              onClick={handleCopyChecklist}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white/90 dark:bg-white/[0.05] border border-ivory-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-gold-500/50 transition-colors"
            >
              {copiedChecklist ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{t("已复制清单", "Copied")}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                  <span>{t("复制跟踪清单", "Copy Checklist")}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((sig) => {
            const meta = LEVEL_STYLES[sig.level];
            const Icon = meta.icon;
            const en = SIGNALS_EN[sig.id];
            return (
              <div
                key={sig.id}
                className="glass-card hud-specular rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-gold-500/45 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      #{String(sig.id).padStart(2, "0")} ·{" "}
                      {lang === "zh" ? sig.pillar : PILLAR_EN[sig.pillar]}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold ${meta.badge}`}
                    >
                      <Icon className="w-3 h-3" />
                      {lang === "zh" ? meta.zh : meta.en}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {lang === "zh" ? sig.name : en.name}
                  </h3>

                  <div className="mt-3 space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-ivory-50 dark:bg-white/[0.03] border border-ivory-200/80 dark:border-white/[0.05]">
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">
                        {t("当前基线", "CURRENT BASELINE")}
                      </span>
                      <span className="text-slate-700 dark:text-slate-200">
                        {lang === "zh" ? sig.currentReading : en.current}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-amber-500/[0.08] border border-amber-500/20">
                      <span className="text-[10px] font-mono uppercase text-amber-600 dark:text-amber-400 block">
                        {t("触发阈值", "TRIGGER THRESHOLD")}
                      </span>
                      <span className="text-slate-800 dark:text-slate-100 font-medium">
                        {lang === "zh" ? sig.triggerThreshold : en.trigger}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-ivory-200 dark:border-white/[0.07]">
                  <div className="flex items-start gap-2 text-xs">
                    <ArrowRight className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-gold-700 dark:text-gold-300">
                        {t("应对动作：", "Rebalancing Action: ")}
                      </span>
                      <span className="text-slate-700 dark:text-slate-200">
                        {lang === "zh" ? sig.playbookAction : en.action}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 text-[10px] font-mono text-slate-400 text-right">
                    {sig.source}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
