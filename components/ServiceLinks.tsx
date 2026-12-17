import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import services from '../content/seo-services.json';

const ServiceLinks: React.FC = () => {
  const { language, t } = useLanguage();
  const locale = language === 'tr' ? 'tr' : 'en';
  return (
    <section className="py-24 border-t border-black/5 dark:border-white/5 bg-white dark:bg-[#050505] transition-colors" aria-labelledby="services-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="services-title" className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-[#050505] dark:text-white">
          {t({ tr: 'Hizmetlerimiz', en: 'Our services', ru: 'Наши услуги' })}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" lang={locale}>
          {services.map(service => (
            <a href={(locale === 'en' ? '/en' : '') + '/services/' + service.slug + '/'} key={service.slug}
              className="group flex flex-col gap-4 p-7 rounded-2xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] hover:border-cyan-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500 transition-colors">
              <h3 className="text-xl font-bold text-[#050505] dark:text-white">{service[locale].title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">{service[locale].description}</p>
              <span className="flex gap-2 items-center text-cyan-700 dark:text-cyan-400 font-semibold">{service[locale].cta}<ArrowRight className="w-4 h-4" aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ServiceLinks;
