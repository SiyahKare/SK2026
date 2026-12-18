import {
  Bot,
  Activity,
  Zap,
  Layers,
  Globe,
  Cpu,
  ShieldCheck,
  ChevronRight,
  Github,
  ExternalLink,
  FlaskConical,
  MessageSquare,
  LayoutGrid,
  Search,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, LAB_GROUPS } from '../constants.tsx';
import { ProductCategory, ProductStatus } from '../types';
import React, { useState } from 'react';

export const STATUS_LABELS: Record<ProductStatus, { en: string; tr: string; ru: string }> = {
  live: { en: 'Live', tr: 'Yayında', ru: 'Работает' },
  building: { en: 'In development', tr: 'Geliştiriliyor', ru: 'В разработке' },
  prototype: { en: 'Prototype / Alpha', tr: 'Prototip / Alpha', ru: 'Прототип / Альфа' },
  concept: { en: 'Research', tr: 'Araştırma', ru: 'Исследование' }
};

export const StatusBadge: React.FC<{ status: ProductStatus }> = ({ status }) => {
  const { t } = useLanguage();
  const color = status === 'live' ? 'bg-green-500' : status === 'prototype' ? 'bg-cyan-500' : status === 'concept' ? 'bg-zinc-400' : 'bg-amber-500';
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className={`w-2 h-2 rounded-full ${color}`} />
        {status === 'live' && <div className={`absolute inset-0 w-2 h-2 rounded-full ${color} animate-ping`} />}
      </div>
      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-black">{t(STATUS_LABELS[status])}</span>
    </div>
  );
};

const CategoryFilter: React.FC<{ activeFilter: string; onFilterChange: (id: string) => void }> = ({ activeFilter, onFilterChange }) => {
  const { t } = useLanguage();

  const tiers: { id: ProductCategory; name: any; desc: any; icon: any; color: string; bg: string; border: string }[] = [
    {
      id: 'ai',
      name: { en: 'AI infrastructure', tr: 'AI altyapısı', ru: 'Инфраструктура ИИ' },
      icon: Bot,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      desc: { en: 'Model training, evaluation and assistants', tr: 'Model eğitimi, değerlendirme ve asistanlar', ru: 'Дообучение, оценка и ассистенты' }
    },
    {
      id: 'telegram',
      name: { en: 'Telegram & payments', tr: 'Telegram ve ödeme', ru: 'Telegram и платежи' },
      icon: MessageSquare,
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      desc: { en: 'Mini Apps and Telegram Stars', tr: "Mini App'ler ve Telegram Stars", ru: 'Mini App и Telegram Stars' }
    },
    {
      id: 'web',
      name: { en: 'Enterprise SaaS', tr: 'Kurumsal SaaS', ru: 'Корпоративный SaaS' },
      icon: LayoutGrid,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20',
      desc: { en: 'Business operations and commerce', tr: 'İşletme süreçleri ve ticaret', ru: 'Бизнес-процессы и торговля' }
    }
    ,{ id: 'crypto', name: { en: 'Crypto & Web3', tr: 'Kripto ve Web3', ru: 'Крипто и Web3' }, icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', desc: { en: 'On-chain research and smart contracts', tr: 'Zincir üstü araştırma ve akıllı kontratlar', ru: 'Ончейн-исследования и смарт-контракты' } }
    ,{ id: 'growth', name: { en: 'Growth & GEO', tr: 'Growth ve GEO', ru: 'Рост и GEO' }, icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', desc: { en: 'CRM, SEO and AI visibility', tr: 'CRM, SEO ve AI görünürlüğü', ru: 'CRM, SEO и видимость в ИИ' } }
    ,{ id: 'security', name: { en: 'Security & governance', tr: 'Güvenlik ve yönetişim', ru: 'Безопасность и контроль' }, icon: ShieldCheck, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', desc: { en: 'Security, oversight and evidence', tr: 'Güvenlik, denetim ve kanıt', ru: 'Безопасность, надзор и доказательства' } }
    ,{ id: 'education', name: { en: 'Academy', tr: 'Akademi', ru: 'Академия' }, icon: Cpu, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', desc: { en: 'Applied engineering education', tr: 'Uygulamalı mühendislik eğitimi', ru: 'Прикладное инженерное обучение' } }
  ];

  return (
    <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {tiers.map((tier) => (
        <motion.button
          key={tier.id}
          onClick={() => onFilterChange(activeFilter === tier.id ? 'all' : tier.id)}
          aria-pressed={activeFilter === tier.id}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
          className={`relative w-full min-w-0 p-5 rounded-[28px] border transition-all duration-300 flex items-center gap-4 text-left
            ${activeFilter === tier.id
              ? `${tier.bg} ${tier.border}`
              : 'bg-white dark:bg-[#0a0a0a] border-black/5 dark:border-white/5 opacity-70 hover:opacity-100'
            }`}
        >
          <div className={`p-3 rounded-2xl ${tier.bg} ${tier.color}`}>
            <tier.icon className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-black uppercase tracking-widest text-[#050505] dark:text-white mb-1">{t(tier.name)}</h3>
            <p className="text-xs text-zinc-500">{t(tier.desc)}</p>
          </div>
          <ChevronRight className={`w-4 h-4 transition-transform ${activeFilter === tier.id ? 'rotate-90 text-cyan-500' : 'text-zinc-400'}`} />
        </motion.button>
      ))}
    </div>
  );
};

export const productIconMap: any = { Bot, Activity, Zap, Layers, Globe, Cpu, ShieldCheck };

const Products: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<ProductStatus | 'all'>('all');
  const normalize = (value: string) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/ı/g, 'i');
  const term = normalize(query.trim());
  // Siteleri açık, satışa yakın ürünler önce; prototip ve araştırmalar sonra.
  const rank = (p: (typeof PRODUCTS)[number]) =>
    (p.status === 'live' ? 0 : p.status === 'building' ? 1 : p.status === 'prototype' ? 2 : 3) - (p.demoUrl ? 4 : 0);
  const filteredProducts = [...PRODUCTS].sort((a, b) => rank(a) - rank(b)).filter(p =>
    (filter === 'all' || p.category === filter) &&
    (status === 'all' || p.status === status) &&
    (!term || normalize([p.name, p.slug, ...Object.values(p.description), ...p.stack, ...t(p.features)].join(' ')).includes(term))
  );
  const clearFilters = () => { setFilter('all'); setStatus('all'); setQuery(''); };

  return (
    <div className="pt-32 pb-20 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20 dark:opacity-40">
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-green-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-[10px] font-black uppercase tracking-widest text-cyan-500 mb-6"
          >
            <Cpu className="w-3 h-3" />
            {t({ en: 'Products & lab', tr: 'Ürünler ve laboratuvar', ru: 'Продукты и лаборатория' })}
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter text-[#050505] dark:text-white">
            {t({ en: 'What we', tr: 'Neler', ru: 'Что мы' })} <br />
            <span className="gradient-text">{t({ en: 'are building', tr: 'inşa ediyoruz', ru: 'создаём' })}</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto font-light">
            {t({
              en: 'Products with their own site come first; you can try them or ask for early access. Prototypes and research follow, each with its stage marked.',
              tr: 'Kendi sitesi açık ürünler en üstte; deneyebilir ya da erken erişim isteyebilirsiniz. Ardından prototipler ve araştırmalar gelir, her birinin aşaması yazılıdır.',
              ru: 'Сначала продукты со своим сайтом: их можно попробовать или запросить ранний доступ. Затем прототипы и исследования, у каждого указан этап.'
            })}
          </p>
        </div>

        <CategoryFilter activeFilter={filter} onFilterChange={setFilter} />

        <div className="mb-8 flex flex-col sm:flex-row gap-3">
          <label className="relative flex-1">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
            <input type="search" value={query} onChange={e => setQuery(e.target.value)}
              aria-label={t({tr:'Ürün ara',en:'Search products',ru:'Поиск продуктов'})}
              placeholder={t({tr:'Ürün, teknoloji veya kullanım alanı ara',en:'Search products, technology or use cases',ru:'Поиск продуктов, технологий и задач'})}
              className="w-full rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0a0a0a] px-12 py-4 text-sm focus:outline-none focus:border-cyan-500" />
          </label>
          <select value={status} onChange={e => setStatus(e.target.value as ProductStatus | 'all')}
            aria-label={t({tr:'Ürün aşaması',en:'Product stage',ru:'Этап продукта'})}
            className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0a0a0a] px-4 py-4 text-sm">
            <option value="all">{t({tr:'Tüm aşamalar',en:'All stages',ru:'Все этапы'})}</option>
            {(Object.keys(STATUS_LABELS) as ProductStatus[]).map(s => <option key={s} value={s}>{t(STATUS_LABELS[s])}</option>)}
          </select>
          <button type="button" onClick={clearFilters} className="rounded-2xl border border-black/10 dark:border-white/10 px-4 py-4 text-sm inline-flex items-center justify-center gap-2 hover:border-cyan-500">
            <X className="w-4 h-4" /> {t({tr:'Temizle',en:'Reset',ru:'Сбросить'})}
          </button>
        </div>
        <p className="text-sm text-zinc-500 mb-8" role="status" aria-live="polite">{filteredProducts.length} / {PRODUCTS.length} {t({tr:'ürün',en:'products',ru:'продуктов'})}</p>
        {filteredProducts.length === 0 && <div className="mb-16 p-10 rounded-3xl border border-dashed border-black/10 dark:border-white/10 text-center">
          <p className="text-zinc-500">{t({tr:'Filtrelere uyan ürün bulunamadı.',en:'No products match your filters.',ru:'Нет продуктов, подходящих под фильтры.'})}</p>
          <button onClick={clearFilters} className="mt-4 text-cyan-500 font-bold">{t({tr:'Filtreleri temizle',en:'Clear filters',ru:'Очистить фильтры'})}</button>
        </div>}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => {
              const Icon = productIconMap[product.icon] || Cpu;
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group relative p-8 rounded-[40px] bg-zinc-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 hover:border-cyan-500/30 hover:bg-zinc-100 dark:hover:bg-[#111111] transition-all flex flex-col"
                >
                  <div className="absolute top-8 right-8">
                    <StatusBadge status={product.status} />
                  </div>

                  <div className="mb-10 p-5 rounded-2xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 w-fit group-hover:scale-110 transition-transform shadow-sm">
                    <Icon className="w-10 h-10 text-cyan-500" />
                  </div>

                  <h3 className="text-3xl font-bold mb-4 text-[#050505] dark:text-white group-hover:text-cyan-500 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-zinc-600 dark:text-zinc-500 mb-8 leading-relaxed font-light text-sm">
                    {t(product.description)}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {product.stack.map((tech) => (
                      <span key={tech} className="px-2 py-1 rounded-lg bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-[9px] font-mono font-black text-zinc-500 uppercase tracking-tighter">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-3 mb-10">
                    {t(product.features).slice(0, 3).map((feat, i) => (
                      <div key={i} className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                        <ShieldCheck className="w-4 h-4 text-cyan-500 opacity-60" />
                        {feat}
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-6 border-t border-black/5 dark:border-white/5 flex gap-3">
                    <a href={`#/products/${product.slug}`} className="flex-1 py-4 bg-[#050505] dark:bg-white text-white dark:text-black font-black rounded-2xl text-center text-xs hover:scale-[1.02] transition-transform">
                      {t({ en: 'Details', tr: 'Detaylar', ru: 'Подробнее' })}
                    </a>
                    {product.demoUrl && (
                      <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" title="Demo" className="p-4 rounded-2xl border border-black/10 dark:border-white/10 text-zinc-400 hover:text-cyan-500 transition-colors bg-white dark:bg-transparent">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {product.repoUrl && (
                      <a href={product.repoUrl} target="_blank" rel="noopener noreferrer" title="GitHub" className="p-4 rounded-2xl border border-black/10 dark:border-white/10 text-zinc-400 hover:text-cyan-500 transition-colors bg-white dark:bg-transparent">
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Lab */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-500"><FlaskConical className="w-6 h-6" /></div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#050505] dark:text-white">
              {t({ en: 'From the lab', tr: 'Laboratuvardan', ru: 'Из лаборатории' })}
            </h2>
          </div>
          <p className="text-zinc-600 dark:text-zinc-500 text-lg font-light mb-12 max-w-2xl">
            {t({
              en: 'Experiments and earlier builds. Repository links are provided.',
              tr: 'Denemeler ve önceki çalışmalar. Depo bağlantıları listelenir.',
              ru: 'Эксперименты и прежние разработки. Указаны ссылки на репозитории.'
            })}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LAB_GROUPS.map((group) => (
              <div key={group.id} className="p-8 rounded-[32px] bg-zinc-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-6">{t(group.title)}</h3>
                <div className="space-y-5">
                  {group.projects.map((project) => (
                    <div key={project.name} className="flex items-start justify-between gap-4">
                      <div>
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#050505] dark:text-white hover:text-cyan-500 transition-colors">
                          {project.name}
                        </a>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 font-light">{t(project.description)}</p>
                        <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mt-1">{project.stack}</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {project.demoUrl && (
                          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" title="Demo" className="text-zinc-400 hover:text-cyan-500">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" title="GitHub" className="text-zinc-400 hover:text-cyan-500">
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="p-12 md:p-24 rounded-[60px] bg-[#050505] text-white text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00f3ff15,transparent_70%)]" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">
              {t({ en: 'Have a project in mind?', tr: 'Aklınızda bir proje mi var?', ru: 'Есть идея проекта?' })}
            </h2>
            <p className="text-zinc-400 text-xl mb-12 font-light leading-relaxed">
              {t({
                en: 'We develop AI infrastructure, security software, enterprise products and decentralized systems.',
                tr: 'AI altyapısı, güvenlik yazılımları, kurumsal ürünler ve merkeziyetsiz sistemler geliştiriyoruz.',
                ru: 'Мы разрабатываем инфраструктуру ИИ, ПО безопасности, корпоративные продукты и децентрализованные системы.'
              })}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#/contact" className="px-12 py-5 bg-white text-black font-black rounded-2xl hover:bg-cyan-400 transition-all text-lg shadow-2xl">
                {t({ en: 'Get in touch', tr: 'İletişime geç', ru: 'Связаться' })}
              </a>
              <a href="https://github.com/SiyahKare" target="_blank" rel="noopener noreferrer" className="px-12 py-5 border border-white/20 rounded-2xl font-bold hover:bg-white/5 transition-all text-lg backdrop-blur-md inline-flex items-center justify-center gap-2">
                <Github className="w-5 h-5" /> SiyahKare
              </a>
              <a href="https://github.com/onurmutlu" target="_blank" rel="noopener noreferrer" className="px-12 py-5 border border-white/20 rounded-2xl font-bold hover:bg-white/5 transition-all text-lg backdrop-blur-md inline-flex items-center justify-center gap-2">
                <Github className="w-5 h-5" /> onurmutlu
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
