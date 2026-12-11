"use client";

import EphemrixMark from "@/components/EphemrixMark";
import React, { useEffect, useState } from "react";
import {
  Moon,
  Sun,
  Radio,
  Languages,
  Search,
  Download,
} from "lucide-react";
import { useLang } from "@/context/LanguageContext";

interface TopNavProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
  onOpenCommand: () => void;
  onOpenDelivery: () => void;
}

const TICKER_ITEMS = [
  { zh: "机构官方来源", en: "OFFICIAL SOURCES", value: "18 / 18", tone: "gold" },
  { zh: "S&P 500 2027 目标", en: "S&P 500 TARGET", value: "8,200 – 8,700", tone: "emerald" },
  { zh: "全球 AI 资本开支", en: "GLOBAL AI CAPEX", value: "$1.4T – $1.8T", tone: "cyan" },
  { zh: "中国 2027F GDP / CPI", en: "CHINA GDP / CPI", value: "4.0–4.6% / 0.5–0.8%", tone: "rose" },
  { zh: "人民币汇率目标", en: "CNY TARGET (UBS)", value: "6.45 · REVALUING", tone: "gold" },
  { zh: "布伦特油价分歧", en: "BRENT OIL SPLIT", value: "$75 vs $120", tone: "amber" },
  { zh: "10Y 美债警戒线", en: "US 10Y REDLINE", value: "6.00% (Invesco)", tone: "rose" },
  { zh: "黄金基准目标", en: "GOLD BASE TARGET", value: "$5,000 (UBS)", tone: "gold" },
  { zh: "科技 IG 债利差", en: "US TECH IG OAS", value: "+12bp vs Broad IG", tone: "rose" },
  { zh: "付费 AI Token 半年增速", en: "PAID AI TOKENS (6M)", value: "+821%", tone: "emerald" },
  { zh: "对冲基金 20–25 年化", en: "HEDGE FUND 20–25 AVG", value: "8.02%", tone: "cyan" },
];

const NAV_LINKS = [
  { id: "overview", zh: "核心判断", en: "Overview" },
  { id: "macro-drivers", zh: "宏观驱动", en: "Drivers" },
  { id: "ai-spotlight", zh: "AI 周期", en: "AI Cycle" },
  { id: "china-spotlight", zh: "中国市场", en: "China" },
  { id: "matrix", zh: "机构立场", en: "Consensus" },
  { id: "playbooks", zh: "配置策略", en: "Playbooks" },
  { id: "simulator", zh: "情景压测", en: "Stress Test" },
  { id: "signals", zh: "跟踪指标", en: "Watchlist" },
  { id: "vault", zh: "机构简报", en: "18 Memos" },
];

export default function TopNavAndTicker({
  isDark,
  onToggleTheme,
  activeSection,
  onOpenCommand,
  onOpenDelivery,
}: TopNavProps) {
  const { lang, toggleLang, t } = useLang();
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max > 0) {
        setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full no-print">
      {/* Precision Obsidian Telemetry Ticker */}
      <div className="bg-[#04070D] text-slate-300 border-b border-white/[0.08] overflow-hidden h-7 flex items-center text-[11px] font-mono">
        <div className="flex-shrink-0 flex items-center gap-1.5 px-3 bg-gold-500/15 border-r border-gold-500/25 text-gold-400 h-full z-10">
          <Radio className="w-3 h-3 animate-pulse" />
          <span className="font-semibold tracking-wider text-[10px]">
            NEXUS · 2027
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex w-max animate-ticker hover:[animation-play-state:paused]">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-5 border-r border-white/[0.06] whitespace-nowrap"
              >
                <span className="text-slate-400">
                  {lang === "zh" ? item.zh : item.en}
                </span>
                <span
                  className={
                    item.tone === "gold"
                      ? "text-gold-400 font-semibold"
                      : item.tone === "emerald"
                      ? "text-emerald-400 font-semibold"
                      : item.tone === "cyan"
                      ? "text-cyan-400 font-semibold"
                      : item.tone === "amber"
                      ? "text-amber-400 font-semibold"
                      : "text-rose-400 font-semibold"
                  }
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="glass-panel relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-2.5">
          <a
            href="#overview"
            className="flex items-center gap-2.5 group flex-shrink-0"
          >
            <EphemrixMark />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                  NEXUS{" "}
                  <span className="text-gold-600 dark:text-gold-400">2027</span>
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 hidden sm:block">
                {t("全球 18 家机构年度展望", "18 Global Outlooks")}
              </p>
            </div>
          </a>

          {/* Desktop Center Navigation */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative px-2 py-1.5 rounded-lg text-[12px] font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "text-slate-950 dark:text-gold-300 bg-gold-500/15 font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/50 dark:hover:bg-white/[0.04]"
                  }`}
                >
                  {lang === "zh" ? link.zh : link.en}
                </a>
              );
            })}
          </div>

          {/* Right Terminal Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Global Command Terminal Pill */}
            <button
              onClick={onOpenCommand}
              aria-label="Open Command Terminal"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/90 hover:bg-white dark:bg-white/[0.04] dark:hover:bg-white/[0.08] text-slate-600 dark:text-slate-300 border border-ivory-200 dark:border-white/[0.1] hover:border-gold-500/40 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
              <span className="hidden xl:inline text-[11px]">
                {t("检索", "Search")}
              </span>
              <kbd className="hidden sm:inline-block font-mono text-[10px] px-1 py-0.5 rounded bg-ivory-100 dark:bg-white/[0.08] text-slate-500 dark:text-slate-400 leading-none">
                ⌘K
              </kbd>
            </button>

            {/* Export / Delivery Studio CTA */}
            <button
              onClick={onOpenDelivery}
              aria-label="Open Delivery Studio"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-obsidian-950 text-gold-300 hover:bg-slate-800 dark:bg-gold-500 dark:text-obsidian-950 dark:hover:bg-gold-400 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {t("导出交付", "Export")}
              </span>
            </button>

            <button
              onClick={toggleLang}
              aria-label="Toggle Language"
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-mono font-bold bg-gold-500/15 hover:bg-gold-500/20 text-gold-700 dark:text-gold-300 border border-gold-500/30 transition-colors"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === "zh" ? "EN" : "中"}</span>
            </button>

            <button
              onClick={onToggleTheme}
              aria-label="Toggle Theme"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-ivory-100 hover:bg-ivory-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] text-slate-700 dark:text-slate-200 border border-ivory-200 dark:border-white/[0.1] transition-colors"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 text-gold-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Horizontal Quick-Jump Rail */}
        <div className="lg:hidden border-t border-ivory-200/80 dark:border-white/[0.06] overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 px-4 py-2 w-max">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950 font-semibold"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {lang === "zh" ? link.zh : link.en}
                </a>
              );
            })}
          </div>
        </div>

        {/* Specular Gold-to-Cyan Scroll Progress Line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none">
          <div
            className="h-full bg-gradient-to-r from-gold-500 via-gold-300 to-cyan-400 transition-[width] duration-150"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </nav>
    </header>
  );
}
