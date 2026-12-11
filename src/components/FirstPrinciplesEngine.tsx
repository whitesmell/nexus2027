"use client";

import React, { useEffect, useRef, useState } from "react";
import { MACRO_DRIVER_EQUATIONS } from "@/data/deepAnalysisData";
import { useLang } from "@/context/LanguageContext";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function FirstPrinciplesEngine() {
  const { lang, t } = useLang();
  const [activeId, setActiveId] = useState(MACRO_DRIVER_EQUATIONS[0].id);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const clearTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleCardHover = (id: string) => {
    clearTimer();
    if (id === activeId) return;
    hoverTimerRef.current = setTimeout(() => {
      setActiveId(id);
    }, 85);
  };

  const activeEq =
    MACRO_DRIVER_EQUATIONS.find((e) => e.id === activeId) ||
    MACRO_DRIVER_EQUATIONS[0];

  return (
    <section
      id="macro-drivers"
      className="py-16 lg:py-20 border-t border-ivory-200 dark:border-white/[0.06] bg-ivory-50/50 dark:bg-[#060A13]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gold-700 dark:text-gold-400 mb-2">
              MACRO TRANSMISSION
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {t(
                "宏观定价传导方程：四组核心约束关系",
                "Macro Pricing Equations: Four Core Constraints"
              )}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
              {t(
                "从资本供需、能源与电网约束、中美 AI 双轨竞争以及主要经济体货币周期错位四条主线出发，拆解宏观变量如何传导至跨资产定价。",
                "Tracing how capital supply, power-grid constraints, US–China AI competition, and monetary-cycle divergence transmit into cross-asset pricing."
              )}
            </p>
          </div>
          <span className="hidden md:inline-block text-[11px] font-mono text-slate-500 dark:text-slate-400 no-print">
            {t("悬停或点击卡片切换传导方程", "Hover or click a card to switch equation")}
          </span>
        </div>

        {/* 4 Variable Selector Cards (Intent-Aware Hover + Click) */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6"
          onMouseLeave={clearTimer}
        >
          {MACRO_DRIVER_EQUATIONS.map((eq) => {
            const isSelected = eq.id === activeEq.id;
            return (
              <button
                key={eq.id}
                onMouseEnter={() => handleCardHover(eq.id)}
                onClick={() => {
                  clearTimer();
                  setActiveId(eq.id);
                }}
                className={`text-left rounded-xl p-4 transition-all border relative overflow-hidden ${
                  isSelected
                    ? "bg-obsidian-950 text-white border-obsidian-950 dark:bg-white/[0.06] dark:border-gold-500/60 hud-specular"
                    : "glass-card text-slate-700 dark:text-slate-300 hover:border-gold-500/40"
                }`}
              >
                {isSelected && (
                  <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-400 to-cyan-400" />
                )}
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-[11px] font-semibold tracking-wider ${
                      isSelected
                        ? "text-gold-400"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {eq.code}
                  </span>
                </div>
                <h3
                  className={`text-sm font-serif font-bold leading-snug ${
                    isSelected ? "text-white" : "text-slate-900 dark:text-white"
                  }`}
                >
                  {lang === "zh" ? eq.titleZh : eq.titleEn}
                </h3>
                <p
                  className={`mt-1.5 text-[11px] line-clamp-2 leading-relaxed ${
                    isSelected
                      ? "text-slate-300"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {lang === "zh" ? eq.subtitleZh : eq.subtitleEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Driver Deep-Dive Canvas */}
        <div
          key={activeEq.id}
          className="memo-sheet rounded-xl p-6 lg:p-7 space-y-6 animate-panel-swap"
        >
          {/* Pricing Formula Bar */}
          <div className="rounded-lg p-4 sm:p-5 bg-[#04070D] text-white border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-gold-400 block mb-1">
                {activeEq.code} · {t("核心定价关系", "CORE PRICING RELATION")}
              </span>
              <div className="font-mono text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-white">
                {activeEq.formula}
              </div>
            </div>
            <span className="text-xs text-slate-300 max-w-sm leading-relaxed">
              {lang === "zh" ? activeEq.subtitleZh : activeEq.subtitleEn}
            </span>
          </div>

          {/* 4-Step Transmission Chain */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-3">
              {t(
                "传导路径（从宏观约束到组合配置）",
                "TRANSMISSION PATH (CONSTRAINT → ALLOCATION)"
              )}
            </div>
            <div className="grid md:grid-cols-4 gap-3">
              {activeEq.chain.map((node, idx) => (
                <div
                  key={idx}
                  className="relative rounded-lg p-4 bg-ivory-50/80 dark:bg-white/[0.025] border border-ivory-200 dark:border-white/[0.07] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10px] font-bold text-gold-700 dark:text-gold-400">
                        0{idx + 1}
                      </span>
                      {idx < 3 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {lang === "zh" ? node.stepZh : node.stepEn}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {lang === "zh" ? node.detailZh : node.detailEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Evidence + Takeaway */}
          <div className="grid lg:grid-cols-12 gap-5 pt-4 border-t border-ivory-200 dark:border-white/[0.08]">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 font-semibold mb-2.5">
                {t("原版报告关键依据", "PRIMARY REPORT EVIDENCE")}
              </div>
              <ul className="space-y-2">
                {(lang === "zh" ? activeEq.evidenceZh : activeEq.evidenceEn).map(
                  (ev, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2 leading-relaxed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400 flex-shrink-0 mt-0.5" />
                      <span>{ev}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="lg:col-span-5 lg:pl-6 lg:border-l border-ivory-200 dark:border-white/[0.08] flex flex-col justify-center">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-gold-700 dark:text-gold-400 font-semibold mb-2">
                {t("配置落脚点", "PORTFOLIO IMPLICATION")}
              </div>
              <p className="text-sm font-serif font-semibold text-slate-900 dark:text-white leading-relaxed">
                {lang === "zh" ? activeEq.verdictZh : activeEq.verdictEn}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
