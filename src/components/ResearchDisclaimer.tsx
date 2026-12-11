"use client";

import { useLang } from "@/context/LanguageContext";

export default function ResearchDisclaimer({ className }: { className: string }) {
  const { t } = useLang();
  return <p className={className}>{t(
    "免责声明：仅供研究与学习，不构成投资建议。预测与情景模型不代表实际结果；资料可能存在误差或过时，请以机构原文为准。机构名称不代表合作或背书。原报告版权归原权利人所有。完整说明：https://nexus2027.ephemrix.com/disclaimer/",
    "For research and education only; not investment advice. Forecasts and scenarios are not actual outcomes. Information may be inaccurate or outdated; consult original sources. No institutional affiliation or endorsement. Original reports remain the property of their rights holders. https://nexus2027.ephemrix.com/disclaimer/"
  )}</p>;
}
