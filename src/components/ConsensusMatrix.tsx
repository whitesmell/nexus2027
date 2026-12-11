"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  REPORTS_DATA,
  STANCE_COLUMNS,
  CLASH_DUELS,
  type ReportRecord,
  type Stance,
  type InstitutionCategory,
} from "@/data/reportsData";
import { REPORT_ONE_PAGE_MEMOS } from "@/data/reportMemosData";
import { useLang } from "@/context/LanguageContext";
import {
  buildSingleMemoMarkdown,
  copyToClipboard,
  downloadTextFile,
} from "@/lib/exportUtils";
import {
  Scale,
  ExternalLink,
  X,
  Filter,
  Sparkles,
  Copy,
  Check,
  Download,
  Crosshair,
} from "lucide-react";

type AssetColKey = (typeof STANCE_COLUMNS)[number]["key"];

const STANCE_META: Record<
  Stance,
  {
    zh: string;
    en: string;
    shortZh: string;
    shortEn: string;
    badge: string;
    cell: string;
  }
> = {
  OW: {
    zh: "超配 / 看多",
    en: "Overweight",
    shortZh: "超配",
    shortEn: "OW",
    badge:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35",
    cell: "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-800 dark:text-emerald-200 border-emerald-500/30",
  },
  SEL: {
    zh: "结构精选",
    en: "Selective",
    shortZh: "精选",
    shortEn: "SEL",
    badge: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/35",
    cell: "bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-800 dark:text-cyan-200 border-cyan-500/25",
  },
  N: {
    zh: "中性观望",
    en: "Neutral",
    shortZh: "中性",
    shortEn: "NEU",
    badge:
      "bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/25",
    cell: "bg-slate-500/10 hover:bg-slate-500/20 text-slate-600 dark:text-slate-300 border-slate-500/20",
  },
  UW: {
    zh: "谨慎 / 低配",
    en: "Cautious / UW",
    shortZh: "谨慎",
    shortEn: "UW",
    badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35",
    cell: "bg-rose-500/20 hover:bg-rose-500/30 text-rose-800 dark:text-rose-200 border-rose-500/30",
  },
};

const COL_EN: Record<string, string> = {
  usEquity: "US Eq",
  euEquity: "EU Eq",
  asiaJapan: "Asia / JP",
  emEquity: "EM / China",
  igDuration: "IG / Dur",
  hyPrivateCredit: "HY / Priv Cr",
  goldCommodities: "Gold / Cmdty",
  infraAlts: "Infra / Alts",
};

const CAT_EN: Record<InstitutionCategory, string> = {
  投行研究: "Investment Bank",
  私人银行: "Private Bank",
  资产管理: "Asset Manager",
};

const CLASH_EN: Record<
  string,
  {
    title: string;
    subtitle: string;
    aLabel: string;
    aArg: string;
    bLabel: string;
    bArg: string;
    verdict: string;
  }
> = {
  "us-vs-eu": {
    title: "US Earnings Leadership vs. Rotation into Europe & Broadening",
    subtitle: "Regional & Concentration Divide",
    aLabel: "Stay Overweight US Earnings Quality",
    aArg: "US forward P/E compressed from 22.4 to 19.0 while energy self-sufficiency, AI earnings delivery, and defense outlays anchor resilience; Morgan Stanley targets S&P 8,700 (+15%), whereas Barclays & GS warn French April elections, energy costs, and Chinese competition weigh on Europe.",
    bLabel: "De-Concentrate into Europe, Mid-Caps & Ex-US",
    bArg: "UBS moved global equities to Neutral while overweighting Eurozone (+15% EPS); DWS backs 'New Europe' (electrification, defense, German pension reform); Invesco sees broadening resuming across US mid-caps, value, and DM ex-US.",
    verdict:
      "Portfolio Play: Use a Core-Satellite barbell — anchor US quality/momentum/min-vol as core, add German industrial/defense & Japan/China satellites, and hedge French OAT/EUR risk ahead of April's election.",
  },
  "oil-shock": {
    title: "Oil Easing to $75–$80 vs. Middle East Quagmire at $90–$120",
    subtitle: "2027's Decisive Macro Switch",
    aLabel: "Supply Normalizes & Disinflation Resumes",
    aArg: "Assuming no full escalation, supply elasticity pulls Brent down to $75 (MS), $78 (GS), $80 (UBS), or $70–$90 (Invesco) by late 2027, giving central banks breathing room.",
    bLabel: "Prolonged Quagmire Forces Tighter Central Banks",
    bArg: "PGIM makes $90–$120 its base case with a 30% all-out war tail above $120; Barclays & Columbia Threadneedle note the US-Iran shock already forced Fed Chair Warsh and the ECB to hike in 2026.",
    verdict:
      "Portfolio Play: Hold 5%–10% in upstream energy, TIPS, and real infrastructure as a low-cost stagflation hedge — if oil drops, equities benefit; if oil breaks $100, energy & gold cushion drawdowns.",
  },
  "ai-cycle": {
    title: "AI Monetization Inflection vs. Capex Peak & Credit Warning",
    subtitle: "Tech's Key Valuation Debate",
    aLabel: "Demand Surges, Sales Catch Up to Capex",
    aArg: "Paid AI token usage rose +821% in 6 months (Invesco) with a $2.5T cloud backlog (UBS); HSBC expects hyperscaler sales growth to outpace capex growth in 2027 as AI spreads to healthcare & cybersecurity.",
    bLabel: "Impulse Peak, OAS Warning & China Open-Source",
    bArg: "GS expects S&P EPS growth to slow from 36% to 11%; Barclays flags Tech IG OAS turning positive (+12bp) for the first time; Neuberger notes Nov 2026 midterm shifts put 10%–15% of 2028 capex at risk; Columbia Threadneedle warns Chinese open-source AI pressures US ROI.",
    verdict:
      "Portfolio Play: Split AI exposure across three layers — contracted power/grid infra, healthcare & cybersecurity adopters, and China open-source/physical AI — while auditing cross-asset overlap.",
  },
  "bonds-vs-fiscal": {
    title: "Bonds Reclaim Hedging Value vs. Fiscal Supply & QT",
    subtitle: "Fixed Income Duration Debate",
    aLabel: "High Coupons & Diversifier Value Return",
    aArg: "UBS ranks bonds & commodities ahead of equities; GS Markets sees bonds regaining equity-hedge power late cycle; JPM PB stresses capital scarcity returns pricing power to bondholders.",
    bLabel: "Manage Long Duration Amid Warsh QT & 6% Threshold",
    bArg: "US deficits >6% ($1–$1.2T interest) plus $500B hyperscaler IG supply strain long ends; Barclays keeps US duration at 3–5y ahead of Warsh's -$1T+ balance-sheet review; Invesco flags 6.0% US 10Y as the danger threshold.",
    verdict:
      "Portfolio Play: Harvest 5.86% US IG, 6.88% EM USD, and AAA CLO carry in the 3–6y belly; keep dry powder to extend duration only if inflation breadth falls cleanly or fiscal stress spikes yields.",
  },
};

export default function ConsensusMatrix() {
  const { lang, t } = useLang();
  const [categoryFilter, setCategoryFilter] = useState<
    "ALL" | InstitutionCategory
  >("ALL");
  const [highlightStance, setHighlightStance] = useState<"ALL" | Stance>("ALL");
  const [selectedReport, setSelectedReport] = useState<ReportRecord | null>(
    null
  );
  const [selectedAssetKey, setSelectedAssetKey] = useState<AssetColKey | null>(
    null
  );
  const [hoveredCell, setHoveredCell] = useState<{
    report: ReportRecord;
    colKey: AssetColKey;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    if (!selectedReport) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedReport(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedReport]);

  const filteredReports = useMemo(() => {
    if (categoryFilter === "ALL") return REPORTS_DATA;
    return REPORTS_DATA.filter((r) => r.category === categoryFilter);
  }, [categoryFilter]);

  const columnSummary = useMemo(() => {
    return STANCE_COLUMNS.map((col) => {
      let ow = 0;
      let sel = 0;
      let n = 0;
      let uw = 0;
      filteredReports.forEach((r) => {
        const s = r.stances[col.key];
        if (s === "OW") ow++;
        else if (s === "SEL") sel++;
        else if (s === "N") n++;
        else uw++;
      });
      return { key: col.key, ow, sel, n, uw, total: filteredReports.length };
    });
  }, [filteredReports]);

  const fullStats = useMemo(() => {
    const infraOw = REPORTS_DATA.filter(
      (r) => r.stances.infraAlts === "OW"
    ).length;
    const euOw = REPORTS_DATA.filter((r) => r.stances.euEquity === "OW").length;
    const euUw = REPORTS_DATA.filter((r) => r.stances.euEquity === "UW").length;
    const usUw = REPORTS_DATA.filter((r) => r.stances.usEquity === "UW").length;
    const usSelOrN = REPORTS_DATA.filter(
      (r) => r.stances.usEquity === "SEL" || r.stances.usEquity === "N"
    ).length;
    return { infraOw, euOw, euUw, usUw, usSelOrN };
  }, []);

  const activeMemo = selectedReport
    ? REPORT_ONE_PAGE_MEMOS[selectedReport.id]
    : null;

  const handleCopyMemo = async () => {
    if (!selectedReport || !activeMemo) return;
    const md = buildSingleMemoMarkdown(selectedReport, activeMemo, lang);
    const ok = await copyToClipboard(md);
    if (ok) {
      setCopiedId(selectedReport.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleDownloadMemo = () => {
    if (!selectedReport || !activeMemo) return;
    const md = buildSingleMemoMarkdown(selectedReport, activeMemo, lang);
    const slug = selectedReport.institutionEn
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_|_$/g, "");
    downloadTextFile(
      `NEXUS_2027_${selectedReport.code}_${slug}.md`,
      md,
      "text/markdown;charset=utf-8"
    );
  };

  return (
    <section
      id="matrix"
      className="py-16 lg:py-20 border-t border-ivory-200 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gold-700 dark:text-gold-400 mb-2">
              INSTITUTIONAL CONSENSUS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {t(
                "18 家机构立场热力图与四大核心分歧",
                "18-House Positioning Heatmap & Four Core Disagreements"
              )}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              {t(
                "鼠标悬停任意单元格即时预览该机构论据，点击即可展开完整机构简报与导出。",
                "Hover any cell for instant rationale telemetry; click to open that house's full executive memo and PDF."
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl glass-card text-xs">
              {(["ALL", "投行研究", "私人银行", "资产管理"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                      categoryFilter === cat
                        ? "bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950 font-semibold"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {cat === "ALL"
                      ? t("全部 18 家", "All 18")
                      : lang === "zh"
                      ? cat
                      : CAT_EN[cat]}
                  </button>
                )
              )}
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl glass-card text-xs">
              <Filter className="w-3.5 h-3.5 ml-2 text-slate-400" />
              {(["ALL", "OW", "UW"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setHighlightStance(st)}
                  className={`px-2.5 py-1.5 rounded-lg font-medium transition-all ${
                    highlightStance === st
                      ? "bg-slate-900 text-white dark:bg-white/15 dark:text-white"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {st === "ALL"
                    ? t("高亮全部", "All")
                    : st === "OW"
                    ? t("仅看超配", "OW Only")
                    : t("仅看谨慎", "UW Only")}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {(["OW", "SEL", "N", "UW"] as Stance[]).map((s) => (
              <span
                key={s}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-medium ${STANCE_META[s].badge}`}
              >
                <span className="font-mono font-bold">{s}</span>
                <span>
                  {lang === "zh" ? STANCE_META[s].zh : STANCE_META[s].en}
                </span>
              </span>
            ))}
          </div>
          <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
            {t(
              "悬停即显论据 · 点击打开机构简报",
              "Hover to inspect · Click for full memo"
            )}
          </span>
        </div>

        {/* Heatmap Table with Live Cell Inspector Telemetry Bar */}
        <div className="glass-card hud-specular rounded-2xl overflow-hidden">
          {/* Live Cell Inspector Bar */}
          <div className="px-4 py-2.5 border-b border-ivory-200 dark:border-white/[0.08] bg-ivory-50/90 dark:bg-[#04070D]/90 flex items-center gap-3 min-h-[44px] no-print">
            <Crosshair className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400 flex-shrink-0" />
            {hoveredCell ? (
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs min-w-0">
                <span className="font-mono text-[11px] font-bold text-gold-700 dark:text-gold-400 flex-shrink-0">
                  #{hoveredCell.report.code}{" "}
                  {lang === "zh"
                    ? hoveredCell.report.institution
                    : hoveredCell.report.institutionEn}
                </span>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <span className="font-medium text-slate-700 dark:text-slate-300 flex-shrink-0">
                  {lang === "zh"
                    ? STANCE_COLUMNS.find((c) => c.key === hoveredCell.colKey)
                        ?.label
                    : COL_EN[hoveredCell.colKey]}
                </span>
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border flex-shrink-0 ${
                    STANCE_META[hoveredCell.report.stances[hoveredCell.colKey]]
                      .badge
                  }`}
                >
                  {lang === "zh"
                    ? STANCE_META[
                        hoveredCell.report.stances[hoveredCell.colKey]
                      ].shortZh
                    : STANCE_META[
                        hoveredCell.report.stances[hoveredCell.colKey]
                      ].shortEn}
                </span>
                <span className="text-slate-600 dark:text-slate-200 truncate">
                  {hoveredCell.report.stanceNotes[hoveredCell.colKey]}
                </span>
              </div>
            ) : (
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                {t(
                  "实时检视条：将鼠标移至下方任意资产单元格，即刻读取该机构的核心论据；点击展开完整简报。",
                  "LIVE CELL INSPECTOR: Hover any matrix cell below to stream that institution's exact rationale; click to open full memo."
                )}
              </span>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-ivory-200 dark:border-white/[0.08] bg-ivory-100/70 dark:bg-white/[0.025]">
                  <th className="py-3.5 px-4 text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 w-[240px]">
                    {t("机构与报告编号", "Institution & ID")}
                  </th>
                  {STANCE_COLUMNS.map((col) => (
                    <th
                      key={col.key}
                      className="py-3.5 px-2 text-center text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {lang === "zh" ? col.label : COL_EN[col.key]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody
                className="divide-y divide-ivory-200/70 dark:divide-white/[0.05]"
                onMouseLeave={() => setHoveredCell(null)}
              >
                {filteredReports.map((report) => (
                  <tr
                    key={report.id}
                    className="hover:bg-ivory-100/50 dark:hover:bg-white/[0.025] transition-colors"
                  >
                    <td className="py-2.5 px-4">
                      <button
                        onClick={() => {
                          setSelectedReport(report);
                          setSelectedAssetKey(null);
                        }}
                        className="text-left group flex items-center gap-2.5 w-full"
                      >
                        <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-ivory-100 dark:bg-white/[0.06] text-slate-600 dark:text-gold-400">
                          #{report.code}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors truncate">
                            {lang === "zh"
                              ? report.institution
                              : report.institutionEn}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {lang === "zh"
                              ? report.category
                              : CAT_EN[report.category]}{" "}
                            · {report.pagesLabel}
                          </div>
                        </div>
                      </button>
                    </td>
                    {STANCE_COLUMNS.map((col) => {
                      const stance = report.stances[col.key];
                      const dimmed =
                        highlightStance !== "ALL" && highlightStance !== stance;
                      const isInspected =
                        hoveredCell?.report.id === report.id &&
                        hoveredCell?.colKey === col.key;
                      return (
                        <td key={col.key} className="p-1.5 text-center">
                          <button
                            onMouseEnter={() =>
                              setHoveredCell({ report, colKey: col.key })
                            }
                            onFocus={() =>
                              setHoveredCell({ report, colKey: col.key })
                            }
                            onClick={() => {
                              setSelectedReport(report);
                              setSelectedAssetKey(col.key);
                            }}
                            className={`w-full py-2 px-1.5 rounded-lg border text-[11px] font-mono font-semibold transition-all ${
                              STANCE_META[stance].cell
                            } ${dimmed ? "opacity-20 scale-95" : "opacity-100"} ${
                              isInspected
                                ? "ring-1 ring-gold-400/80 scale-[1.03]"
                                : ""
                            }`}
                          >
                            {lang === "zh"
                              ? STANCE_META[stance].shortZh
                              : STANCE_META[stance].shortEn}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-ivory-200 dark:border-gold-500/30 bg-ivory-100/80 dark:bg-[#04070D]/90">
                  <td className="py-3 px-4 text-xs font-semibold text-slate-900 dark:text-gold-300">
                    {t("共识度统计（超配 / 谨慎）", "Consensus Tally (OW / UW)")}
                  </td>
                  {columnSummary.map((s) => {
                    const owPct = Math.round(
                      (s.ow / Math.max(s.total, 1)) * 100
                    );
                    const uwPct = Math.round(
                      (s.uw / Math.max(s.total, 1)) * 100
                    );
                    return (
                      <td key={s.key} className="py-3 px-2 text-center">
                        <div className="text-[11px] font-mono tabular-nums">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                            {s.ow}
                          </span>
                          <span className="text-slate-400 mx-1">/</span>
                          <span className="text-rose-600 dark:text-rose-400 font-bold">
                            {s.uw}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-300/60 dark:bg-white/[0.08] overflow-hidden flex">
                          <div
                            className="bg-emerald-500 h-full"
                            style={{ width: `${owPct}%` }}
                          />
                          <div
                            className="bg-rose-500 h-full ml-auto"
                            style={{ width: `${uwPct}%` }}
                          />
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Dynamic Key Consensus Strip */}
        <div className="mt-4 grid sm:grid-cols-3 gap-3 text-xs">
          <div className="glass-card hud-specular rounded-xl p-4 border-l-2 border-l-emerald-500">
            <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">
              {t(
                `最强共识 · 基建与另类 (${fullStats.infraOw}/18 超配)`,
                `HIGHEST CONVICTION · INFRA & ALTS (${fullStats.infraOw}/18 OW)`
              )}
            </span>
            <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(
                "电力/电网基建、对冲基金与 PE 二级市场在 18 家机构中看多度最高，且无机构低配。",
                "Power/grid infrastructure, hedge funds, and PE secondaries earn the highest conviction across all 18 houses with zero underweights."
              )}
            </p>
          </div>
          <div className="glass-card hud-specular rounded-xl p-4 border-l-2 border-l-rose-500">
            <span className="font-mono text-rose-700 dark:text-rose-400 font-bold">
              {t(
                `分歧最大 · 欧股 (${fullStats.euOw} 超配 vs ${fullStats.euUw} 谨慎)`,
                `SHARPEST SPLIT · EUROPE (${fullStats.euOw} OW vs ${fullStats.euUw} UW)`
              )}
            </span>
            <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(
                "德国财政刺激与法国大选、能源成本及中国制造业竞争正面交锋，欧股更适合国别与行业精选。",
                "German fiscal stimulus clashes with French election risk, energy costs, and Chinese export competition — selectivity is essential."
              )}
            </p>
          </div>
          <div className="glass-card hud-specular rounded-xl p-4 border-l-2 border-l-cyan-500">
            <span className="font-mono text-cyan-700 dark:text-cyan-400 font-bold">
              {t(
                `结构分化 · 美股 (${fullStats.usUw} 低配 / ${fullStats.usSelOrN} 精选或中性)`,
                `SELECTIVE SHIFT · US EQUITIES (${fullStats.usUw} UW / ${fullStats.usSelOrN} SEL–N)`
              )}
            </span>
            <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(
                "无机构全面看空美股，但多数转向去集中度、看重 ROIC 与因子均衡，并搭配非美及中国资产分散风险。",
                "No house is outright bearish US equities, yet most emphasize de-concentration, ROIC discipline, and non-US diversification."
              )}
            </p>
          </div>
        </div>

        {/* 4 Core Disagreements */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5 mb-6">
            <Scale className="w-5 h-5 text-gold-500" />
            <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              {t(
                "2027 机构四大核心分歧 · 赔率与风险之源",
                "Four Core Institutional Disagreements for 2027"
              )}
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            {CLASH_DUELS.map((duel) => {
              const en = CLASH_EN[duel.id];
              return (
                <div
                  key={duel.id}
                  className="glass-card hud-specular rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gold-600 dark:text-gold-400">
                      {lang === "zh" ? duel.subtitle : en.subtitle}
                    </span>
                    <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                      {lang === "zh" ? duel.title : en.title}
                    </h4>

                    <div className="mt-4 grid sm:grid-cols-2 gap-3">
                      <div className="rounded-xl p-3.5 bg-emerald-500/[0.06] border border-emerald-500/20">
                        <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          {t("阵营 A：", "Camp A: ")}
                          {lang === "zh" ? duel.sideA.label : en.aLabel}
                        </div>
                        <div className="mt-1 text-[10px] font-mono text-emerald-600/80 dark:text-emerald-400/80">
                          {duel.sideA.institutions}
                        </div>
                        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {lang === "zh" ? duel.sideA.argument : en.aArg}
                        </p>
                      </div>

                      <div className="rounded-xl p-3.5 bg-rose-500/[0.06] border border-rose-500/20">
                        <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
                          {t("阵营 B：", "Camp B: ")}
                          {lang === "zh" ? duel.sideB.label : en.bLabel}
                        </div>
                        <div className="mt-1 text-[10px] font-mono text-rose-600/80 dark:text-rose-400/80">
                          {duel.sideB.institutions}
                        </div>
                        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {lang === "zh" ? duel.sideB.argument : en.bArg}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-ivory-200 dark:border-white/[0.07] flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-gold-600 dark:text-gold-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-800 dark:text-slate-100 leading-relaxed">
                      {lang === "zh" ? duel.investorVerdict : en.verdict}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Editorial Executive Memo Modal (Triggered from Matrix, Unified with Delivery Tools) */}
      {selectedReport && (
        <div
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 no-print"
          onClick={() => setSelectedReport(null)}
        >
          <div
            className="memo-sheet animate-modal-in rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="font-bold text-gold-700 dark:text-gold-400">
                    MEMO #{selectedReport.code} / 18
                  </span>
                  <span>·</span>
                  <span>
                    {lang === "zh"
                      ? selectedReport.category
                      : CAT_EN[selectedReport.category]}
                  </span>
                  <span>·</span>
                  <span>
                    {lang === "zh"
                      ? selectedReport.publishDate
                      : selectedReport.publishDateEn}
                  </span>
                  <span>·</span>
                  <span>{selectedReport.pagesLabel}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {lang === "zh"
                    ? selectedReport.institution
                    : selectedReport.institutionEn}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedReport.titleEn}
                </p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                aria-label="Close"
                className="p-1.5 rounded-lg hover:bg-ivory-100 dark:hover:bg-white/[0.06] text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedAssetKey && (
              <div className="mt-4 p-3.5 rounded-xl bg-gold-500/[0.09] border border-gold-500/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gold-700 dark:text-gold-300">
                    {t("对应资产立场：", "Asset-Class Stance: ")}
                    {lang === "zh"
                      ? STANCE_COLUMNS.find((c) => c.key === selectedAssetKey)
                          ?.label
                      : COL_EN[selectedAssetKey]}
                  </span>
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${
                      STANCE_META[selectedReport.stances[selectedAssetKey]]
                        .badge
                    }`}
                  >
                    {lang === "zh"
                      ? STANCE_META[selectedReport.stances[selectedAssetKey]].zh
                      : STANCE_META[selectedReport.stances[selectedAssetKey]].en}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-100">
                  {selectedReport.stanceNotes[selectedAssetKey]}
                </p>
              </div>
            )}

            {activeMemo && (
              <div className="mt-5">
                <div className="pt-4 border-t border-slate-900/20 dark:border-white/[0.15]">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-gold-700 dark:text-gold-400">
                    {t("核心判断", "CORE THESIS")}
                  </div>
                  <p className="mt-2 font-serif text-[17px] font-semibold text-slate-950 dark:text-white leading-relaxed">
                    {lang === "zh"
                      ? activeMemo.realSignalZh
                      : activeMemo.realSignalEn}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 border-y border-ivory-200 dark:border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-ivory-200 dark:divide-white/[0.08]">
                  {activeMemo.keyNumbers.map((num, idx) => (
                    <div
                      key={idx}
                      className="py-3 sm:px-3 first:sm:pl-0 last:sm:pr-0"
                    >
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                        {lang === "zh" ? num.labelZh : num.labelEn}
                      </div>
                      <div className="mt-1 font-mono text-xs sm:text-sm font-bold text-gold-700 dark:text-gold-400 tabular-nums">
                        {num.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid md:grid-cols-2 gap-x-8 gap-y-5">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 font-semibold mb-1.5">
                      01 · {t("传导逻辑", "TRANSMISSION MECHANISM")}
                    </div>
                    <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lang === "zh"
                        ? activeMemo.mechanismZh
                        : activeMemo.mechanismEn}
                    </p>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 font-semibold mb-1.5">
                      02 · {t("相对共识分歧", "NON-CONSENSUS POSITION")}
                    </div>
                    <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lang === "zh"
                        ? activeMemo.nonConsensusZh
                        : activeMemo.nonConsensusEn}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-ivory-200/80 dark:border-white/[0.07]">
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-gold-700 dark:text-gold-400 font-semibold mb-1.5">
                      03 · {t("组合配置含义", "PORTFOLIO IMPLICATIONS")}
                    </div>
                    <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lang === "zh"
                        ? activeMemo.portfolioMoveZh
                        : activeMemo.portfolioMoveEn}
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
                        ? activeMemo.blindSpotZh
                        : activeMemo.blindSpotEn}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {t("证伪条件：", "Falsified if: ")}
                      </span>
                      {lang === "zh"
                        ? activeMemo.falsificationZh
                        : activeMemo.falsificationEn}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-ivory-200 dark:border-white/[0.08] flex flex-wrap items-center gap-2.5">
              {activeMemo && (
                <>
                  <button
                    onClick={handleCopyMemo}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-ivory-100 dark:bg-white/[0.06] border border-ivory-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-gold-500/50 transition-colors"
                  >
                    {copiedId === selectedReport.id ? (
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
                    onClick={handleDownloadMemo}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-ivory-100 dark:bg-white/[0.06] border border-ivory-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-cyan-400/50 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                    <span>.md</span>
                  </button>
                </>
              )}
              <a
                href={selectedReport.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-ivory-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t("官方页", "Source")}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
