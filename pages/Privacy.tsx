import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../content/contact';

const Privacy: React.FC = () => {
  const { t } = useLanguage();
  const items = [
    { h: { en: 'Visitor statistics', tr: 'Ziyaretçi ölçümü', ru: 'Статистика посещений' },
      p: { en: 'We use Vercel Web Analytics to count page views and see which sites visitors come from. It does not use cookies.',
           tr: 'Sayfa görüntülemelerini saymak ve ziyaretçilerin hangi siteden geldiğini görmek için Vercel Web Analytics kullanırız. Çerez kullanmaz.',
           ru: 'Мы используем Vercel Web Analytics, чтобы считать просмотры и видеть, с каких сайтов приходят посетители. Файлы cookie не используются.' } },
    { h: { en: 'What this site collects', tr: 'Bu site ne toplar', ru: 'Что собирает сайт' },
      p: { en: 'This site has no accounts or advertising trackers. The enquiry builder prepares drafts and optional files locally; it does not submit them automatically. Your language and theme choice are stored only in your browser.',
           tr: 'Sitede üyelik veya reklam takibi yok. Talep oluşturucu taslakları ve isteğe bağlı dosyaları yerel olarak hazırlar; otomatik göndermez. Dil ve tema seçiminiz yalnızca kendi tarayıcınızda saklanır.',
           ru: 'На сайте нет учётных записей и рекламных трекеров. Запросы и необязательные файлы готовятся локально без автоматической отправки. Язык и тема сохраняются только в вашем браузере.' } },
    { h: { en: 'Third parties', tr: 'Üçüncü taraflar', ru: 'Третьи стороны' },
      p: { en: 'The hosting provider keeps technical server logs. Fonts are loaded from Google Fonts, so Google receives your IP address.',
           tr: 'Barındırma sağlayıcısı teknik sunucu kayıtları tutar. Yazı tipleri Google Fonts\'tan yüklendiği için IP adresiniz Google\'a ulaşır.',
           ru: 'Хостинг-провайдер ведёт технические журналы сервера. Шрифты загружаются из Google Fonts, поэтому Google получает ваш IP-адрес.' } },
    { h: { en: 'When you write to us', tr: 'Bize yazdığınızda', ru: 'Когда вы нам пишете' },
      p: { en: 'We use your name, contact details and message only to reply to you. You can ask us to delete them.',
           tr: 'Adınızı, iletişim bilginizi ve mesajınızı yalnızca size dönmek için kullanırız. Silinmesini isteyebilirsiniz.',
           ru: 'Ваше имя, контакты и сообщение используются только для ответа. Вы можете попросить их удалить.' } },
    { h: { en: 'Responsible person', tr: 'Sorumlu', ru: 'Ответственный' },
      p: { en: 'Onur Mutlu', tr: 'Onur Mutlu', ru: 'Onur Mutlu' } },
  ];
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-5xl font-bold mb-12">{t({ en: 'Privacy', tr: 'Gizlilik', ru: 'Конфиденциальность' })}</h1>
        {items.map((i) => (
          <section key={i.h.en} className="mb-10">
            <h2 className="text-2xl font-bold mb-3">{t(i.h)}</h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{t(i.p)}</p>
          </section>
        ))}
        <a href={`mailto:${CONTACT.email}`} className="text-cyan-500 hover:underline">{CONTACT.email}</a>
      </div>
    </div>
  );
};

export default Privacy;
