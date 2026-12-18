import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { POSTS, postUrl, localizePost, type BlogLang } from '../content/blog';

const LOCALES: Record<BlogLang, string> = { tr: 'tr-TR', en: 'en-GB', ru: 'ru-RU' };
export const formatDate = (iso: string, lang: BlogLang = 'tr') =>
  new Date(iso + 'T12:00:00').toLocaleDateString(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric' });
export const MIN_LABEL: Record<BlogLang, string> = { tr: 'dk', en: 'min', ru: 'мин' };

const Blog: React.FC = () => {
  const { t, language } = useLanguage();
  const lang = language as BlogLang;
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date)).map(p => localizePost(p, lang));
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">Blog</h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-12 max-w-3xl">
          {t({
            tr: 'Trendyol, Telegram ve yapay zekâ asistanları üzerine pratik rehberler. Her yazı yayın tarihinde kaynaklarla kontrol edildi.',
            en: 'Practical guides on Trendyol, Telegram and AI assistants. Every post was checked against sources on its publication date.',
            ru: 'Практические руководства по Trendyol, Telegram и ИИ-ассистентам. Каждая статья проверена по источникам на дату публикации.',
          })}
        </p>
        <div className="grid gap-6 mt-12">
          {posts.map(post => (
            <a key={post.slug} href={postUrl(post.slug, lang)} className="group block p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 hover:border-cyan-500/50 transition-all">
              <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 mb-3">
                <span>{formatDate(post.date, lang)}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.readMinutes} {MIN_LABEL[lang]}</span>
                {post.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-xs font-semibold">{tag}</span>
                ))}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{post.title}</h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-4">{post.description}</p>
              <span className="inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-sm">
                {t({ tr: 'Yazıyı oku', en: 'Read', ru: 'Читать' })} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
