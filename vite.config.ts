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
        const links = featured.map(offer =>
          `<li><a href="/products/${offer.slug}/">${escapeHtml(offer.title.tr)}</a></li>`
        ).join('');
        const mount = (body: string) => template.replace('<div id="root"></div>', () => `<div id="root"><main>${body}</main></div>`);
        index.source = mount(`<h1>Müşterilerinizi yanıtlayın, sipariş alın.</h1><p>SiyahKare işletmeler için yapay zekâ asistanları, QR sipariş sistemleri ve Telegram mağazaları geliştirir.</p><ul>${links}</ul>`);
        for (const offer of featured) {
          const product = PRODUCTS.find(item => item.slug === offer.slug);
          if (!product) throw new Error('Unknown featured product: ' + offer.slug);
          const url = `https://www.siyahkare.com/products/${offer.slug}/`;
          const title = escapeHtml(product.name + ' | SiyahKare');
          const summary = escapeHtml(product.description.tr);
          const body = `<h1>${escapeHtml(offer.title.tr)}</h1><h2>${escapeHtml(product.name)}</h2><p>${summary}</p><p>${escapeHtml(product.longDescription.tr)}</p><a href="/">SiyahKare</a>`;
          const page = mount(body)
            .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
            .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, '$1' + summary)
            .replace(/(<meta property="og:title" content=")[^"]*/, '$1' + title)
            .replace(/(<meta property="og:url" content=")[^"]*/, '$1' + url);
          this.emitFile({ type: 'asset', fileName: `products/${offer.slug}/index.html`, source: page });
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
