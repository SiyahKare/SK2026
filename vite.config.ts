import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PRODUCTS } from './constants';
import { featured } from './content/featured';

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
        index.source = mount(`<h1>Gelecekte yapılabileceklerin sınırı nedir?</h1><p>SiyahKare, özel yapay zekâ modelleri ve blokzincir tabanlı uygulamalar geliştirir.</p><ul>${links}</ul>`);
        for (const product of PRODUCTS) {
          const offer = featured.find(item => item.slug === product.slug);
          const url = `https://www.siyahkare.com/products/${product.slug}/`;
          const title = escapeHtml(product.name + ' | SiyahKare');
          const summary = escapeHtml(product.description.tr);
          const body = `<h1>${escapeHtml(offer?.title.tr ?? product.name)}</h1><h2>${escapeHtml(product.name)}</h2><p>${summary}</p><p>${escapeHtml(product.longDescription.tr)}</p><a href="/">SiyahKare</a>`;
          const page = mount(body)
            .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
            .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, '$1' + summary)
            .replace(/(<meta property="og:title" content=")[^"]*/, '$1' + title)
            .replace(/(<meta property="og:url" content=")[^"]*/, '$1' + url);
          this.emitFile({ type: 'asset', fileName: `products/${product.slug}/index.html`, source: page });
        }
      },
    },
  };
}

export default defineConfig({
  server: { port: 3000, host: '0.0.0.0' },
  plugins: [react(), productPages()],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
});
