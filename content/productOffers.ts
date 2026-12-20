import type { Language } from '../types';

type Copy = Record<Language, string>;
export type Offer = { id: string; title: Copy; price: Copy; scope: Copy };
export const l = (tr: string, en: string, ru: string): Copy => ({ tr, en, ru });

export const productOffers: Partial<Record<string, Offer[]>> = {
  answerrank: [
    { id: 'audit', title: l('AI görünürlük denetimi', 'AI visibility audit', 'Аудит видимости в ИИ'), price: l('$79 başlangıç', 'From $79', 'От $79'), scope: l('Bir marka veya ürün sayfası için, önceden kararlaştırılmış sorgular ve sağlayıcıyla kanıtlı rapor. Sıralama garantisi yoktur.', 'Evidence report for one brand or product page with agreed queries and provider. No ranking guarantee.', 'Отчёт с доказательствами для одного бренда или страницы, согласованные запросы и провайдер. Без гарантии позиции.') },
    { id: 'implementation', title: l('SEO / GEO iyileştirme', 'SEO / GEO implementation', 'Внедрение SEO / GEO'), price: l('$499 başlangıç', 'From $499', 'От $499'), scope: l('Denetim bulgularına göre kararlaştırılmış teknik ve içerik iyileştirmeleri; kapsam ve erişimler önceden doğrulanır.', 'Agreed technical and content improvements based on audit findings; scope and access are confirmed first.', 'Согласованные технические и контентные улучшения по итогам аудита; объём и доступ уточняются заранее.') },
    { id: 'monitoring', title: l('Aylık görünürlük izleme', 'Monthly visibility monitoring', 'Ежемесячный мониторинг видимости'), price: l('$99/ay başlangıç', 'From $99/month', 'От $99/мес.'), scope: l('Eşleştirilmiş sorguların dönemsel karşılaştırması; ölçüm kapsamı teklifte belirlenir.', 'Periodic comparison of matched queries; measurement scope is agreed in the quote.', 'Периодическое сравнение совпадающих запросов; объём замеров определяется предложением.') }
  ],
  stars: [
    { id: 'setup', title: l('Stars mağaza kurulum paketi', 'Stars storefront setup', 'Настройка магазина Stars'), price: l('₺7.500 / $250', 'TRY 7,500 / $250', '7 500 TRY / $250'), scope: l('Mini App vitrini, dijital ürün kataloğu, ödeme ve teslimat akışı. Bot ve canlı işlemler pilotta doğrulanır.', 'Mini App storefront, digital catalog, payment and delivery flow. Bot and live transactions are checked during the pilot.', 'Витрина Mini App, каталог, оплата и доставка. Бот и реальные операции проверяются в пилоте.') }
  ],
  sorupilot: [
    { id: 'seller-pilot', title: l('Trendyol mağaza pilotu', 'Trendyol seller pilot', 'Пилот для продавца Trendyol'), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l('Tek mağaza, ürün bilgisi, Telegram onaylı cevap taslağı ve gönderim teyidi. Abonelik ve kullanım sınırları teyit edilir.', 'One shop, product facts, Telegram draft approval and submission verification. Subscription and limits are confirmed.', 'Один магазин, данные товаров, согласование ответа в Telegram и проверка отправки. Подписка и лимиты уточняются.') }
  ],
  mabeyn: [
    { id: 'assistant-pilot', title: l('İşletme AI asistanı', 'Business AI assistant', 'ИИ-ассистент бизнеса'), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l('Bilgi tabanı, Telegram Business, gerektiğinde insan devri; WhatsApp ve Instagram erişimleri ayrıca doğrulanır.', 'Knowledge base, Telegram Business and human handoff; WhatsApp and Instagram access are validated separately.', 'База знаний, Telegram Business и передача оператору; доступ к WhatsApp и Instagram проверяется отдельно.') }
  ],
};

export function contactLink(slug: string, offer?: string): string {
  const params = new URLSearchParams({ product: slug });
  if (offer) params.set('offer', offer);
  return '#/contact?' + params.toString();
}
