# Cloudflare Pages 部署

项目可静态导出，交互、压测和导出均在浏览器内运行，无需 Node.js 服务、数据库、Workers Functions 或付费存储。可以使用 Cloudflare Pages 免费资源。

官方资料：

- [Next.js 静态站点部署](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)
- [Pages 额度](https://developers.cloudflare.com/pages/platform/limits/)
- [自定义域名](https://developers.cloudflare.com/pages/configuration/custom-domains/)

查阅于 2026-12-11：免费版每月 500 次构建、同时 1 次构建、每站最多 20,000 个文件、单文件最大 25 MiB、每项目最多 100 个自定义域名。额度以后可能调整，以官方页面为准。本项目不使用 Functions。

## 当前部署

- 正式站点：https://nexus2027.ephemrix.com
- Pages 地址：https://nexus2027-7oo.pages.dev
- 项目：`nexus2027`，生产分支：`main`，Node.js：`22`。
- 已启用 GitHub 自动部署，Cloudflare 已确认自定义域名活动、SSL 已启用。
- DNS：`CNAME nexus2027 → nexus2027-7oo.pages.dev`。
- 初次上线：2026-12-11；本地与 GitHub CI 的类型检查、静态构建均通过。

## 重新部署：连接 GitHub 自动部署

1. 将项目发布至 `https://github.com/whitesmell/nexus2027`。
2. Cloudflare 控制台 → Workers & Pages → 创建应用 → Pages → 导入 Git 仓库。
3. 选择仓库，生产分支设为实际发布分支（通常为 `main`）。
4. 框架选择 Next.js (Static HTML Export)，构建命令 `npm run build`，输出目录 `out`，环境变量 `NODE_VERSION=22`。
5. 部署成功后检查 Cloudflare 分配的 `*.pages.dev` 地址。
6. 项目 → Custom domains → Set up a custom domain → 输入 `nexus2027.ephemrix.com`。
7. 域名已在同一 Cloudflare 账户管理时，按界面确认创建 DNS 记录。通常为 `CNAME nexus2027 → <实际项目地址>.pages.dev`；不要假定可用的 Pages 地址一定与项目名相同。
8. 等待域名与 TLS 状态 Active，确认首页、Logo、免责声明、研究简报和导出功能。

必须先在 Pages 项目里绑定域名，仅添加 CNAME 可能产生 522。不要修改 `ephemrix.com` 根域名的现有记录。

之后推送生产分支将自动部署，PR 可生成预览部署。本仓库的 CI 只做检查和构建，不需要 Cloudflare 凭据。

## 可选：本地直接上传

直接上传项目与 Git 集成项目的部署模式不同；首次创建前选定方式。推荐优先使用上面的 Git 集成。

```sh
npm ci
npm run typecheck
npm run build
npx wrangler@4 login
npx wrangler@4 pages project create nexus2027 --production-branch main
npx wrangler@4 pages deploy out --project-name nexus2027 --branch main
```

配置见 `wrangler.toml`。登录凭据不提交到 GitHub。CI 如改为 CLI 部署，应通过 GitHub Secrets 设置最小权限的 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`。

## 验证与回滚

```sh
npm run preview
```

在 http://localhost:3027 检查构建产物。若线上出现问题，可在 Pages 控制台将之前的生产部署回滚为当前部署。`out` 是生成目录，不需提交。
