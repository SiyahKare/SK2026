import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { products, productLocales, productRoute, renderProduct } from '../scripts/product-seo.mjs';
import { services, locales, route, renderService, renderSitemap, generate } from '../scripts/generate-seo.mjs';

const base = 'https://www.siyahkare.com';
test('unique service slugs, titles, descriptions and meaningful bilingual scopes', () => {
  assert.equal(new Set(services.map(s=>s.slug)).size,services.length);
  for (const lang of locales) {
    assert.equal(new Set(services.map(s=>s[lang].title)).size,services.length);
    assert.equal(new Set(services.map(s=>s[lang].description)).size,services.length);
    for (const service of services) {
      assert.match(service.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(service[lang].deliverables.length>=4);
      for (const name of ['title','description','audience','process','limit','cta']) assert.ok(service[lang][name].length>5);
    }
  }
});
for (const service of services) for (const lang of locales) test(service.slug+' '+lang+' metadata and navigation', () => {
  const html=renderService(service,lang);
  assert.ok(html.includes('<html lang="'+lang+'">'));
  assert.ok(html.includes('<link rel="canonical" href="'+base+route(service.slug,lang)+'">'));
  for(const alt of locales) assert.ok(html.includes('hreflang="'+alt+'" href="'+base+route(service.slug,alt)+'"'));
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.ok(html.includes('<h1>'+service[lang].title+'</h1>'));
  assert.ok(html.includes('href="/#/contact"'));
  for(const other of services.filter(x=>x.slug!==service.slug)) assert.ok(html.includes('href="'+route(other.slug,lang)+'"'));
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/)[1]);
  assert.equal(schema['@type'],'Service'); assert.equal(schema.url,base+route(service.slug,lang));
  assert.ok(!('aggregateRating' in schema));
});
test('sitemap covers all real canonical URLs, and generation produces each target', async () => {
  const dir=await mkdtemp(join(tmpdir(),'sk-seo-'));
  try {
    await generate(dir);
    const xml=await readFile(join(dir,'sitemap.xml'),'utf8');
    assert.equal(xml,renderSitemap());
    const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
    assert.equal(urls.length,1+services.length*locales.length+products.length*productLocales.length);
    assert.equal(new Set(urls).size,urls.length);
    assert.equal(urls[0],base+'/');
    for(const lang of locales) for(const service of services) {
      const path=route(service.slug,lang);
      assert.ok(urls.includes(base+path));
      assert.equal(await readFile(join(dir,path.slice(1),'index.html'),'utf8'),renderService(service,lang));
    }
    for(const p of products) for(const lang of productLocales){
      const path=productRoute(p.slug,lang);
      assert.ok(urls.includes(base+path));
      const html=await readFile(join(dir,path.slice(1),'index.html'),'utf8');
      assert.equal(html,renderProduct(p,lang));
      assert.ok(html.includes('<link rel="canonical" href="'+base+path+'">'));
      assert.ok(html.includes('href="/#/products/'+p.slug+'"'));
    }
    assert.ok(urls.every(x=>!x.includes('#')));
  } finally {await rm(dir,{recursive:true,force:true});}
});
test('homepage contains real static links and robots advertises sitemap',async()=>{
  const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
  const robots=await readFile(new URL('../public/robots.txt',import.meta.url),'utf8');
  for(const service of services) for(const lang of locales) assert.ok(html.includes('href="'+route(service.slug,lang)+'"'));
  assert.ok(html.includes('<link rel="canonical" href="'+base+'/">'));
  assert.match(robots,/User-agent: OAI-SearchBot\nAllow: \//);
  assert.match(robots,/User-agent: PerplexityBot\nAllow: \//);
  assert.ok(robots.includes('Sitemap: '+base+'/sitemap.xml'));
});
