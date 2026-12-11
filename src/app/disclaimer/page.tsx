import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "免责声明与版权说明 · Nexus2027",
  alternates: { canonical: "/disclaimer/" },
  openGraph: { title: "免责声明与版权说明 · Nexus2027", url: "https://nexus2027.ephemrix.com/disclaimer/" },
};

export default function Disclaimer() {
  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-16 text-slate-800 dark:text-slate-200 space-y-7 leading-relaxed">
      <a href="/" className="text-gold-600 dark:text-gold-400">← Nexus2027</a>
      <h1 className="text-3xl font-bold">免责声明与版权说明</h1>
      <p>Nexus2027 由<a href="https://ephemrix.com" className="underline">历象 Ephemrix</a>出品，是公开机构研究的整理与可视化项目，仅供研究、学习与信息交流，不构成证券推荐、投资建议、交易邀约或收益承诺，也未考虑任何个人的财务状况、投资目标与风险承受能力。</p>
      <p>机构预测、项目观点、资产配置示例和情景压测均具有假设与局限，不代表实际结果或未来表现。本站不提供实时行情。数据与摘要沿用源项目整理，尚未逐项独立核验，可能存在遗漏、错误、翻译偏差或过时信息。请以机构正式发布的原文及最新资料为准；整理观点不等同于机构原文或立场。</p>
      <p>使用者应独立判断并承担决策风险，必要时咨询有资质的专业人士。在适用法律允许的范围内，本项目按现状提供，不保证内容的完整性、准确性、及时性或适用性；本说明不排除法律不得排除的责任。</p>
      <p>机构名称及商标归其权利人所有，出现于本站仅为标识来源，不表示合作、授权、认可或背书。第三方报告、原文及图表的版权归原权利人所有，本仓库不重新分发其完整 PDF、网页或提取全文。外部链接由第三方管理，其可用性和内容可能变化。</p>
      <p>MIT 许可证适用于本项目原创代码与原创内容，不包含第三方材料、第三方商标及历象 Ephemrix 品牌标识。历象标识来源于官网，用于标识项目出品方，未另行授予商标许可。若发现事实错误或权利问题，请通过 <a href="https://github.com/whitesmell/nexus2027/issues" className="underline">GitHub Issues</a>提交原文链接、具体位置及更正依据；请勿公开个人敏感信息。</p>
      <h2 className="text-xl font-bold" lang="en">English summary</h2>
      <p lang="en">For research and education only, not investment advice, an offer, or a promise of returns. Forecasts and simulated scenarios may not occur. Summaries inherited from the source project have not been independently verified and may be inaccurate or outdated; consult original publications. Institutional names do not imply affiliation or endorsement. Third-party reports and trademarks remain with their owners. MIT covers original project code and content, excluding third-party material and Ephemrix branding. The project is provided as is, to the extent permitted by applicable law.</p>
    </main>
  );
}
