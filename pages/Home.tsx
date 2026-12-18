
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, LAB_GROUPS } from '../constants.tsx';
import { ArrowRight, Bot, Activity, Zap, Globe, Cpu, Layers, FlaskConical, ExternalLink, Github, Send, MessageCircle } from 'lucide-react';
import { CONTACT } from '../content/contact';
import { FOCUS } from '../content/focus';
import { POSTS, postUrl, localizePost, type BlogLang } from '../content/blog';
import { STATUS_LABELS } from './Products';
import { featured } from '../content/featured';
import SoruPilotFlow from '../components/SoruPilotFlow';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

const HeroBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  // Ultra-smooth spring physics for performance
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 150 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 150 });

  // Parallax depth values
  const layer1X = useTransform(smoothX, [0, 2000], [-10, 10]);
  const layer1Y = useTransform(smoothY, [0, 1000], [-10, 10]);
  
  const layer2X = useTransform(smoothX, [0, 2000], [30, -30]);
  const layer2Y = useTransform(smoothY, [0, 1000], [30, -30]);

  const layer3X = useTransform(smoothX, [0, 2000], [-60, 60]);
  const layer3Y = useTransform(smoothY, [0, 1000], [-60, 60]);

  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-[#fdfdfd] dark:bg-[#050505]"
      onMouseMove={handleMouseMove}
    >
      {/* Dynamic Radial Glow - Reactive to Mouse */}
      <motion.div
        className="absolute w-[1200px] h-[1200px] rounded-full bg-cyan-500/[0.04] dark:bg-cyan-500/[0.08] blur-[160px] z-0"
        style={{
          x: useTransform(smoothX, (val) => val - 600),
          y: useTransform(smoothY, (val) => val - 600),
        }}
      />

      {/* Layer 1: The Deep Geometric Matrix */}
      <motion.div 
        style={{ x: layer1X, y: layer1Y, perspective: 1000 }}
        className="absolute inset-0 z-0 opacity-40 dark:opacity-80"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f3ff0a_1px,transparent_1px),linear-gradient(to_bottom,#00f3ff0a_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00f3ff06_1.5px,transparent_1.5px)] bg-[size:40px_40px]" />
      </motion.div>

      {/* Layer 2: High-Speed Data Streams (Logic Flow) */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`stream-${i}`}
            className="absolute w-[1px] h-full bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent"
            style={{ left: `${(i + 1) * 8}%` }}
          >
            <motion.div
              className="absolute w-[3px] h-40 bg-gradient-to-b from-cyan-400 to-transparent shadow-[0_0_15px_rgba(6,182,212,0.8)]"
              initial={{ top: "-30%" }}
              animate={{ top: "130%" }}
              transition={{ 
                duration: 3 + Math.random() * 5, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 8
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Layer 3: Particle Neural Web (Deep Depth) */}
      <motion.div style={{ x: layer2X, y: layer2Y }} className="absolute inset-0 z-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-cyan-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.8, 1],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}
      </motion.div>

      {/* Cyber-Horizon Laser Scanning (Atmospheric) */}
      <motion.div 
        className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent z-40"
        animate={{ top: ["20%", "80%", "20%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 500], [0, -100]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

  const hostOf = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const iconMap: any = {
    Bot: Bot,
    Activity: Activity,
    Zap: Zap,
    Layers: Layers,
    Globe: Globe
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 lg:pt-32 overflow-hidden border-b border-black/5 dark:border-white/5 transition-colors">
        <HeroBackground />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div 
            style={{ opacity: opacityHero, y: yHero }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >

            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              {t({ tr: '1995’ten beri teknoloji · Türkiye ve Rusya', en: 'Building technology since 1995 · Turkey and Russia', ru: 'Технологии с 1995 года · Турция и Россия' })}
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-10 leading-[1.08] text-zinc-950 dark:text-white">
              {t({ tr: 'Gelecekte yapılabileceklerin', en: 'What are the limits', ru: 'Где границы того,' })}{' '}
              <span className="block text-cyan-700 dark:text-cyan-400">
                {t({ tr: 'sınırı nedir?', en: 'of what comes next?', ru: 'что станет возможным?' })}
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-zinc-600 dark:text-zinc-400 mb-14 max-w-3xl mx-auto leading-relaxed font-light">
              {t({
                tr: "Trendyol sorularını yanıtlayan, Telegram'da satış yapan ve bilmediği yerde işi size devreden AI ürünleri geliştiriyoruz. Son söz her zaman sizde.",
                en: 'We build AI products that answer Trendyol questions, sell inside Telegram and hand the conversation to you when they are not sure. You always have the last word.',
                ru: 'Мы делаем ИИ-продукты, которые отвечают на вопросы в Trendyol, продают внутри Telegram и передают диалог вам, когда не уверены. Последнее слово всегда за вами.'
              })}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#/products"
                onClick={(e) => { const el = document.getElementById('for-you'); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); } }}
                className="w-full sm:w-auto px-12 py-5 bg-cyan-500 text-black font-black rounded-2xl hover:bg-cyan-400 transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2"
              >
                {t({ tr: 'Size uygun ürünü bulun', en: 'Find the right product', ru: 'Подобрать продукт' })}
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <a
                href={CONTACT.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-5 rounded-2xl border border-black/10 dark:border-white/15 hover:border-cyan-500/50 font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-5 h-5" />
                {t({ tr: "Telegram'dan yazın", en: 'Message us on Telegram', ru: 'Написать в Telegram' })}
              </a>

            </div>
          </motion.div>
        </div>

      </section>

      {/* Featured Products — by audience */}
      <section id="for-you" className="py-32 border-t border-black/5 dark:border-white/5 bg-zinc-50 dark:bg-[#080808]/90 relative transition-colors overflow-hidden scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-10">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight text-[#050505] dark:text-white leading-none">
                {t({ en: 'Which one is for you?', tr: 'Hangi işiniz için?', ru: 'Что подойдёт вам?' })}
              </h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-500 font-light">
                {t({
                  en: 'Each product solves one job. Pick the line that sounds like you.',
                  tr: 'Her ürün tek bir işi çözer. Size benzeyen satırı seçin.',
                  ru: 'Каждый продукт решает одну задачу. Выберите строку, которая про вас.'
                })}
              </p>
            </div>
            <a href="#/products" className="flex items-center gap-3 text-cyan-500 dark:text-cyan-400 font-black group px-8 py-4 rounded-2xl bg-cyan-500/5 hover:bg-cyan-500/10 transition-all border border-cyan-500/20">
              {t({ en: 'All products', tr: 'Tüm ürünler', ru: 'Все продукты' })} 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((offer, idx) => {
              const product = PRODUCTS.find(item => item.slug === offer.slug)!;
              const Icon = iconMap[product.icon] || Cpu;
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  whileHover={{ y: -10 }}
                  className="group relative p-10 rounded-[40px] bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 hover:border-cyan-500/40 transition-all overflow-hidden shadow-xl dark:shadow-none"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.15] transition-opacity">
                    <Icon className="w-40 h-40 text-[#050505] dark:text-white" />
                  </div>
                  <div className="mb-10 p-6 rounded-2xl bg-cyan-500/10 w-fit group-hover:bg-cyan-500/20 transition-colors relative z-10">
                    <Icon className="w-12 h-12 text-cyan-500 dark:text-cyan-400" />
                  </div>
                  <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">{t(STATUS_LABELS[product.status])}</div>
                  <p className="text-sm font-bold text-cyan-700 dark:text-cyan-400 mb-2 relative z-10">{t(offer.audience)}</p>
                  <h3 className="text-3xl font-bold mb-6 relative z-10 text-[#050505] dark:text-white tracking-tight">{t(offer.title)}</h3>
                  <p className="font-semibold mb-2">{product.name}</p>
                  <p className="text-zinc-600 dark:text-zinc-500 mb-10 line-clamp-2 relative z-10 text-lg font-light leading-relaxed">{t(product.description)}</p>
                  <ul className="space-y-4 mb-12 relative z-10">
                    {t(product.features).slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/60" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4 relative z-10">
                    {product.demoUrl && (
                      <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-black text-cyan-500 dark:text-cyan-400 hover:underline flex items-center gap-2">
                        {hostOf(product.demoUrl)}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={offer.target === 'demo' && product.demoUrl ? product.demoUrl : offer.target === 'contact' ? '#/contact' : `/products/${product.slug}/`}
                      {...(offer.target === 'demo' && product.demoUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-sm font-black text-[#050505] dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-400 flex items-center gap-3 transition-colors">
                      {t(offer.action)}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What we do — four focus areas */}
      <section className="py-32 border-t border-black/5 dark:border-white/5 bg-white dark:bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              {t({ tr: 'Dört alanda çalışıyoruz', en: 'We work in four areas', ru: 'Мы работаем в четырёх направлениях' })}
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-500 font-light">
              {t({
                tr: "1995'ten beri yazılım ve teknoloji üreten, İzmit/Kocaeli merkezli bir stüdyoyuz. Bugün Türkiye ve Rusya'daki işletmeler için yapay zekâ, mesajlaşma, kripto ve web ürünleri geliştiriyoruz.",
                en: 'We are a studio based in İzmit, Kocaeli, building software and technology since 1995. Today we build AI, messaging, crypto and web products for businesses in Turkey and Russia.',
                ru: 'Мы студия из Измита (Коджаэли), создающая софт и технологии с 1995 года. Сегодня делаем ИИ, мессенджер-, крипто- и веб-продукты для бизнеса в Турции и России.'
              })}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FOCUS.map((area) => {
              const Icon = iconMap[area.icon] || Cpu;
              const items = area.products.map(slug => PRODUCTS.find(p => p.slug === slug)).filter(Boolean) as typeof PRODUCTS;
              return (
                <div key={area.id} className="p-10 rounded-[32px] bg-zinc-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5">
                  <div className="mb-6 p-4 rounded-2xl bg-cyan-500/10 w-fit"><Icon className="w-8 h-8 text-cyan-500 dark:text-cyan-400" /></div>
                  <h3 className="text-2xl font-bold mb-3 tracking-tight">{t(area.title)}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">{t(area.text)}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map(p => (
                      <a key={p.slug} href={`/products/${p.slug}/`} className="px-4 py-2 rounded-full text-sm font-semibold border border-black/10 dark:border-white/10 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                        {p.name} <span className="text-zinc-400 font-normal">· {t(STATUS_LABELS[p.status])}</span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SoruPilotFlow />

      {/* Lab projects */}
      <section className="py-32 border-t border-black/5 dark:border-white/5 bg-white dark:bg-[#050505] relative transition-colors overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-500"><FlaskConical className="w-6 h-6" /></div>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#050505] dark:text-white leading-none">
                {t({ en: 'From the lab', tr: 'Laboratuvardan', ru: 'Из лаборатории' })}
              </h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-500 text-xl font-light">
              {t({
                en: 'Experiments and earlier builds. Repository links are provided.',
                tr: 'Denemeler ve önceki çalışmalar. Depo bağlantıları listelenir.',
                ru: 'Эксперименты и прежние разработки. Указаны ссылки на репозитории.'
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LAB_GROUPS.map((group) => (
              <div key={group.id} className="p-8 rounded-[32px] bg-zinc-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-6">{t(group.title)}</h3>
                <div className="space-y-6">
                  {group.projects.map((project) => (
                    <div key={project.name} className="flex items-start justify-between gap-4">
                      <div>
                        <a href={project.demoUrl || project.repoUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-lg text-[#050505] dark:text-white hover:text-cyan-500 transition-colors">
                          {project.name}
                        </a>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 font-light">{t(project.description)}</p>
                        {project.demoUrl && (
                          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-cyan-500 dark:text-cyan-400 hover:underline">
                            {hostOf(project.demoUrl)}
                          </a>
                        )}
                      </div>
                      <div className="flex gap-3 shrink-0 pt-1">
                        {project.demoUrl && (
                          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" title="Site" className="text-zinc-400 hover:text-cyan-500">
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
      </section>

      {/* Stats Section */}
      <section className="py-48 border-y border-black/5 dark:border-white/5 relative overflow-hidden transition-colors bg-white dark:bg-[#050505]">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 blur-[160px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-20 text-center">
            {[
              { label: { en: 'Products', tr: 'Ürün', ru: 'Продуктов' }, value: String(PRODUCTS.length), icon: Activity },
              { label: { en: 'Lab projects', tr: 'Laboratuvar projesi', ru: 'Проектов в лаборатории' }, value: String(LAB_GROUPS.reduce((n, g) => n + g.projects.length, 0)), icon: FlaskConical },
              { label: { en: 'Products with a site', tr: 'Sitesi açık ürün', ru: 'Продуктов с сайтом' }, value: String(PRODUCTS.filter(p => p.demoUrl).length), icon: Globe },
              { label: { en: 'Markets', tr: 'Pazar', ru: 'Рынки' }, value: 'TR · RU', icon: Zap }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="space-y-6 relative group"
              >
                <div className="mx-auto w-16 h-16 mb-10 text-cyan-500/20 group-hover:text-cyan-500 transition-all duration-700 transform group-hover:scale-110 group-hover:rotate-6">
                  <stat.icon className="w-full h-full" />
                </div>
                <div className="text-6xl md:text-7xl font-black tracking-tighter text-[#050505] dark:text-white leading-none">{stat.value}</div>
                <div className="text-[11px] uppercase tracking-[0.4em] text-zinc-500 dark:text-zinc-500 font-black">{t(stat.label)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* From the blog */}
      <section className="py-24 border-t border-black/5 dark:border-white/5 bg-white dark:bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{t({ tr: 'Blogdan', en: 'From the blog', ru: 'Из блога' })}</h2>
            <a href="#/blog" className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold">{t({ tr: 'Tüm yazılar', en: 'All posts', ru: 'Все статьи' })} <ArrowRight className="w-4 h-4" /></a>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[...POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(p => localizePost(p, language as BlogLang)).map(post => (
              <a key={post.slug} href={postUrl(post.slug, language as BlogLang)} className="group p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-[#0a0a0a] hover:border-cyan-500/50 transition-all">
                <div className="text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400 mb-3">{post.tags[0]}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{post.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3">{post.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* How we start */}
      <section className="py-32 border-t border-black/5 dark:border-white/5 bg-zinc-50 dark:bg-[#080808]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{t({ en: 'How we start', tr: 'Nasıl başlıyoruz', ru: 'Как мы начинаем' })}</h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-500 font-light mb-16 max-w-2xl">
            {t({
              en: 'No long contracts up front. We first make it work on your own data.',
              tr: 'Uzun bir sözleşmeyle başlamıyoruz; önce sizin verinizle çalıştığını görürsünüz.',
              ru: 'Без длинных договоров на старте. Сначала вы видите, что всё работает на ваших данных.'
            })}
          </p>
          <ol className="grid md:grid-cols-3 gap-8">
            {[
              { h: { tr: 'Yazın', en: 'Write to us', ru: 'Напишите нам' },
                p: { tr: "Telegram, WhatsApp ya da e-postayla işinizi ve en çok vaktinizi alan soruları anlatın.", en: 'Tell us on Telegram, WhatsApp or email what your business does and which questions take most of your time.', ru: 'Расскажите в Telegram, WhatsApp или по почте, чем занимается ваш бизнес и какие вопросы отнимают больше всего времени.' } },
              { h: { tr: 'Kendi verinizle kurulum', en: 'Set up on your data', ru: 'Настройка на ваших данных' },
                p: { tr: 'Ürün bilginiz, fiyatlarınız ve kurallarınızla asistanı kurarız. İlk günlerde her cevap sizin onayınızdan geçer.', en: 'We set the assistant up with your products, prices and rules. In the first days every answer goes through your approval.', ru: 'Настраиваем ассистента на ваши товары, цены и правила. В первые дни каждый ответ проходит ваше одобрение.' } },
              { h: { tr: 'Karar sizin', en: 'You decide', ru: 'Решаете вы' },
                p: { tr: 'Sonuçları görünce devam edip etmeyeceğinize, otomatik modu açıp açmayacağınıza siz karar verirsiniz.', en: 'Once you see the results, you decide whether to continue and whether to switch on auto mode.', ru: 'Увидев результат, вы решаете, продолжать ли и включать ли автоматический режим.' } },
            ].map((step, i) => (
              <li key={step.h.en} className="p-8 rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-[#0a0a0a]">
                <div className="text-cyan-500 font-mono font-bold mb-4">0{i + 1}</div>
                <h3 className="text-2xl font-bold mb-3">{t(step.h)}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{t(step.p)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Global CTA */}
      <section className="py-48 bg-[#050505] text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_130%,#00f3ff25,transparent_60%)]" />
         <div className="absolute inset-0 bg-grid-white opacity-5 pointer-events-none" />
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="max-w-4xl mx-auto">
               <motion.div
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 className="mb-10 p-5 rounded-3xl bg-white/5 border border-white/10 w-fit mx-auto"
               >
                 <Cpu className="w-12 h-12 text-cyan-400" />
               </motion.div>
               <h2 className="text-6xl md:text-8xl font-bold mb-12 tracking-tighter leading-tight">
                  {t({ 
                    en: 'Which questions keep you busy?', 
                    tr: 'Hangi sorular vaktinizi alıyor?', 
                    ru: 'Какие вопросы отнимают ваше время?' 
                  })}
               </h2>
               <p className="text-zinc-400 text-xl md:text-2xl mb-20 font-light max-w-2xl mx-auto leading-relaxed">
                  {t({
                    en: 'Tell us which questions you answer over and over. We will show you which of them an assistant can take off your plate.',
                    tr: 'Her gün tekrar tekrar cevapladığınız soruları anlatın. Hangilerini bir asistanın üstlenebileceğini birlikte görelim.',
                    ru: 'Расскажите, на какие вопросы вы отвечаете снова и снова. Покажем, какие из них может взять на себя ассистент.'
                  })}
               </p>
               <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <a
                    href={CONTACT.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-12 py-6 bg-white text-black font-black rounded-3xl hover:bg-cyan-400 transition-all text-xl shadow-2xl inline-flex items-center justify-center gap-3"
                  >
                    <Send className="w-5 h-5" />
                    {t({ en: 'Telegram', tr: 'Telegram', ru: 'Telegram' })} · {CONTACT.telegramHandle}
                  </a>
                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-12 py-6 border border-white/20 hover:border-white/50 rounded-3xl font-bold transition-all text-xl backdrop-blur-md inline-flex items-center justify-center gap-3"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
