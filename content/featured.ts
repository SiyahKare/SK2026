// Ana sayfada "Hangi işiniz için?" bölümü.
// Her kart bir müşteri tipini, satışa en yakın bir ürüne bağlar.
export type FeaturedTarget = 'detail' | 'demo' | 'contact';

export const featured: {
  slug: string;
  audience: Record<'tr' | 'en' | 'ru', string>;
  title: Record<'tr' | 'en' | 'ru', string>;
  action: Record<'tr' | 'en' | 'ru', string>;
  target?: FeaturedTarget;
}[] = [
  {
    slug: 'sorupilot',
    audience: { tr: 'Trendyol satıcısıysanız', en: 'If you sell on Trendyol', ru: 'Если вы продаёте на Trendyol' },
    title: { tr: 'Müşteri sorularını beklemeden cevaplayın', en: 'Answer customer questions without the wait', ru: 'Отвечайте на вопросы покупателей без задержек' },
    action: { tr: 'Erken erişim iste', en: 'Ask for early access', ru: 'Запросить ранний доступ' },
    target: 'contact',
  },
  {
    slug: 'mabeyn',
    audience: { tr: "Müşterileriniz Telegram'dan yazıyorsa", en: 'If customers message you on Telegram', ru: 'Если клиенты пишут вам в Telegram' },
    title: { tr: 'Hesabınızdan cevap veren AI asistan', en: 'An AI assistant that replies from your account', ru: 'ИИ-ассистент, который отвечает с вашего аккаунта' },
    action: { tr: 'Mabeyn’i incele', en: 'Explore Mabeyn', ru: 'О Mabeyn' },
  },
  {
    slug: 'botfabrika',
    audience: { tr: 'Kanal ya da topluluk yönetiyorsanız', en: 'If you run a channel or community', ru: 'Если вы ведёте канал или сообщество' },
    title: { tr: 'Kendi AI botunuzu kodsuz kurun', en: 'Set up your own AI bot, no code', ru: 'Свой ИИ-бот без кода' },
    action: { tr: 'BotFabrika’yı incele', en: 'Explore BotFabrika', ru: 'О BotFabrika' },
  },
  {
    slug: 'stars',
    audience: { tr: 'Dijital ürün ya da abonelik satıyorsanız', en: 'If you sell digital products or subscriptions', ru: 'Если вы продаёте цифровые товары или подписки' },
    title: { tr: "Telegram'ın içinde mağaza açın", en: 'Open a shop inside Telegram', ru: 'Откройте магазин внутри Telegram' },
    action: { tr: 'Kurulum paketini gör', en: 'See the setup package', ru: 'Посмотреть пакет настройки' },
  },
  {
    slug: 'okoshko',
    audience: { tr: "Rusya'da küçük işletmeniz varsa", en: 'If you run a small business in Russia', ru: 'Если у вас малый бизнес в России' },
    title: { tr: 'Müşterilerinizi karşılayan AI ön masa', en: 'An AI front desk for your customers', ru: 'ИИ-администратор для ваших клиентов' },
    action: { tr: 'Canlı demoyu dene', en: 'Try the live demo', ru: 'Попробовать демо' },
    target: 'demo',
  },
  {
    slug: 'yahyakaptanusta',
    audience: { tr: 'Usta ya da nakliye arıyorsanız', en: 'If you need a tradesperson or movers', ru: 'Если нужен мастер или переезд' },
    title: { tr: 'Talebinizi bırakın, size dönelim', en: 'Leave a request and we get back to you', ru: 'Оставьте заявку, и мы свяжемся с вами' },
    action: { tr: 'Talep oluştur', en: 'Make a request', ru: 'Оставить заявку' },
    target: 'demo',
  },
];
