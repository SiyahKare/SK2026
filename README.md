# SiyahKare — siyahkare.com

Source of [siyahkare.com](https://siyahkare.com), the SiyahKare showcase site. It lists what we build and links to each project's repository or demo.

The same product list is shown on [github.com/SiyahKare](https://github.com/SiyahKare) and [github.com/onurmutlu](https://github.com/onurmutlu). When a project changes, update all three.

## Products

| Product | What it does | Status | Link |
| --- | --- | --- | --- |
| ModelForge | Custom model adaptation and training pilots | Building / enquiries | [details](https://siyahkare.com/#/products/modelforge) |
| Dataset Studio | JSONL format validator and data tooling roadmap | Building / browser demo | [details](https://siyahkare.com/#/products/dataset-studio) |
| EvalLab | Model evaluation and regression testing | Building | [details](https://siyahkare.com/#/products/evallab) |
| Private AI | Private AI installation pilots | Building / enquiries | [details](https://siyahkare.com/#/products/private-ai) |
| AI Gateway | Managed model API roadmap | Building | [details](https://siyahkare.com/#/products/ai-gateway) |
| NovaDEV AI Engineering | AI model adaptation education roadmap | Building | [details](https://siyahkare.com/#/products/ai-academy) |
| SoruPilot | AI assistant that answers customer questions for Trendyol sellers | Building | [site](https://sorupilot.siyahkare.com) · [repo](https://github.com/onurmutlu/sorupilot) |
| Stars Mini App Kit | Telegram Mini App shop that takes payment in Telegram Stars | Building | [site](https://stars.siyahkare.com) · [repo](https://github.com/onurmutlu/stars) |
| Mabeyn | AI assistant for Telegram Business accounts | Building | [site](https://mabeyn.siyahkare.com) · [repo](https://github.com/onurmutlu/mabeyn) |
| Окошко | AI front desk for small businesses in Russia | Live | [demo](https://okoshko.siyahkare.com) · [repo](https://github.com/SiyahKare/okoshko) |
| YahyaKaptanUsta | Site for finding tradespeople and booking moving help | Building | [site](https://yahyakaptanusta.siyahkare.com) · [repo](https://github.com/SiyahKare/yahyakaptanusta) |

| NASİP Business | QR menus, pickup orders and CRM roadmap | Building | Internal product detail |
| Stars Commerce Cloud | Multi-tenant Stars payment infrastructure | Building | [repo](https://github.com/onurmutlu/stars) |
| NovaDEV Academy | Production backend engineering curriculum | Building | Internal product detail |

| SOLRADAR AI | Solana devnet research | Building | [repo](https://github.com/onurmutlu/solradar) |
| LeviBot | ML market data and signal research | Building | [repo](https://github.com/SiyahKare/levibot) |
| SeferVerse 1789 | NFT and smart contract research | Building | [repo](https://github.com/SiyahKare/seferverse-1789) |

## From the lab

- **Markets:** [LeviBot](https://levibot.siyahkare.com), [LeviBet](https://levibet.siyahkare.com), [SamiAbi](https://samiabi.siyahkare.com), SOLRADAR (devnet)
- **Web3 and games:** [PokerVerse](https://pokerverse.siyahkare.com), [SeferVerse 1789](https://seferverse1789.siyahkare.com)
- **Business tools:** [YayınEvi](https://yayinevi.siyahkare.com), [NotebookPro](https://notebookpro.siyahkare.com), [Industrial Automation MVP](https://otomasyon.siyahkare.com)
- **AI systems:** [ECHO.OS](https://echo.siyahkare.com)

## Editing the list

Products and lab projects live in `constants.tsx` (`PRODUCTS` and `LAB_GROUPS`), with text in Turkish, English and Russian. The Home, Products and product detail pages read from there.

## Run locally

Requires Node.js.

```bash
npm install
npm run dev     # http://localhost:3000
npm run seo:test # static HTML, metadata, crawl/link and sitemap checks
npm run build   # production build and static service pages in dist/
npm run preview # locally inspect production service URLs
```

## SEO / GEO services

Service page content is in `content/seo-services.json` (TR/EN). The build emits genuine HTML at `/services/<slug>/` and `/en/services/<slug>/`, plus `/sitemap.xml`. Product pages are generated from the existing PRODUCTS catalog for TR/EN/RU under /products/<slug>/, /en/products/<slug>/ and /ru/products/<slug>/. No JavaScript is required for these service/product pages. Existing interactive product details remain linked. Home and footer link to the same URLs. For local page inspection, build then use preview. See [search readiness and verification](docs/search-readiness.md) for the release procedure.

## Deploy

Pushes to `main` deploy through Vercel and Cloudflare Workers Builds. Every pull request gets a preview link.

## Contact links

Social and contact links live in `content/contact.ts`; the footer, About, Contact and Privacy pages read from there.

