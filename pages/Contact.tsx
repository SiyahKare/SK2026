import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, MessageCircle, Mail } from 'lucide-react';
import { CONTACT } from '../content/contact';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const hello = t({
    en: 'Hello SiyahKare. My business: \nWhere customer questions come from: ',
    tr: 'Merhaba SiyahKare. İşim: \nMüşteri soruları bana şuradan geliyor: ',
    ru: 'Здравствуйте, SiyahKare. Мой бизнес: \nОткуда приходят вопросы клиентов: '
  });
  const channels = [
    { name: 'WhatsApp', value: CONTACT.whatsappNumber, icon: MessageCircle, href: `${CONTACT.whatsapp}?text=${encodeURIComponent(hello)}` },
    { name: 'Telegram', value: CONTACT.telegramHandle, icon: Send, href: CONTACT.telegram },
    { name: t({ en: 'E-mail', tr: 'E-posta', ru: 'Эл. почта' }), value: CONTACT.email, icon: Mail, href: `mailto:${CONTACT.email}?subject=SiyahKare&body=${encodeURIComponent(hello)}` },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-6">{t({ en: 'Contact', tr: 'İletişim', ru: 'Контакты' })}</h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-12">
          {t({
            en: 'Tell us your project goal, target users, required integrations and current stage. Pick whichever channel suits you.',
            tr: 'Projenizin hedefini, kullanıcılarını, gerekli entegrasyonları ve mevcut aşamasını yazın. Size uyan kanalı seçin.',
            ru: 'Опишите цель проекта, пользователей, интеграции и текущий этап. Выберите удобный канал.'
          })}
        </p>
        <p className="text-zinc-500 mb-10">{CONTACT.city}, {CONTACT.region} · {t({ tr: 'Türkiye', en: 'Turkey', ru: 'Турция' })} · {t({ tr: 'Uzaktan çalışıyoruz', en: 'We work remotely', ru: 'Работаем удалённо' })}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {channels.map(({ name, value, icon: Icon, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 hover:border-cyan-500/50 transition-all">
              <Icon className="w-8 h-8 text-cyan-500 mb-6" />
              <h2 className="font-bold text-lg mb-1">{name}</h2>
              <p className="text-zinc-500 text-sm break-all">{value}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
