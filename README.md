# SiyahKare — siyahkare.com

Source of [siyahkare.com](https://siyahkare.com), the SiyahKare showcase site. It lists what we build and links to each project's repository or demo.

The same product list is shown on [github.com/SiyahKare](https://github.com/SiyahKare) and [github.com/onurmutlu](https://github.com/onurmutlu). When a project changes, update all three.

## Products

| Product | What it does | Status | Link |
| --- | --- | --- | --- |
| SoruPilot | AI assistant that answers customer questions for Trendyol sellers | Building | [site](https://sorupilot.siyahkare.com) · [repo](https://github.com/onurmutlu/sorupilot) |
| Stars Mini App Kit | Telegram Mini App shop that takes payment in Telegram Stars | Building | [site](https://stars.siyahkare.com) · [repo](https://github.com/onurmutlu/stars) |
| Vekil | AI assistant for Telegram Business accounts | Building | [site](https://vekil.siyahkare.com) · [repo](https://github.com/onurmutlu/vekil) |
| Окошко | AI front desk for small businesses in Russia | Live | [demo](https://okoshko.siyahkare.com) · [repo](https://github.com/SiyahKare/okoshko) |
| YahyaKaptanUsta | Site for finding tradespeople and booking moving help | Building | [site](https://yahyakaptanusta.siyahkare.com) · [repo](https://github.com/SiyahKare/yahyakaptanusta) |

## From the lab

- **Markets:** LeviBot, LeviBet, SamiAbi, SOLRADAR (devnet)
- **Web3 and games:** PokerVerse, SeferVerse 1789
- **Business tools:** YayınEvi, NotebookPro, Industrial Automation MVP
- **AI systems:** ECHO.OS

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
