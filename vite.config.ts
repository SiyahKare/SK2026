import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PRODUCTS } from './constants';
import { featured } from './content/featured';
import { exampleLabels, productExamples } from './content/productExamples';

const SITE = 'https://www.siyahkare.com';
const productUrl = (slug: string) => SITE + '/products/' + slug + '/';

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function productPages(): Plugin {
  return {
    name: 'product-pages',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html'];
        if (!index || index.type !== 'asset') throw new Error('Missing built index.html');
        const template = String(index.source);
        const links = PRODUCTS.map(product =>
          `<li><a href="/products/${product.slug}/">${escapeHtml(product.name)}</a></li>`
        ).join('');
        const mount = (body: string) => template.replace('<div id="root"></div>', () => `<div id="root"><main>${body}</main></div>`);
        index.source = mount(`<h1>Müşterilerinize cevap veren yapay zekâ asistanları</h1><p>Trendyol sorularını yanıtlayan, Telegram'da satış yapan ve gerektiğinde işi size devreden AI ürünleri geliştiriyoruz.</p><ul>${links}</ul>`);
        for (const product of PRODUCTS) {
          const offer = featured.find(item => item.slug === product.slug);
          const url = productUrl(product.slug);
          const title = escapeHtml(product.name + ' | SiyahKare');
          const summary = escapeHtml(product.description.tr);
          const features = product.features.tr.map(item => '<li>' + escapeHtml(item) + '</li>').join('');
          const example = productExamples[product.slug];
          const exampleHtml = example
            ? '<section><h2>' + escapeHtml(exampleLabels.title.tr) + '</h2><dl>' +
              (['sample', 'output', 'limit'] as const).map(key =>
                '<dt>' + escapeHtml(exampleLabels[key].tr) + '</dt><dd>' + escapeHtml(example[key].tr) + '</dd>'
              ).join('') + '</dl></section>'
            : '';
          const body = `<h1>${escapeHtml(offer?.title.tr ?? product.name)}</h1><h2>${escapeHtml(product.name)}</h2><p>${summary}</p><p>${escapeHtml(product.longDescription.tr)}</p><ul>${features}</ul>${exampleHtml}<a href="/">SiyahKare</a>`;
          const page = mount(body)
            .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
            .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, '$1' + summary)
            .replace(/(<meta property="og:title" content=")[^"]*/, '$1' + title)
            .replace(/(<meta property="og:url" content=")[^"]*/, (_, prefix) => prefix + url)
            .replace(/(<link rel="canonical" href=")[^"]*/, (_, prefix) => prefix + url);
          this.emitFile({ type: 'asset', fileName: `products/${product.slug}/index.html`, source: page });
        }
        const urls = [SITE + '/', ...PRODUCTS.map(product => productUrl(product.slug))];
        const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
          urls.map(url => '<url><loc>' + escapeHtml(url) + '</loc></url>').join('') + '</urlset>';
        if (!bundle['sitemap.xml']) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
        if (!bundle['robots.txt']) this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\nSitemap: ' + SITE + '/sitemap.xml\n' });
      },
    },
  };
}

export default defineConfig({
  server: { port: 3000, host: '0.0.0.0' },
  plugins: [react(), productPages()],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
});
