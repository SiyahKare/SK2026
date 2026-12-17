import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Github, Twitter, Linkedin, Send, MessageCircle, Mail } from 'lucide-react';
import { CONTACT } from '../content/contact';

const SOCIALS = [
  { label: 'X', href: CONTACT.x, icon: Twitter },
  { label: 'LinkedIn', href: CONTACT.linkedin, icon: Linkedin },
  { label: 'GitHub', href: CONTACT.github, icon: Github },
  { label: 'Telegram', href: CONTACT.telegram, icon: Send },
  { label: 'WhatsApp', href: CONTACT.whatsapp, icon: MessageCircle },
  { label: 'E-mail', href: `mailto:${CONTACT.email}`, icon: Mail },
];

const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const servicePrefix = language === 'tr' ? '' : '/en';
  const links = [
    { href: servicePrefix + '/services/ai-visibility-audit/', label: { en: 'AI Visibility Audit', tr: 'AI Görünürlük Analizi', ru: 'Аудит видимости ИИ' } },
    { href: servicePrefix + '/services/seo-geo-implementation/', label: { en: 'SEO / GEO Services', tr: 'SEO / GEO Hizmetleri', ru: 'Услуги SEO / GEO' } },
    { href: '#/products', label: { en: 'Products', tr: 'Ürünler', ru: 'Продукты' } },
    { href: '#/about', label: { en: 'About', tr: 'Hakkımızda', ru: 'О нас' } },
    { href: '#/dao', label: { en: 'DAO (experiment)', tr: 'DAO (deneme)', ru: 'DAO (эксперимент)' } },
    { href: '#/contact', label: { en: 'Contact', tr: 'İletişim', ru: 'Контакты' } },
    { href: '#/privacy', label: { en: 'Privacy', tr: 'Gizlilik', ru: 'Конфиденциальность' } },
  ];

  return (
    <footer className="bg-white dark:bg-[#050505] border-t border-black/5 dark:border-white/5 pt-20 pb-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-6 tracking-tighter text-[#050505] dark:text-white">
              Siyah<span className="text-cyan-400">Kare</span>
            </h3>
            <p className="text-zinc-600 dark:text-zinc-500 max-w-sm mb-8">
              {t({
                en: 'AI assistants and Telegram products that help businesses answer customers and sell.',
                tr: 'İşletmelerin müşteriye cevap vermesine ve satış yapmasına yardım eden yapay zekâ asistanları ve Telegram ürünleri.',
                ru: 'ИИ-ассистенты и продукты для Telegram, которые помогают бизнесу отвечать клиентам и продавать.'
              })}
            </p>
            <div className="flex flex-wrap gap-4">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="p-3 rounded-full bg-black/5 dark:bg-white/5 hover:bg-cyan-500/20 hover:text-cyan-400 transition-all border border-black/5 dark:border-white/5 text-zinc-600 dark:text-zinc-400">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <ul className="space-y-4 text-zinc-600 dark:text-zinc-500">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-cyan-400 transition-colors">{t(l.label)}</a></li>
            ))}
          </ul>
        </div>

        <div className="pt-8 border-t border-black/5 dark:border-white/5 text-zinc-500 text-sm">
          © {new Date().getFullYear()} SiyahKare
        </div>
      </div>
    </footer>
  );
};

export default Footer;

