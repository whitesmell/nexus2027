"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  FileText,
  Compass,
  Radar,
  Download,
  Languages,
  Sun,
  Moon,
  CornerDownLeft,
  X,
  ArrowUpRight,
} from "lucide-react";
import { REPORTS_DATA } from "@/data/reportsData";
import { REPORT_ONE_PAGE_MEMOS } from "@/data/reportMemosData";
import { OPENING_ESSENTIAL_THESES } from "@/data/openingInsightsData";
import { RISK_SIGNALS_2027 } from "@/data/signalsData";
import { useLang } from "@/context/LanguageContext";

interface CommandItem {
  id: string;
  groupZh: string;
  groupEn: string;
  titleZh: string;
  titleEn: string;
  subZh: string;
  subEn: string;
  keywords: string;
  badge?: string;
  icon: "memo" | "thesis" | "section" | "signal" | "action";
  onSelect: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenMemo: (reportId: number) => void;
  onOpenDelivery: () => void;
}

const SECTIONS = [
  { id: "overview", zh: "开篇总览与五大核心判断", en: "Overview & Five Core Theses" },
  { id: "macro-drivers", zh: "宏观定价传导方程", en: "Macro Pricing Equations" },
  { id: "ai-spotlight", zh: "AI 资本开支与商业变现", en: "AI Investment Cycle" },
  { id: "china-spotlight", zh: "中国 2027 宏观与配置", en: "China 2027 Outlook" },
  { id: "matrix", zh: "18 家机构立场热力图", en: "18-House Consensus Matrix" },
  { id: "playbooks", zh: "五大资产配置策略", en: "Five Allocation Playbooks" },
  { id: "simulator", zh: "情景地图与组合压力测试", en: "Scenario Map & Stress Test" },
  { id: "signals", zh: "12 项风险与调仓跟踪指标", en: "12 Rebalancing Triggers" },
  { id: "vault", zh: "18 份机构简报与官方来源", en: "18 Executive Memos & Sources" },
];

export default function CommandPalette({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  onOpenMemo,
  onOpenDelivery,
}: CommandPaletteProps) {
  const { lang, toggleLang, t } = useLang();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (sectionId: string) => {
    onClose();
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const allItems = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: "act-export",
        groupZh: "快捷交付",
        groupEn: "DELIVERY & ACTIONS",
        titleZh: "打开导出与交付中心（Markdown 简报 / Excel CSV / PDF）",
        titleEn: "Open Delivery Studio (Executive Brief / CSV / Print PDF)",
        subZh: "包含当前自定义组合压测结果与全部 18 家机构数据",
        subEn: "Includes live stress-test portfolio & full 18-house dataset",
        keywords: "export download csv markdown pdf 导出 简报 打印 交付",
        badge: "EXPORT",
        icon: "action",
        onSelect: () => {
          onClose();
          onOpenDelivery();
        },
      },
      {
        id: "act-lang",
        groupZh: "快捷交付",
        groupEn: "DELIVERY & ACTIONS",
        titleZh: lang === "zh" ? "切换至英文界面 (Switch to English)" : "切换至中文界面 (Switch to Chinese)",
        titleEn: lang === "zh" ? "Switch to English Interface" : "Switch to Chinese Interface",
        subZh: "全站图表、简报与导出内容同步双语切换",
        subEn: "Switches all charts, memos, and export templates",
        keywords: "language english chinese 语言 中英 切换",
        badge: lang === "zh" ? "EN" : "ZH",
        icon: "action",
        onSelect: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: "act-theme",
        groupZh: "快捷交付",
        groupEn: "DELIVERY & ACTIONS",
        titleZh: isDark ? "切换为浅色报刊模式" : "切换为深色黑曜石终端模式",
        titleEn: isDark ? "Switch to Light Editorial Mode" : "Switch to Dark Obsidian Terminal",
        subZh: "适配日间阅读与夜间投研场景",
        subEn: "Optimized for both daylight and low-light review",
        keywords: "theme dark light 主题 深色 浅色",
        badge: isDark ? "LIGHT" : "DARK",
        icon: "action",
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const memos: CommandItem[] = REPORTS_DATA.map((r) => {
      const m = REPORT_ONE_PAGE_MEMOS[r.id];
      return {
        id: `memo-${r.id}`,
        groupZh: "18 家机构简报",
        groupEn: "18 INSTITUTIONAL MEMOS",
        titleZh: `#${r.code} ${r.institution}`,
        titleEn: `#${r.code} ${r.institutionEn}`,
        subZh: m ? m.realSignalZh : r.tagline,
        subEn: m ? m.realSignalEn : r.taglineEn,
        keywords: `${r.code} ${r.institution} ${r.institutionEn} ${r.titleEn} ${r.themes.join(" ")} ${r.keyMetrics.join(" ")} ${m?.realSignalZh || ""} ${m?.realSignalEn || ""}`,
        badge: r.pagesLabel,
        icon: "memo",
        onSelect: () => {
          onClose();
          onOpenMemo(r.id);
        },
      };
    });

    const theses: CommandItem[] = OPENING_ESSENTIAL_THESES.map((th) => ({
      id: `thesis-${th.id}`,
      groupZh: "五大核心判断",
      groupEn: "FIVE CORE THESES",
      titleZh: `${th.num} · ${th.shortTitleZh}`,
      titleEn: `${th.num} · ${th.shortTitleEn}`,
      subZh: th.leadZh,
      subEn: th.leadEn,
      keywords: `${th.shortTitleZh} ${th.shortTitleEn} ${th.categoryZh} ${th.leadZh} ${th.sources}`,
      badge: th.metrics[0].value,
      icon: "thesis",
      onSelect: () => jumpTo("core-theses"),
    }));

    const sections: CommandItem[] = SECTIONS.map((s) => ({
      id: `sec-${s.id}`,
      groupZh: "页面区块",
      groupEn: "SECTIONS",
      titleZh: s.zh,
      titleEn: s.en,
      subZh: `#${s.id}`,
      subEn: `#${s.id}`,
      keywords: `${s.zh} ${s.en} ${s.id}`,
      icon: "section",
      onSelect: () => jumpTo(s.id),
    }));

    const signals: CommandItem[] = RISK_SIGNALS_2027.map((sig) => ({
      id: `sig-${sig.id}`,
      groupZh: "风险跟踪指标",
      groupEn: "WATCHLIST TRIGGERS",
      titleZh: sig.name,
      titleEn: sig.name,
      subZh: `${sig.pillar} · 阈值：${sig.triggerThreshold}`,
      subEn: `${sig.pillar} · Trigger: ${sig.triggerThreshold}`,
      keywords: `${sig.name} ${sig.pillar} ${sig.currentReading} ${sig.triggerThreshold} ${sig.playbookAction} ${sig.source}`,
      badge: sig.level.toUpperCase(),
      icon: "signal",
      onSelect: () => jumpTo("signals"),
    }));

    return [...actions, ...theses, ...memos, ...sections, ...signals];
  }, [lang, isDark, onClose, onOpenDelivery, onOpenMemo, onToggleTheme, toggleLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Curated default view: 3 actions + 5 theses + top 6 memos
      return allItems.slice(0, 14);
    }
    return allItems
      .filter((item) => {
        const hay =
          `${item.titleZh} ${item.titleEn} ${item.subZh} ${item.subEn} ${item.keywords}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 18);
  }, [allItems, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].onSelect();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  const renderIcon = (item: CommandItem) => {
    if (item.id === "act-export") return <Download className="w-4 h-4 text-gold-500" />;
    if (item.id === "act-lang") return <Languages className="w-4 h-4 text-cyan-400" />;
    if (item.id === "act-theme")
      return isDark ? (
        <Sun className="w-4 h-4 text-gold-400" />
      ) : (
        <Moon className="w-4 h-4 text-indigo-500" />
      );
    if (item.icon === "memo") return <FileText className="w-4 h-4 text-gold-500" />;
    if (item.icon === "signal") return <Radar className="w-4 h-4 text-cyan-500" />;
    if (item.icon === "section") return <ArrowUpRight className="w-4 h-4 text-slate-400" />;
    return <Compass className="w-4 h-4 text-gold-500" />;
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4 no-print"
      onClick={onClose}
    >
      <div
        className="memo-sheet animate-modal-in w-full max-w-2xl rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-ivory-200 dark:border-white/[0.08]">
          <Search className="w-4 h-4 text-gold-600 dark:text-gold-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              "检索 18 家机构、宏观指标、油价、中国、AI、Warsh 或输入命令...",
              "Search 18 institutions, metrics, oil, China, AI, Warsh, or commands..."
            )}
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[58vh] overflow-y-auto divide-y divide-ivory-200/70 dark:divide-white/[0.05]">
          {filtered.length === 0 ? (
            <div className="px-6 py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              {t(
                "未找到匹配项，试试输入机构名称（如 UBS、高盛、PGIM）或关键词（如 6.45、黄金、开源）。",
                "No matches found. Try an institution (UBS, Goldman, PGIM) or keyword (6.45, gold, open-source)."
              )}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.onSelect}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                    active
                      ? "bg-gold-500/15 dark:bg-white/[0.06]"
                      : "hover:bg-ivory-100/70 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 flex-shrink-0">{renderIcon(item)}</div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          {lang === "zh" ? item.groupZh : item.groupEn}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                        {lang === "zh" ? item.titleZh : item.titleEn}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {lang === "zh" ? item.subZh : item.subEn}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {item.badge && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-ivory-100 dark:bg-white/[0.06] text-slate-600 dark:text-gold-300 border border-ivory-200 dark:border-white/[0.08]">
                        {item.badge}
                      </span>
                    )}
                    {active && (
                      <CornerDownLeft className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Shortcuts */}
        <div className="px-4 py-2.5 bg-ivory-50/90 dark:bg-white/[0.02] border-t border-ivory-200 dark:border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ {t("选择", "Navigate")}</span>
            <span>↵ {t("打开", "Open")}</span>
            <span>ESC {t("关闭", "Close")}</span>
          </div>
          <span>NEXUS 2027 · COMMAND TERMINAL</span>
        </div>
      </div>
    </div>
  );
}
