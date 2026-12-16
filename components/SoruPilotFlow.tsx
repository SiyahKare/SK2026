import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight } from 'lucide-react';

const SoruPilotFlow: React.FC = () => {
  const { t } = useLanguage();
  const steps = [
    { h: { en: 'A question arrives', tr: 'Soru gelir', ru: 'Приходит вопрос' },
      p: { en: 'SoruPilot checks your Trendyol store for new customer questions every two minutes.', tr: 'SoruPilot, Trendyol mağazanızdaki yeni müşteri sorularını iki dakikada bir kontrol eder.', ru: 'SoruPilot каждые две минуты проверяет новые вопросы в вашем магазине Trendyol.' } },
    { h: { en: 'AI writes a draft', tr: 'Yapay zekâ taslak yazar', ru: 'ИИ готовит черновик' },
      p: { en: 'The draft is based on the product details and your store rules.', tr: 'Taslak, ürün bilgisine ve mağazanızın kurallarına dayanır.', ru: 'Черновик основан на данных товара и правилах магазина.' } },
    { h: { en: 'You approve', tr: 'Siz onaylarsınız', ru: 'Вы одобряете' },
      p: { en: 'You read it in Telegram and send it, edit it or skip it.', tr: "Telegram'da okur; gönderir, düzeltir ya da atlarsınız.", ru: 'Читаете в Telegram и отправляете, правите или пропускаете.' } },
  ];
  return (
    <section className="py-32 border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{t({ en: 'SoruPilot in three steps', tr: 'Üç adımda SoruPilot', ru: 'SoruPilot за три шага' })}</h2>
        <p className="text-xl text-zinc-600 dark:text-zinc-500 font-light mb-16 max-w-2xl">
          {t({ en: 'In development. We are looking for Trendyol sellers who want to try it early.', tr: 'Geliştirme aşamasında. Erken denemek isteyen Trendyol satıcıları arıyoruz.', ru: 'В разработке. Ищем продавцов Trendyol для раннего тестирования.' })}
        </p>
        <ol className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((s, i) => (
            <li key={s.h.en} className="p-8 rounded-3xl border border-black/5 dark:border-white/10 bg-zinc-50 dark:bg-[#0a0a0a]">
              <div className="text-cyan-500 font-mono font-bold mb-4">0{i + 1}</div>
              <h3 className="text-2xl font-bold mb-3">{t(s.h)}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{t(s.p)}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-4">
          <a href="#/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-cyan-500 text-black font-bold hover:bg-cyan-400">
            {t({ en: 'Ask for early access', tr: 'Erken erişim iste', ru: 'Запросить ранний доступ' })}<ArrowRight className="w-4 h-4" />
          </a>
          <a href="https://sorupilot.siyahkare.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-4 rounded-xl border border-black/10 dark:border-white/10 font-bold">sorupilot.siyahkare.com</a>
        </div>
      </div>
    </section>
  );
};

export default SoruPilotFlow;
