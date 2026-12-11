import { OPENING_ESSENTIAL_THESES } from "@/data/openingInsightsData";
import {
  REPORTS_DATA,
  STANCE_COLUMNS,
  type ReportRecord,
} from "@/data/reportsData";
import { REPORT_ONE_PAGE_MEMOS, type ReportOnePageMemo } from "@/data/reportMemosData";
import { RISK_SIGNALS_2027 } from "@/data/signalsData";
import { ASSET_SLIDERS } from "@/data/scenariosData";

export interface PortfolioSnapshot {
  presetLabel: string;
  weights: Record<string, number>;
  weightedReturn: number;
  worstName: string;
  worstReturn: number;
  hiddenAiPct: number;
  scenarioReturns: { name: string; probability: number; returnPct: number }[];
}

function researchNotice(lang: "zh" | "en"): string {
  return lang === "zh"
    ? "历象出品 · 仅供研究与学习，不构成投资建议。预测与情景模型不代表实际结果；资料可能存在误差或过时，请以机构原文为准。机构名称不代表合作或背书，原报告版权归原权利人。完整说明：https://nexus2027.ephemrix.com/disclaimer/"
    : "By Ephemrix · Research and education only, not investment advice. Forecasts and simulations are not actual outcomes. Content may be inaccurate or outdated; consult original sources. No institutional affiliation or endorsement. Original report rights remain with their owners. https://nexus2027.ephemrix.com/disclaimer/";
}

export function buildSingleMemoMarkdown(
  report: ReportRecord,
  memo: ReportOnePageMemo,
  lang: "zh" | "en"
): string {
  const isZh = lang === "zh";
  const lines: string[] = [];
  lines.push(
    `# ${isZh ? report.institution : report.institutionEn} — 2027 ${
      isZh ? "年度展望简报" : "Outlook Executive Memo"
    }`
  );
  lines.push(
    `> #${report.code} | ${report.titleEn} | ${
      isZh ? report.publishDate : report.publishDateEn
    } | ${report.pagesLabel}`
  );
  lines.push("");
  lines.push(`## ${isZh ? "核心判断" : "Core Thesis"}`);
  lines.push(isZh ? memo.realSignalZh : memo.realSignalEn);
  lines.push("");
  lines.push(`## ${isZh ? "关键定量锚点" : "Key Quantitative Anchors"}`);
  memo.keyNumbers.forEach((kn) => {
    lines.push(`- **${isZh ? kn.labelZh : kn.labelEn}**: ${kn.value}`);
  });
  lines.push("");
  lines.push(`## 01 · ${isZh ? "传导逻辑" : "Transmission Mechanism"}`);
  lines.push(isZh ? memo.mechanismZh : memo.mechanismEn);
  lines.push("");
  lines.push(`## 02 · ${isZh ? "相对共识分歧" : "Non-Consensus Position"}`);
  lines.push(isZh ? memo.nonConsensusZh : memo.nonConsensusEn);
  lines.push("");
  lines.push(`## 03 · ${isZh ? "组合配置含义" : "Portfolio Implications"}`);
  lines.push(isZh ? memo.portfolioMoveZh : memo.portfolioMoveEn);
  lines.push("");
  lines.push(`## 04 · ${isZh ? "隐含前提与证伪条件" : "Key Premise & Falsification"}`);
  lines.push(
    `- **${isZh ? "核心前提" : "Premise"}**: ${
      isZh ? memo.blindSpotZh : memo.blindSpotEn
    }`
  );
  lines.push(
    `- **${isZh ? "证伪条件" : "Falsified if"}**: ${
      isZh ? memo.falsificationZh : memo.falsificationEn
    }`
  );
  lines.push("");
  lines.push(`## ${isZh ? "八大资产立场" : "Asset-Class Stances"}`);
  STANCE_COLUMNS.forEach((col) => {
    lines.push(
      `- **${col.label}**: \`${report.stances[col.key]}\` — ${
        report.stanceNotes[col.key]
      }`
    );
  });
  lines.push("");
  lines.push(`${isZh ? "官方来源" : "Source"}: ${report.sourceUrl}`);
  lines.push("", "---", researchNotice(lang));
  return lines.join("\n");
}

export function buildExecutiveBriefMarkdown(
  lang: "zh" | "en",
  snapshot: PortfolioSnapshot | null
): string {
  const isZh = lang === "zh";
  const lines: string[] = [];

  lines.push(
    isZh
      ? "# NEXUS 2027 · 全球 18 家机构年度投资展望决策简报"
      : "# NEXUS 2027 · Global 18-Institution Outlook Executive Briefing"
  );
  lines.push(
    isZh
      ? "> 数据来源：18 份机构年度展望研究整理，详见官方来源链接"
      : "> Source Corpus: 18 institutional 2027 outlook summaries; see official source links"
  );
  lines.push("");

  // Section 1: Five Core Theses
  lines.push(
    isZh ? "## 一、2027 全球资产定价的五个核心判断" : "## 1. Five Core Theses Pricing 2027"
  );
  lines.push("");
  OPENING_ESSENTIAL_THESES.forEach((item) => {
    lines.push(
      `### ${item.num}. ${isZh ? item.shortTitleZh : item.shortTitleEn} (${
        isZh ? item.categoryZh : item.categoryEn
      })`
    );
    lines.push(`**${isZh ? item.leadZh : item.leadEn}**`);
    lines.push("");
    item.metrics.forEach((m) => {
      lines.push(`- **${m.value}** — ${isZh ? m.labelZh : m.labelEn}`);
    });
    lines.push("");
    lines.push(isZh ? item.analysisZh : item.analysisEn);
    lines.push(
      `- **${isZh ? "配置偏差" : "Positioning Gap"}**: ${
        isZh ? item.gapZh : item.gapEn
      }`
    );
    lines.push(
      `- **${isZh ? "配置应对" : "Portfolio Response"}**: ${
        isZh ? item.actionZh : item.actionEn
      }`
    );
    lines.push(`- *${isZh ? "来源" : "Sources"}*: ${item.sources}`);
    lines.push("");
  });

  // Section 2: Custom Portfolio Stress-Test Snapshot
  if (snapshot) {
    lines.push(
      isZh ? "## 二、当前自定义组合情景压力测试结果" : "## 2. Custom Portfolio Stress-Test Results"
    );
    lines.push("");
    lines.push(
      `- **${isZh ? "组合方案" : "Portfolio Profile"}**: ${snapshot.presetLabel}`
    );
    lines.push(
      `- **${isZh ? "概率加权期望回报" : "Prob.-Weighted Return"}**: ${
        snapshot.weightedReturn >= 0 ? "+" : ""
      }${snapshot.weightedReturn}%`
    );
    lines.push(
      `- **${isZh ? "最差尾部回撤" : "Worst Tail Drawdown"}**: ${
        snapshot.worstReturn
      }% (${snapshot.worstName})`
    );
    lines.push(
      `- **${isZh ? "穿透 AI 敞口" : "Look-Through AI Exposure"}**: ${
        snapshot.hiddenAiPct
      }%`
    );
    lines.push("");
    lines.push(
      isZh
        ? "| 资产类别 | 权重 |"
        : "| Asset Class | Weight |"
    );
    lines.push("| --- | --- |");
    ASSET_SLIDERS.forEach((s) => {
      const w = snapshot.weights[s.key] ?? 0;
      lines.push(`| ${isZh ? s.label : s.labelEn} | ${w}% |`);
    });
    lines.push("");
    lines.push(
      isZh
        ? "| 宏观情景 | 概率 | 模拟 12M 回报 |"
        : "| Macro Regime | Odds | Est. 12M Return |"
    );
    lines.push("| --- | --- | --- |");
    snapshot.scenarioReturns.forEach((sr) => {
      lines.push(
        `| ${sr.name} | ${sr.probability}% | ${
          sr.returnPct >= 0 ? "+" : ""
        }${sr.returnPct}% |`
      );
    });
    lines.push("");
  }

  // Section 3: Consensus Summary
  lines.push(
    isZh
      ? "## 三、18 家机构八大资产共识统计"
      : "## 3. 18-Institution Cross-Asset Consensus Tally"
  );
  lines.push("");
  lines.push(
    isZh
      ? "| 资产类别 | 超配 (OW) | 精选 (SEL) | 中性 (N) | 谨慎 (UW) |"
      : "| Asset Class | OW | SEL | N | UW |"
  );
  lines.push("| --- | --- | --- | --- | --- |");
  STANCE_COLUMNS.forEach((col) => {
    const ow = REPORTS_DATA.filter((r) => r.stances[col.key] === "OW").length;
    const sel = REPORTS_DATA.filter((r) => r.stances[col.key] === "SEL").length;
    const n = REPORTS_DATA.filter((r) => r.stances[col.key] === "N").length;
    const uw = REPORTS_DATA.filter((r) => r.stances[col.key] === "UW").length;
    lines.push(`| ${col.label} | ${ow} | ${sel} | ${n} | ${uw} |`);
  });
  lines.push("");

  // Section 4: 12 Watchlist Triggers
  lines.push(
    isZh ? "## 四、2027 十二项跟踪与调仓指标" : "## 4. 2027 Twelve Rebalancing Triggers"
  );
  lines.push("");
  RISK_SIGNALS_2027.forEach((sig, i) => {
    lines.push(
      `${i + 1}. **${sig.name}** (${sig.level.toUpperCase()}) — ${
        isZh ? "现状" : "Reading"
      }: ${sig.currentReading} | ${isZh ? "触发阈值" : "Trigger"}: ${
        sig.triggerThreshold
      } | ${isZh ? "应对" : "Action"}: ${sig.playbookAction}`
    );
  });
  lines.push("");

  // Section 5: 18 Institutions Index
  lines.push(
    isZh ? "## 五、18 家机构核心判断索引" : "## 5. Directory of 18 Institutional Memos"
  );
  lines.push("");
  REPORTS_DATA.forEach((r) => {
    const memo = REPORT_ONE_PAGE_MEMOS[r.id];
    lines.push(
      `- **#${r.code} ${isZh ? r.institution : r.institutionEn}** (${
        r.pagesLabel
      }): ${
        memo ? (isZh ? memo.realSignalZh : memo.realSignalEn) : r.tagline
      } — [Source](${r.sourceUrl})`
    );
  });

  lines.push("", "---", researchNotice(lang));
  return lines.join("\n");
}

function escapeCsvCell(val: string): string {
  const s = String(val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export function buildConsensusMatrixCsv(lang: "zh" | "en"): string {
  const isZh = lang === "zh";
  const headers = [
    "ID",
    isZh ? "机构名称" : "Institution",
    isZh ? "类别" : "Category",
    isZh ? "发布时间" : "Published",
    isZh ? "页数" : "Pages",
    isZh ? "报告标题" : "Report Title",
    ...STANCE_COLUMNS.map((c) => c.label),
    isZh ? "核心判断" : "Core Thesis",
    isZh ? "官方链接" : "Source URL",
    isZh ? "免责声明" : "Disclaimer",
  ];

  const rows = REPORTS_DATA.map((r) => {
    const memo = REPORT_ONE_PAGE_MEMOS[r.id];
    return [
      `#${r.code}`,
      isZh ? r.institution : r.institutionEn,
      r.category,
      isZh ? r.publishDate : r.publishDateEn,
      r.pagesLabel,
      r.titleEn,
      ...STANCE_COLUMNS.map((c) => `${r.stances[c.key]} (${r.stanceNotes[c.key]})`),
      memo ? (isZh ? memo.realSignalZh : memo.realSignalEn) : r.coreThesis,
      r.sourceUrl,
      researchNotice(lang),
    ].map(escapeCsvCell);
  });

  // Prepend UTF-8 BOM so Excel/Numbers opens Chinese characters cleanly
  return "\uFEFF" + [headers.map(escapeCsvCell).join(","), ...rows.map((r) => r.join(","))].join("\n");
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = "text/plain;charset=utf-8"
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}
