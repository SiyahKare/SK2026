# SiyahKare — siyahkare.com

Source of [siyahkare.com](https://siyahkare.com), the SiyahKare showcase site. It lists what we build and links to each project's repository or demo.

The 2027 website catalog is the source of truth; repository profiles can link here. Prototype and research labels do not imply production readiness.

## Products
| Product | What it does | Status | Link |
| --- | --- | --- | --- |
| SiyahKare Growth Engine | Unified workspace for AI-assisted marketing, CRM and sales operations. | prototype | [details](https://siyahkare.com/#/products/growth-engine) |
| AnswerRank AI | Evidence-first auditing for AI search visibility. | prototype | [details](https://siyahkare.com/#/products/answerrank) |
| VibeShield | AI-assisted code security and risk analysis SaaS in development. | prototype | [details](https://siyahkare.com/#/products/vibeshield) |
| ContractDelta | Prototype for contract version comparison and change analysis. | prototype | [details](https://siyahkare.com/#/products/contractdelta) |
| StableRecon | Product prototype for stablecoin and financial-record reconciliation. | prototype | [details](https://siyahkare.com/#/products/stablerecon) |
| AgentLedger | Prototype for auditable AI-agent actions and decision trails. | prototype | [details](https://siyahkare.com/#/products/agentledger) |
| TahsilatAI | AI-assisted receivables and collections workflow research. | concept | [details](https://siyahkare.com/#/products/tahsilatai) |
| DocuMind AI | Product research for enterprise document search, summaries and grounded answers. | concept | [details](https://siyahkare.com/#/products/documind) |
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
| MASA+ | QR menus, pickup orders and CRM roadmap | Building | [repo](https://github.com/onurmutlu/masa) |
| Stars Commerce Cloud | Multi-tenant Stars payment infrastructure | Building | [repo](https://github.com/onurmutlu/stars) |
| NovaDEV Academy | Production backend engineering curriculum | Building | Internal product detail |
| SOLRADAR AI | Solana devnet research | Building | [repo](https://github.com/onurmutlu/solradar) |
| LeviBot | ML market data and signal research | Building | [repo](https://github.com/SiyahKare/levibot) |
| SeferVerse 1789 | NFT and smart contract research | Building | [repo](https://github.com/SiyahKare/seferverse-1789) |

| BotFabrika | Managed Telegram bot platform | Building | [details](https://siyahkare.com/#/products/botfabrika) |
| ECHO.OS | AI workflow system | Building | [details](https://siyahkare.com/#/products/echo-os) |
| SiyahKare Industrial | Industrial analytics MVP | Building | [details](https://siyahkare.com/#/products/industrial-automation) |

## From the lab

- **Markets:** LeviBet, SamiAbi
- **Web3 and games:** PokerVerse
- **Business tools:** YayınEvi, NotebookPro
- **AI systems:** GAVATCore (experimental Telegram infrastructure)

## Editing the list

Products and lab projects live in `constants.tsx` (`PRODUCTS` and `LAB_GROUPS`), with text in Turkish, English and Russian. The Home, Products and product detail pages read from there.

## Run locally

Requires Node.js.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build in dist/
```

## Deploy

Pushes to `main` deploy through Vercel and Cloudflare Workers Builds. Every pull request gets a preview link.

## Contact links

Social and contact links live in `content/contact.ts`; the footer, About, Contact and Privacy pages read from there.
