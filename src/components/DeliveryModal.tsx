"use client";

import React, { useState } from "react";
import {
  X,
  FileDown,
  Table2,
  Printer,
  Copy,
  Check,
  ShieldCheck,
} from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import {
  buildExecutiveBriefMarkdown,
  buildConsensusMatrixCsv,
  downloadTextFile,
  copyToClipboard,
  type PortfolioSnapshot,
} from "@/lib/exportUtils";

interface DeliveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolioSnapshot: PortfolioSnapshot | null;
}

export default function DeliveryModal({
  isOpen,
  onClose,
  portfolioSnapshot,
}: DeliveryModalProps) {
  const { lang, t } = useLang();
  const [copiedBrief, setCopiedBrief] = useState(false);

  if (!isOpen) return null;

  const handleDownloadBrief = () => {
    const md = buildExecutiveBriefMarkdown(lang, portfolioSnapshot);
    const filename =
      lang === "zh"
        ? "NEXUS_2027_全球机构展望决策简报.md"
        : "NEXUS_2027_Global_Outlook_Executive_Briefing.md";
    downloadTextFile(filename, md, "text/markdown;charset=utf-8");
  };

  const handleCopyBrief = async () => {
    const md = buildExecutiveBriefMarkdown(lang, portfolioSnapshot);
    const ok = await copyToClipboard(md);
    if (ok) {
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    }
  };

  const handleDownloadCsv = () => {
    const csv = buildConsensusMatrixCsv(lang);
    const filename =
      lang === "zh"
        ? "NEXUS_2027_18家机构立场矩阵.csv"
        : "NEXUS_2027_18_Institutions_Matrix.csv";
    downloadTextFile(filename, csv, "text/csv;charset=utf-8");
  };

  const handlePrintPdf = () => {
    onClose();
    setTimeout(() => window.print(), 220);
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 no-print"
      onClick={onClose}
    >
      <div
        className="memo-sheet animate-modal-in w-full max-w-2xl rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-ivory-200 dark:border-white/[0.08] flex items-start justify-between gap-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold-700 dark:text-gold-400">
              DELIVERY STUDIO · {t("研究交付与导出", "EXPORT & HANDOFF")}
            </div>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
              {t(
                "导出 2027 投研简报与结构化数据",
                "Export 2027 Executive Briefing & Datasets"
              )}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t(
                "所有导出文件均在本地浏览器即时生成，自动同步当前中英文语言及你的自定义组合压测结果。",
                "Generated instantly in-browser, automatically syncing your active language and custom portfolio stress-test snapshot."
              )}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-ivory-100 dark:hover:bg-white/[0.06]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Synced Portfolio Snapshot Banner */}
        {portfolioSnapshot && (
          <div className="mx-6 mt-5 px-4 py-3 rounded-xl bg-ivory-50 dark:bg-white/[0.03] border border-ivory-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <ShieldCheck className="w-4 h-4 text-gold-600 dark:text-gold-400 flex-shrink-0" />
              <span className="text-slate-600 dark:text-slate-300">
                {t("已同步压测组合：", "Synced Portfolio: ")}
                <strong className="text-slate-900 dark:text-white">
                  {portfolioSnapshot.presetLabel}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                {t("期望", "Exp")}{" "}
                {portfolioSnapshot.weightedReturn >= 0 ? "+" : ""}
                {portfolioSnapshot.weightedReturn}%
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="text-rose-500 font-semibold">
                {t("尾部", "Tail")} {portfolioSnapshot.worstReturn}%
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="text-cyan-600 dark:text-cyan-400 font-semibold">
                AI {portfolioSnapshot.hiddenAiPct}%
              </span>
            </div>
          </div>
        )}

        {/* 3 Institutional Delivery Cards */}
        <div className="p-6 space-y-3.5">
          {/* Option 1: Executive Briefing Markdown */}
          <div className="rounded-xl p-4 bg-ivory-50/80 dark:bg-white/[0.025] border border-ivory-200 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-gold-500/15 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                <FileDown className="w-4 h-4 text-gold-700 dark:text-gold-400" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t(
                    "完整 2027 投资决策简报 (Markdown)",
                    "Full 2027 Executive Briefing (Markdown)"
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(
                    "含五大核心判断、当前组合 5 情景压测表、18 家共识统计、12 项跟踪规则及机构索引，可直接导入 Notion / Obsidian / 飞书。",
                    "Includes 5 Core Theses, live 5-regime stress test, consensus table, 12 triggers, and 18-house index for Notion/Obsidian."
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-white/[0.06] border border-ivory-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-gold-500/50 transition-colors"
              >
                {copiedBrief ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{t("已复制", "Copied")}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t("复制", "Copy")}</span>
                  </>
                )}
              </button>
              <button
                onClick={handleDownloadBrief}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950 hover:opacity-90 transition-opacity"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{t("下载 .md", "Download .md")}</span>
              </button>
            </div>
          </div>

          {/* Option 2: 18-House Consensus CSV */}
          <div className="rounded-xl p-4 bg-ivory-50/80 dark:bg-white/[0.025] border border-ivory-200 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                <Table2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t(
                    "18 家机构立场与论据矩阵表 (CSV)",
                    "18-Institution Positioning Dataset (CSV)"
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(
                    "UTF-8 BOM 编码，支持 Excel / Numbers 无乱码直开；涵盖 18 家机构 × 8 大资产立场、逐项论据、核心判断与官方来源链接。",
                    "UTF-8 BOM encoded for Excel & Numbers; covers 18 houses × 8 asset stances, notes, core thesis, and official source URLs."
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-white/[0.08] border border-ivory-200 dark:border-white/[0.12] text-slate-900 dark:text-white hover:border-gold-500/50 transition-colors flex-shrink-0"
            >
              <Table2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>{t("下载 .csv", "Download .csv")}</span>
            </button>
          </div>

          {/* Option 3: Whitepaper Print / PDF */}
          <div className="rounded-xl p-4 bg-ivory-50/80 dark:bg-white/[0.025] border border-ivory-200 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-500/15 border border-slate-500/30 flex items-center justify-center flex-shrink-0">
                <Printer className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t(
                    "白皮书级打印 / 另存 PDF",
                    "Whitepaper Print / Save as PDF"
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(
                    "自动隐藏导航栏与交互按钮，切换为纯白底色高对比度印刷排版，适合投委会汇报与归档。",
                    "Automatically hides navigation chrome and applies crisp high-contrast whitepaper print styling for IC review."
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-white/[0.08] border border-ivory-200 dark:border-white/[0.12] text-slate-900 dark:text-white hover:border-gold-500/50 transition-colors flex-shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t("打印 / 存 PDF", "Print / PDF")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
