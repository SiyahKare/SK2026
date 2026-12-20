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
  "growth-engine": [
    { id: "sales-ops-pilot", title: l("Satış operasyonu pilotu", "Sales operations pilot", "Пилот управления продажами"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Bir ürün için müşteri adayı, teklif, tahsilat ve kampanya takibini kurma; örnek verilerle kontrollü kabul testi. Canlı bağlantılar ayrıca doğrulanır.", "Set up lead, quote, receipt and campaign tracking for one product, with a controlled acceptance test using sample data. Live connections are validated separately.", "Настройка учёта лидов, предложений, оплат и кампаний для одного продукта, приёмка на тестовых данных. Рабочие интеграции проверяются отдельно.") },
  ],
  "vibeshield": [
    { id: "code-review-pilot", title: l("Kod güvenliği inceleme pilotu", "Code security review pilot", "Пилот проверки безопасности кода"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("İzinli bir repo üzerinde kapsamı belirlenmiş risk incelemesi, öncelikli bulgular ve düzeltme listesi; sızma testi veya güvenlik garantisi değildir.", "Scoped review of one authorized repository, prioritized findings and remediation list; not a penetration test or security guarantee.", "Проверка одного разрешённого репозитория, приоритетные находки и список исправлений; не пентест и не гарантия безопасности.") },
  ],
  "contractdelta": [
    { id: "comparison-pilot", title: l("Sözleşme karşılaştırma pilotu", "Contract comparison pilot", "Пилот сравнения договоров"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("İki örnek sürüm arasında değişiklik tablosu, kaynak bölümler ve insan incelemesi; hukuki görüş yerine geçmez.", "Compare two sample versions, produce a change table and source sections for human review; not legal advice.", "Сравнение двух образцов версий, таблица изменений и ссылки на разделы для проверки человеком; не юридическая консультация.") },
  ],
  "stablerecon": [
    { id: "reconciliation-pilot", title: l("Mutabakat pilotu", "Reconciliation pilot", "Пилот сверки операций"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Örnek işlem ve muhasebe listelerinin eşleştirilmesi, uyuşmazlık raporu; cüzdan imzası veya fon hareketi yok.", "Match sample transaction and accounting lists and report discrepancies; no wallet signing or transfer of funds.", "Сопоставление тестовых списков транзакций и учёта, отчёт о расхождениях; без подписи кошелька и перевода средств.") },
  ],
  "agentledger": [
    { id: "audit-trail-pilot", title: l("Ajan işlem izi pilotu", "Agent audit trail pilot", "Пилот журнала действий агента"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Bir örnek AI iş akışında olay, karar, yetki ve sonuç kayıtlarının incelenmesi; rapor kapsamı önceden belirlenir.", "Review event, decision, authorization and outcome records for one sample AI workflow; agree report scope beforehand.", "Проверка событий, решений, разрешений и результатов одного тестового ИИ-процесса; объём отчёта согласуется заранее.") },
  ],
  "tahsilatai": [
    { id: "workflow-discovery", title: l("Alacak iş akışı keşfi", "Receivables workflow discovery", "Анализ процесса дебиторской задолженности"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Örnek alacak kayıtları, vade takibi ve operatör onaylı hatırlatma taslakları için keşif; otomatik borçlu iletişimi yok.", "Discovery for sample receivables, due dates and operator-approved reminder drafts; no automatic debtor contact.", "Анализ тестовой задолженности, сроков и черновиков напоминаний с ручным подтверждением; без автоматической связи с должниками.") },
  ],
  "documind": [
    { id: "document-discovery", title: l("Belge arama keşfi", "Document search discovery", "Анализ поиска по документам"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("İzinli, küçük örnek belge kümesiyle arama, özet ve kaynak gösterme ihtiyaçlarının belirlenmesi; canlı sistem kurulumu teklif sonrası.", "Define search, summary and citation needs on a small authorized sample document set; production setup follows scoping.", "Определение требований к поиску, резюме и источникам на небольшом разрешённом наборе документов; внедрение после согласования.") },
  ],
  "modelforge": [
    { id: "adaptation-assessment", title: l("Model adaptasyon değerlendirmesi", "Model adaptation assessment", "Оценка адаптации модели"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Görev, veri izni, temel model ve ölçüm kriterleri için deney planı; GPU bütçesi ve eğitim ayrıca onaylanır.", "Experiment plan for task, data permission, base model and evaluation criteria; GPU budget and training require separate approval.", "План эксперимента: задача, права на данные, базовая модель и метрики; бюджет GPU и обучение согласуются отдельно.") },
  ],
  "dataset-studio": [
    { id: "dataset-audit", title: l("Veri seti kalite denetimi", "Dataset quality audit", "Аудит качества датасета"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("İzinli örnek JSONL verisinde şema, tekrar, eksik alan ve kişisel veri riskleri için kontrol raporu.", "Review authorized sample JSONL for schema, duplicates, missing fields and personal-data risks.", "Проверка разрешённого образца JSONL: схема, дубликаты, пропуски и риски персональных данных.") },
  ],
  "evallab": [
    { id: "evaluation-pilot", title: l("Model değerlendirme pilotu", "Model evaluation pilot", "Пилот оценки моделей"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Kararlaştırılmış küçük görev setiyle kalite, gecikme ve maliyet ölçüm planı; model çağrıları ayrıca onaylanır.", "Quality, latency and cost assessment plan for an agreed small task set; model calls require separate approval.", "План оценки качества, задержки и стоимости на небольшом согласованном наборе задач; вызовы моделей согласуются отдельно.") },
  ],
  "private-ai": [
    { id: "deployment-assessment", title: l("Özel AI mimari değerlendirmesi", "Private AI architecture assessment", "Оценка архитектуры частного ИИ"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Veri sınırları, donanım ve erişim ihtiyaçlarıyla kontrollü kurulum taslağı; gerçek altyapı ve performans pilotta doğrulanır.", "Controlled deployment design based on data boundaries, hardware and access needs; infrastructure and performance are validated in a pilot.", "Проект контролируемого развёртывания с учётом данных, оборудования и доступа; инфраструктура и производительность проверяются в пилоте.") },
  ],
  "ai-gateway": [
    { id: "routing-pilot", title: l("Model yönlendirme pilotu", "Model routing pilot", "Пилот маршрутизации моделей"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("İki örnek model bağlantısının yönlendirme, hata ve maliyet kontrol senaryoları için tasarım; ücretli çağrılar ayrıca onaylanır.", "Design routing, failure and cost-control scenarios for two sample model connections; paid calls require separate approval.", "Проект сценариев маршрутизации, ошибок и контроля затрат для двух тестовых моделей; платные вызовы согласуются отдельно.") },
  ],
  "ai-academy": [
    { id: "training-plan", title: l("AI mühendisliği eğitim planı", "AI engineering training plan", "План обучения ИИ-инженерии"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Katılımcının hedeflerine göre veri hazırlama, model özelleştirme ve deployment laboratuvarları için kapsam belirleme.", "Scope data preparation, model adaptation and deployment labs for the learner's goals.", "Подбор лабораторных работ по подготовке данных, адаптации моделей и развёртыванию под цели участника.") },
  ],
  "botfabrika": [
    { id: "bot-pilot", title: l("Telegram bot pilotu", "Telegram bot pilot", "Пилот Telegram-бота"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Bir bot için bilgi tabanı, cevap akışı ve operatöre aktarım senaryosu; canlı bot erişimi ayrıca teyit edilir.", "Define a knowledge base, response flow and handoff scenario for one bot; live bot access is confirmed separately.", "База знаний, сценарий ответов и передачи оператору для одного бота; рабочий доступ согласуется отдельно.") },
  ],
  "okoshko": [
    { id: "frontdesk-pilot", title: l("AI ön masa pilotu", "AI front-desk pilot", "Пилот ИИ-администратора"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Bir küçük işletme için örnek sık sorulan sorular, dil seçenekleri ve insan devri senaryosu; çalışma kapsamı teyit edilir.", "Sample FAQs, language options and human handoff for one small business; operating scope is confirmed.", "Пример FAQ, языковые настройки и передача оператору для одного малого бизнеса; объём работы уточняется.") },
  ],
  "yahyakaptanusta": [
    { id: "service-flow-pilot", title: l("Hizmet talep akışı pilotu", "Service request flow pilot", "Пилот обработки заявок на услуги"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Örnek hizmet talebi, iş kategorisi ve CRM takibi; gerçek usta bulunabilirliği ve fiyatı ayrıca doğrulanır.", "Sample service request, job category and CRM tracking; actual provider availability and prices are confirmed separately.", "Тестовая заявка, категория работ и учёт в CRM; наличие мастеров и цены проверяются отдельно.") },
  ],
  "nasip-business": [
    { id: "restaurant-pilot", title: l("Restoran QR menü pilotu", "Restaurant QR menu pilot", "Пилот QR-меню ресторана"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Bir şube için örnek menü, QR erişimi ve sipariş takip akışı; ödeme ve mutfak entegrasyonları ayrı doğrulanır.", "Sample menu, QR access and order tracking for one location; payment and kitchen integrations are validated separately.", "Тестовое меню, QR-доступ и отслеживание заказов для одной точки; платёжные и кухонные интеграции проверяются отдельно.") },
  ],
  "stars-commerce-cloud": [
    { id: "commerce-infrastructure-pilot", title: l("Commerce Cloud altyapı pilotu", "Commerce Cloud infrastructure pilot", "Пилот инфраструктуры Commerce Cloud"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Örnek ödeme olayları, sipariş kayıtları ve tekrar deneme akışının incelenmesi; canlı ödeme ve mutabakat pilot sonrası onaylanır.", "Review sample payment events, order records and retries; live payments and reconciliation require later approval.", "Проверка тестовых платёжных событий, заказов и повторов; живые платежи и сверка согласуются после пилота.") },
  ],
  "novadev": [
    { id: "backend-training-plan", title: l("Backend mühendisliği eğitim planı", "Backend engineering training plan", "План обучения backend-разработке"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Python, FastAPI, API testleri ve hata yönetimi için seviyeye uygun laboratuvar kapsamı ve teslim planı.", "Level-appropriate labs and delivery plan for Python, FastAPI, API testing and error handling.", "Лабораторные работы по Python, FastAPI, тестированию API и обработке ошибок с учётом уровня участника.") },
  ],
  "solradar": [
    { id: "onchain-discovery", title: l("Zincir üstü analiz keşfi", "On-chain analytics discovery", "Анализ ончейн-данных"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Örnek Solana verisinde okunabilir metrik ve rapor tasarımı; işlem yürütülmez, yatırım getirisi vaat edilmez.", "Design readable metrics and reports on sample Solana data; no trades or investment return promises.", "Проект метрик и отчётов на тестовых данных Solana; без сделок и обещаний доходности.") },
  ],
  "levibot": [
    { id: "market-data-discovery", title: l("Piyasa veri keşfi", "Market data discovery", "Анализ рыночных данных"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Örnek tarihsel verilerle veri kalitesi ve sinyal değerlendirme planı; otomatik alım satım veya getiri garantisi yok.", "Data-quality and signal evaluation plan using sample historical data; no automated trading or return guarantee.", "План оценки качества данных и сигналов на исторических образцах; без автоторговли и гарантии доходности.") },
  ],
  "seferverse-1789": [
    { id: "digital-experience-discovery", title: l("Dijital kültür deneyimi keşfi", "Digital culture experience discovery", "Проектирование цифрового культурного опыта"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Örnek anlatı, koleksiyon ve test ağı kontrat gereksinimlerinin belirlenmesi; gerçek zincir işlemleri ayrıca onaylanır.", "Define sample narrative, collection and testnet contract requirements; real chain transactions require separate approval.", "Определение требований к сюжету, коллекции и контрактам тестовой сети; реальные транзакции согласуются отдельно.") },
  ],
  "echo-os": [
    { id: "creative-workflow-pilot", title: l("Yaratıcı üretim akışı pilotu", "Creative workflow pilot", "Пилот творческого процесса"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("İzinli bir örnek senaryoda görsel, ses ve anlatı üretim adımlarının tasarımı; üretim maliyetleri ayrıca onaylanır.", "Design image, audio and narrative production steps for one authorized sample scenario; generation costs are approved separately.", "Проект этапов создания изображений, аудио и повествования для одного разрешённого сценария; затраты на генерацию согласуются отдельно.") },
  ],
  "industrial-automation": [
    { id: "sensor-data-pilot", title: l("Sensör verisi ve enerji pilotu", "Sensor data and energy pilot", "Пилот данных датчиков и энергии"), price: l('Teklif iste', 'Request quote', 'Запросить цену'), scope: l("Simüle sensör verisiyle zaman serisi, formül ve örnek enerji raporu; gerçek cihaz bağlantısı ve tasarruf ölçümü kapsam dışı.", "Time series, formulas and sample energy report using simulated sensor data; real hardware and savings measurement are out of scope.", "Временные ряды, формулы и пример отчёта по энергии на симулированных данных; подключение оборудования и оценка экономии вне объёма.") },
  ],
};

export function contactLink(slug: string, offer?: string): string {
  const params = new URLSearchParams({ product: slug });
  if (offer) params.set('offer', offer);
  return '#/contact?' + params.toString();
}
