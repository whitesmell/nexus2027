<p align="center"><img src="public/brand/ephemrix.svg" width="72" alt="历象 Ephemrix"></p>
<h1 align="center">Nexus2027</h1>
<p align="center">全球机构年度展望 · 中英双语研究终端<br>历象出品 · By Ephemrix</p>
<p align="center"><a href="https://nexus2027.ephemrix.com">在线体验</a> · <a href="https://ephemrix.com">历象官网</a> · <a href="https://github.com/whitesmell/nexus2027/issues">反馈问题</a> · <a href="LICENSE">MIT</a></p>

Nexus2027 将 18 份全球机构 2027 年度展望整理为可交互的研究界面，覆盖宏观驱动、AI 周期、中国市场、机构立场、配置策略、情景压测与研究简报。基于 Next.js、React、TypeScript、Tailwind CSS、Recharts 和 Framer Motion，纯静态运行，无需数据库或 API 密钥。

站点已通过 Cloudflare Pages 免费资源部署，推送 `main` 分支后自动构建发布。本项目的数据和摘要沿用源项目，尚未逐项独立核验；这不是实时行情服务。

## 功能

- 中英双语、明暗主题、移动端导航。
- 机构观点矩阵、专题研究、风险观察指标。
- 可调整权重的组合情景压测。
- 全局命令面板（⌘K / Ctrl+K）、简报阅读与检索。
- Markdown、CSV 导出与打印 / 另存 PDF，全程在浏览器内完成。
- 机构官方来源链接，仓库不分发第三方报告全文。

## 本地运行

使用 Node.js 22 LTS（见 `.nvmrc`）与 npm：

```sh
npm ci
npm run dev
```

打开 http://localhost:3027。

```sh
npm run typecheck
npm run build
npm run preview
```

`npm run build` 导出静态站点到 `out/`，`preview` 在 3027 端口预览产物。`npm start` 同样用于静态预览。项目没有服务端 API，也不需要环境变量。

## Cloudflare 免费部署

推荐 Cloudflare Pages，构建命令 `npm run build`，输出目录 `out`，Node.js 版本 `22`。然后在 Pages 项目中绑定 `nexus2027.ephemrix.com`。

完整步骤、免费额度、CLI 方式和 DNS 注意事项见 [部署指南](docs/deployment.md)。GitHub Actions 会执行类型检查、静态构建并上传构建产物；Cloudflare Git 集成负责部署。

## 目录与数据维护

```text
src/app/            页面、全局样式、元数据与免责声明
src/components/     研究模块与交互界面
src/context/        双语上下文
src/data/           机构观点、简报、指标及情景数据
src/lib/            浏览器导出逻辑
public/brand/       历象官网品牌资源
public/_headers    Cloudflare 响应头
docs/sources.json  源项目的来源目录（保留原记录，未重新验证）
```

新增或更正研究内容时，请提供机构原文 URL、发布日期与更正依据，同时检查中英文表述、图表和导出结果。`docs/sources.json` 中的来源元数据继承自源项目，未重新确认当前链接可用性。不应将第三方 PDF、抓取网页、提取全文、本机绝对路径、密钥或用户数据提交到仓库。

## 免责声明与版权

仅供研究与学习，不构成投资建议、证券推荐或收益承诺。预测、模拟组合与情景压测不代表实际结果；信息可能存在误差、遗漏或过时，请以机构正式原文为准并独立判断。机构名称仅用于标识来源，不表示合作或背书。

原创代码与原创内容采用 [MIT 许可证](LICENSE)。第三方报告、第三方商标与历象 Ephemrix 品牌标识不属于 MIT 授权范围，相关权利归原权利人所有。完整说明见 [DISCLAIMER.md](DISCLAIMER.md) 及网站 `/disclaimer/`。

## 参与贡献

欢迎提交 Issue 与 Pull Request。请阅读 [贡献指南](CONTRIBUTING.md)、[安全政策](SECURITY.md) 和 [行为准则](CODE_OF_CONDUCT.md)。

## English

A bilingual, static institutional outlook research dashboard by [Ephemrix](https://ephemrix.com). Includes consensus comparisons, research memos, scenario stress testing, command search, Markdown/CSV exports, and print layouts. Run `npm ci && npm run dev`; build with `npm run build` and deploy `out/` to Cloudflare Pages. No API keys or database required.

Research and education only, not investment advice. Inherited research data has not been independently verified. Consult original sources. MIT applies to original project code and content; third-party reports, trademarks, and Ephemrix branding are excluded.
