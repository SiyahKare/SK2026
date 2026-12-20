import React, { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import PickupDemo from '../components/PickupDemo';
import DatasetValidator from '../components/DatasetValidator';
import ProductShowcase from '../components/ProductShowcase';
import ProductGuide from '../components/ProductGuide';
import { contactLink, productOffers, l } from '../content/productOffers';
import { exampleLabels, productExamples } from '../content/productExamples';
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

type LocalCopy = { tr: string; en: string; ru: string };
const pilotDetails: Record<string, { scenario: LocalCopy; metric: LocalCopy }> = {
  "growth-engine": {
    "scenario": {
      "tr": "Pazarlama ekipleri ve ajanslar için lead takibi, kampanya ve satış verilerini tek süreçte değerlendirme.",
      "en": "For agencies and marketing teams reviewing leads, campaigns and sales in one workflow.",
      "ru": "Для агентств и маркетинговых команд: лиды, кампании и продажи в едином процессе."
    },
    "metric": {
      "tr": "Lead kayıtlarının bütünlüğü ve takip süresi",
      "en": "Lead record completeness and follow-up time",
      "ru": "Полнота записей и время обработки лидов"
    }
  },
  "answerrank": {
    "scenario": {
      "tr": "SEO ekipleri için marka sorgularında AI yanıtlarını ve kaynaklarını karşılaştırma.",
      "en": "For SEO teams comparing AI answers and citations across brand queries.",
      "ru": "Для SEO-команд: сравнение ответов ИИ и источников по запросам бренда."
    },
    "metric": {
      "tr": "Kaynak doğruluğu ve sorgu kapsama oranı",
      "en": "Citation accuracy and query coverage",
      "ru": "Точность источников и охват запросов"
    }
  },
  "vibeshield": {
    "scenario": {
      "tr": "Yazılım ekipleri için izinli bir kod tabanındaki riskleri insan incelemesine hazırlama.",
      "en": "For software teams preparing risks in an authorized codebase for human review.",
      "ru": "Для команд разработки: подготовка рисков разрешённой кодовой базы к проверке."
    },
    "metric": {
      "tr": "Doğrulanmış bulgular ve yanlış pozitif oranı",
      "en": "Verified findings and false-positive rate",
      "ru": "Подтверждённые находки и доля ложных срабатываний"
    }
  },
  "stablerecon": {
    "scenario": {
      "tr": "Finans operasyonları için zincir üstü transferleri muhasebe kayıtlarıyla karşılaştırma.",
      "en": "For finance operations comparing on-chain transfers with accounting records.",
      "ru": "Для финансовых команд: сравнение ончейн-переводов с учётными записями."
    },
    "metric": {
      "tr": "Eşleşme doğruluğu ve açıklanamayan farklar",
      "en": "Matching accuracy and unexplained discrepancies",
      "ru": "Точность сверки и необъяснённые расхождения"
    }
  },
  "agentledger": {
    "scenario": {
      "tr": "AI ekipleri için ajan yürütmelerinin maliyet, olay ve onay izlerini inceleme.",
      "en": "For AI teams reviewing agent run costs, events and approvals.",
      "ru": "Для ИИ-команд: анализ затрат, событий и согласований агентов."
    },
    "metric": {
      "tr": "Olay kaydı bütünlüğü ve izlenebilirlik",
      "en": "Event completeness and traceability",
      "ru": "Полнота журналов и прослеживаемость"
    }
  },
  "contractdelta": {
    "scenario": {
      "tr": "Hukuk ve satın alma ekipleri için iki sözleşme sürümündeki değişiklikleri incelemeye hazırlama.",
      "en": "For legal and procurement teams preparing changes between contract versions for review.",
      "ru": "Для юридических команд и закупок: подготовка изменений версий договоров к проверке."
    },
    "metric": {
      "tr": "Madde farklarının doğruluğu ve inceleme süresi",
      "en": "Clause diff accuracy and review time",
      "ru": "Точность различий и время проверки"
    }
  },
  "modelforge": {
    "scenario": {
      "tr": "Alan odaklı model geliştiren ekipler için temel model ile adaptör performansını karşılaştırma.",
      "en": "For domain AI teams comparing base model and adapter performance.",
      "ru": "Для команд ИИ: сравнение базовой модели и адаптера."
    },
    "metric": {
      "tr": "Ayrılmış test setinde kalite ve GPU maliyeti",
      "en": "Held-out evaluation quality and GPU cost",
      "ru": "Качество на тестовой выборке и стоимость GPU"
    }
  },
  "nasip-business": {
    "scenario": {
      "tr": "Restoranlar için QR menüden örnek sipariş ve işletme iş akışını değerlendirme.",
      "en": "For restaurants evaluating QR menus, sample orders and operator workflows.",
      "ru": "Для ресторанов: оценка QR-меню, пробных заказов и рабочих процессов."
    },
    "metric": {
      "tr": "Sipariş doğruluğu ve işlem süresi",
      "en": "Order accuracy and processing time",
      "ru": "Точность заказов и время обработки"
    }
  },
  "stars": {
    "scenario": {
      "tr": "Telegram içerik üreticileri için dijital ürün satış akışını değerlendirme.",
      "en": "For Telegram creators evaluating digital product sales flows.",
      "ru": "Для авторов Telegram: оценка процесса продажи цифровых товаров."
    },
    "metric": {
      "tr": "Test siparişinin tamamlanması ve teslimat doğruluğu",
      "en": "Test order completion and delivery accuracy",
      "ru": "Завершение тестового заказа и точность доставки"
    }
  }
};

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
  const pilot = pilotDetails[slug];
  const example = productExamples[slug];
  const related = PRODUCTS.filter(p => p.slug !== slug && p.category === product.category).slice(0, 3);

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
                <motion.a whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} href={contactLink(product.slug)} className="group px-10 py-6 bg-cyan-500 text-black font-black rounded-[24px] shadow-[0_0_40px_rgba(6,182,212,0.2)] flex items-center justify-center gap-3 transition-all hover:bg-cyan-400 flex-1">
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

            {productOffers[product.slug] && <section className="space-y-4" aria-labelledby="offer-title">
              <h2 id="offer-title" className="text-3xl font-bold tracking-tight">{t(l("Pilot ve hizmet teklifleri", "Pilot and service offers", "Пилоты и услуги"))}</h2>
              {productOffers[product.slug]?.map(offer => <article key={offer.id} className="p-5 sm:p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-bold text-lg">{t(offer.title)}</h3><span className="font-mono font-bold text-cyan-700 dark:text-cyan-400">{t(offer.price)}</span></div>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t(offer.scope)}</p>
                <a href={contactLink(product.slug, offer.id)} className="inline-flex items-center gap-2 text-sm font-bold text-cyan-700 dark:text-cyan-400 hover:underline">{t(l("Kapsamı görüş", "Discuss scope", "Обсудить объём"))}<ArrowRight className="w-4 h-4" /></a>
              </article>)}
              <p className="text-xs text-zinc-500">{t(l("Gösterilen fiyatlar teklif başlangıcıdır; kapsam ve uygunluk teyit edilmeden ödeme alınmaz.", "Prices are indicative starting offers; no payment before scope and availability confirmation.", "Цены ориентировочные; оплата только после согласования объёма и доступности."))}</p>
            </section>}
            {example && (
              <section className="space-y-5" aria-labelledby="pilot-example">
                <h2 id="pilot-example" className="text-3xl font-bold tracking-tight">{t(exampleLabels.title)}</h2>
                <dl className="grid gap-3">
                  {(['sample', 'output', 'limit'] as const).map(key => (
                    <div key={key} className="p-5 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-black/10 dark:border-white/10">
                      <dt className="font-bold mb-2">{t(exampleLabels[key])}</dt>
                      <dd className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{t(example[key])}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {product.slug === "dataset-studio" && <DatasetValidator />}
            <ProductShowcase slug={product.slug} />
            <section className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight">{t({tr:'Uygulama ve değerlendirme',en:'Application and evaluation',ru:'Применение и оценка'})}</h2>
              {pilot && <div className="p-6 rounded-2xl border border-black/10 dark:border-white/10"><h3 className="font-bold mb-3">{t({tr:'Örnek kullanım senaryosu',en:'Example use case',ru:'Пример применения'})}</h3><p className="text-zinc-600 dark:text-zinc-400">{t(pilot.scenario)}</p></div>}
              <p className="text-zinc-600 dark:text-zinc-400">{t({tr:'Önerilen pilot süreci aşağıdadır. Kapsam, erişim ve teslimatlar ürünün mevcut aşamasına göre ayrıca doğrulanır.',en:'Suggested pilot process below. Scope, access and deliverables are confirmed separately based on the current product stage.',ru:'Ниже предложен процесс пилота. Объём, доступ и результаты уточняются с учётом текущей стадии продукта.'})}</p>
              <ol className="space-y-3">{[{tr:'İhtiyaç, veri izinleri ve kapsamı belirle',en:'Define needs, data permissions and scope',ru:'Определить задачи, доступ к данным и объём'},{tr:'Sınırlı örnek üzerinde deneme planla',en:'Plan a trial on a limited sample',ru:'Запланировать тест на ограниченной выборке'},{tr:'Sonuçları kabul kriterleriyle karşılaştır',en:'Compare results with acceptance criteria',ru:'Сравнить результаты с критериями приёмки'}].map((step,i)=><li key={i} className="p-4 rounded-xl bg-zinc-50 dark:bg-white/5 flex gap-4"><span className="text-cyan-500 font-mono">0{i+1}</span>{t(step)}</li>)}</ol>
              {pilot && <div className="p-6 rounded-2xl border border-cyan-500/20"><h3 className="font-bold mb-2">{t({tr:'Önerilen başarı kriterleri',en:'Suggested success metrics',ru:'Предлагаемые критерии успеха'})}</h3><p>{t(pilot.metric)}</p></div>}
            </section>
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
        <ProductGuide key={product.slug} product={product} />
        {related.length > 0 && <section className="mt-24"><h2 className="text-3xl font-bold mb-8">{t({tr:'Aynı teknoloji alanındaki ürünler',en:'Explore related technologies',ru:'Другие продукты этого направления'})}</h2><div className="grid md:grid-cols-3 gap-6">{related.map(p => <a key={p.slug} href={`#/products/${p.slug}`} className="p-6 rounded-2xl border border-black/10 dark:border-white/10 hover:border-cyan-500"><StatusBadge status={p.status}/><h3 className="font-bold text-xl my-3">{p.name}</h3><p className="text-zinc-500">{t(p.description)}</p></a>)}</div></section>}
      </div>
    </div>
  );
};

export default ProductDetail;
