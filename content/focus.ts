// SiyahKare'nin dört çalışma alanı. Her alan, sitede gerçekten listelenen ürünlere bağlanır.
// Ana sayfa, Hakkımızda ve arama motorları için üretilen statik metin bu listeyi kullanır.
type T = Record<'tr' | 'en' | 'ru', string>;

export const FOCUS: { id: string; icon: string; title: T; text: T; products: string[] }[] = [
  {
    id: 'ai',
    icon: 'Bot',
    title: { tr: 'Yapay zekâ ve otomasyon', en: 'AI and automation', ru: 'ИИ и автоматизация' },
    text: {
      tr: 'Müşteri sorularını yanıtlayan AI asistanlar; satış ve destek akışlarını otomatikleştiren, emin olmadığında işi insana devreden sistemler.',
      en: 'AI assistants that answer customer questions, and systems that automate sales and support flows and hand over to a person when unsure.',
      ru: 'ИИ-ассистенты, отвечающие на вопросы клиентов, и системы, автоматизирующие продажи и поддержку и передающие диалог человеку, когда не уверены.',
    },
    products: ['sorupilot', 'mabeyn', 'okoshko'],
  },
  {
    id: 'messaging',
    icon: 'Zap',
    title: { tr: 'Telegram ve mesajlaşma ürünleri', en: 'Telegram and messaging products', ru: 'Продукты для Telegram и мессенджеров' },
    text: {
      tr: "Telegram botları, Mini App'ler ve Telegram Stars ile ödeme. WhatsApp ve Instagram kanalları geliştirme aşamasında.",
      en: 'Telegram bots, Mini Apps and Telegram Stars payments. WhatsApp and Instagram channels are in development.',
      ru: 'Telegram-боты, Mini App и оплата через Telegram Stars. Каналы WhatsApp и Instagram в разработке.',
    },
    products: ['botfabrika', 'stars', 'mabeyn'],
  },
  {
    id: 'crypto',
    icon: 'Layers',
    title: { tr: 'Kripto ve token altyapısı', en: 'Crypto and token infrastructure', ru: 'Крипто и токены' },
    text: {
      tr: 'Zincir üstü veri analizi, akıllı kontratlar ve token tabanlı sadakat modelleri üzerine araştırma ve prototipler. Yatırım tavsiyesi ya da getiri vaadi içermez.',
      en: 'Research and prototypes on on-chain analytics, smart contracts and token-based loyalty models. No investment advice or return promises.',
      ru: 'Исследования и прототипы: ончейн-аналитика, смарт-контракты и программы лояльности на токенах. Без инвестиционных советов и обещаний дохода.',
    },
    products: ['solradar', 'seferverse-1789', 'stablerecon'],
  },
  {
    id: 'web',
    icon: 'Globe',
    title: { tr: 'Web ve SaaS geliştirme', en: 'Web and SaaS development', ru: 'Веб и SaaS-разработка' },
    text: {
      tr: 'Talep toplayan web siteleri, işletme panelleri, QR menü ve sipariş sistemleri; CRM ve büyüme entegrasyonları.',
      en: 'Request-collecting websites, business dashboards, QR menu and ordering systems, plus CRM and growth integrations.',
      ru: 'Сайты для приёма заявок, панели для бизнеса, QR-меню и заказы, интеграции CRM и маркетинга.',
    },
    products: ['yahyakaptanusta', 'nasip-business', 'growth-engine'],
  },
];
