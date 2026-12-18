
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, LAB_GROUPS } from '../constants.tsx';
import { ArrowRight, Bot, Activity, Zap, Globe, Cpu, Layers, FlaskConical, Languages, ExternalLink, Github } from 'lucide-react';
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
  const { t } = useLanguage();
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

            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-10 leading-[1.08] text-zinc-950 dark:text-white">
              {t({ tr: 'Gelecekte yapılabileceklerin', en: 'What are the limits', ru: 'Где границы того,' })}{' '}
              <span className="block text-cyan-700 dark:text-cyan-400">
                {t({ tr: 'sınırı nedir?', en: 'of what comes next?', ru: 'что станет возможным?' })}
              </span>
            </h1>
            
            <p className="text-lg md:text-2xl text-zinc-600 dark:text-zinc-400 mb-14 max-w-3xl mx-auto leading-relaxed font-light">
              {t({ 
                en: 'SiyahKare is an independent technology studio exploring the convergence of artificial intelligence, autonomous software and blockchain infrastructure.',
                tr: 'SiyahKare, yapay zekâ, otonom yazılım ve blokzincir altyapılarının kesişiminde yeni nesil ürünler geliştiren bağımsız bir teknoloji stüdyosudur.',
                ru: 'SiyahKare — независимая технологическая студия, создающая продукты на стыке искусственного интеллекта, автономного ПО и блокчейн-инфраструктуры.'
              })}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#/products"
                className="w-full sm:w-auto px-12 py-5 bg-cyan-500 text-black font-black rounded-2xl hover:bg-cyan-400 transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2"
              >
                {t({ tr: 'Projeleri keşfet', en: 'Explore projects', ru: 'Посмотреть проекты' })}
                <ArrowRight className="w-5 h-5" />
              </motion.a>

            </div>
          </motion.div>
        </div>

      </section>

      {/* Featured Products */}
      <section className="py-32 border-t border-black/5 dark:border-white/5 bg-zinc-50 dark:bg-[#080808]/90 relative transition-colors overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-10">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight text-[#050505] dark:text-white leading-none">
                {t({ en: 'Featured products', tr: 'Öne çıkan ürünler', ru: 'Ключевые продукты' })}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-xl font-light leading-relaxed">
                {t({ en: 'Explore selected applications across AI engineering, digital commerce and Web3. The full catalog distinguishes research, prototypes and available products.', tr: 'AI mühendisliği, dijital ticaret ve Web3 alanlarındaki seçili uygulamaları keşfedin. Ürün kataloğunda araştırmalar, prototipler ve kullanıma sunulan ürünler ayrı gösterilir.', ru: 'Изучите проекты в области ИИ, цифровой коммерции и Web3. В каталоге отдельно представлены исследования, прототипы и доступные продукты.' })}
              </p>
            </div>
            <a href="#/products" className="flex items-center gap-3 text-cyan-500 dark:text-cyan-400 font-black group px-8 py-4 rounded-2xl bg-cyan-500/5 hover:bg-cyan-500/10 transition-all border border-cyan-500/20">
              {t({ en: 'All products', tr: 'Tüm ürünler', ru: 'Все продукты' })} 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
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
                  className="group relative p-12 rounded-[40px] bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 hover:border-cyan-500/40 transition-all overflow-hidden shadow-xl dark:shadow-none"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.15] transition-opacity">
                    <Icon className="w-40 h-40 text-[#050505] dark:text-white" />
                  </div>
                  <div className="mb-10 p-6 rounded-2xl bg-cyan-500/10 w-fit group-hover:bg-cyan-500/20 transition-colors relative z-10">
                    <Icon className="w-12 h-12 text-cyan-500 dark:text-cyan-400" />
                  </div>
                  <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">{t(STATUS_LABELS[product.status])}</div>
                  <h3 className="text-3xl font-bold mb-6 relative z-10 text-[#050505] dark:text-white tracking-tight">{t(offer.title)}</h3>
                  <p className="font-semibold mb-2">{product.name}</p>
                  <p className="text-zinc-600 dark:text-zinc-500 mb-10 line-clamp-2 relative z-10 text-lg font-light leading-relaxed">{t(product.description)}</p>
                  <ul className="space-y-4 mb-12 relative z-10">
                    {t(product.features).map((feature, i) => (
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
                    <a href={`/products/${product.slug}/`} className="text-sm font-black text-[#050505] dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-400 flex items-center gap-3 transition-colors">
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
              { label: { en: 'Markets', tr: 'Pazar', ru: 'Рынки' }, value: 'TR · RU', icon: Globe },
              { label: { en: 'Site languages', tr: 'Site dili', ru: 'Языка сайта' }, value: '3', icon: Languages }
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
                    en: 'What shall we build next?', 
                    tr: 'Sırada neyi inşa edelim?', 
                    ru: 'Что создадим дальше?' 
                  })}
               </h2>
               <p className="text-zinc-400 text-xl md:text-2xl mb-20 font-light max-w-2xl mx-auto leading-relaxed">
                  {t({
                    en: 'Explore a pilot or propose a technical challenge. We define scope, evaluation criteria and deployment requirements before development.',
                    tr: 'Bir pilot proje önerin veya teknik probleminizi paylaşın. Geliştirmeden önce kapsamı, değerlendirme kriterlerini ve dağıtım gereksinimlerini belirleyelim.',
                    ru: 'Предложите пилотный проект или техническую задачу. До разработки определим объём работ, критерии оценки и требования к развёртыванию.'
                  })}
               </p>
               <div className="flex flex-col sm:flex-row gap-10 justify-center">
                  <motion.a 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="#/products" 
                    className="px-14 py-6 bg-white text-black font-black rounded-3xl hover:bg-cyan-400 transition-all text-xl shadow-2xl"
                  >
                    {t({ en: 'See products', tr: 'Ürünleri incele', ru: 'Смотреть продукты' })}
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="#/contact" 
                    className="px-14 py-6 border border-white/20 hover:border-white/50 rounded-3xl font-bold transition-all text-xl backdrop-blur-md"
                  >
                    {t({ en: 'Write to us', tr: 'Bize yazın', ru: 'Написать нам' })}
                  </motion.a>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
