<p align="center">
  <a href="https://ephemrix.com"><img src="public/brand/ephemrix.svg" width="80" height="80" alt="历象 Ephemrix"></a>
</p>
<h1 align="center">Nexus2027</h1>
<p align="center">读懂全球机构共识与分歧，探索 2027 年资产配置情景。</p>
<p align="center">历象出品 · By Ephemrix</p>
<p align="center"><strong>简体中文</strong> · <a href="README.en.md">English</a></p>
<p align="center"><a href="https://nexus2027.ephemrix.com">在线体验</a> · <a href="https://ephemrix.com">历象官网</a> · <a href="https://github.com/whitesmell/nexus2027/issues">问题反馈</a> · <a href="LICENSE">MIT 许可证</a></p>

Nexus2027 是一个开源的中英双语投资展望研究终端。它将 18 份全球机构 2027 年度展望整理为可交互的观点矩阵、专题研究、情景压测与可导出简报，帮助研究者对照不同机构的判断、假设与风险。

应用纯静态运行，无需数据库或 API 密钥；搜索、压测与文件导出均在浏览器内完成。正式站点部署于 Cloudflare Pages，推送 `main` 后自动构建发布。

> 仅供研究与学习，不构成投资建议。研究数据与摘要沿用源项目，尚未逐项独立核验；本站不提供实时行情，请以机构正式原文为准。

## 可以用它做什么

| 研究任务 | 功能 |
| --- | --- |
| 快速理解核心判断 | 宏观驱动、AI 周期与中国市场专题 |
| 比较机构共识与分歧 | 18 份展望的八大资产立场矩阵、筛选与论据预览 |
| 探索组合在不同情景下的表现 | 配置模板、自定义资产权重与五情景压力测试 |
| 梳理后续观察重点 | 风险指标、触发阈值与研究跟踪清单 |
| 整理和分享研究笔记 | 机构简报、Markdown / CSV 导出、打印 / 另存 PDF |

支持中英切换、明暗主题、移动端导航，以及全局命令检索（`⌘K` / `Ctrl+K`）。第三方原始报告通过机构官网链接访问，仓库不分发报告全文。

## 本地运行

需要 **Node.js 22 LTS** 与 npm，版本参考 `.nvmrc`。

```sh
git clone https://github.com/whitesmell/nexus2027.git
cd nexus2027
npm ci
npm run dev
```

打开 [localhost:3027](http://localhost:3027)。无需配置环境变量。

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run typecheck` | TypeScript 类型检查 |
| `npm run build` | 将生产静态站点导出到 `out/` |
| `npm run preview` | 在本机预览静态构建产物 |
| `npm start` | 与 `npm run preview` 相同 |

技术栈：Next.js、React、TypeScript、Tailwind CSS、Recharts、Framer Motion。

## 部署

项目可以部署到支持静态站点的托管平台，当前使用 **Cloudflare Pages 免费资源**：

| 设置 | 值 |
| --- | --- |
| 生产分支 | `main` |
| Node.js | `22` |
| 构建命令 | `npm run build` |
| 输出目录 | `out` |
| 正式域名 | [nexus2027.ephemrix.com](https://nexus2027.ephemrix.com) |

GitHub Actions 负责类型检查和静态构建，Cloudflare Git 集成负责自动部署。不需要服务端、数据库或 Workers Functions。

重新部署、CLI 上传及自定义域名配置见[部署指南](docs/deployment.md)。

## 项目结构与数据维护

```text
src/app/            页面、样式、元数据与免责声明
src/components/     研究模块与交互组件
src/context/        双语上下文
src/data/           机构观点、简报、指标与情景数据
src/lib/            浏览器文件导出
public/brand/       历象品牌资源
public/_headers    Cloudflare 响应头
docs/sources.json   源项目的机构来源目录
```

来源目录与研究摘要继承自源项目，未重新核验数据或链接的当前有效性。更新内容时，请提供机构原文 URL、发布日期、原文位置与更正依据，并同步检查中英文、图表和导出内容。

请勿提交第三方 PDF、抓取网页、提取全文、密钥、用户数据或本机绝对路径。

## 贡献与反馈

欢迎改进交互、翻译、可访问性或研究内容。提交 PR 前请运行类型检查与生产构建，界面改动请同时检查桌面和手机尺寸。

- [贡献指南](CONTRIBUTING.md)
- [问题反馈](https://github.com/whitesmell/nexus2027/issues)
- [安全政策](SECURITY.md)
- [社区行为准则](CODE_OF_CONDUCT.md)

## 免责声明与许可证

研究观点、预测、示例组合与情景压测不代表实际结果，不构成投资建议、证券推荐或收益承诺。资料可能存在错误、遗漏、翻译偏差或过时信息，使用者应独立判断并参考机构正式原文。机构名称仅用于标识来源，不代表合作、认可或背书。

本项目原创代码与原创内容采用 [MIT 许可证](LICENSE)。第三方报告、商标和历象 Ephemrix 品牌标识不属于 MIT 授权范围，相关权利归原权利人所有。

完整说明见 [DISCLAIMER.md](DISCLAIMER.md) 或[在线免责声明](https://nexus2027.ephemrix.com/disclaimer/)。
