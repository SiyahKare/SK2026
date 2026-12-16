import React from 'react';
import { ArrowRight, ArrowUpRight, Bot, Zap, Globe, Layers, Activity, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../constants.tsx';
import SoruPilotFlow from '../components/SoruPilotFlow';

const Home: React.FC = () => {
  const { t } = useLanguage();
  const icons = { Bot, Zap, Globe, Layers, Activity };
  return <div className="overflow-hidden">
    <section className="bg-[#101010] text-white pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="font-mono text-sm tracking-widest text-orange-400 mb-8">SIYAHKARE / STUDIO / 2027</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.05]">{t({tr:'İşletmeler için yapay zekâ. Gerçek işler için yazılım.',en:'AI for business. Software for real work.',ru:'ИИ для бизнеса. Софт для настоящих задач.'})}</h1>
          <p className="text-lg text-zinc-400 mt-7 max-w-xl leading-relaxed">{t({tr:'Müşteri iletişimini ve satış süreçlerini kolaylaştıran yapay zekâ asistanları ve Telegram ürünleri geliştiriyoruz.',en:'We build AI assistants and Telegram products that simplify customer communication and sales.',ru:'Мы создаём ИИ-ассистентов и продукты Telegram для общения с клиентами и продаж.'})}</p>
          <div className="flex flex-wrap gap-4 mt-9"><a href="#/products/sorupilot" className="inline-flex items-center gap-3 bg-orange-400 hover:bg-orange-300 text-black font-bold px-6 py-4 rounded-xl">SoruPilot <ArrowRight size={18}/></a><a href="#/products" className="border border-white/20 rounded-xl px-6 py-4 font-semibold">{t({tr:'Ürünleri keşfet',en:'Explore products',ru:'Все продукты'})}</a></div>
        </div>
        <div className="rounded-3xl border border-white/15 bg-[#191919] p-6 md:p-9">
          <div className="flex items-center justify-between gap-3 mb-10"><span className="font-mono text-xs text-zinc-400">01 / FEATURED PRODUCT</span><span className="text-xs text-orange-300 border border-orange-400/30 px-3 py-1 rounded-full">{t({tr:'Geliştiriliyor',en:'In development',ru:'В разработке'})}</span></div>
          <Bot className="text-orange-400 mb-5" size={40}/><h2 className="text-4xl font-bold">SoruPilot</h2>
          <p className="text-zinc-400 mt-4">{t({tr:'Trendyol satıcıları için müşteri sorularına yapay zekâ destekli yanıt taslakları ve Telegram üzerinden onay.',en:'AI-assisted customer answer drafts for Trendyol sellers, with approval through Telegram.',ru:'Черновики ответов для продавцов Trendyol с подтверждением через Telegram.'})}</p>
          <div className="border-t border-white/10 mt-8 pt-6"><p className="text-xs text-zinc-400 mb-2">{t({tr:'Planlanan abonelik fiyatı',en:'Planned subscription price',ru:'Планируемая цена подписки'})}</p><p className="text-4xl font-bold">990 TL <span className="text-base text-zinc-400 font-normal">/ {t({tr:'ay',en:'month',ru:'мес.'})}</span></p><a href="#/contact" className="mt-6 inline-flex gap-2 items-center text-orange-300 font-semibold">{t({tr:'Ürün hakkında bilgi al',en:'Ask about the product',ru:'Узнать о продукте'})}<ArrowUpRight size={17}/></a></div>
        </div>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <p className="font-mono text-xs tracking-widest text-orange-600 dark:text-orange-400 mb-4">02 / PRODUCTS</p>
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-10">{t({tr:'Ürün portföyümüz',en:'Our products',ru:'Наши продукты'})}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PRODUCTS.map(p=>{const Icon=icons[p.icon as keyof typeof icons] || Bot;return <article key={p.id} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-7 flex flex-col gap-5">
          <div className="flex justify-between items-center"><Icon size={27} className="text-orange-600 dark:text-orange-400"/><span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{p.status==='live'?t({tr:'Yayında',en:'Live',ru:'Запущен'}):t({tr:'Geliştiriliyor',en:'In development',ru:'В разработке'})}</span></div>
          <h3 className="text-2xl font-bold">{p.name}</h3><p className="text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">{t(p.description)}</p>
          <a href={'#/products/'+p.slug} className="font-semibold inline-flex gap-2 items-center">{t({tr:'Ürünü incele',en:'Product details',ru:'Подробнее'})}<ArrowRight size={17}/></a>
          {p.status==='live' && p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="text-orange-600 dark:text-orange-400 inline-flex gap-2 items-center">{t({tr:'Canlı demo',en:'Live demo',ru:'Демо'})}<ArrowUpRight size={16}/></a>}
        </article>})}
      </div>
    </section>
    <SoruPilotFlow />
    <section className="bg-zinc-100 dark:bg-zinc-900 py-20"><div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10"><div><p className="font-mono text-xs tracking-widest text-orange-600 dark:text-orange-400 mb-4">03 / PRINCIPLES</p><h2 className="text-4xl font-bold tracking-tight">NO HYPE.<br/>REAL SYSTEMS.</h2></div><div className="space-y-5">{[t({tr:'Ürün durumlarını açıkça paylaşırız.',en:'We communicate product status clearly.',ru:'Мы открыто сообщаем статус продуктов.'}),t({tr:'Kanıtsız başarı veya gelir vaadi vermeyiz.',en:'No unsupported success or revenue promises.',ru:'Без необоснованных обещаний успеха или дохода.'}),t({tr:'Gizlilik ve insan denetimini önemsiyoruz.',en:'We value privacy and human oversight.',ru:'Мы ценим конфиденциальность и контроль человека.'})].map(item=><p key={item} className="flex gap-3 items-start"><CheckCircle2 className="shrink-0 text-orange-600 dark:text-orange-400" size={21}/>{item}</p>)}</div></div></section>
    <section className="max-w-7xl mx-auto px-6 py-20"><h2 className="text-4xl font-bold mb-5">{t({tr:'İşletmeniz için ne geliştirebiliriz?',en:'What can we build for your business?',ru:'Что мы можем создать для вашего бизнеса?'})}</h2><a href="#/contact" className="inline-flex items-center gap-3 bg-orange-400 text-black px-6 py-4 rounded-xl font-bold">{t({tr:'Bize ulaşın',en:'Contact us',ru:'Связаться'})}<ArrowRight size={18}/></a></section>
  </div>;
};
export default Home;
