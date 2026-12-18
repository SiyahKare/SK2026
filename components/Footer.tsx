import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Github, Twitter, Linkedin, Send, MessageCircle, Mail, Instagram, MapPin, Youtube } from 'lucide-react';
import { CONTACT } from '../content/contact';

const SOCIALS = [
  { label: 'X', href: CONTACT.x, icon: Twitter },
  { label: 'LinkedIn', href: CONTACT.linkedinCompany, icon: Linkedin },
  { label: 'Instagram', href: CONTACT.instagram, icon: Instagram },
  { label: 'YouTube', href: CONTACT.youtube, icon: Youtube },
  { label: 'GitHub', href: CONTACT.github, icon: Github },
  { label: 'Telegram', href: CONTACT.telegram, icon: Send },
  { label: 'WhatsApp', href: CONTACT.whatsapp, icon: MessageCircle },
  { label: 'E-mail', href: `mailto:${CONTACT.email}`, icon: Mail },
];

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const links = [
    { href: '#/products', label: { en: 'Products', tr: 'Ürünler', ru: 'Продукты' } },
    { href: '#/blog', label: { en: 'Blog', tr: 'Blog', ru: 'Блог' } },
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
            <p className="flex items-center gap-2 text-zinc-600 dark:text-zinc-500 mb-3">
              <MapPin className="w-4 h-4 text-cyan-500" />{CONTACT.city}, {CONTACT.region} · {t({ tr: 'Türkiye', en: 'Turkey', ru: 'Турция' })}
            </p>
            <p className="text-zinc-600 dark:text-zinc-500 max-w-sm mb-8">
              {t({
                en: 'AI assistants, Telegram products and business software for Turkey and Russia.',
                tr: 'Türkiye ve Rusya için AI asistanlar, Telegram ürünleri ve işletme yazılımları.',
                ru: 'ИИ-ассистенты, продукты для Telegram и софт для бизнеса в Турции и России.'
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
