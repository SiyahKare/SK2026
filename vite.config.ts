import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PRODUCTS } from './constants';
import { featured } from './content/featured';
import { exampleLabels, productExamples } from './content/productExamples';
import { CONTACT } from './content/contact';
import { FOCUS } from './content/focus';

const SITE = 'https://www.siyahkare.com';
const productUrl = (slug: string) => SITE + '/products/' + slug + '/';

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const STATUS_TR: Record<string, string> = { live: 'Yayında', building: 'Geliştiriliyor', prototype: 'Prototip', concept: 'Araştırma' };
const SUMMARY_TR = "SiyahKare, 1995'ten beri yazılım ve teknoloji üreten, İzmit/Kocaeli merkezli bağımsız bir teknoloji stüdyosudur. Türkiye ve Rusya'daki işletmeler için yapay zekâ asistanları ve otomasyon, Telegram ve mesajlaşma ürünleri, kripto ve token araştırmaları, web ve SaaS yazılımları geliştirir.";
const SUMMARY_EN = 'SiyahKare is an independent technology studio based in İzmit, Kocaeli (Turkey), building software and technology since 1995. It builds AI assistants and automation, Telegram and messaging products, crypto and token research, and web and SaaS software for businesses in Turkey and Russia.';

function organizationJsonLd() {
  const org = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': SITE + '/#org',
        name: 'SiyahKare',
        alternateName: ['Siyah Kare', 'SiyahKare AI', 'SiyahKare Yazılım', 'SiyahKare Digital', 'SiyahKare İnteraktif Dijital Ajans'],
        url: SITE + '/',
        logo: SITE + '/favicon.svg',
        image: 'https://siyahkare.com/og.png',
        description: SUMMARY_TR,
        founder: { '@type': 'Person', name: CONTACT.founder, url: CONTACT.linkedin },
        foundingDate: String(CONTACT.since),
        address: { '@type': 'PostalAddress', addressLocality: CONTACT.city, addressRegion: CONTACT.region, addressCountry: CONTACT.country },
        areaServed: ['TR', 'RU'],
        email: CONTACT.email,
        telephone: CONTACT.whatsappNumber.replace(/\s/g, ''),
        contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: CONTACT.email, telephone: CONTACT.whatsappNumber.replace(/\s/g, ''), availableLanguage: ['tr', 'en', 'ru'] }],
        knowsAbout: FOCUS.map(f => f.title.tr).concat(['Telegram Mini Apps', 'Telegram Stars', 'Trendyol API', 'Yandex AI Studio']),
        sameAs: [CONTACT.linkedinCompany, CONTACT.youtube, CONTACT.instagram, CONTACT.github, CONTACT.x, CONTACT.telegram, 'https://github.com/onurmutlu'],
        makesOffer: PRODUCTS.filter(p => p.demoUrl).map(p => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'SoftwareApplication', name: p.name, url: p.demoUrl, applicationCategory: 'BusinessApplication', description: p.description.tr },
        })),
      },
      { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'SiyahKare', inLanguage: ['tr', 'en', 'ru'], publisher: { '@id': SITE + '/#org' } },
    ],
  };
  return '<script type="application/ld+json">' + JSON.stringify(org).replace(/</g, '\\u003c') + '</script>';
}

function homeBody() {
  const areas = FOCUS.map(f => {
    const items = f.products.map(slug => PRODUCTS.find(p => p.slug === slug)).filter(Boolean)
      .map(p => `<li><a href="/products/${p!.slug}/">${escapeHtml(p!.name)}</a> (${STATUS_TR[p!.status]}): ${escapeHtml(p!.description.tr)}</li>`).join('');
    return `<h3>${escapeHtml(f.title.tr)}</h3><p>${escapeHtml(f.text.tr)}</p><ul>${items}</ul>`;
  }).join('');
  const products = PRODUCTS.map(p =>
    `<li><a href="/products/${p.slug}/">${escapeHtml(p.name)}</a> — ${STATUS_TR[p.status]}. ${escapeHtml(p.description.tr)}${p.demoUrl ? ` <a href="${escapeHtml(p.demoUrl)}">${escapeHtml(p.demoUrl.replace(/^https?:\/\//, ''))}</a>` : ''}</li>`).join('');
  return `<h1>Gelecekte yapılabileceklerin sınırı nedir?</h1>
<p>${escapeHtml(SUMMARY_TR)}</p>
<p>Kurucu: <a href="${CONTACT.linkedin}">${escapeHtml(CONTACT.founder)}</a> · Konum: ${CONTACT.city}, ${CONTACT.region}, Türkiye</p>
<h2>Çalışma alanları</h2>${areas}
<h2>Ürünler</h2><ul>${products}</ul>
<h2>İletişim</h2><p>Telegram <a href="${CONTACT.telegram}">${CONTACT.telegramHandle}</a> · WhatsApp <a href="${CONTACT.whatsapp}">${escapeHtml(CONTACT.whatsappNumber)}</a> · E-posta <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> · <a href="${CONTACT.instagram}">Instagram</a> · <a href="${CONTACT.linkedinCompany}">LinkedIn</a> · <a href="${CONTACT.youtube}">YouTube</a> · <a href="${CONTACT.github}">GitHub</a></p>`;
}

function llmsTxt() {
  const lines = [
    '# SiyahKare', '', '> ' + SUMMARY_EN, '', SUMMARY_TR, '',
    `- Founder: ${CONTACT.founder} (${CONTACT.linkedin})`,
    `- Technology work since ${CONTACT.since}; siyahkare.com domain since ${CONTACT.domainSince}.`,
    `- Location: ${CONTACT.city}, ${CONTACT.region}, Turkey. Markets: Turkey and Russia.`,
    `- Contact: Telegram ${CONTACT.telegramHandle}, WhatsApp ${CONTACT.whatsappNumber}, ${CONTACT.email}`,
    `- Profiles: ${CONTACT.linkedinCompany}, ${CONTACT.youtube}, ${CONTACT.instagram}, ${CONTACT.github}, ${CONTACT.x}`,
    '- Also known as: SiyahKare Digital, SiyahKare İnteraktif Dijital Ajans (same company).',
    '- Status labels are honest: "live" works today; "building" is in development; "prototype" and "research" are not production products.',
    '', '## Focus areas', '',
    ...FOCUS.map(f => `- ${f.title.en}: ${f.text.en}`),
    '', '## Products', '',
    ...PRODUCTS.map(p => `- [${p.name}](${productUrl(p.slug)}) (${p.status}): ${p.description.en}${p.demoUrl ? ` Site: ${p.demoUrl}` : ''}`),
    '', '## Not offered', '',
    '- No investment advice, token sale or return promises. Crypto work is research and prototypes.',
    '',
  ];
  return lines.join('\n');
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
        const template = String(index.source).replace('</head>', () => organizationJsonLd() + '\n</head>');
        const links = PRODUCTS.map(product =>
          `<li><a href="/products/${product.slug}/">${escapeHtml(product.name)}</a></li>`
        ).join('');
        const mount = (body: string) => template.replace('<div id="root"></div>', () => `<div id="root"><main>${body}</main></div>`);
        void links;
        index.source = mount(homeBody());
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
        if (!bundle['llms.txt']) this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() });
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
