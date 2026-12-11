"use client";

import ResearchDisclaimer from "@/components/ResearchDisclaimer";
import EphemrixMark from "@/components/EphemrixMark";
import React, { useCallback, useEffect, useState } from "react";
import { LanguageProvider, useLang } from "@/context/LanguageContext";
import TopNavAndTicker from "@/components/TopNavAndTicker";
import HeroMacroPulse from "@/components/HeroMacroPulse";
import FirstPrinciplesEngine from "@/components/FirstPrinciplesEngine";
import AiSpotlight from "@/components/AiSpotlight";
import ChinaSpotlight from "@/components/ChinaSpotlight";
import ConsensusMatrix from "@/components/ConsensusMatrix";
import TrendPlaybooks from "@/components/TrendPlaybooks";
import ScenarioStressLab from "@/components/ScenarioStressLab";
import RiskSignalRadar from "@/components/RiskSignalRadar";
import ReportVault from "@/components/ReportVault";
import CommandPalette from "@/components/CommandPalette";
import DeliveryModal from "@/components/DeliveryModal";
import type { PortfolioSnapshot } from "@/lib/exportUtils";
import { Download, Search, Github, ArrowUpRight } from "lucide-react";

const SECTION_IDS = [
  "overview",
  "macro-drivers",
  "ai-spotlight",
  "china-spotlight",
  "matrix",
  "playbooks",
  "simulator",
  "signals",
  "vault",
];

function NexusAppShell() {
  const { t } = useLang();
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState("overview");
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isDeliveryOpen, setIsDeliveryOpen] = useState(false);
  const [externalMemoId, setExternalMemoId] = useState<number | null>(null);
  const [portfolioSnapshot, setPortfolioSnapshot] =
    useState<PortfolioSnapshot | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: 0.04 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsDeliveryOpen(false);
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleOpenMemoFromCommand = useCallback((reportId: number) => {
    setExternalMemoId(reportId);
  }, []);

  const handleClearExternalMemo = useCallback(() => {
    setExternalMemoId(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <TopNavAndTicker
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activeSection={activeSection}
        onOpenCommand={() => setIsCommandOpen(true)}
        onOpenDelivery={() => setIsDeliveryOpen(true)}
      />

      <main className="flex-1">
        <HeroMacroPulse
          onOpenCommand={() => setIsCommandOpen(true)}
          onOpenDelivery={() => setIsDeliveryOpen(true)}
        />
        <FirstPrinciplesEngine />
        <AiSpotlight />
        <ChinaSpotlight />
        <ConsensusMatrix />
        <TrendPlaybooks />
        <ScenarioStressLab
          onSnapshotChange={setPortfolioSnapshot}
          onOpenDelivery={() => setIsDeliveryOpen(true)}
        />
        <RiskSignalRadar />
        <ReportVault
          externalMemoId={externalMemoId}
          onClearExternalMemo={handleClearExternalMemo}
        />
        <ResearchDisclaimer className="hidden print:block px-6 py-8 text-xs text-black" />
      </main>

      <footer className="border-t border-ivory-200 dark:border-white/[0.08] bg-ivory-100/70 dark:bg-[#04070D] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <EphemrixMark />
            <div>
              <div className="font-serif font-bold text-slate-900 dark:text-white">
                {t(
                  "NEXUS 2027 · 全球 18 家机构年度展望研究",
                  "NEXUS 2027 · Global 18-Institution Outlook Synthesis"
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t(
                  "18 份 2027 年度展望研究整理 · 中英双语 · 附机构官方来源",
                  "18 institutional 2027 outlook summaries · ZH/EN · Official sources linked"
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-3">
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
              <a href="https://ephemrix.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-gold-600 dark:hover:text-gold-400">
                <span>{t("历象出品", "By Ephemrix · 历象出品")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href="https://github.com/whitesmell/nexus2027" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-gold-600 dark:hover:text-gold-400">
                <Github className="w-3.5 h-3.5" /><span>GitHub</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                onClick={() => setIsCommandOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-white/[0.04] border border-ivory-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-300 hover:border-gold-500/50 transition-colors"
              >
                <Search className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                <span>{t("全局命令终端", "Command Terminal")}</span>
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-ivory-100 dark:bg-white/[0.08] text-slate-500 dark:text-slate-400">
                  ⌘K
                </kbd>
              </button>
              <button
                onClick={() => setIsDeliveryOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950 hover:opacity-90 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t("导出研究简报与数据", "Export Brief & Data")}</span>
              </button>
            </div>
            <ResearchDisclaimer className="text-[11px] text-slate-500 dark:text-slate-400 max-w-md md:text-right leading-relaxed break-words" />
            <a href="/disclaimer/" className="text-xs text-slate-500 dark:text-slate-400 underline underline-offset-4">{t("完整免责声明与版权说明", "Disclaimer & Copyright")}</a>
          </div>
        </div>
      </footer>

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenMemo={handleOpenMemoFromCommand}
        onOpenDelivery={() => setIsDeliveryOpen(true)}
      />

      <DeliveryModal
        isOpen={isDeliveryOpen}
        onClose={() => setIsDeliveryOpen(false)}
        portfolioSnapshot={portfolioSnapshot}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <LanguageProvider>
      <NexusAppShell />
    </LanguageProvider>
  );
}
