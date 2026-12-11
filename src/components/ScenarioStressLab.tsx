"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  SCENARIOS_2027,
  PORTFOLIO_PRESETS,
  ASSET_SLIDERS,
} from "@/data/scenariosData";
import { useLang } from "@/context/LanguageContext";
import { copyToClipboard, type PortfolioSnapshot } from "@/lib/exportUtils";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  ReferenceLine,
} from "recharts";
import {
  Sliders,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  RotateCcw,
  Target,
  Copy,
  Check,
  Download,
  Pin,
} from "lucide-react";

type WeightKeys = (typeof ASSET_SLIDERS)[number]["key"];
type WeightsMap = Record<WeightKeys, number>;

interface ScenarioStressLabProps {
  onSnapshotChange?: (snapshot: PortfolioSnapshot) => void;
  onOpenDelivery?: () => void;
}

export default function ScenarioStressLab({
  onSnapshotChange,
  onOpenDelivery,
}: ScenarioStressLabProps) {
  const { lang, t } = useLang();
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("base");
  const [pinnedScenarioId, setPinnedScenarioId] = useState<string | null>(null);
  const [activePresetId, setActivePresetId] =
    useState<string>("g2-dual-engine");
  const [weights, setWeights] = useState<WeightsMap>({
    ...PORTFOLIO_PRESETS[1].weights,
  });
  const [copiedSummary, setCopiedSummary] = useState(false);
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

  const handleScenarioHover = (id: string) => {
    if (pinnedScenarioId !== null) return;
    clearHoverTimer();
    if (id === selectedScenarioId) return;
    hoverTimerRef.current = setTimeout(() => {
      setSelectedScenarioId(id);
    }, 85);
  };

  const handleScenarioClick = (id: string) => {
    clearHoverTimer();
    if (pinnedScenarioId === id) {
      setPinnedScenarioId(null);
    } else {
      setSelectedScenarioId(id);
      setPinnedScenarioId(id);
    }
  };

  const selectedScenario = useMemo(
    () =>
      SCENARIOS_2027.find((s) => s.id === selectedScenarioId) ||
      SCENARIOS_2027[0],
    [selectedScenarioId]
  );

  const totalWeight = useMemo(
    () => Object.values(weights).reduce((acc, v) => acc + v, 0),
    [weights]
  );

  const normalizedWeights = useMemo(() => {
    const denom = totalWeight > 0 ? totalWeight : 100;
    return {
      usAiTech: weights.usAiTech / denom,
      globalBroadening: weights.globalBroadening / denom,
      igBonds: weights.igBonds / denom,
      realInfraEnergy: weights.realInfraEnergy / denom,
      goldHedge: weights.goldHedge / denom,
      hedgePrivate: weights.hedgePrivate / denom,
    };
  }, [weights, totalWeight]);

  const scenarioStressResults = useMemo(() => {
    return SCENARIOS_2027.map((sc) => {
      const ret =
        normalizedWeights.usAiTech * sc.assetReturns.usAiTech +
        normalizedWeights.globalBroadening * sc.assetReturns.globalBroadening +
        normalizedWeights.igBonds * sc.assetReturns.igBonds +
        normalizedWeights.realInfraEnergy * sc.assetReturns.realInfraEnergy +
        normalizedWeights.goldHedge * sc.assetReturns.goldHedge +
        normalizedWeights.hedgePrivate * sc.assetReturns.hedgePrivate;

      return {
        id: sc.id,
        shortName:
          lang === "zh" ? sc.name.split("：")[1] || sc.name : sc.shortEn,
        fullName: lang === "zh" ? sc.name : sc.enName,
        probability: sc.probability,
        returnPct: Number(ret.toFixed(1)),
        accentHex: sc.accentHex,
      };
    });
  }, [normalizedWeights, lang]);

  const summaryStats = useMemo(() => {
    const probSum = scenarioStressResults.reduce(
      (a, b) => a + b.probability,
      0
    );
    const weightedReturn =
      scenarioStressResults.reduce(
        (acc, item) => acc + item.returnPct * item.probability,
        0
      ) / (probSum || 100);
    const worst = scenarioStressResults.reduce(
      (min, item) => (item.returnPct < min.returnPct ? item : min),
      scenarioStressResults[0]
    );
    const best = scenarioStressResults.reduce(
      (max, item) => (item.returnPct > max.returnPct ? item : max),
      scenarioStressResults[0]
    );
    const selectedReturn =
      scenarioStressResults.find((r) => r.id === selectedScenario.id)
        ?.returnPct ?? 0;

    const hiddenAiPct = Math.round(
      ASSET_SLIDERS.reduce(
        (acc, s) => acc + normalizedWeights[s.key] * s.aiExposureFactor * 100,
        0
      )
    );

    return {
      weightedReturn: Number(weightedReturn.toFixed(1)),
      worst,
      best,
      selectedReturn,
      hiddenAiPct,
    };
  }, [scenarioStressResults, selectedScenario.id, normalizedWeights]);

  const presetLabel = useMemo(() => {
    if (activePresetId === "custom") {
      return lang === "zh" ? "自定义压测组合" : "Custom Stress-Test Portfolio";
    }
    const found = PORTFOLIO_PRESETS.find((p) => p.id === activePresetId);
    if (!found) return lang === "zh" ? "自定义组合" : "Custom Portfolio";
    return lang === "zh" ? found.name : found.nameEn;
  }, [activePresetId, lang]);

  // Keep Delivery Studio synced with live stress-test portfolio
  useEffect(() => {
    if (!onSnapshotChange) return;
    const effWeights: Record<string, number> = {};
    ASSET_SLIDERS.forEach((s) => {
      effWeights[s.key] = Math.round(normalizedWeights[s.key] * 100);
    });
    onSnapshotChange({
      presetLabel,
      weights: effWeights,
      weightedReturn: summaryStats.weightedReturn,
      worstName: summaryStats.worst.shortName,
      worstReturn: summaryStats.worst.returnPct,
      hiddenAiPct: summaryStats.hiddenAiPct,
      scenarioReturns: scenarioStressResults.map((r) => ({
        name: r.fullName,
        probability: r.probability,
        returnPct: r.returnPct,
      })),
    });
  }, [
    onSnapshotChange,
    presetLabel,
    normalizedWeights,
    summaryStats,
    scenarioStressResults,
  ]);

  const liveDiagnostics = useMemo(() => {
    const tips: { tone: "warn" | "ok"; text: string }[] = [];
    if (summaryStats.hiddenAiPct >= 42) {
      tips.push({
        tone: "warn",
        text:
          lang === "zh"
            ? `穿透式 AI 敞口达 ${summaryStats.hiddenAiPct}%：若出现 UBS/巴克莱提示的 AI 退潮（15%–20% 概率），美股、亚洲芯片与部分基建仓位可能同步回撤（模拟 ${summaryStats.worst.returnPct}%）。可考虑将美股科技降至 25% 以下并增配黄金或高质量债。`
            : `Look-through AI exposure is elevated at ${summaryStats.hiddenAiPct}%: if UBS/Barclays' AI Bust (15%–20% odds) hits, equities, Asian chips & infra may draw down together (${summaryStats.worst.returnPct}%). Consider trimming US mega-cap tech below 25% and adding gold/IG bonds.`,
      });
    } else {
      tips.push({
        tone: "ok",
        text:
          lang === "zh"
            ? `穿透式 AI 敞口控制在 ${summaryStats.hiddenAiPct}%，符合 JPMAM BID 避免跨资产重复押注的原则。`
            : `Look-through AI exposure is controlled at ${summaryStats.hiddenAiPct}% — consistent with JPMAM BID's rule against cross-asset overlap.`,
      });
    }

    const inflationShield =
      (normalizedWeights.realInfraEnergy + normalizedWeights.goldHedge) * 100;
    if (inflationShield < 12) {
      tips.push({
        tone: "warn",
        text:
          lang === "zh"
            ? `通胀与财政缓冲偏薄（能源基建 + 黄金合计 ${Math.round(
                inflationShield
              )}%）：若油价持续停留在 $90–$120 或长端收益率重置，传统股债容易同步承压，建议提高至 15%–25%。`
            : `Thin inflation & fiscal shield (Energy/Infra + Gold = ${Math.round(
                inflationShield
              )}%): vulnerable if oil stays at $90–$120 or yields reset higher. Consider lifting hard-asset hedges to 15%–25%.`,
      });
    } else {
      tips.push({
        tone: "ok",
        text:
          lang === "zh"
            ? `实物对冲较为充分（能源基建 + 黄金合计 ${Math.round(
                inflationShield
              )}%），有助于缓冲油价波动与高财政赤字压力。`
            : `Balanced real-asset shield (Energy/Infra + Gold = ${Math.round(
                inflationShield
              )}%), helping cushion oil spikes and elevated fiscal deficits.`,
      });
    }

    if (normalizedWeights.hedgePrivate * 100 < 5) {
      tips.push({
        tone: "warn",
        text:
          lang === "zh"
            ? "当前未配置低相关性另类资产（对冲基金 / PE 二级市场），在高离散度环境下缺少独立的波动缓冲器。"
            : "No low-beta alternatives (Hedge Funds / PE Secondaries) allocated, leaving the portfolio without a key dispersion stabilizer.",
      });
    }
    return tips;
  }, [summaryStats, normalizedWeights, lang]);

  const handlePresetClick = (presetId: string) => {
    const found = PORTFOLIO_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setActivePresetId(presetId);
      setWeights({ ...found.weights });
    }
  };

  const handleSliderChange = (key: WeightKeys, val: number) => {
    setActivePresetId("custom");
    setWeights((prev) => ({ ...prev, [key]: val }));
  };

  const normalizeTo100 = () => {
    if (totalWeight === 0) return;
    const keys = ASSET_SLIDERS.map((s) => s.key);
    const scaled: Partial<WeightsMap> = {};
    let running = 0;
    keys.forEach((k, idx) => {
      if (idx === keys.length - 1) {
        scaled[k] = Math.max(0, 100 - running);
      } else {
        const v = Math.round((weights[k] / totalWeight) * 100);
        scaled[k] = v;
        running += v;
      }
    });
    setWeights(scaled as WeightsMap);
  };

  const handleCopyStressSummary = async () => {
    const isZh = lang === "zh";
    const lines = [
      isZh
        ? `### NEXUS 2027 组合情景压测摘要（${presetLabel}）`
        : `### NEXUS 2027 Portfolio Stress-Test Summary (${presetLabel})`,
      isZh
        ? `- 概率加权期望回报：${summaryStats.weightedReturn >= 0 ? "+" : ""}${summaryStats.weightedReturn}% | 最差尾部回撤：${summaryStats.worst.returnPct}%（${summaryStats.worst.shortName}） | 穿透 AI 敞口：${summaryStats.hiddenAiPct}%`
        : `- Prob.-Weighted Return: ${summaryStats.weightedReturn >= 0 ? "+" : ""}${summaryStats.weightedReturn}% | Worst Tail: ${summaryStats.worst.returnPct}% (${summaryStats.worst.shortName}) | Look-Through AI: ${summaryStats.hiddenAiPct}%`,
      "",
      isZh ? "**资产权重（折算 100%）：**" : "**Effective Weights (100%):**",
      ...ASSET_SLIDERS.map(
        (s) =>
          `- ${isZh ? s.label : s.labelEn}: ${Math.round(
            normalizedWeights[s.key] * 100
          )}%`
      ),
      "",
      isZh ? "**五情景模拟年化回报：**" : "**5-Regime Simulated 12M Returns:**",
      ...scenarioStressResults.map(
        (r) =>
          `- ${r.fullName} (${r.probability}%): ${
            r.returnPct >= 0 ? "+" : ""
          }${r.returnPct}%`
      ),
    ];
    const ok = await copyToClipboard(lines.join("\n"));
    if (ok) {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    }
  };

  // Segmented Look-Through AI Gauge (20 segments covering 0% to 80%, threshold at 42% => segment 11)
  const totalSegments = 20;
  const filledSegments = Math.min(
    totalSegments,
    Math.max(1, Math.round((summaryStats.hiddenAiPct / 80) * totalSegments))
  );

  return (
    <section
      id="simulator"
      className="py-16 lg:py-20 border-t border-ivory-200 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gold-700 dark:text-gold-400 mb-2">
            SCENARIO STRESS TEST
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {t(
              "2027 宏观情景地图与组合压力测试",
              "2027 Macro Regime Map & Portfolio Stress Test"
            )}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
            {t(
              "综合瑞银 4 组定量目标与巴克莱 5 情景概率分布。悬停或点击左侧情景气泡即时查看对应资产目标，并在下方调节资产权重，测试全情景下的预期回报与穿透式 AI 集中度。",
              "Combining UBS's quantitative targets with Barclays' 5-regime probability map. Hover or click any macro regime below, then adjust your weights to evaluate multi-scenario returns and look-through AI concentration."
            )}
          </p>
        </div>

        {/* Part A: Interactive 2D Regime Bubble Map + Selected Scenario Card */}
        <div className="grid lg:grid-cols-12 gap-6 mb-8">
          <div
            className="lg:col-span-5 glass-card hud-specular rounded-2xl p-5 flex flex-col justify-between"
            onMouseLeave={clearHoverTimer}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono text-gold-600 dark:text-gold-400 font-bold">
                  MACRO REGIME PROBABILITIES
                </span>
                {pinnedScenarioId ? (
                  <button
                    onClick={() => setPinnedScenarioId(null)}
                    className="inline-flex items-center gap-1 text-[10px] font-mono text-gold-600 dark:text-gold-400 hover:underline no-print"
                  >
                    <Pin className="w-2.5 h-2.5" />
                    <span>{t("已锁定 · 点击解除", "Pinned · Unpin")}</span>
                  </button>
                ) : (
                  <span className="text-[10px] font-mono text-slate-500">
                    {t("悬停预览 · 点击锁定", "Hover preview · Click pin")}
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
                {t(
                  "2027 增长 × 通胀五情景概率分布",
                  "2027 Growth × Inflation 5-Regime Probability Map"
                )}
              </h3>
            </div>

            <div className="relative w-full aspect-[4/3] rounded-xl bg-ivory-50 dark:bg-[#04070D] border border-ivory-200 dark:border-white/[0.08] overflow-hidden">
              <svg viewBox="0 0 400 300" className="w-full h-full">
                <line
                  x1="205"
                  y1="16"
                  x2="205"
                  y2="275"
                  stroke="rgba(148,163,184,0.28)"
                  strokeDasharray="4 4"
                />
                <line
                  x1="24"
                  y1="150"
                  x2="384"
                  y2="150"
                  stroke="rgba(148,163,184,0.28)"
                  strokeDasharray="4 4"
                />

                <text
                  x="32"
                  y="28"
                  fill="#94A3B8"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {t("↑ 通胀升温 / 滞胀压力", "↑ Higher Inflation / Stagflation")}
                </text>
                <text
                  x="32"
                  y="286"
                  fill="#94A3B8"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {t("← 增长失速", "← Growth Stall")}
                </text>
                <text
                  x="378"
                  y="286"
                  textAnchor="end"
                  fill="#94A3B8"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {t("增长超预期 →", "Upside Growth →")}
                </text>
                <text
                  x="378"
                  y="28"
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {t("气泡面积 ∝ 情景概率", "Bubble size ∝ Probability")}
                </text>

                {SCENARIOS_2027.map((sc) => {
                  const cx = 35 + (sc.mapX / 100) * 330;
                  const cy = 265 - (sc.mapY / 100) * 230;
                  const r =
                    sc.probability >= 45 ? 36 : sc.probability >= 15 ? 23 : 19;
                  const isSel = sc.id === selectedScenario.id;
                  const bubbleLabel =
                    lang === "zh" ? sc.name.split("：")[1] : sc.shortEn;
                  return (
                    <g
                      key={sc.id}
                      onMouseEnter={() => handleScenarioHover(sc.id)}
                      onClick={() => handleScenarioClick(sc.id)}
                      className="cursor-pointer group"
                    >
                      {isSel && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={r + 8}
                          fill="none"
                          stroke={sc.accentHex}
                          strokeWidth="2"
                          strokeDasharray="3 3"
                          opacity="0.85"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill={sc.accentHex}
                        fillOpacity={isSel ? 0.92 : 0.45}
                        stroke={sc.accentHex}
                        strokeWidth={isSel ? 2.5 : 1.5}
                      />
                      <text
                        x={cx}
                        y={cy + 4}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize={sc.probability >= 45 ? "13" : "11"}
                        fontWeight="700"
                        fontFamily="monospace"
                      >
                        {sc.probability}%
                      </text>
                      <text
                        x={cx}
                        y={cy + r + 13}
                        textAnchor="middle"
                        fill={isSel ? sc.accentHex : "#94A3B8"}
                        fontSize="10"
                        fontWeight={isSel ? "700" : "500"}
                      >
                        {bubbleLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5 no-print">
              {SCENARIOS_2027.map((sc) => (
                <button
                  key={sc.id}
                  onMouseEnter={() => handleScenarioHover(sc.id)}
                  onClick={() => handleScenarioClick(sc.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border ${
                    sc.id === selectedScenario.id
                      ? "bg-obsidian-950 text-gold-300 border-gold-500/60 dark:bg-white/15 dark:text-white"
                      : "border-ivory-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-gold-500/40"
                  }`}
                >
                  {lang === "zh" ? sc.name.split("：")[1] : sc.shortEn} (
                  {sc.probability}%)
                </button>
              ))}
            </div>
          </div>

          <div
            key={selectedScenario.id}
            className="lg:col-span-7 glass-card hud-specular rounded-2xl p-6 flex flex-col justify-between gap-5 animate-panel-swap"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: selectedScenario.accentHex }}
                  />
                  <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                    {lang === "zh"
                      ? selectedScenario.name
                      : selectedScenario.enName}
                  </h3>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-ivory-100 dark:bg-white/[0.06] text-slate-700 dark:text-gold-300 border border-ivory-200 dark:border-gold-500/30">
                  {t("概率", "Odds")} {selectedScenario.probability}% ·{" "}
                  {lang === "zh"
                    ? selectedScenario.sourceAnchor
                    : selectedScenario.sourceAnchorEn}
                </span>
              </div>

              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {lang === "zh"
                  ? selectedScenario.summary
                  : selectedScenario.summaryEn}
              </p>

              <div className="mt-3 text-xs font-mono text-gold-700 dark:text-gold-300 bg-gold-500/10 border border-gold-500/25 rounded-lg px-3 py-2">
                {t("核心触发条件：", "Trigger Catalyst: ")}
                {lang === "zh"
                  ? selectedScenario.catalyst
                  : selectedScenario.catalystEn}
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    k: t("S&P 500 目标", "S&P 500 Target"),
                    v: selectedScenario.targets.sp500,
                  },
                  {
                    k: t("10Y 美债收益率", "US 10Y Yield"),
                    v: selectedScenario.targets.us10y,
                  },
                  {
                    k: t("美联储政策利率", "Fed Policy Rate"),
                    v: selectedScenario.targets.fedRate,
                  },
                  {
                    k: t("布伦特原油", "Brent Crude"),
                    v:
                      lang === "zh"
                        ? selectedScenario.targets.brent
                        : selectedScenario.targets.brentEn,
                  },
                  {
                    k: t("现货黄金", "Spot Gold"),
                    v: selectedScenario.targets.gold,
                  },
                  {
                    k: t("全球 GDP 增速", "Global GDP"),
                    v: selectedScenario.targets.worldGdp,
                  },
                ].map((m) => (
                  <div
                    key={m.k}
                    className="rounded-xl p-3 bg-ivory-50 dark:bg-white/[0.03] border border-ivory-200/80 dark:border-white/[0.06]"
                  >
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      {m.k}
                    </div>
                    <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-white tabular-nums">
                      {m.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-ivory-200 dark:border-white/[0.08]">
              <div>
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1.5">
                  {t("该情景适配配置", "Constructive Positioning")}
                </div>
                <ul className="space-y-1">
                  {(lang === "zh"
                    ? selectedScenario.playbook
                    : selectedScenario.playbookEn
                  ).map((p, i) => (
                    <li
                      key={i}
                      className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      • {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs font-bold text-rose-600 dark:text-rose-400 mb-1.5">
                  {t("该情景承压资产", "Vulnerable Exposures")}
                </div>
                <ul className="space-y-1">
                  {(lang === "zh"
                    ? selectedScenario.avoid
                    : selectedScenario.avoidEn
                  ).map((a, i) => (
                    <li
                      key={i}
                      className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      × {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Interactive Portfolio Builder & Multi-Scenario Stress Tester */}
        <div className="glass-card hud-specular rounded-2xl p-6 border border-gold-500/30">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-ivory-200 dark:border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 text-gold-600 dark:text-gold-400 text-xs font-mono font-bold">
                <Sliders className="w-4 h-4" />
                <span>
                  {t(
                    "PORTFOLIO STRESS-TESTER · 组合压力测试",
                    "PORTFOLIO STRESS-TESTER · MULTI-REGIME ENGINE"
                  )}
                </span>
              </div>
              <h3 className="mt-1 font-serif text-2xl font-bold text-slate-900 dark:text-white">
                {t(
                  "调整资产比例，测算五种宏观情景下的组合表现",
                  "Adjust Your Weights to Test Portfolio Resilience Across All 5 Regimes"
                )}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                onClick={handleCopyStressSummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-ivory-100 dark:bg-white/[0.05] border border-ivory-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-gold-500/50 transition-colors"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{t("已复制摘要", "Copied")}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                    <span>{t("复制压测摘要", "Copy Summary")}</span>
                  </>
                )}
              </button>
              {onOpenDelivery && (
                <button
                  onClick={onOpenDelivery}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-obsidian-950 text-gold-300 dark:bg-gold-500 dark:text-obsidian-950 hover:opacity-90 transition-opacity"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t("导出压测简报", "Export Brief")}</span>
                </button>
              )}
            </div>
          </div>

          {/* Preset Profiles Strip */}
          <div className="mt-4 flex flex-wrap items-center gap-2 no-print">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mr-1">
              {t("参考模板：", "Presets:")}
            </span>
            {PORTFOLIO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handlePresetClick(preset.id)}
                title={lang === "zh" ? preset.desc : preset.descEn}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  activePresetId === preset.id
                    ? "bg-obsidian-950 text-gold-300 border-gold-500 dark:bg-gold-500 dark:text-obsidian-950"
                    : "bg-ivory-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border-transparent hover:border-gold-500/40"
                }`}
              >
                {lang === "zh" ? preset.name : preset.nameEn}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-8 mt-6">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {t("六大资产权重配置", "Six Asset-Class Weights")}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono font-bold ${
                      totalWeight === 100
                        ? "text-emerald-500"
                        : "text-amber-500"
                    }`}
                  >
                    {t("当前合计：", "Total: ")}
                    {totalWeight}%
                  </span>
                  {totalWeight !== 100 && (
                    <button
                      onClick={normalizeTo100}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-gold-500/20 text-gold-700 dark:text-gold-300 text-[11px] font-medium hover:bg-gold-500/30"
                    >
                      <RotateCcw className="w-3 h-3" />
                      {t("配平至 100%", "Normalize 100%")}
                    </button>
                  )}
                </div>
              </div>

              {ASSET_SLIDERS.map((asset) => {
                const rawVal = weights[asset.key];
                const effPct = Math.round(normalizedWeights[asset.key] * 100);
                return (
                  <div key={asset.key} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: asset.color }}
                        />
                        <span className="font-medium text-slate-800 dark:text-slate-100">
                          {lang === "zh" ? asset.label : asset.labelEn}
                        </span>
                      </div>
                      <span className="font-mono font-bold text-slate-900 dark:text-gold-300 tabular-nums">
                        {rawVal}%{" "}
                        {totalWeight !== 100 && (
                          <span className="text-[10px] text-slate-400">
                            ({t("折算", "eff.")} {effPct}%)
                          </span>
                        )}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={80}
                      step={2}
                      value={rawVal}
                      onChange={(e) =>
                        handleSliderChange(asset.key, Number(e.target.value))
                      }
                      className="w-full compass-slider bg-slate-200 dark:bg-obsidian-700"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span>{lang === "zh" ? asset.hint : asset.hintEn}</span>
                      <span className="font-mono">
                        {t("穿透 AI 关联度", "AI Beta")}{" "}
                        {Math.round(asset.aiExposureFactor * 100)}%
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Segmented Look-Through AI Concentration Telemetry Gauge */}
              <div className="pt-3 mt-2 border-t border-ivory-200 dark:border-white/[0.08]">
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-gold-500" />
                    <span>
                      {t("穿透 AI 集中度仪表", "LOOK-THROUGH AI METER")}
                    </span>
                  </span>
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      summaryStats.hiddenAiPct >= 42
                        ? "text-rose-500"
                        : "text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    {summaryStats.hiddenAiPct}% / 42%{" "}
                    {t("警戒线", "LIMIT")}
                  </span>
                </div>
                <div
                  className="grid gap-1"
                  style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}
                >
                  {Array.from({ length: totalSegments }).map((_, idx) => {
                    const isFilled = idx < filledSegments;
                    const isOverThreshold = idx >= 10;
                    const cls = !isFilled
                      ? "bg-ivory-200 dark:bg-white/[0.06]"
                      : isOverThreshold
                      ? "bg-rose-500"
                      : idx >= 7
                      ? "bg-amber-400"
                      : "bg-cyan-400";
                    return (
                      <div
                        key={idx}
                        className={`h-2 rounded-[2px] transition-colors ${cls}`}
                      />
                    );
                  })}
                </div>
                <div className="mt-1.5 flex justify-between text-[9px] font-mono text-slate-400 tabular-nums">
                  <span>0%</span>
                  <span>20%</span>
                  <span className="text-amber-500 font-semibold">
                    42% {t("集中度警戒", "THRESHOLD")}
                  </span>
                  <span>80%</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl p-3.5 bg-ivory-50 dark:bg-white/[0.03] border border-ivory-200 dark:border-white/[0.06]">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {t("概率加权期望回报", "Prob.-Weighted Return")}
                  </div>
                  <div
                    className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                      summaryStats.weightedReturn >= 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-500"
                    }`}
                  >
                    {summaryStats.weightedReturn >= 0 ? "+" : ""}
                    {summaryStats.weightedReturn}%
                  </div>
                </div>

                <div className="rounded-xl p-3.5 bg-ivory-50 dark:bg-white/[0.03] border border-ivory-200 dark:border-white/[0.06]">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {t("当前所选情景回报", "Active Regime Return")}
                  </div>
                  <div
                    className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                      summaryStats.selectedReturn >= 0
                        ? "text-cyan-600 dark:text-cyan-400"
                        : "text-rose-500"
                    }`}
                  >
                    {summaryStats.selectedReturn >= 0 ? "+" : ""}
                    {summaryStats.selectedReturn}%
                  </div>
                </div>

                <div className="rounded-xl p-3.5 bg-ivory-50 dark:bg-white/[0.03] border border-ivory-200 dark:border-white/[0.06]">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {t("最差尾部情景回撤", "Worst Tail Drawdown")}
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold text-rose-500 tabular-nums">
                    {summaryStats.worst.returnPct}%
                  </div>
                  <div className="text-[9px] text-slate-500 truncate">
                    {summaryStats.worst.shortName}
                  </div>
                </div>

                <div
                  className={`rounded-xl p-3.5 border ${
                    summaryStats.hiddenAiPct >= 42
                      ? "bg-rose-500/10 border-rose-500/35"
                      : "bg-emerald-500/10 border-emerald-500/30"
                  }`}
                >
                  <div className="text-[10px] text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <Target className="w-3 h-3" />
                    <span>{t("穿透 AI 敞口", "Look-Through AI")}</span>
                  </div>
                  <div
                    className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                      summaryStats.hiddenAiPct >= 42
                        ? "text-rose-500"
                        : "text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    {summaryStats.hiddenAiPct}%
                  </div>
                  <div className="text-[9px] text-slate-500">
                    {summaryStats.hiddenAiPct >= 42
                      ? t("集中度偏高", "High Overlap")
                      : t("分散较均衡", "Balanced")}
                  </div>
                </div>
              </div>

              <div className="rounded-xl p-4 bg-ivory-50 dark:bg-[#04070D]/90 border border-ivory-200 dark:border-white/[0.06]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {t(
                      "当前组合在 2027 五种情景下的模拟年化回报 (%)",
                      "Simulated 12M Total Return Across All 5 Macro Regimes (%)"
                    )}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {t(
                      "参考 UBS/Barclays/PGIM 情景弹性估算",
                      "Calibrated to UBS/Barclays/PGIM regime elasticities"
                    )}
                  </span>
                </div>
                <div className="h-[195px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={scenarioStressResults}
                      margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(148,163,184,0.16)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="shortName"
                        tick={{ fontSize: 11, fill: "#94A3B8" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: "#94A3B8" }}
                        axisLine={false}
                        tickLine={false}
                        unit="%"
                      />
                      <ReferenceLine y={0} stroke="rgba(148,163,184,0.45)" />
                      <Tooltip
                        formatter={(val: number) => [
                          `${val > 0 ? "+" : ""}${val}%`,
                          t("模拟回报", "Est. Return"),
                        ]}
                        contentStyle={{
                          backgroundColor: "#04070D",
                          borderColor: "rgba(212,175,55,0.4)",
                          borderRadius: "10px",
                          fontSize: "12px",
                          color: "#F8FAFC",
                        }}
                      />
                      <Bar
                        dataKey="returnPct"
                        radius={[5, 5, 5, 5]}
                        barSize={38}
                      >
                        {scenarioStressResults.map((entry) => (
                          <Cell
                            key={entry.id}
                            fill={
                              entry.returnPct >= 0 ? entry.accentHex : "#F43F5E"
                            }
                            fillOpacity={
                              entry.id === selectedScenario.id ? 1 : 0.65
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-gold-600 dark:text-gold-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t("组合风险诊断", "Portfolio Risk Diagnostics")}</span>
                </div>
                {liveDiagnostics.map((d, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl px-3.5 py-2.5 text-xs flex items-start gap-2.5 border ${
                      d.tone === "warn"
                        ? "bg-amber-500/10 border-amber-500/25 text-slate-800 dark:text-amber-100"
                        : "bg-emerald-500/10 border-emerald-500/25 text-slate-800 dark:text-emerald-100"
                    }`}
                  >
                    {d.tone === "warn" ? (
                      <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    )}
                    <span className="leading-relaxed">{d.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
