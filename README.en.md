<p align="center">
  <a href="https://ephemrix.com"><img src="public/brand/ephemrix.svg" width="80" height="80" alt="Ephemrix"></a>
</p>
<h1 align="center">Nexus2027</h1>
<p align="center">Compare institutional views. Explore portfolio scenarios for 2027.</p>
<p align="center">By Ephemrix · 历象出品</p>
<p align="center"><a href="README.md">简体中文</a> · <strong>English</strong></p>
<p align="center"><a href="https://nexus2027.ephemrix.com">Live demo</a> · <a href="https://ephemrix.com">Ephemrix</a> · <a href="https://github.com/whitesmell/nexus2027/issues">Report an issue</a> · <a href="LICENSE">MIT License</a></p>

Nexus2027 is an open-source research dashboard in Chinese and English. It brings together summaries of 18 institutional outlooks for 2027 through interactive comparisons, thematic research, portfolio stress tests, and exportable memos, helping researchers compare institutions' views, assumptions, and risks.

The application is fully static. No database or API keys are required; search, simulations, and file exports run in your browser. The live site is hosted on Cloudflare Pages and deploys automatically when changes reach `main`.

> For research and education only, not investment advice. Research data and summaries are inherited from the source project and have not been independently verified. This is not a live market data service; consult original institutional publications.

## What you can do

| Research task | Features |
| --- | --- |
| Understand the main views | Macro drivers, the AI investment cycle, and China market research |
| Compare agreement and disagreement | An eight-asset-class stance matrix across 18 outlooks, filters, and supporting arguments |
| Explore portfolio outcomes | Allocation templates, custom asset weights, and five-scenario stress testing |
| Organize follow-up research | Risk indicators, trigger thresholds, and a research watchlist |
| Compile and share research notes | Institutional memos, Markdown / CSV exports, and print / save as PDF |

Includes Chinese / English switching, light / dark themes, mobile navigation, and global command search (`⌘K` / `Ctrl+K`). Original third-party reports are linked to their publishers; full reports are not redistributed in this repository.

## Run locally

Use **Node.js 22 LTS** and npm. See `.nvmrc` for the Node.js version.

```sh
git clone https://github.com/whitesmell/nexus2027.git
cd nexus2027
npm ci
npm run dev
```

Open [localhost:3027](http://localhost:3027). No environment variables are needed.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Run TypeScript checks |
| `npm run build` | Export the production static site to `out/` |
| `npm run preview` | Preview the static build locally |
| `npm start` | Same as `npm run preview` |

Built with Next.js, React, TypeScript, Tailwind CSS, Recharts, and Framer Motion.

## Deploy

The project works with static site hosts. The live site uses **Cloudflare Pages free resources**:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Node.js | `22` |
| Build command | `npm run build` |
| Output directory | `out` |
| Production domain | [nexus2027.ephemrix.com](https://nexus2027.ephemrix.com) |

GitHub Actions runs type checks and static builds. Cloudflare's Git integration handles automatic deployment. No application server, database, or Workers Functions are required.

See the [deployment guide (Chinese)](docs/deployment.md) for redeployment, CLI uploads, and custom domain setup.

## Project structure and research updates

```text
src/app/            Pages, styles, metadata, and disclaimer
src/components/     Research modules and interactive components
src/context/        Language context
src/data/           Institutional views, memos, indicators, and scenarios
src/lib/            Browser file exports
public/brand/       Ephemrix brand assets
public/_headers    Cloudflare response headers
docs/sources.json   Institutional source directory from the source project
```

Source metadata and research summaries are inherited from the source project. Their accuracy and current link availability have not been reverified. Research updates should include the publisher's URL, publication date, relevant passage, and correction rationale. Check Chinese and English text, charts, and exports together.

Do not commit third-party PDFs, scraped pages, extracted full texts, credentials, user data, or local absolute paths.

## Contribute and report issues

Contributions to interactions, translations, accessibility, and research corrections are welcome. Run type checks and a production build before submitting a PR. Check UI changes at desktop and mobile sizes.

- [Contributing guide (Chinese)](CONTRIBUTING.md)
- [Issue tracker](https://github.com/whitesmell/nexus2027/issues)
- [Security policy (Chinese)](SECURITY.md)
- [Code of conduct (Chinese)](CODE_OF_CONDUCT.md)

## Disclaimer and license

Research views, forecasts, sample allocations, and simulated scenarios are not actual outcomes, investment advice, securities recommendations, or promises of returns. Information may contain errors, omissions, translation differences, or outdated material. Make independent decisions and consult original publications. Institutional names identify sources and do not imply affiliation, approval, or endorsement.

Original project code and content are licensed under the [MIT License](LICENSE). Third-party reports, trademarks, and Ephemrix branding are excluded from that license and remain with their rights holders.

See [DISCLAIMER.md](DISCLAIMER.md) or the [online disclaimer](https://nexus2027.ephemrix.com/disclaimer/) for the full notice and an English summary.
