import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../constants.tsx',import.meta.url),'utf8');
const compiled = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const { PRODUCTS } = await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
export const products=PRODUCTS;
export const productLocales=['tr','en','ru'];
export const productRoute=(slug,lang)=>(lang==='tr'?'':'/'+lang)+'/products/'+slug+'/';
const base='https://www.siyahkare.com';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label={
 tr:{home:'Ana sayfa',all:'Tüm ürünler',stage:'Ürün aşaması',building:'Geliştirme / pilot',live:'Canlı',features:'Özellikler',details:'Teknik detaylar',cta:'Pilot / demo talep et',demo:'Demo adresi',interactive:'Etkileşimli ürün detayı',more:'Diğer ürünler',privacy:'Gizlilik'},
 en:{home:'Home',all:'All products',stage:'Product stage',building:'Development / pilot',live:'Live',features:'Features',details:'Technical details',cta:'Request pilot / demo',demo:'Demo link',interactive:'Interactive product detail',more:'Other products',privacy:'Privacy'},
 ru:{home:'Главная',all:'Все продукты',stage:'Стадия продукта',building:'Разработка / пилот',live:'Доступно',features:'Возможности',details:'Технические детали',cta:'Запросить пилот или демо',demo:'Демо',interactive:'Интерактивная карточка',more:'Другие продукты',privacy:'Конфиденциальность'}
};
export function renderProduct(p,lang){
 const d=label[lang],url=base+productRoute(p.slug,lang),name=p.name+' | SiyahKare';
 const schema=JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',name:p.name,description:p.description[lang],url,publisher:{'@type':'Organization',name:'SiyahKare',url:base+'/'}}).replace(/</g,'\\u003c');
 const related=products.filter(x=>x.slug!==p.slug&&x.category===p.category).slice(0,4);
 return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(name)}</title><meta name="description" content="${esc(p.description[lang])}"><link rel="canonical" href="${url}">${productLocales.map(l=>`<link rel="alternate" hreflang="${l}" href="${base+productRoute(p.slug,l)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${base+productRoute(p.slug,'tr')}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(p.description[lang])}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}/og.png"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/seo-services.css"><script type="application/ld+json">${schema}</script></head>
<body class="sk-static"><header class="sk-header"><a class="sk-brand" href="/">Siyah<span>Kare</span></a><nav><a href="/">${d.home}</a><a href="/#/products">${d.all}</a>${productLocales.filter(l=>l!==lang).map(l=>`<a href="${productRoute(p.slug,l)}" lang="${l}" hreflang="${l}">${l.toUpperCase()}</a>`).join('')}</nav></header><main class="sk-main"><p class="sk-eyebrow">${d.stage}: ${d[p.status]}</p><h1>${esc(p.name)}</h1><p class="sk-lead">${esc(p.description[lang])}</p><p>${esc(p.longDescription[lang])}</p><a class="sk-cta" href="/#/contact">${d.cta}</a> <a href="/#/products/${p.slug}">${d.interactive}</a>${p.demoUrl?` · <a href="${esc(p.demoUrl)}">${d.demo}</a>`:''}${p.repoUrl?` · <a href="${esc(p.repoUrl)}">GitHub</a>`:''}<section><h2>${d.features}</h2><ul>${p.features[lang].map(f=>'<li>'+esc(f)+'</li>').join('')}</ul></section><section><h2>${d.details}</h2><p>${p.stack.map(esc).join(' · ')}</p><dl>${p.specs.map(s=>'<dt>'+esc(s.label[lang])+'</dt><dd>'+esc(s.value)+'</dd>').join('')}</dl></section>${related.length?`<section><h2>${d.more}</h2><div class="sk-grid">${related.map(x=>`<a href="${productRoute(x.slug,lang)}"><strong>${esc(x.name)}</strong><span>${esc(x.description[lang])}</span></a>`).join('')}</div></section>`:''}</main><footer class="sk-footer"><a href="/">SiyahKare</a><a href="/#/privacy">${d.privacy}</a></footer></body></html>`;
}
