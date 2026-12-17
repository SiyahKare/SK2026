# Search readiness: release and verification checklist

## Scope

The corporate site keeps its existing React design and hash routes. Service pages are independently generated HTML, not SPA fallback routes. Turkish and English pages have self-canonical URLs, reciprocal hreflang, descriptive metadata, real internal links and Service structured data. The sitemap excludes hash-only views. The root offers visible HTML before JavaScript loads. Canonical host is www.siyahkare.com; confirm HTTP redirects on release. Public crawler access includes OAI-SearchBot and PerplexityBot. No separate training-crawler policy was introduced.

## Before publishing

- [ ] Run npm ci, npm run seo:test, npm run lint and npm run build.
- [ ] Inspect production preview on both desktop and mobile. Ensure slash URLs are served as distinct HTML, not an SPA fallback.
- [ ] Confirm all sitemap paths, canonical host and hreflang pairs return HTTP 200 after deployment, robots.txt and sitemap.xml return correct content types, and http/non-www redirects converge to HTTPS www.
- [ ] Confirm the hosting/CDN does not block permitted search crawlers. Check platform logs rather than treating a user-agent spoof as actual crawler verification.
- [ ] Confirm the $79 USD pilot offer and contact path; other implementation prices depend on scope. Do not claim visibility uplift before measurement.

## Search accounts — manual approval and ownership required

- Google: verify site ownership in [Search Console](https://search.google.com/search-console), submit sitemap and inspect important service URLs. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).
- Bing: verify in [Bing Webmaster Tools](https://www.bing.com/webmasters/), submit sitemap and consider [IndexNow](https://www.indexnow.org/documentation) for changed URLs after verified key setup. IndexNow is notification, not ranking.
- OpenAI: review [crawler documentation](https://platform.openai.com/docs/bots). Search access and training access are distinct; test actual crawler access after release.
- Perplexity: review [bot documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). For CDN allowlisting, use published official ranges and verify bot identity.
- Do not promise universal AI platform registration, automatic inclusion, rankings or citations. Submission and crawl permissions do not guarantee indexing.
- No keys, verification tokens or customer audit responses belong in the repository.

## Before/after evidence

1. Preserve the existing AnswerRank audit, query set, language, region, provider/model, reference dates, source URLs, completed-query count and cost records privately.
2. After a separately approved deployment, verify published URLs and index status and save actual observations (not estimates). Record the release commit and date.
3. When a new paid-test budget is explicitly approved, repeat the same query set under comparable conditions. Track completed vs incomplete queries, brand mentions, cited domain, distinct source URLs and measured/estimated provider costs separately. Do not add an invented result for an incomplete run.
4. Report absolute counts and percentage-point change; small sample sizes and variable AI answers do not establish causal lift. Compare additional runs only within approved budgets.
