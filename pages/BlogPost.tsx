import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_AUTHOR, POSTS, postUrl, blogIndexUrl, localizePost, type BlogBlock, type BlogLang } from '../content/blog';
import { PRODUCTS } from '../constants.tsx';
import { formatDate, MIN_LABEL } from './Blog';

const Block: React.FC<{ block: BlogBlock }> = ({ block }) => {
  switch (block.type) {
    case 'h2': return <h2 className="text-2xl md:text-3xl font-bold tracking-tight mt-12 mb-4">{block.text}</h2>;
    case 'p': return <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 mb-5">{block.text}</p>;
    case 'ul': return <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-700 dark:text-zinc-300 mb-6 marker:text-cyan-500">{block.items.map(i => <li key={i}>{i}</li>)}</ul>;
    case 'ol': return <ol className="list-decimal pl-6 space-y-2 text-lg text-zinc-700 dark:text-zinc-300 mb-6 marker:text-cyan-500 marker:font-bold">{block.items.map(i => <li key={i}>{i}</li>)}</ol>;
    case 'note': return <div className="my-6 p-5 rounded-2xl border-l-4 border-cyan-500 bg-cyan-500/5 text-zinc-700 dark:text-zinc-300">{block.text}</div>;
    case 'cta': {
      const external = /^https?:/.test(block.href);
      return (
        <div className="mt-12 p-8 rounded-3xl bg-zinc-950 text-white dark:bg-white/5 dark:border dark:border-white/10">
          <p className="text-lg mb-6 text-zinc-200">{block.text}</p>
          <a href={block.href} {...(external ? { target: '_blank', rel: 'noopener' } : {})} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 text-black font-bold hover:bg-cyan-300 transition-colors">
            {block.label} <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      );
    }
  }
};

const BlogPost: React.FC<{ slug: string }> = ({ slug }) => {
  const { t, language } = useLanguage();
  const lang = language as BlogLang;
  const base = POSTS.find(p => p.slug === slug);
  const post = base ? localizePost(base, lang) : undefined;
  useEffect(() => { if (post) document.title = post.title + ' | SiyahKare Blog'; }, [post]);
  if (!post) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h1 className="text-3xl font-bold mb-6">{t({ tr: 'Yazı bulunamadı', en: 'Post not found', ru: 'Статья не найдена' })}</h1>
        <a href="#/blog" className="text-cyan-500 font-bold">Blog</a>
      </div>
    );
  }
  const product = post.product ? PRODUCTS.find(p => p.slug === post.product) : undefined;
  const others = POSTS.filter(p => p.slug !== post.slug).slice(0, 3).map(p => localizePost(p, lang));
  return (
    <article className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <a href={blogIndexUrl(lang)} className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-cyan-500 mb-10"><ArrowLeft className="w-4 h-4" />Blog</a>
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 mb-5">
          <span>{formatDate(post.date, lang)}</span>
          <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.readMinutes} {MIN_LABEL[lang]}</span>
          <span>· {BLOG_AUTHOR}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">{post.title}</h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 font-light">{post.description}</p>
        {post.body.map((block, i) => <Block key={i} block={block} />)}
        {product && (
          <p className="mt-10 text-sm text-zinc-500">
            {t({ tr: 'İlgili ürün:', en: 'Related product:', ru: 'Связанный продукт:' })}{' '}
            <a href={`/products/${product.slug}/`} className="text-cyan-600 dark:text-cyan-400 font-semibold">{product.name}</a>
          </p>
        )}
        {others.length > 0 && (
          <div className="mt-16 pt-10 border-t border-black/10 dark:border-white/10">
            <h2 className="text-xl font-bold mb-6">{t({ tr: 'Diğer yazılar', en: 'More posts', ru: 'Другие статьи' })}</h2>
            <ul className="space-y-4">
              {others.map(o => (
                <li key={o.slug}><a href={postUrl(o.slug, lang)} className="text-lg font-semibold hover:text-cyan-500 transition-colors">{o.title}</a></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
};

export default BlogPost;
