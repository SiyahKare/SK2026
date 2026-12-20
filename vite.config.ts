import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PRODUCTS } from './constants';
import { featured } from './content/featured';
import { exampleLabels, productExamples } from './content/productExamples';
import { CONTACT } from './content/contact';
import { FOCUS } from './content/focus';
import { contactLink, productOffers } from './content/productOffers';
import { BLOG_AUTHOR, BLOG_LANGS, POSTS, localizePost, postUrl as postPath, blogIndexUrl, type BlogBlock, type BlogLang } from './content/blog';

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
<h2>Blog</h2><ul>${[...POSTS].sort((a, b) => b.date.localeCompare(a.date)).map(p => `<li><a href="/blog/${p.slug}/">${escapeHtml(p.title)}</a></li>`).join('')}</ul>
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
    '', '## Blog (Turkish originals; English at /en/blog/, Russian at /ru/blog/)', '',
    ...[...POSTS].sort((a, b) => b.date.localeCompare(a.date)).map(p => localizePost(p, 'en')).map(p => `- [${p.title}](${blogUrl(p.slug, 'en')}): ${p.description}`),
    '', '## Not offered', '',
    '- No investment advice, token sale or return promises. Crypto work is research and prototypes.',
    '',
  ];
  return lines.join('\n');
}

const blogUrl = (slug?: string, lang: BlogLang = 'tr') => SITE + (slug ? postPath(slug, lang) : blogIndexUrl(lang));
const BLOG_UI: Record<BlogLang, { title: string; intro: string; others: string; min: string; locale: string }> = {
  tr: { title: 'SiyahKare Blog', intro: 'Trendyol, Telegram ve yapay zekâ asistanları üzerine pratik rehberler.', others: 'Diğer yazılar', min: 'dk', locale: 'tr_TR' },
  en: { title: 'SiyahKare Blog', intro: 'Practical guides on Trendyol, Telegram and AI assistants.', others: 'More posts', min: 'min', locale: 'en_GB' },
  ru: { title: 'Блог SiyahKare', intro: 'Практические руководства по Trendyol, Telegram и ИИ-ассистентам.', others: 'Другие статьи', min: 'мин', locale: 'ru_RU' },
};
const hreflang = (urlFor: (lang: BlogLang) => string) =>
  BLOG_LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${urlFor(l)}">`).join('') +
  `<link rel="alternate" hreflang="x-default" href="${urlFor('tr')}">`;

function blockHtml(b: BlogBlock): string {
  switch (b.type) {
    case 'h2': return '<h2>' + escapeHtml(b.text) + '</h2>';
    case 'p': return '<p>' + escapeHtml(b.text) + '</p>';
    case 'note': return '<aside><p>' + escapeHtml(b.text) + '</p></aside>';
    case 'ul': return '<ul>' + b.items.map(i => '<li>' + escapeHtml(i) + '</li>').join('') + '</ul>';
    case 'ol': return '<ol>' + b.items.map(i => '<li>' + escapeHtml(i) + '</li>').join('') + '</ol>';
    case 'cta': return '<p>' + escapeHtml(b.text) + ' <a href="' + escapeHtml(b.href) + '">' + escapeHtml(b.label) + '</a></p>';
  }
}

function postJsonLd(post: (typeof POSTS)[number], lang: BlogLang = 'tr') {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: lang,
    keywords: post.tags.join(', '),
    mainEntityOfPage: blogUrl(post.slug, lang),
    author: { '@type': 'Person', name: BLOG_AUTHOR, url: CONTACT.linkedin },
    publisher: { '@id': SITE + '/#org' },
    image: 'https://siyahkare.com/og.png',
  };
  return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';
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
        // Public, build-time product metadata only. No leads, credentials or customer data.
        const catalog = {
          schema_version: 1,
          source: 'siyahkare-product-catalog',
          products: PRODUCTS.map(p => ({
            id: p.slug, name: p.name, category: p.category, status: p.status,
            offer_ids: (productOffers[p.slug] ?? []).map(o => o.id),
          })),
        };
        if (new Set(catalog.products.map(p => p.id)).size !== catalog.products.length)
          throw new Error('Duplicate product slug');
        for (const key of Object.keys(productOffers))
          if (!catalog.products.some(p => p.id === key)) throw new Error('Offer without product: ' + key);
        this.emitFile({ type: 'asset', fileName: 'catalog-v1.json', source: JSON.stringify(catalog, null, 2) + '\n' });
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
          const offersHtml = (productOffers[product.slug] ?? []).map(o =>
            `<section><h3>${escapeHtml(o.title.tr)}</h3><p>${escapeHtml(o.price.tr)}</p><p>${escapeHtml(o.scope.tr)}</p><a href="/${escapeHtml(contactLink(product.slug, o.id))}">Teklif iste</a></section>`).join('');
          const body = `<h1>${escapeHtml(offer?.title.tr ?? product.name)}</h1><h2>${escapeHtml(product.name)}</h2><p>${summary}</p><p>Durum: ${escapeHtml(STATUS_TR[product.status])}</p><p>${escapeHtml(product.longDescription.tr)}</p><ul>${features}</ul>${exampleHtml}${offersHtml}<a href="/${escapeHtml(contactLink(product.slug))}">Pilot görüşmesi iste</a> · <a href="/">SiyahKare</a>`;
          const page = mount(body)
            .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
            .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, '$1' + summary)
            .replace(/(<meta property="og:title" content=")[^"]*/, '$1' + title)
            .replace(/(<meta property="og:url" content=")[^"]*/, (_, prefix) => prefix + url)
            .replace(/(<link rel="canonical" href=")[^"]*/, (_, prefix) => prefix + url);
          this.emitFile({ type: 'asset', fileName: `products/${product.slug}/index.html`, source: page });
        }
        const page = (body: string, url: string, title: string, summary: string, extraHead = '') => mount(body)
          .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
          .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, '$1' + summary)
          .replace(/(<meta property="og:title" content=")[^"]*/, '$1' + title)
          .replace(/(<meta property="og:url" content=")[^"]*/, (_, prefix) => prefix + url)
          .replace(/(<link rel="canonical" href=")[^"]*/, (_, prefix) => prefix + url)
          .replace('</head>', () => extraHead + '\n</head>');
        const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
        const blogUrls: string[] = [];
        for (const lang of BLOG_LANGS) {
          const ui = BLOG_UI[lang];
          const local = posts.map(p => localizePost(p, lang));
          const withLang = (html: string) => html.replace('<html lang="tr">', `<html lang="${lang}">`)
            .replace('<meta property="og:site_name" content="SiyahKare">', `<meta property="og:site_name" content="SiyahKare"><meta property="og:locale" content="${ui.locale}">`);
          const listBody = `<h1>${escapeHtml(ui.title)}</h1><p>${escapeHtml(ui.intro)}</p><ul>` +
            local.map(p => `<li><a href="${postPath(p.slug, lang)}">${escapeHtml(p.title)}</a> (${p.date}) — ${escapeHtml(p.description)}</li>`).join('') + '</ul><a href="/">SiyahKare</a>';
          const indexFile = (lang === 'tr' ? '' : lang + '/') + 'blog/index.html';
          this.emitFile({ type: 'asset', fileName: indexFile, source: withLang(page(listBody, blogUrl(undefined, lang), escapeHtml(ui.title), escapeHtml(ui.intro), hreflang(l => blogUrl(undefined, l)))) });
          blogUrls.push(blogUrl(undefined, lang));
          for (const post of local) {
            const others = local.filter(o => o.slug !== post.slug).map(o => `<li><a href="${postPath(o.slug, lang)}">${escapeHtml(o.title)}</a></li>`).join('');
            const body = `<article><h1>${escapeHtml(post.title)}</h1><p><time datetime="${post.date}">${post.date}</time> · ${escapeHtml(BLOG_AUTHOR)} · ${post.readMinutes} ${ui.min}</p><p>${escapeHtml(post.description)}</p>` +
              post.body.map(blockHtml).join('') + `</article><nav><h2>${escapeHtml(ui.others)}</h2><ul>${others}</ul><a href="${blogIndexUrl(lang)}">Blog</a> · <a href="/">SiyahKare</a></nav>`;
            const source = withLang(page(body, blogUrl(post.slug, lang), escapeHtml(post.title + ' | SiyahKare Blog'), escapeHtml(post.description),
              postJsonLd(post, lang) + hreflang(l => blogUrl(post.slug, l))))
              .replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">');
            this.emitFile({ type: 'asset', fileName: postPath(post.slug, lang).slice(1) + 'index.html', source });
            blogUrls.push(blogUrl(post.slug, lang));
          }
        }
        const urls = [SITE + '/', ...PRODUCTS.map(product => productUrl(product.slug)), ...blogUrls];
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
