"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  REPORTS_DATA,
  STANCE_COLUMNS,
  type InstitutionCategory,
  type ReportRecord,
  type Stance,
} from "@/data/reportsData";
import { REPORT_ONE_PAGE_MEMOS } from "@/data/reportMemosData";
import { useLang } from "@/context/LanguageContext";
import {
  buildSingleMemoMarkdown,
  copyToClipboard,
  downloadTextFile,
} from "@/lib/exportUtils";
import {
  Search,
  ExternalLink,
  BookOpen,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Download,
} from "lucide-react";

interface ReportVaultProps {
  externalMemoId?: number | null;
  onClearExternalMemo?: () => void;
}

const CAT_EN: Record<InstitutionCategory, string> = {
  投行研究: "Investment Bank",
  私人银行: "Private Bank",
  资产管理: "Asset Manager",
};

const COL_EN: Record<string, string> = {
  usEquity: "US Eq",
  euEquity: "EU Eq",
  asiaJapan: "Asia / JP",
  emEquity: "EM / CN",
  igDuration: "IG / Dur",
  hyPrivateCredit: "HY / Priv",
  goldCommodities: "Gold / Cmdty",
  infraAlts: "Infra / Alts",
};

const STANCE_PILL: Record<Stance, { zh: string; en: string; cls: string }> = {
  OW: {
    zh: "超配",
    en: "OW",
    cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  },
  SEL: {
    zh: "精选",
    en: "SEL",
    cls: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
  },
  N: {
    zh: "中性",
    en: "NEU",
    cls: "bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/25",
  },
  UW: {
    zh: "谨慎",
    en: "UW",
    cls: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
  },
};

const POPULAR_TAGS = [
  { id: "ALL", zh: "全部主题", en: "All Themes", match: "" },
  { id: "AI变现", zh: "#AI", en: "#AI", match: "AI" },
  { id: "中国", zh: "#中国/亚洲", en: "#China/Asia", match: "中国" },
  { id: "能源冲击", zh: "#能源与油价", en: "#Energy", match: "能源" },
  { id: "电力瓶颈", zh: "#电力基建", en: "#Power Grid", match: "电力" },
  { id: "资本成本", zh: "#资本成本", en: "#Cost of Capital", match: "资本" },
  { id: "欧洲复兴", zh: "#欧洲", en: "#Europe", match: "欧洲" },
  { id: "对冲基金", zh: "#对冲与私募", en: "#Hedge/PE", match: "对冲" },
];

export default function ReportVault({
  externalMemoId,
  onClearExternalMemo,
}: ReportVaultProps) {
  const { lang, t } = useLang();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"ALL" | InstitutionCategory>("ALL");
  const [activeTag, setActiveTag] = useState<string>("ALL");
  const [previewReportId, setPreviewReportId] = useState<number | null>(null);
  const [copiedMemoId, setCopiedMemoId] = useState<number | null>(null);

  useEffect(() => {
    if (externalMemoId !== null && externalMemoId !== undefined) {
      setPreviewReportId(externalMemoId);
    }
  }, [externalMemoId]);

  const closeModal = useCallback(() => {
    setPreviewReportId(null);
    onClearExternalMemo?.();
  }, [onClearExternalMemo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tagObj = POPULAR_TAGS.find((tg) => tg.id === activeTag);
    return REPORTS_DATA.filter((r) => {
      if (category !== "ALL" && r.category !== category) return false;
      if (activeTag !== "ALL" && tagObj) {
        const memo = REPORT_ONE_PAGE_MEMOS[r.id];
        const blob = `${r.coreThesis} ${r.tagline} ${r.themes.join(" ")} ${r.stanceNotes.asiaJapan} ${r.stanceNotes.emEquity} ${r.actionablePlay} ${memo?.realSignalZh || ""} ${memo?.mechanismZh || ""}`;
        if (
          !r.themes.some(
            (th) => th.includes(tagObj.match) || activeTag.includes(th)
          ) &&
          !blob.includes(tagObj.match)
        ) {
          return false;
        }
      }
      if (!q) return true;
      const memo = REPORT_ONE_PAGE_MEMOS[r.id];
      const haystack = `${r.code} ${r.institution} ${r.institutionEn} ${r.titleEn} ${r.titleZh} ${r.tagline} ${r.taglineEn} ${r.coreThesis} ${r.themes.join(" ")} ${r.keyMetrics.join(" ")} ${memo?.realSignalZh || ""} ${memo?.realSignalEn || ""} ${memo?.oneLineZh || ""} ${memo?.oneLineEn || ""} ${memo?.nonConsensusZh || ""} ${memo?.nonConsensusEn || ""}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category, activeTag]);

  const previewReport: ReportRecord | null = useMemo(() => {
    if (previewReportId === null) return null;
    return REPORTS_DATA.find((r) => r.id === previewReportId) || null;
  }, [previewReportId]);

  const previewMemo = previewReport
    ? REPORT_ONE_PAGE_MEMOS[previewReport.id]
    : null;

  const stepMemo = useCallback(
    (delta: -1 | 1) => {
      if (previewReportId === null) return;
      const idx = REPORTS_DATA.findIndex((r) => r.id === previewReportId);
      if (idx === -1) return;
      const nextIdx =
        (idx + delta + REPORTS_DATA.length) % REPORTS_DATA.length;
      setPreviewReportId(REPORTS_DATA[nextIdx].id);
    },
    [previewReportId]
  );

  useEffect(() => {
    if (previewReportId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") stepMemo(-1);
      else if (e.key === "ArrowRight") stepMemo(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewReportId, closeModal, stepMemo]);

  const handleCopySingleMemo = async () => {
    if (!previewReport || !previewMemo) return;
    const md = buildSingleMemoMarkdown(previewReport, previewMemo, lang);
    const ok = await copyToClipboard(md);
    if (ok) {
      setCopiedMemoId(previewReport.id);
      setTimeout(() => setCopiedMemoId(null), 2000);
    }
  };

  const handleDownloadSingleMemo = () => {
    if (!previewReport || !previewMemo) return;
    const md = buildSingleMemoMarkdown(previewReport, previewMemo, lang);
    const slug = previewReport.institutionEn
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_|_$/g, "");
    const filename = `NEXUS_2027_${previewReport.code}_${slug}.md`;
    downloadTextFile(filename, md, "text/markdown;charset=utf-8");
  };

  return (
    <section
      id="vault"
      className="py-16 lg:py-20 border-t border-ivory-200 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gold-700 dark:text-gold-400 mb-2">
              INSTITUTIONAL MEMOS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {t(
                "18 家机构 2027 年度展望精要与官方来源",
                "18 Institutional 2027 Outlooks: Executive Memos & Sources"
              )}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              {t(
                "逐份提炼各机构的核心定价逻辑、相对共识分歧、组合配置含义及核心前提假设，支持单份简报一键复制或导出 Markdown，并附机构官方原文链接。",
                "Each memo synthesizes core pricing mechanics, non-consensus positioning, portfolio implications, and underlying assumptions with 1-click Markdown export and official source links."
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-ivory-100/80 dark:bg-white/[0.04] border border-ivory-200 dark:border-white/[0.08] text-xs font-mono text-slate-700 dark:text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-gold-600 dark:text-gold-400" />
            <span>
              {t(
                "18 / 18 官方来源 · 18 份可导出简报",
                "18 / 18 Official Sources · 18 Exportable Memos"
              )}
            </span>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="glass-card hud-specular rounded-2xl p-4 mb-6 space-y-3 no-print">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  "搜索机构、数据或关键词（如：Warsh、8700、6.45、开源、中国、铜、CLO、医疗、法国大选...）",
                  "Search institution, metric, or keyword (e.g. Warsh, 8700, 6.45, open-source, UBS, Barclays, CLO...)"
                )}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-ivory-50 dark:bg-obsidian-850 border border-ivory-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-gold-500/60"
              />
            </div>

            <div className="inline-flex p-1 rounded-xl bg-ivory-100 dark:bg-obsidian-850 border border-ivory-200 dark:border-white/10 text-xs">
              {(["ALL", "投行研究", "私人银行", "资产管理"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                      category === cat
                        ? "bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950 font-semibold"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {cat === "ALL"
                      ? t("全部类型", "All Types")
                      : lang === "zh"
                      ? cat
                      : CAT_EN[cat]}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-slate-500 mr-1">
              {t("主题筛选：", "Filter:")}
            </span>
            {POPULAR_TAGS.map((tag) => (
              <button
                key={tag.id}
                onClick={() => setActiveTag(tag.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                  activeTag === tag.id
                    ? "bg-gold-500/20 text-gold-700 dark:text-gold-300 border-gold-500/45"
                    : "border-ivory-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-gold-500/35"
                }`}
              >
                {lang === "zh" ? tag.zh : tag.en}
              </button>
            ))}
            <span className="ml-auto text-xs font-mono text-slate-500">
              {t(
                `显示 ${filtered.length} / 18 份`,
                `Showing ${filtered.length} / 18`
              )}
            </span>
          </div>
        </div>

        {/* 18-Report Editorial Card Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((report) => {
            const memo = REPORT_ONE_PAGE_MEMOS[report.id];
            return (
              <article
                key={report.id}
                className="glass-card hud-specular min-w-0 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-gold-500/50 transition-all group"
              >
                <div>
                  {/* Card Hairline Masthead */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-ivory-200/90 dark:border-white/[0.06]">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-gold-700 dark:text-gold-400">
                        #{report.code}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {lang === "zh"
                          ? report.category
                          : CAT_EN[report.category]}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {lang === "zh"
                        ? report.publishDate
                        : report.publishDateEn}{" "}
                      · {report.pagesLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
                    {lang === "zh" ? report.institution : report.institutionEn}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {report.titleEn}
                  </p>

                  {/* Core Thesis Pull-Quote */}
                  {memo && (
                    <div className="mt-3.5 pl-3 border-l-2 border-gold-500/80">
                      <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                        {t("核心判断", "CORE THESIS")}
                      </div>
                      <p className="mt-1 text-[12.5px] text-slate-700 dark:text-slate-200 leading-relaxed">
                        {lang === "zh" ? memo.realSignalZh : memo.realSignalEn}
                      </p>
                    </div>
                  )}

                  {/* Clean 2-Metric Hairline Strip */}
                  {memo && (
                    <div className="mt-4 pt-3 border-t border-ivory-200/80 dark:border-white/[0.06] grid grid-cols-2 gap-3">
                      {memo.keyNumbers.slice(0, 2).map((kn, i) => (
                        <div key={i} className="min-w-0">
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {lang === "zh" ? kn.labelZh : kn.labelEn}
                          </div>
                          <div className="font-mono text-xs font-semibold text-slate-900 dark:text-gold-300 truncate mt-0.5 tabular-nums">
                            {kn.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-ivory-200/80 dark:border-white/[0.06] flex items-center gap-2 no-print">
                  <button
                    onClick={() => setPreviewReportId(report.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950 hover:opacity-90 transition-opacity"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t("阅读简报", "Read Memo")}</span>
                  </button>
                  <a
                    href={report.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("打开官方来源页", "Open official source page")}
                    className="p-2 rounded-xl bg-ivory-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {t(
              "没有找到匹配的报告，请尝试清除筛选条件或换一个关键词。",
              "No matching reports found. Try clearing filters or using another keyword."
            )}
          </div>
        )}
      </div>

      {/* Editorial One-Page Executive Memo Sheet Modal */}
      {previewReport && previewMemo && (
        <div
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 no-print"
          onClick={closeModal}
        >
          <div
            className="memo-sheet animate-modal-in rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top 1–18 Quick Jump Index + Close */}
            <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-ivory-200 dark:border-white/[0.08]">
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {REPORTS_DATA.map((item) => {
                  const active = item.id === previewReport.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setPreviewReportId(item.id)}
                      title={
                        lang === "zh" ? item.institution : item.institutionEn
                      }
                      className={`w-6 h-6 rounded text-[10px] font-mono font-bold transition-all flex-shrink-0 ${
                        active
                          ? "bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950"
                          : "text-slate-500 dark:text-slate-400 hover:bg-ivory-100 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      {item.code}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={closeModal}
                aria-label="Close"
                className="p-1.5 rounded-lg hover:bg-ivory-100 dark:hover:bg-white/[0.06] text-slate-500 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Editorial Masthead */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="font-bold text-gold-700 dark:text-gold-400">
                    MEMO #{previewReport.code} / 18
                  </span>
                  <span>·</span>
                  <span>
                    {lang === "zh"
                      ? previewReport.category
                      : CAT_EN[previewReport.category]}
                  </span>
                  <span>·</span>
                  <span>
                    {lang === "zh"
                      ? previewReport.publishDate
                      : previewReport.publishDateEn}
                  </span>
                  <span>·</span>
                  <span>{previewReport.pagesLabel}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-[26px] font-bold text-slate-900 dark:text-white leading-tight">
                  {lang === "zh"
                    ? previewReport.institution
                    : previewReport.institutionEn}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {previewReport.titleEn}
                </p>
              </div>
              <div className="text-[10px] font-mono text-slate-400 hidden sm:block">
                {t("支持 ← → 翻页 · ESC 关闭", "Use ← → keys · ESC to close")}
              </div>
            </div>

            {/* Editorial Thesis Lead */}
            <div className="mt-5 pt-5 border-t border-slate-900/20 dark:border-white/[0.15]">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-gold-700 dark:text-gold-400">
                {t("核心判断", "CORE THESIS")}
              </div>
              <p className="mt-2 font-serif text-[17px] sm:text-[19px] font-semibold text-slate-950 dark:text-white leading-relaxed">
                {lang === "zh"
                  ? previewMemo.realSignalZh
                  : previewMemo.realSignalEn}
              </p>
            </div>

            {/* Clean Hairline 4-Metric Anchor Strip */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 border-y border-ivory-200 dark:border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-ivory-200 dark:divide-white/[0.08]">
              {previewMemo.keyNumbers.map((item, idx) => (
                <div
                  key={idx}
                  className="py-3 sm:px-3.5 first:sm:pl-0 last:sm:pr-0"
                >
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                    {lang === "zh" ? item.labelZh : item.labelEn}
                  </div>
                  <div className="mt-1 font-mono text-xs sm:text-sm font-bold text-gold-700 dark:text-gold-400 tabular-nums">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            {/* 2x2 Monochrome Architectural Briefing Grid */}
            <div className="mt-6 grid md:grid-cols-2 gap-x-8 gap-y-5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 font-semibold mb-1.5">
                  01 · {t("传导逻辑", "TRANSMISSION MECHANISM")}
                </div>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lang === "zh"
                    ? previewMemo.mechanismZh
                    : previewMemo.mechanismEn}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 font-semibold mb-1.5">
                  02 · {t("相对共识分歧", "NON-CONSENSUS POSITION")}
                </div>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lang === "zh"
                    ? previewMemo.nonConsensusZh
                    : previewMemo.nonConsensusEn}
                </p>
              </div>

              <div className="pt-4 border-t border-ivory-200/80 dark:border-white/[0.07]">
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-gold-700 dark:text-gold-400 font-semibold mb-1.5">
                  03 · {t("组合配置含义", "PORTFOLIO IMPLICATIONS")}
                </div>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lang === "zh"
                    ? previewMemo.portfolioMoveZh
                    : previewMemo.portfolioMoveEn}
                </p>
              </div>

              <div className="pt-4 border-t border-ivory-200/80 dark:border-white/[0.07]">
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 font-semibold mb-1.5">
                  04 · {t("隐含前提与证伪条件", "KEY PREMISE & FALSIFICATION")}
                </div>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {t("核心前提：", "Premise: ")}
                  </span>
                  {lang === "zh"
                    ? previewMemo.blindSpotZh
                    : previewMemo.blindSpotEn}
                </p>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {t("证伪条件：", "Falsified if: ")}
                  </span>
                  {lang === "zh"
                    ? previewMemo.falsificationZh
                    : previewMemo.falsificationEn}
                </p>
              </div>
            </div>

            {/* 8-Asset Stance Strip */}
            <div className="mt-5 pt-4 border-t border-ivory-200 dark:border-white/[0.08]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                {t(
                  "八大资产立场速览（悬停查看明细）",
                  "ASSET-CLASS STANCE SNAPSHOT (HOVER FOR NOTES)"
                )}
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                {STANCE_COLUMNS.map((col) => {
                  const st = previewReport.stances[col.key];
                  const pill = STANCE_PILL[st];
                  return (
                    <div
                      key={col.key}
                      title={previewReport.stanceNotes[col.key]}
                      className="rounded-lg py-1.5 px-1 bg-ivory-50 dark:bg-obsidian-850 border border-ivory-200/90 dark:border-white/[0.06] text-center"
                    >
                      <div className="text-[9px] text-slate-500 dark:text-slate-400 truncate">
                        {lang === "zh" ? col.shortLabel : COL_EN[col.key]}
                      </div>
                      <span
                        className={`mt-1 inline-block text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${pill.cls}`}
                      >
                        {lang === "zh" ? pill.zh : pill.en}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer Actions + 1-Click Markdown Copy / Download */}
            <div className="mt-5 pt-4 border-t border-ivory-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleCopySingleMemo}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-ivory-100 dark:bg-white/[0.06] border border-ivory-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-gold-500/50 transition-colors"
                >
                  {copiedMemoId === previewReport.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{t("已复制", "Copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                      <span>{t("复制简报", "Copy Memo")}</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleDownloadSingleMemo}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-ivory-100 dark:bg-white/[0.06] border border-ivory-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-cyan-400/50 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span>.md</span>
                </button>
                <a
                  href={previewReport.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-ivory-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t("官方页", "Source")}</span>
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => stepMemo(-1)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-ivory-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:bg-ivory-200 dark:hover:bg-white/[0.1] font-medium"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{t("上一份", "Prev")}</span>
                </button>
                <button
                  onClick={() => stepMemo(1)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-ivory-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:bg-ivory-200 dark:hover:bg-white/[0.1] font-medium"
                >
                  <span>{t("下一份", "Next")}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
