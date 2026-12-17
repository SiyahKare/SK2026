import React, { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import PickupDemo from '../components/PickupDemo';
import DatasetValidator from '../components/DatasetValidator';
import { PRODUCTS } from '../constants.tsx';
import { productIconMap, StatusBadge } from './Products';
import {
  Cpu,
  ArrowLeft,
  ShieldCheck,
  ExternalLink,
  Share2,
  Check,
  ArrowRight,
  Github
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductDetailProps {
  slug: string;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ slug }) => {
  const { t } = useLanguage();
  const product = useMemo(() => PRODUCTS.find(p => p.slug === slug), [slug]);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-4xl font-bold mb-4">{t({ en: 'Product not found', tr: 'Ürün bulunamadı', ru: 'Продукт не найден' })}</h1>
        <a href="#/products" className="text-cyan-400 hover:underline">{t({ en: 'Back to products', tr: 'Ürünlere dön', ru: 'Назад к продуктам' })}</a>
      </div>
    );
  }

  const Icon = productIconMap[product.icon] || Cpu;

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.05]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute inset-0 bg-grid-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.a
          href="#/products"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-cyan-500 transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          {t({ en: 'Back to products', tr: 'Ürünlere dön', ru: 'Назад к продуктам' })}
        </motion.a>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="p-5 bg-cyan-500/10 rounded-2xl w-fit border border-cyan-500/20">
                  <Icon className="w-12 h-12 text-cyan-500" />
                </div>
                <button
                  onClick={handleShare}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-500 hover:text-cyan-500 hover:border-cyan-500/30 transition-all flex items-center gap-2"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div key="check" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span className="text-xs font-bold text-green-500 uppercase tracking-widest">{t({ en: 'Copied', tr: 'Kopyalandı', ru: 'Копировано' })}</span>
                      </motion.div>
                    ) : (
                      <motion.div key="share" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="flex items-center gap-2">
                        <Share2 className="w-5 h-5" />
                        <span className="text-xs font-bold uppercase tracking-widest">{t({ en: 'Share', tr: 'Paylaş', ru: 'Поделиться' })}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <div className="mb-4"><StatusBadge status={product.status} /></div>
              <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tighter text-[#050505] dark:text-white">{product.name}</h1>
              <p className="text-2xl text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-6">{t(product.description)}</p>
              {slug === 'nasip-business' && <PickupDemo />}
              <p className="text-zinc-600 dark:text-zinc-400 leading-loose mb-12">{t(product.longDescription)}</p>

              <div className="flex flex-col sm:flex-row gap-6 mb-16">
                <motion.a whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} href="#/contact" className="group px-10 py-6 bg-cyan-500 text-black font-black rounded-[24px] shadow-[0_0_40px_rgba(6,182,212,0.2)] flex items-center justify-center gap-3 transition-all hover:bg-cyan-400 flex-1">
                  <span className="text-lg">{t({ en: 'Request a demo', tr: 'Demo iste', ru: 'Запросить демо' })}</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
                {product.demoUrl && (
                  <motion.a whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="px-10 py-6 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 text-[#050505] dark:text-white font-black rounded-[24px] flex items-center justify-center gap-3 transition-all flex-1">
                    <ExternalLink className="w-6 h-6 text-cyan-500" />
                    <span className="text-lg">{t({ en: 'Live demo', tr: 'Canlı demo', ru: 'Живое демо' })}</span>
                  </motion.a>
                )}
                {product.repoUrl && (
                  <motion.a whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} href={product.repoUrl} target="_blank" rel="noopener noreferrer" className="px-10 py-6 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 text-[#050505] dark:text-white font-black rounded-[24px] flex items-center justify-center gap-3 transition-all flex-1">
                    <Github className="w-6 h-6 text-cyan-500" />
                    <span className="text-lg">GitHub</span>
                  </motion.a>
                )}
              </div>
            </div>

            {product.slug === "dataset-studio" && <DatasetValidator />}
            <div className="space-y-6">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500">{t({ en: 'What it does', tr: 'Neler yapar', ru: 'Что умеет' })}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t(product.features).map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-zinc-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5">
                    <ShieldCheck className="w-5 h-5 text-cyan-500" />
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-8 lg:sticky lg:top-32">
            <div className="p-8 rounded-[40px] bg-zinc-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 shadow-2xl">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 mb-8">{t({ en: 'At a glance', tr: 'Kısaca', ru: 'Кратко' })}</h3>
              <div className="grid grid-cols-2 gap-8">
                {product.specs.map((spec, i) => (
                  <div key={i}>
                    <div className="text-xs text-zinc-500 uppercase font-bold mb-1">{t(spec.label)}</div>
                    <div className="text-xl font-bold text-[#050505] dark:text-white tracking-tight">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-[40px] bg-zinc-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 mb-6">{t({ en: 'Built with', tr: 'Teknolojiler', ru: 'Технологии' })}</h3>
              <div className="flex flex-wrap gap-2">
                {product.stack.map((tech) => (
                  <span key={tech} className="px-3 py-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-xs font-mono font-black text-zinc-500 uppercase">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
