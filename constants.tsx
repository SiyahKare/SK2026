
import { Language, LabGroup, NavItem, Product } from './types';

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
];

export const NAV_ITEMS: NavItem[] = [
  { label: { en: 'Home', tr: 'Ana Sayfa', ru: 'Главная' }, path: '/' },
  { label: { en: 'Products', tr: 'Ürünler', ru: 'Продукты' }, path: '/products' },
  { label: { en: 'DAO', tr: 'DAO', ru: 'DAO' }, path: '/dao' },
  { label: { en: 'About', tr: 'Hakkımızda', ru: 'О нас' }, path: '/about' },
  { label: { en: 'Contact', tr: 'İletişim', ru: 'Контакты' }, path: '/contact' },
];

const GH = 'https://github.com';

const spec = (en: string, tr: string, ru: string, value: string) => ({ label: { en, tr, ru }, value });

// Showcase: SiyahKare'nin şu an geliştirdiği ürünler.
// Bu liste github.com/onurmutlu ve github.com/SiyahKare ana sayfalarıyla aynı tutulur.
export const PRODUCTS: Product[] = [
{
  "id": "answerrank",
  "name": "AnswerRank AI",
  "slug": "answerrank",
  "icon": "Activity",
  "category": "ai",
  "status": "building",
  "description": {
    "tr": "Markaların ve rakiplerinin AI aramalarındaki görünürlüğünü kaynak ve yanıt kanıtlarıyla analiz eden ajans odaklı platform.",
    "en": "Agency-focused AI search visibility analysis with evidence from brand mentions, competitors and citations.",
    "ru": "Платформа для агентств: анализ видимости брендов и конкурентов в ИИ-поиске с ответами и ссылками на источники."
  },
  "longDescription": {
    "tr": "SiyahKare'nin AI arama görünürlüğü ürünü. Pilot kapsamındaki sorgular model, dil, zaman ve kaynak bilgileriyle raporlanır. Tek sağlayıcılı audit için başlangıç fiyat hedefi $79; çok sağlayıcılı karşılaştırma ve izleme ayrı doğrulama aşamasındadır. Müşteri portalı ve otomatik tahsilat henüz genel kullanıma açık değildir; görünürlük veya sıralama garantisi verilmez.",
    "en": "SiyahKare's AI search visibility product. Scoped pilot queries are reported with model, locale, timestamp and citation evidence. Indicative single-provider audit price: $79; multi-provider comparison and monitoring remain subject to validation. The customer portal and automatic billing are not publicly available; visibility or ranking is not guaranteed.",
    "ru": "Продукт SiyahKare для анализа видимости в ИИ-поиске. Пилотные запросы сопровождаются данными о модели, языке, времени и источниках. Ориентир цены аудита одного провайдера — $79; сравнение нескольких провайдеров и мониторинг требуют проверки. Клиентский портал и автоматическая оплата пока недоступны публично; позиции не гарантируются."
  },
  "features": {
    "tr": [
      "Sorgu bazlı marka ve rakip analizi",
      "Yanıt ve kaynak kanıtı, PDF/CSV raporları",
      "Teknik SEO/GEO iyileştirme önerileri"
    ],
    "en": [
      "Query-level brand and competitor analysis",
      "Answer and citation evidence, PDF/CSV reporting",
      "Technical SEO/GEO improvement recommendations"
    ],
    "ru": [
      "Анализ брендов и конкурентов по запросам",
      "Ответы и ссылки, отчёты PDF/CSV",
      "Рекомендации по техническому SEO/GEO"
    ]
  },
  "stack": [
    "Python",
    "FastAPI",
    "SQLite",
    "HTML/CSS"
  ],
  "specs": [
    {
      "label": {
        "tr": "Pilot fiyat hedefi",
        "en": "Indicative pilot price",
        "ru": "Ориентир цены пилота"
      },
      "value": "$79"
    },
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Controlled pilot"
    }
  ]
},
{
  "id": "modelforge",
  "name": "ModelForge",
  "slug": "modelforge",
  "icon": "Cpu",
  "category": "ai",
  "status": "building",
  "description": {
    "tr": "Özel dil modeli eğitimi ve LoRA/QLoRA adaptörleri için proje bazlı hizmet.",
    "en": "Custom language-model fine-tuning and LoRA/QLoRA adapters for scoped projects.",
    "ru": "Дообучение языковых моделей и адаптеры LoRA/QLoRA под задачи клиента."
  },
  "longDescription": {
    "tr": "Pilot başvuruları açık; veri uygunluğu, model lisansı ve kabul kriterleri incelendikten sonra kapsam ve GPU maliyeti teklif edilir. RTX 5090 kiralama planı iş başına doğrulanır. Eğitim altyapısı geliştirme aşamasındadır; ölçülmemiş performans garantisi verilmez.",
    "en": "Pilot enquiries are open. Scope and GPU cost are quoted after dataset, model license and acceptance criteria review. On-demand RTX 5090 rental is planned and verified per job. The training platform is in development; performance is not guaranteed before evaluation.",
    "ru": "Принимаем заявки на пилоты. Объём и стоимость GPU определяются после проверки данных, лицензии и критериев приёмки. Аренда RTX 5090 планируется и проверяется для каждого проекта. Платформа в разработке; качество подтверждается тестами."
  },
  "features": {
    "tr": [
      "Qwen, Llama ve Gemma için uygunluk analizi",
      "LoRA/QLoRA adaptör teslimatı",
      "Temel modelle öncesi/sonrası değerlendirme"
    ],
    "en": [
      "Qwen, Llama and Gemma compatibility review",
      "LoRA/QLoRA adapter delivery",
      "Before/after evaluation against the base model"
    ],
    "ru": [
      "Проверка совместимости Qwen, Llama и Gemma",
      "Передача адаптеров LoRA/QLoRA",
      "Сравнение с базовой моделью"
    ]
  },
  "stack": [
    "PyTorch",
    "PEFT",
    "Transformers",
    "CUDA"
  ],
  "specs": [
    {
      "label": {
        "tr": "Başlangıç fiyat hedefi",
        "en": "Indicative pricing",
        "ru": "Ориентир цены"
      },
      "value": "$249+"
    },
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Pilot / roadmap"
    }
  ]
},
{
  "id": "dataset-studio",
  "name": "Dataset Studio",
  "slug": "dataset-studio",
  "icon": "Layers",
  "category": "ai",
  "status": "building",
  "description": {
    "tr": "Eğitim verisi hazırlama, JSONL doğrulama ve veri kalitesi araçları.",
    "en": "Training data preparation, JSONL validation and data quality tools.",
    "ru": "Подготовка обучающих данных, проверка JSONL и качества данных."
  },
  "longDescription": {
    "tr": "Tarayıcıdaki ücretsiz JSONL doğrulama demosu ile sohbet veri setlerinin biçimini kontrol edin. Anonimleştirme, tekrar tespiti ve veri seti sürümleme SaaS modülleri yol haritasındadır. Yalnızca kullanım hakkınız olan verileri işleyin.",
    "en": "Use the free browser JSONL validation demo to check chat datasets. Anonymization, deduplication and dataset versioning are planned SaaS modules. Only process data you are authorized to use.",
    "ru": "Бесплатная проверка JSONL в браузере проверяет формат диалогов. Анонимизация, дедупликация и версионирование — планируемые модули SaaS. Используйте только разрешённые данные."
  },
  "features": {
    "tr": [
      "Tarayıcıda JSONL biçim kontrolü",
      "Planlanan veri temizleme ve tekrar tespiti",
      "Eğitim/validasyon ayrımı yol haritası"
    ],
    "en": [
      "Browser-based JSONL format validation",
      "Planned cleaning and deduplication",
      "Train/validation split roadmap"
    ],
    "ru": [
      "Проверка формата JSONL в браузере",
      "Очистка и удаление дублей в планах",
      "Разделение train/validation в планах"
    ]
  },
  "stack": [
    "React",
    "JSONL",
    "Python",
    "FastAPI"
  ],
  "specs": [
    {
      "label": {
        "tr": "Başlangıç fiyat hedefi",
        "en": "Indicative pricing",
        "ru": "Ориентир цены"
      },
      "value": "$19–79/mo (planned)"
    },
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Pilot / roadmap"
    }
  ]
},
{
  "id": "evallab",
  "name": "EvalLab",
  "slug": "evallab",
  "icon": "Activity",
  "category": "ai",
  "status": "building",
  "description": {
    "tr": "Model kalitesi, gecikme ve maliyet karşılaştırması için AI değerlendirme platformu.",
    "en": "AI evaluation platform for model quality, latency and cost comparisons.",
    "ru": "Платформа оценки качества, задержки и стоимости моделей."
  },
  "longDescription": {
    "tr": "Temel model ve özelleştirilmiş modelin ayrılmış test verileriyle kıyaslanması, regresyon testleri ve değerlendirme raporları planlanıyor. Pilot proje kapsamıyla metrikler belirlenir; doğruluk garantisi verilmez.",
    "en": "Planned evaluation reports compare base and adapted models on held-out data with regression checks. Metrics are scoped per pilot; accuracy is not guaranteed.",
    "ru": "Планируются отчёты со сравнением базовой и адаптированной моделей на отложенных данных и регрессионными тестами. Метрики согласуются для пилота."
  },
  "features": {
    "tr": [
      "Ayrılmış test seti",
      "Regresyon değerlendirmesi",
      "Kalite, gecikme ve maliyet ölçümü"
    ],
    "en": [
      "Held-out test set",
      "Regression evaluation",
      "Quality, latency and cost metrics"
    ],
    "ru": [
      "Отложенный тестовый набор",
      "Регрессионная оценка",
      "Метрики качества, задержки и стоимости"
    ]
  },
  "stack": [
    "Python",
    "Pytest",
    "JSON",
    "FastAPI"
  ],
  "specs": [
    {
      "label": {
        "tr": "Başlangıç fiyat hedefi",
        "en": "Indicative pricing",
        "ru": "Ориентир цены"
      },
      "value": "$29–99/mo (planned)"
    },
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Pilot / roadmap"
    }
  ]
},
{
  "id": "private-ai",
  "name": "Private AI",
  "slug": "private-ai",
  "icon": "Bot",
  "category": "ai",
  "status": "building",
  "description": {
    "tr": "İşletmeye özel yerel veya kontrollü AI asistanı kurulum pilotları.",
    "en": "Private or controlled-environment AI assistant deployment pilots.",
    "ru": "Пилотное развёртывание частных ИИ-ассистентов для бизнеса."
  },
  "longDescription": {
    "tr": "İşletme verisiyle RAG, erişim kontrolü, kaynak gösterimi ve gerektiğinde insan onayı içeren kurulumlar hedeflenir. Yerel veya müşteri onaylı barındırma seçimi kapsamda belirlenir; dış GPU kullanımı önceden açıklanır.",
    "en": "Scoped deployments target RAG, access control, citations and human handoff. Local or customer-approved hosting is agreed during discovery; external GPU use is disclosed in advance.",
    "ru": "Планируются внедрения с RAG, контролем доступа, ссылками на источники и передачей человеку. Размещение согласуется с клиентом; внешние GPU оговариваются заранее."
  },
  "features": {
    "tr": [
      "Yerel veya onaylı barındırma",
      "RAG ve bilgi bankası",
      "Kurulum ve bakım teklifleri"
    ],
    "en": [
      "Local or approved hosting",
      "RAG and knowledge base",
      "Deployment and maintenance quotes"
    ],
    "ru": [
      "Локальное или согласованное размещение",
      "RAG и база знаний",
      "Внедрение и поддержка"
    ]
  },
  "stack": [
    "RAG",
    "pgvector",
    "FastAPI",
    "Docker"
  ],
  "specs": [
    {
      "label": {
        "tr": "Başlangıç fiyat hedefi",
        "en": "Indicative pricing",
        "ru": "Ориентир цены"
      },
      "value": "$499+"
    },
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Pilot / roadmap"
    }
  ]
},
{
  "id": "ai-gateway",
  "name": "AI Gateway",
  "slug": "ai-gateway",
  "icon": "Zap",
  "category": "ai",
  "status": "building",
  "description": {
    "tr": "Özel AI modelleri için model yönlendirme ve OpenAI uyumlu API yol haritası.",
    "en": "Model routing and OpenAI-compatible API roadmap for custom models.",
    "ru": "Маршрутизация и совместимый с OpenAI API для собственных моделей."
  },
  "longDescription": {
    "tr": "Model yönlendirme, kota, erişim anahtarları ve kullanım ölçümü sağlayan çok kiracılı API platformu geliştirme hedefidir. Pilot dağıtımda kapasite ayrı doğrulanır; henüz genel kullanıma açık bir API değildir.",
    "en": "A planned multi-tenant API service for routing, quotas, access keys and usage metering. Pilot capacity is verified separately; no public production API is available yet.",
    "ru": "Планируется мультитенантный API с маршрутизацией, квотами, ключами и учётом использования. Мощность пилота проверяется отдельно; публичного API пока нет."
  },
  "features": {
    "tr": [
      "OpenAI uyumlu API hedefi",
      "Kota ve kullanım ölçümü",
      "Model yönlendirme ve fallback"
    ],
    "en": [
      "OpenAI-compatible API goal",
      "Quotas and metering",
      "Model routing and fallback"
    ],
    "ru": [
      "Совместимый с OpenAI API",
      "Квоты и учёт",
      "Маршрутизация и резервные модели"
    ]
  },
  "stack": [
    "FastAPI",
    "Redis",
    "PostgreSQL",
    "Docker"
  ],
  "specs": [
    {
      "label": {
        "tr": "Başlangıç fiyat hedefi",
        "en": "Indicative pricing",
        "ru": "Ориентир цены"
      },
      "value": "$49–299/mo (planned)"
    },
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Pilot / roadmap"
    }
  ]
},
{
  "id": "ai-academy",
  "name": "NovaDEV AI Engineering",
  "slug": "ai-academy",
  "icon": "Globe",
  "category": "ai",
  "status": "building",
  "description": {
    "tr": "Model özelleştirme, veri hazırlama ve AI deployment için uygulamalı eğitim programı.",
    "en": "Practical education in model adaptation, data preparation and AI deployment.",
    "ru": "Практическое обучение адаптации моделей, подготовке данных и развёртыванию ИИ."
  },
  "longDescription": {
    "tr": "MLX, CUDA, LoRA/QLoRA, RAG ve değerlendirme laboratuvarları içeren eğitim serisi planlanır. Kayıtlar henüz açık değildir.",
    "en": "A planned course series with MLX, CUDA, LoRA/QLoRA, RAG and evaluation labs. Enrollment is not open yet.",
    "ru": "Планируется серия практических курсов по MLX, CUDA, LoRA/QLoRA, RAG и оценке моделей. Запись пока закрыта."
  },
  "features": {
    "tr": [
      "Uygulamalı LoRA laboratuvarları",
      "Model değerlendirme ve RAG",
      "GPU ve yerel çalışma akışları"
    ],
    "en": [
      "Hands-on LoRA labs",
      "Model evaluation and RAG",
      "GPU and local workflows"
    ],
    "ru": [
      "Практика LoRA",
      "Оценка моделей и RAG",
      "GPU и локальные процессы"
    ]
  },
  "stack": [
    "Python",
    "MLX",
    "PyTorch",
    "PEFT"
  ],
  "specs": [
    {
      "label": {
        "tr": "Başlangıç fiyat hedefi",
        "en": "Indicative pricing",
        "ru": "Ориентир цены"
      },
      "value": "$49–199 (planned)"
    },
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Pilot / roadmap"
    }
  ]
},
  {
    id: 'sorupilot',
    name: 'SoruPilot',
    slug: 'sorupilot',
    icon: 'Bot',
    category: 'ai',
    status: 'building',
    repoUrl: `${GH}/onurmutlu/sorupilot`,
    demoUrl: 'https://sorupilot.siyahkare.com',
    description: {
      en: 'Drafts AI answers to Trendyol customer questions; the seller approves them in Telegram with one tap.',
      tr: "Trendyol müşteri sorularına yapay zekâ ile cevap taslağı yazar, satıcı Telegram'dan tek dokunuşla onaylar.",
      ru: 'Готовит ИИ-ответы на вопросы покупателей Trendyol; продавец одобряет их в Telegram одним нажатием.'
    },
    longDescription: {
      en: 'SoruPilot checks a store for new Trendyol questions every two minutes. Claude writes a draft from the product details and the store\'s own rules, and the seller gets it in Telegram with Send, Edit and Skip buttons. In auto mode it sends simple answers it is sure about by itself, while complaints, returns and health questions always wait for the seller.',
      tr: "SoruPilot, mağazaya gelen yeni Trendyol sorularını iki dakikada bir tarar. Claude, ürün bilgisi ve mağazanın kendi kurallarıyla bir cevap taslağı yazar; satıcı taslağı Telegram'da Gönder, Düzenle ve Atla butonlarıyla alır. Otomatik modda emin olduğu basit soruları kendisi cevaplar; şikâyet, iade ve sağlık gibi konular her zaman satıcının onayına düşer.",
      ru: 'SoruPilot каждые две минуты проверяет новые вопросы в магазине Trendyol. Claude пишет черновик на основе данных товара и правил магазина, а продавец получает его в Telegram с кнопками «Отправить», «Изменить» и «Пропустить». В автоматическом режиме простые ответы уходят сами, а жалобы, возвраты и вопросы о здоровье всегда ждут продавца.'
    },
    features: {
      en: ['Approve answers from Telegram', 'Auto mode for simple questions', 'Store rules and product details', 'Encrypted seller API keys', 'Seller panel as a Mini App'],
      tr: ["Telegram'dan onaylı cevap", 'Basit sorular için otomatik mod', 'Mağaza kuralları ve ürün bilgisi', 'Şifreli satıcı API anahtarları', 'Mini App olarak satıcı paneli'],
      ru: ['Одобрение ответов в Telegram', 'Авторежим для простых вопросов', 'Правила магазина и данные товара', 'Зашифрованные ключи API', 'Панель продавца как Mini App']
    },
    stack: ['FastAPI', 'Claude', 'Trendyol API', 'Telegram'],
    specs: [
      spec('Marketplace', 'Pazaryeri', 'Маркетплейс', 'Trendyol'),
      spec('AI model', 'AI modeli', 'Модель ИИ', 'Claude'),
      spec('Approval', 'Onay', 'Одобрение', 'Telegram'),
      spec('Backend', 'Altyapı', 'Бэкенд', 'Python · FastAPI')
    ]
  },
  {
    id: 'stars',
    name: 'Stars Mini App Kit',
    slug: 'stars',
    icon: 'Zap',
    category: 'telegram',
    status: 'building',
    repoUrl: `${GH}/onurmutlu/stars`,
    demoUrl: 'https://stars.siyahkare.com',
    description: {
      en: 'A ready-made shop for selling digital products and subscriptions inside Telegram with Telegram Stars.',
      tr: "Telegram Stars ile Telegram içinde dijital ürün ve abonelik satan hazır mağaza.",
      ru: 'Готовый магазин для продажи цифровых товаров и подписок внутри Telegram за Telegram Stars.'
    },
    longDescription: {
      tr: '7.500 TL / 250 USD kurulum paketi. Paket, Telegram vitrini, dijital ürün kataloğu, Stars ödeme akışı, satın alma geçmişi ve aylık abonelik yapılandırmasını kapsar. Botunuzu ve satacağınız ilk ürünü paylaşarak kurulum talebi oluşturabilirsiniz.',
      en: 'Setup package: TRY 7,500 / USD 250. Includes a Telegram storefront, digital catalog, Stars checkout, purchase history and monthly subscription configuration. Share your bot and first product to request setup.',
      ru: 'Пакет настройки — 7 500 TRY / 250 USD. Включает витрину в Telegram, каталог, оплату в Stars, историю покупок и настройку ежемесячной подписки. Для заявки укажите своего бота и первый товар.'
    },
    features: {
      en: ['Mini App storefront', 'One-tap Stars payments', 'Monthly Star subscriptions', 'Subscription status alerts', 'Turkish and English'],
      tr: ['Mini App vitrin', 'Stars ile tek dokunuşla ödeme', 'Aylık Star abonelikleri', 'Abonelik durumu bildirimleri', 'Türkçe ve İngilizce'],
      ru: ['Витрина в Mini App', 'Оплата Stars в одно касание', 'Ежемесячные подписки в Stars', 'Уведомления о статусе подписки', 'Турецкий и английский']
    },
    stack: ['Telegram Mini Apps', 'Telegram Stars', 'FastAPI'],
    specs: [
      spec('Payments', 'Ödeme', 'Оплата', 'Telegram Stars (XTR)'),
      spec('Products', 'Ürünler', 'Товары', 'One-time · Monthly'),
      spec('Interface', 'Arayüz', 'Интерфейс', 'Telegram Mini App'),
      spec('Backend', 'Altyapı', 'Бэкенд', 'Python · FastAPI')
    ]
  },
  {
    id: 'mabeyn',
    name: 'Mabeyn',
    slug: 'mabeyn',
    icon: 'Activity',
    category: 'ai',
    status: 'building',
    repoUrl: `${GH}/onurmutlu/mabeyn`,
    demoUrl: 'https://mabeyn.siyahkare.com',
    description: {
      en: "An AI assistant that answers customers from a business's own Telegram account and hands off to the owner when needed.",
      tr: 'İşletmenin kendi Telegram hesabından müşterilere cevap veren, gerektiğinde işi sahibine devreden AI asistan.',
      ru: 'ИИ-ассистент, который отвечает клиентам с собственного Telegram-аккаунта бизнеса и передаёт диалог владельцу, когда нужно.'
    },
    longDescription: {
      en: 'Mabeyn connects to a business account through Telegram Business and answers customers only with what the owner put in its knowledge base: prices, hours and rules. When it does not know, it says it will check and hands over. Complaints, requests for a person, bargaining, returns and payment problems go straight to the owner, and the assistant stays quiet in that chat until the owner turns it back on. WhatsApp and Instagram channels are in development.',
      tr: "Mabeyn, Telegram Business üzerinden işletme hesabına bağlanır ve müşterilere yalnızca sahibinin bilgi bankasına girdiği bilgilerle cevap verir: fiyatlar, saatler, kurallar. Bilmediği bir şeyde uydurmaz, kontrol edip döneceğini söyler ve devreder. Şikâyet, insan isteği, pazarlık, iade ve ödeme sorunları doğrudan sahibine gider; asistan o sohbette, sahibi yeniden açana kadar susar. WhatsApp ve Instagram kanalları geliştirme aşamasında.",
      ru: 'Mabeyn подключается к бизнес-аккаунту через Telegram Business и отвечает клиентам только тем, что владелец внёс в базу знаний: цены, часы работы, правила. Если ответа нет, он не выдумывает, а обещает уточнить и передаёт диалог. Жалобы, просьбы позвать человека, торг, возвраты и проблемы с оплатой сразу уходят владельцу, а ассистент молчит в этом чате, пока владелец снова его не включит. Каналы WhatsApp и Instagram в разработке.'
    },
    features: {
      en: ["Answers from the owner's account", 'Knowledge base only, no guessing', 'Hand-off rules to the owner', 'Web panel and Mini App', 'Subscription with Telegram Stars'],
      tr: ['Sahibinin hesabından cevap', 'Yalnızca bilgi bankası, uydurma yok', 'Sahibine devretme kuralları', 'Web paneli ve Mini App', 'Telegram Stars ile abonelik'],
      ru: ['Ответы с аккаунта владельца', 'Только база знаний, без выдумок', 'Правила передачи владельцу', 'Веб-панель и Mini App', 'Подписка за Telegram Stars']
    },
    stack: ['Telegram Business', 'Claude', 'Telegram Stars'],
    specs: [
      spec('Channel', 'Kanal', 'Канал', 'Telegram Business'),
      spec('AI model', 'AI modeli', 'Модель ИИ', 'Claude'),
      spec('Billing', 'Ödeme', 'Оплата', 'Telegram Stars'),
      spec('Panel', 'Panel', 'Панель', 'Web · Mini App')
    ]
  },
  {
    id: 'botfabrika',
    name: 'BotFabrika',
    slug: 'botfabrika',
    icon: 'Bot',
    category: 'telegram',
    status: 'building',
    repoUrl: `${GH}/SiyahKare/botfabrika`,
    demoUrl: 'https://botfabrika.siyahkare.com',
    description: {
      en: 'Build your own AI bot on Telegram in three steps, with no code and no server.',
      tr: "Telegram'da kodsuz ve sunucusuz, üç adımda kendi AI botunu kur.",
      ru: 'Свой ИИ-бот в Telegram за три шага, без кода и без сервера.'
    },
    longDescription: {
      en: 'BotFabrika lets channel owners, people who sell on Telegram and community admins set up their own AI bot inside a Telegram chat. They pick what it should do, send their menu, price list or FAQ, and name it. The bot answers from that material, hands questions it cannot answer to the owner, and sells paid content with Telegram Stars. Its profile says it is an AI assistant. Early access is open.',
      tr: "BotFabrika, kanal sahiplerinin, Telegram'da satış yapanların ve topluluk yöneticilerinin kendi AI botlarını bir Telegram sohbetinin içinden kurmasını sağlar. Botun ne yapacağını seçer, menüsünü, fiyat listesini ya da SSS'ini gönderir ve botuna bir ad verirler. Bot bu bilgilerle cevap verir, bilmediği soruları sahibine devreder ve Telegram Stars ile ücretli içerik satar. Profilinde AI asistan olduğu yazar. Erken erişim açık.",
      ru: 'BotFabrika позволяет владельцам каналов, продавцам в Telegram и администраторам сообществ создать своего ИИ-бота прямо в чате Telegram. Нужно выбрать задачу, отправить меню, прайс или FAQ и назвать бота. Бот отвечает по этим материалам, передаёт владельцу вопросы, на которые не знает ответа, и продаёт платный контент за Telegram Stars. В его профиле указано, что это ИИ-помощник. Открыт ранний доступ.'
    },
    features: {
      en: ['Set up inside a Telegram chat', 'Answers from your own material', 'Hands hard questions to you', 'Sells with Telegram Stars', 'Turkish, Russian and English'],
      tr: ["Kurulum Telegram sohbetinin içinde", 'Senin bilgilerinle cevap', 'Zor soruları sana devreder', 'Telegram Stars ile satış', 'Türkçe, Rusça ve İngilizce'],
      ru: ['Настройка прямо в чате Telegram', 'Ответы по вашим материалам', 'Сложные вопросы передаёт вам', 'Продажи за Telegram Stars', 'Турецкий, русский и английский']
    },
    stack: ['Telegram Bot API', 'Managed bots', 'Telegram Stars', 'Cloudflare'],
    specs: [
      spec('Channel', 'Kanal', 'Канал', 'Telegram'),
      spec('Setup', 'Kurulum', 'Настройка', 'Managed bots'),
      spec('Billing', 'Ödeme', 'Оплата', 'Telegram Stars'),
      spec('Status', 'Durum', 'Статус', 'Early access')
    ]
  },
  {
    id: 'okoshko',
    name: 'Окошко',
    slug: 'okoshko',
    icon: 'Globe',
    category: 'ai',
    status: 'live',
    repoUrl: `${GH}/SiyahKare/okoshko`,
    demoUrl: 'https://okoshko.siyahkare.com',
    description: {
      en: 'An AI front desk for small businesses, with a live multilingual demo (RU / EN / TR).',
      tr: 'Küçük işletmeler için AI ön masa; Rusça, İngilizce ve Türkçe canlı demosu var.',
      ru: 'ИИ-администратор для малого бизнеса с живым демо на трёх языках (RU / EN / TR).'
    },
    longDescription: {
      en: 'Okoshko answers a small business\'s customers like a front desk would, in the customer\'s own language. The product site has a live demo of an AI administrator for an accounting firm. It calls models in the OpenAI-compatible format, so the same code runs on OpenAI for the demo and on Yandex AI Studio in production.',
      tr: "Окошко, küçük bir işletmenin müşterilerine bir ön masa gibi, müşterinin kendi dilinde cevap verir. Ürün sitesinde bir muhasebe firması için çalışan AI yöneticinin canlı demosu var. Modelleri OpenAI uyumlu biçimde çağırdığı için aynı kod demoda OpenAI, gerçek kullanımda Yandex AI Studio ile çalışır.",
      ru: 'Окошко отвечает клиентам малого бизнеса как администратор на ресепшене, на языке клиента. На сайте продукта есть живое демо ИИ-администратора бухгалтерской фирмы. Модели вызываются в формате, совместимом с OpenAI, поэтому один и тот же код работает с OpenAI в демо и с Yandex AI Studio в рабочей версии.'
    },
    features: {
      en: ['Live demo on the site', 'Russian, English and Turkish', 'Yandex AI Studio ready', 'Runs on Cloudflare Workers', 'Rate limits for public use'],
      tr: ['Sitede canlı demo', 'Rusça, İngilizce ve Türkçe', 'Yandex AI Studio ile çalışmaya hazır', 'Cloudflare Workers üzerinde', 'Herkese açık kullanım için hız sınırı'],
      ru: ['Живое демо на сайте', 'Русский, английский и турецкий', 'Готов к Yandex AI Studio', 'Работает на Cloudflare Workers', 'Ограничения для публичного демо']
    },
    stack: ['Cloudflare Workers', 'OpenAI-compatible API', 'Yandex AI Studio'],
    specs: [
      spec('Languages', 'Diller', 'Языки', 'RU · EN · TR'),
      spec('Hosting', 'Barındırma', 'Хостинг', 'Cloudflare Workers'),
      spec('Models', 'Modeller', 'Модели', 'OpenAI · YandexGPT'),
      spec('Demo', 'Demo', 'Демо', 'Live')
    ]
  },
  {
    id: 'yahyakaptanusta',
    name: 'YahyaKaptanUsta',
    slug: 'yahyakaptanusta',
    icon: 'Layers',
    category: 'web',
    status: 'building',
    repoUrl: `${GH}/SiyahKare/yahyakaptanusta`,
    demoUrl: 'https://yahyakaptanusta.siyahkare.com',
    description: {
      en: 'A site for finding tradespeople and booking moving help, with its own request form and CRM panel.',
      tr: 'Usta bulma ve eşya taşıma sitesi; kendi talep formu ve CRM paneliyle.',
      ru: 'Сайт для поиска мастеров и заказа переезда, со своей формой заявки и CRM-панелью.'
    },
    longDescription: {
      en: 'YahyaKaptanUsta collects service requests for painting, plumbing, electrical work, locksmiths and moving. Each request lands in a CRM panel where it can be followed up, and every service has its own page.',
      tr: 'YahyaKaptanUsta boya, tesisat, elektrik, çilingir ve eşya taşıma için iş talebi toplar. Her talep takip edilebileceği bir CRM paneline düşer; her hizmetin kendi sayfası vardır.',
      ru: 'YahyaKaptanUsta собирает заявки на покраску, сантехнику, электрику, вскрытие замков и переезд. Каждая заявка попадает в CRM-панель для дальнейшей работы, а у каждой услуги есть своя страница.'
    },
    features: {
      en: ['Service request form', 'CRM panel for requests', 'Separate page per service', 'Telegram notifications', 'Vercel or VPS deploy'],
      tr: ['Hizmet talep formu', 'Talepler için CRM paneli', 'Her hizmete ayrı sayfa', 'Telegram bildirimleri', 'Vercel ya da VPS kurulumu'],
      ru: ['Форма заявки на услугу', 'CRM-панель для заявок', 'Отдельная страница каждой услуги', 'Уведомления в Telegram', 'Деплой на Vercel или VPS']
    },
    stack: ['Next.js', 'PostgreSQL', 'Vercel'],
    specs: [
      spec('Services', 'Hizmetler', 'Услуги', '5'),
      spec('Framework', 'Çatı', 'Фреймворк', 'Next.js'),
      spec('Database', 'Veritabanı', 'База данных', 'PostgreSQL'),
      spec('Panel', 'Panel', 'Панель', 'CRM')
    ]
  },
{
  "id": "nasip-business",
  "name": "NASİP Business",
  "icon": "Layers",
  "category": "web",
  "description": {
    "tr": "Küçük işletmeler için QR menü, gel-al sipariş ve müşteri yönetimi platformu.",
    "en": "QR menus, pickup orders and customer management for small businesses.",
    "ru": "QR-меню, заказы навынос и управление клиентами малого бизнеса."
  },
  "longDescription": {
    "tr": "2027 geliştirme programı: işletme paneli, sipariş takibi, QR kampanyaları ve sadakat araçlarını tek SaaS altyapısında birleştirmek. Ödeme entegrasyonları ve pilot kullanım doğrulama aşamasındadır.",
    "en": "The 2027 development program aims to combine an operator dashboard, order tracking, QR campaigns and loyalty tools in one SaaS platform. Payment integrations and pilot use remain subject to validation.",
    "ru": "Программа разработки на 2027 год объединяет панель бизнеса, отслеживание заказов, QR-кампании и лояльность. Платежи и пилотное использование требуют проверки."
  },
  "features": {
    "tr": [
      "QR menü ve gel-al sipariş hedefi",
      "CRM ve sadakat modülleri",
      "Çok kiracılı işletme paneli"
    ],
    "en": [
      "QR menu and pickup order roadmap",
      "CRM and loyalty modules",
      "Multi-tenant business dashboard"
    ],
    "ru": [
      "QR-меню и заказы навынос",
      "CRM и лояльность",
      "Мультитенантная панель"
    ]
  },
  "stack": [
    "Next.js",
    "FastAPI",
    "Flutter"
  ],
  "slug": "nasip-business",
  "status": "building",
  "specs": [
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "2027 · Development"
    }
  ]
},
{
  "id": "stars-commerce-cloud",
  "name": "Stars Commerce Cloud",
  "icon": "Zap",
  "category": "telegram",
  "repoUrl": "https://github.com/onurmutlu/stars",
  "description": {
    "tr": "Telegram Stars mağazaları için çok kiracılı ödeme ve sipariş altyapısı.",
    "en": "Multi-tenant payment and order infrastructure for Telegram Stars stores.",
    "ru": "Мультитенантная инфраструктура платежей и заказов Telegram Stars."
  },
  "longDescription": {
    "tr": "Mini App Kit mağaza arayüzüne odaklanırken Commerce Cloud ödeme olayları, sipariş kayıtları ve güvenilir işlem yürütme altyapısına odaklanır. Üretim doğrulaması tamamlanmadan satışa hazır olarak sunulmaz.",
    "en": "While Mini App Kit focuses on the storefront, Commerce Cloud focuses on payment events, order records and reliable processing. Production readiness remains to be validated.",
    "ru": "Mini App Kit ориентирован на витрину, а Commerce Cloud — на события платежей, учёт заказов и надёжную обработку. Готовность к эксплуатации требует проверки."
  },
  "features": {
    "tr": [
      "Ödeme olayları ve sipariş kayıtları",
      "Outbox ve yeniden deneme tasarımı",
      "Çok kiracılı altyapı"
    ],
    "en": [
      "Payment events and order records",
      "Outbox and retry design",
      "Multi-tenant infrastructure"
    ],
    "ru": [
      "События платежей и учёт заказов",
      "Outbox и повторные попытки",
      "Мультитенантная инфраструктура"
    ]
  },
  "stack": [
    "FastAPI",
    "Telegram Stars",
    "Outbox"
  ],
  "slug": "stars-commerce-cloud",
  "status": "building",
  "specs": [
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "2027 · Development"
    }
  ]
},
{
  "id": "novadev",
  "name": "NovaDEV Academy",
  "icon": "Globe",
  "category": "web",
  "description": {
    "tr": "Üretim odaklı Python, FastAPI ve backend mühendisliği eğitim programı.",
    "en": "Production-oriented Python, FastAPI and backend engineering curriculum.",
    "ru": "Учебная программа по Python, FastAPI и промышленной backend-разработке."
  },
  "longDescription": {
    "tr": "2027 eğitim programının ilk kursu gerçekçi laboratuvarlar, test, hata yönetimi ve NovaCommerce bitirme projesi üzerine planlanıyor. Kurs henüz satışa açılmış değildir.",
    "en": "The first planned 2027 course focuses on realistic labs, testing, failure handling and the NovaCommerce capstone. Enrollment is not yet open.",
    "ru": "Первый курс 2027 года посвящён практическим лабораториям, тестированию, обработке сбоев и проекту NovaCommerce. Запись пока не открыта."
  },
  "features": {
    "tr": [
      "Uygulamalı backend laboratuvarları",
      "Test ve güvenilirlik",
      "NovaCommerce bitirme projesi"
    ],
    "en": [
      "Hands-on backend labs",
      "Testing and reliability",
      "NovaCommerce capstone"
    ],
    "ru": [
      "Практические лаборатории",
      "Тестирование и надёжность",
      "Итоговый проект NovaCommerce"
    ]
  },
  "stack": [
    "Python",
    "FastAPI",
    "PostgreSQL"
  ],
  "slug": "novadev",
  "status": "building",
  "specs": [
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "2027 · Development"
    }
  ]
},
{
  "id": "solradar",
  "name": "SOLRADAR AI",
  "icon": "Activity",
  "repoUrl": "https://github.com/onurmutlu/solradar",
  "stack": [
    "Solana",
    "Devnet"
  ],
  "description": {
    "tr": "Solana zincir üstü analiz ve token geliştirme deneyleri.",
    "en": "Solana on-chain analysis and token development experiments.",
    "ru": "Эксперименты с ончейн-анализом и токенами Solana."
  },
  "longDescription": {
    "tr": "Yalnızca devnet üzerinde deneysel MVP. Mainnet işlemleri, gerçek ödeme veya token satışı sunulmaz.",
    "en": "Experimental devnet-only MVP. No mainnet operations, live payments or token sales.",
    "ru": "Экспериментальный MVP только в devnet. Без операций mainnet, реальных платежей и продажи токенов."
  },
  "features": {
    "tr": [
      "Devnet geliştirme ortamı",
      "Zincir üstü analiz araştırması",
      "Token geliştirme deneyleri"
    ],
    "en": [
      "Devnet development environment",
      "On-chain analysis research",
      "Token development experiments"
    ],
    "ru": [
      "Среда разработки devnet",
      "Исследование ончейн-анализа",
      "Эксперименты с токенами"
    ]
  },
  "slug": "solradar",
  "category": "crypto",
  "status": "building",
  "specs": [
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Research / Development"
    }
  ]
},
{
  "id": "levibot",
  "name": "LeviBot",
  "icon": "Activity",
  "repoUrl": "https://github.com/SiyahKare/levibot",
  "stack": [
    "Python",
    "LightGBM",
    "Redis Streams",
    "ClickHouse"
  ],
  "description": {
    "tr": "AI destekli kripto piyasa verisi ve sinyal araştırma platformu.",
    "en": "AI-powered crypto market data and signal research platform.",
    "ru": "Платформа исследования крипторынка и сигналов с ИИ."
  },
  "longDescription": {
    "tr": "Depoda ML sinyal motoru, olay tabanlı veri işleme, Telegram paneli ve risk kontrolleri belgelenmiştir. Canlı performans veya getiri doğrulanmamıştır.",
    "en": "The repository documents an ML signal engine, event-driven processing, Telegram dashboard and risk controls. Live performance and returns are not verified.",
    "ru": "В репозитории описаны ML-сигналы, событийная обработка, панель Telegram и контроль рисков. Доходность не подтверждена."
  },
  "features": {
    "tr": [
      "ML sinyal motoru",
      "Zaman serisi veri altyapısı",
      "Risk kontrolü ve gözlemlenebilirlik"
    ],
    "en": [
      "ML signal engine",
      "Time-series data infrastructure",
      "Risk controls and observability"
    ],
    "ru": [
      "ML-сигналы",
      "Инфраструктура временных рядов",
      "Контроль рисков и мониторинг"
    ]
  },
  "slug": "levibot",
  "category": "crypto",
  "status": "building",
  "specs": [
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Research / Development"
    }
  ]
},
{
  "id": "seferverse-1789",
  "name": "SeferVerse 1789",
  "icon": "Layers",
  "repoUrl": "https://github.com/SiyahKare/seferverse-1789",
  "stack": [
    "Base",
    "Solidity",
    "Hardhat",
    "FastAPI"
  ],
  "description": {
    "tr": "Base üzerinde NFT, dijital kültür ve akıllı kontrat araştırmaları.",
    "en": "NFT, digital culture and smart contract research on Base.",
    "ru": "Исследования NFT, цифровой культуры и смарт-контрактов на Base."
  },
  "longDescription": {
    "tr": "Açık depo token ve NFT kontratları, dApp ve Mini App mimarisini belgeler. Yayın, güvenlik denetimi ve ekonomik değer doğrulanmış değildir; satış teklifi değildir.",
    "en": "The public repository documents token and NFT contracts, dApp and Mini App architecture. Deployment, audit and economic value are unverified; not a sales offer.",
    "ru": "Публичный репозиторий описывает контракты токенов и NFT, dApp и Mini App. Развёртывание, аудит и стоимость не подтверждены; не предложение продажи."
  },
  "features": {
    "tr": [
      "ERC-20 ve NFT kontrat araştırması",
      "dApp ve Mini App mimarisi",
      "Hardhat geliştirme araçları"
    ],
    "en": [
      "ERC-20 and NFT contract research",
      "dApp and Mini App architecture",
      "Hardhat development tooling"
    ],
    "ru": [
      "Исследование ERC-20 и NFT",
      "Архитектура dApp и Mini App",
      "Инструменты Hardhat"
    ]
  },
  "slug": "seferverse-1789",
  "category": "crypto",
  "status": "building",
  "specs": [
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "Research / Development"
    }
  ]
},
{
  "id": "echo-os",
  "name": "ECHO.OS",
  "category": "ai",
  "icon": "Cpu",
  "repoUrl": "https://github.com/onurmutlu/echo-os",
  "stack": [
    "Python",
    "FastAPI",
    "OpenAI",
    "ComfyUI"
  ],
  "description": {
    "tr": "Görsel, ses ve hikâye üretimi için AI iş akışı altyapısı.",
    "en": "AI workflow infrastructure for visual, audio and story production.",
    "ru": "ИИ-инфраструктура для создания изображений, аудио и историй."
  },
  "longDescription": {
    "tr": "Depoda planlama, görev yönetimi, görsel üretim adaptörleri ve ses işleme komutları belgelenmiştir. Üretim ortamı doğrulaması bekleniyor.",
    "en": "The repository documents planning, task management, image generation adapters and audio commands. Production validation is pending.",
    "ru": "В репозитории описаны планирование, задачи, адаптеры генерации изображений и аудио. Проверка в production ожидается."
  },
  "features": {
    "tr": [
      "Proje planlama",
      "Görsel üretim adaptörleri",
      "Ses üretimi ve transkripsiyon"
    ],
    "en": [
      "Project planning",
      "Image generation adapters",
      "Audio generation and transcription"
    ],
    "ru": [
      "Планирование проектов",
      "Адаптеры генерации изображений",
      "Генерация и распознавание аудио"
    ]
  },
  "slug": "echo-os",
  "status": "building",
  "specs": [
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "MVP / Development"
    }
  ]
},
{
  "id": "industrial-automation",
  "name": "SiyahKare Industrial",
  "category": "web",
  "icon": "Activity",
  "repoUrl": "https://github.com/SiyahKare/industrial-automation-mvp",
  "stack": [
    "FastAPI",
    "Next.js",
    "TimescaleDB",
    "MQTT"
  ],
  "description": {
    "tr": "Endüstriyel veri, enerji analitiği ve görsel formül motoru MVP'si.",
    "en": "Industrial data, energy analytics and visual formula engine MVP.",
    "ru": "MVP промышленных данных, энергоаналитики и визуальных формул."
  },
  "longDescription": {
    "tr": "Simüle edilmiş sensör verileri, zaman serisi depolama ve görsel formül editörü üzerine geliştirilen MVP. Gerçek cihaz entegrasyonu ve performans ölçümü henüz doğrulanmadı.",
    "en": "MVP built around simulated sensor data, time-series storage and a visual formula editor. Hardware integration and performance remain unverified.",
    "ru": "MVP с симуляцией датчиков, хранением временных рядов и визуальным редактором формул. Интеграция оборудования и производительность не подтверждены."
  },
  "features": {
    "tr": [
      "Sensör veri simülasyonu",
      "Enerji ve maliyet formülleri",
      "Görsel editör"
    ],
    "en": [
      "Sensor data simulation",
      "Energy and cost formulas",
      "Visual editor"
    ],
    "ru": [
      "Симуляция датчиков",
      "Формулы энергии и затрат",
      "Визуальный редактор"
    ]
  },
  "slug": "industrial-automation",
  "status": "building",
  "specs": [
    {
      "label": {
        "tr": "Aşama",
        "en": "Stage",
        "ru": "Этап"
      },
      "value": "MVP / Development"
    }
  ]
}
];

// "Laboratuvar": denenen, açık kaynak tutulan projeler.
export const LAB_GROUPS: LabGroup[] = [
  {
    id: 'markets',
    title: { en: 'Markets & data', tr: 'Piyasalar ve veri', ru: 'Рынки и данные' },
    projects: [
      {
        name: 'LeviBot',
        stack: 'LightGBM · Redis Streams · ClickHouse',
        repoUrl: `${GH}/SiyahKare/levibot`,
        demoUrl: 'https://levibot.siyahkare.com',
        description: { en: 'AI trading signals platform with a Telegram Mini App.', tr: 'Telegram Mini App ile çalışan AI alım-satım sinyali platformu.', ru: 'Платформа ИИ-торговых сигналов с Telegram Mini App.' }
      },
      {
        name: 'LeviBet',
        stack: 'PyMC · PostgreSQL',
        repoUrl: `${GH}/SiyahKare/levibet`,
        demoUrl: 'https://levibet.siyahkare.com',
        description: { en: 'Sports analytics MVP with Bayesian team-strength models.', tr: 'Bayes takım gücü modelleriyle spor analitiği MVP.', ru: 'MVP спортивной аналитики с байесовскими моделями силы команд.' }
      },
      {
        name: 'SamiAbi',
        stack: 'Next.js · LLMs',
        repoUrl: `${GH}/SiyahKare/samiabi`,
        demoUrl: 'https://samiabi.siyahkare.com',
        description: { en: 'Horse racing analysis with tactical pace maps.', tr: 'Taktik tempo haritalarıyla at yarışı analizi.', ru: 'Анализ скачек с тактическими картами темпа.' }
      },
      {
        name: 'SOLRADAR',
        stack: 'Solana · devnet',
        repoUrl: `${GH}/onurmutlu/solradar`,
        description: { en: 'Solana token launch and on-chain analysis experiment (devnet only).', tr: 'Solana token çıkarma ve zincir üstü analiz denemesi (yalnızca test ağı).', ru: 'Эксперимент с запуском токена и ончейн-анализом в Solana (только devnet).' }
      }
    ]
  },
  {
    id: 'web3',
    title: { en: 'Web3 & games', tr: 'Web3 ve oyun', ru: 'Web3 и игры' },
    projects: [
      {
        name: 'PokerVerse',
        stack: 'Solidity · ERC-4626 · Socket.IO',
        repoUrl: `${GH}/SiyahKare/pokerverse`,
        demoUrl: 'https://pokerverse.siyahkare.com',
        description: { en: "Texas Hold'em with on-chain settlement.", tr: 'Zincir üstü hesaplaşmalı Texas Hold\'em.', ru: 'Техасский холдем с расчётами в блокчейне.' }
      },
      {
        name: 'SeferVerse 1789',
        stack: 'Base',
        repoUrl: `${GH}/SiyahKare/seferverse-1789`,
        demoUrl: 'https://seferverse1789.siyahkare.com',
        description: { en: 'Token, NFT and culture experiment on Base.', tr: "Base üzerinde token, NFT ve kültür denemesi.", ru: 'Эксперимент с токеном, NFT и культурой в сети Base.' }
      }
    ]
  },
  {
    id: 'business',
    title: { en: 'Creator economy & business software', tr: 'İçerik ekonomisi ve işletme yazılımı', ru: 'Экономика авторов и бизнес-софт' },
    projects: [
      {
        name: 'YayınEvi',
        stack: 'Pay-per-sale',
        repoUrl: `${GH}/onurmutlu/yayinevi`,
        demoUrl: 'https://yayinevi.siyahkare.com',
        description: { en: 'Micro-streamers matched with brands on a pay-per-sale model.', tr: 'Mikro yayıncıları satış başına ödemeyle markalarla eşleştirir.', ru: 'Микростримеры и бренды с оплатой за продажу.' }
      },
      {
        name: 'NotebookPro',
        stack: 'Commerce · Service',
        repoUrl: `${GH}/SiyahKare/notebookpro-logic-simulator`,
        demoUrl: 'https://notebookpro.siyahkare.com',
        description: { en: 'Spare parts commerce and repair service management.', tr: 'Yedek parça satışı ve tamir servisi yönetimi.', ru: 'Продажа запчастей и управление ремонтным сервисом.' }
      },
      {
        name: 'Industrial Automation MVP',
        stack: 'OPC UA · Modbus · TimescaleDB',
        repoUrl: `${GH}/SiyahKare/industrial-automation-mvp`,
        demoUrl: 'https://otomasyon.siyahkare.com',
        description: { en: 'Machine data collection with a formula engine.', tr: 'Formül motorlu makine verisi toplama.', ru: 'Сбор данных с оборудования с движком формул.' }
      }
    ]
  },
  {
    id: 'ai-systems',
    title: { en: 'AI systems', tr: 'AI sistemleri', ru: 'ИИ-системы' },
    projects: [
      {
        name: 'ECHO.OS',
        stack: 'Python · local-first',
        repoUrl: `${GH}/onurmutlu/echo-os`,
        demoUrl: 'https://echo.siyahkare.com',
        description: { en: 'Local-first AI workflow from intent to plan, tasks, visuals and audio.', tr: 'Niyetten plana, görevlere, görsele ve sese giden yerel öncelikli AI iş akışı.', ru: 'Локальный ИИ-процесс: от замысла к плану, задачам, изображениям и звуку.' }
      }
    ]
  }
];
