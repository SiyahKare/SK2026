import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { products, productLocales, productRoute, renderProduct } from './product-seo.mjs';

const base = 'https://www.siyahkare.com';
export const services = JSON.parse(await readFile(new URL('../content/seo-services.json', import.meta.url), 'utf8'));
export const locales = ['tr', 'en'];
export const route = (slug, lang) => (lang === 'en' ? '/en' : '') + '/services/' + slug + '/';
const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
const strings = {
  tr: {home:'Ana sayfa', products:'Ürünler', contact:'İletişim', privacy:'Gizlilik', who:'Kimler için?', scope:'Pilot kapsamı', process:'Nasıl çalışıyoruz?', limits:'Sınırlar ve fiyatlandırma', more:'Diğer hizmetler', intro:'SiyahKare hizmetleri'},
  en: {home:'Home', products:'Products', contact:'Contact', privacy:'Privacy', who:'Who is it for?', scope:'Pilot scope', process:'How we work', limits:'Scope and pricing', more:'Other services', intro:'SiyahKare services'},
};
export function renderService(service, lang) {
  const d = service[lang], s = strings[lang], url = base + route(service.slug, lang);
  const alternate = lang === 'tr' ? 'en' : 'tr';
  const name = d.title + ' | SiyahKare';
  const serviceSchema = {'@context':'https://schema.org','@type':'Service',name:d.title,description:d.description,url,provider:{'@type':'Organization',name:'SiyahKare',url:base+'/'}};
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(name)}</title>
<meta name="description" content="${escape(d.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="tr" href="${base + route(service.slug,'tr')}">
<link rel="alternate" hreflang="en" href="${base + route(service.slug,'en')}">
<link rel="alternate" hreflang="x-default" href="${base + route(service.slug,'tr')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SiyahKare">
<meta property="og:title" content="${escape(name)}">
<meta property="og:description" content="${escape(d.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/seo-services.css">
<script type="application/ld+json">${json(serviceSchema)}</script>
</head>
<body class="sk-static">
<a class="sk-skip" href="#content">${lang==='tr'?'İçeriğe geç':'Skip to content'}</a>
<header class="sk-header"><a class="sk-brand" href="/">Siyah<span>Kare</span></a><nav aria-label="${lang==='tr'?'Ana menü':'Main navigation'}"><a href="/">${s.home}</a><a href="/#/products">${s.products}</a><a href="/#/contact">${s.contact}</a><a href="${route(service.slug,alternate)}" lang="${alternate}" hreflang="${alternate}">${alternate==='en'?'English':'Türkçe'}</a></nav></header>
<main id="content" class="sk-main">
<p class="sk-eyebrow">${s.intro}</p>
<h1>${escape(d.title)}</h1>
<p class="sk-lead">${escape(d.description)}</p>
<a class="sk-cta" href="/#/contact">${escape(d.cta)} →</a>
<section><h2>${s.who}</h2><p>${escape(d.audience)}</p></section>
<section><h2>${s.scope}</h2><ul>${d.deliverables.map(x=>'<li>'+escape(x)+'</li>').join('')}</ul></section>
<section><h2>${s.process}</h2><p>${escape(d.process)}</p></section>
<section><h2>${s.limits}</h2><p>${escape(d.limit)}</p></section>
<section><h2>${s.more}</h2><div class="sk-grid">${services.filter(x=>x.slug!==service.slug).map(x=>`<a href="${route(x.slug,lang)}"><strong>${escape(x[lang].title)}</strong><span>${escape(x[lang].description)}</span></a>`).join('')}</div></section>
</main>
<footer class="sk-footer"><a href="/">SiyahKare</a><a href="/#/privacy">${s.privacy}</a><a href="/#/contact">${s.contact}</a></footer>
</body>
</html>
`;
}
export function renderSitemap() {
  const urls = [base+'/', ...services.flatMap(service=>locales.map(lang=>base+route(service.slug,lang))), ...products.flatMap(p=>productLocales.map(lang=>base+productRoute(p.slug,lang)))];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+escape(url)+'</loc></url>').join('\n')+'\n</urlset>\n';
}
export async function generate(out) {
  await mkdir(out,{recursive:true});
  for (const service of services) for (const lang of locales) {
    const dir = join(out, route(service.slug,lang).slice(1));
    await mkdir(dir,{recursive:true});
    await writeFile(join(dir,'index.html'),renderService(service,lang),'utf8');
  }
  for (const product of products) for (const lang of productLocales) {
    const dir = join(out, productRoute(product.slug,lang).slice(1));
    await mkdir(dir,{recursive:true});
    await writeFile(join(dir,'index.html'),renderProduct(product,lang),'utf8');
  }
  await writeFile(join(out,'sitemap.xml'),renderSitemap(),'utf8');
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await generate(process.argv[2] || 'dist');
  console.log('Generated '+(services.length*locales.length)+' static service pages, '+(products.length*productLocales.length)+' product pages and sitemap.');
}
