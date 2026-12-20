import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Product, Language } from '../types';

type Copy = Record<Language, string>;
type Guide = { steps: Record<Language, string[]>; question: Copy; answer: Copy };
const guides: Record<string, Guide> = {
  "growth-engine": {
    "steps": {
      "tr": [
        "İzinli lead verisi",
        "CRM ve kampanya analizi",
        "Operatör takip kararı"
      ],
      "en": [
        "Consented lead data",
        "CRM and campaign analysis",
        "Operator follow-up decision"
      ],
      "ru": [
        "Лиды с согласием",
        "CRM и анализ кампаний",
        "Решение оператора"
      ]
    },
    "question": {
      "tr": "Otomatik mesaj gönderir mi?",
      "en": "Does it send messages automatically?",
      "ru": "Отправляет ли сообщения автоматически?"
    },
    "answer": {
      "tr": "Hayır; dış iletişim ve ücretli işlemler operatör onayına bağlıdır.",
      "en": "External outreach and paid actions require operator approval.",
      "ru": "Внешние сообщения и платные действия требуют согласования."
    }
  },
  "answerrank": {
    "steps": {
      "tr": [
        "Marka ve sorgu listesi",
        "Model yanıtı ve atıf incelemesi",
        "Kanıt tablosu ve öneriler"
      ],
      "en": [
        "Brand and query set",
        "Review answers and citations",
        "Evidence table and recommendations"
      ],
      "ru": [
        "Бренд и список запросов",
        "Проверка ответов и ссылок",
        "Таблица доказательств и рекомендации"
      ]
    },
    "question": {
      "tr": "Görünürlük puanı sıralama garantisi mi?",
      "en": "Does visibility imply a ranking guarantee?",
      "ru": "Гарантирует ли видимость позицию?"
    },
    "answer": {
      "tr": "Hayır. Sonuçlar ölçülen sorgu, model ve tarih ile sınırlıdır; eksik kaynaklar ayrıca işaretlenmelidir.",
      "en": "No. Results are limited to sampled queries, models and dates; missing citations should be flagged.",
      "ru": "Нет. Результат ограничен выборкой запросов, моделей и дат; отсутствующие ссылки отмечаются отдельно."
    }
  },
  "vibeshield": {
    "steps": {
      "tr": [
        "İzinli kod ve kapsam",
        "Bulguları riskle eşleştir",
        "İnsan doğrulaması ve düzeltme"
      ],
      "en": [
        "Authorized code and scope",
        "Map findings to risks",
        "Human verification and remediation"
      ],
      "ru": [
        "Разрешённый код и объём",
        "Сопоставление находок с рисками",
        "Ручная проверка и исправление"
      ]
    },
    "question": {
      "tr": "Bir güvenlik denetiminin yerini alır mı?",
      "en": "Does this replace a security audit?",
      "ru": "Заменяет ли аудит безопасности?"
    },
    "answer": {
      "tr": "Hayır; prototip bulguları doğrulanmadan gerçek açık veya kapsamlı güvenlik garantisi sayılmaz.",
      "en": "No; prototype findings require verification and provide no comprehensive security guarantee.",
      "ru": "Нет; находки прототипа требуют проверки и не гарантируют полную безопасность."
    }
  },
  "contractdelta": {
    "steps": {
      "tr": [
        "İki sözleşme sürümü",
        "Madde farklarını belirle",
        "Uzman inceleme listesi"
      ],
      "en": [
        "Two contract versions",
        "Identify clause changes",
        "Expert review list"
      ],
      "ru": [
        "Две версии договора",
        "Выявление изменений пунктов",
        "Список для эксперта"
      ]
    },
    "question": {
      "tr": "Hukuki görüş üretiyor mu?",
      "en": "Does it provide legal opinions?",
      "ru": "Даёт ли юридические заключения?"
    },
    "answer": {
      "tr": "Hayır; değişiklikleri görünür kılmak için tasarlanmıştır. Son karar uzmanındır.",
      "en": "No; it is designed to surface changes for expert review.",
      "ru": "Нет; инструмент выявляет изменения для проверки экспертом."
    }
  },
  "stablerecon": {
    "steps": {
      "tr": [
        "İşlem ve defter kayıtları",
        "Kimlik ve tutar eşleştirme",
        "Açıklanamayan farklar"
      ],
      "en": [
        "Transfers and ledger entries",
        "Match identifiers and amounts",
        "Unexplained discrepancies"
      ],
      "ru": [
        "Переводы и учётные записи",
        "Сверка идентификаторов и сумм",
        "Необъяснённые расхождения"
      ]
    },
    "question": {
      "tr": "Cüzdan işlemi yapıyor mu?",
      "en": "Does it initiate wallet transactions?",
      "ru": "Выполняет ли операции с кошельком?"
    },
    "answer": {
      "tr": "Showcase yalnızca mutabakat örneğidir; üretim zincir bağlantısı ve işlem yetkileri doğrulanmamıştır.",
      "en": "The showcase illustrates reconciliation only; production chain connectivity and transaction permissions are unverified.",
      "ru": "Демо показывает сверку; подключение к сети и права на операции не подтверждены."
    }
  },
  "agentledger": {
    "steps": {
      "tr": [
        "Ajan olay kayıtları",
        "Maliyet ve onay takibi",
        "İnceleme için olay izi"
      ],
      "en": [
        "Agent event records",
        "Track cost and approvals",
        "Event trail for review"
      ],
      "ru": [
        "События агента",
        "Учёт затрат и согласований",
        "Журнал для проверки"
      ]
    },
    "question": {
      "tr": "Uyumluluk sertifikası sunuyor mu?",
      "en": "Does it certify compliance?",
      "ru": "Сертифицирует ли соответствие?"
    },
    "answer": {
      "tr": "Hayır. Olay izi denetim hazırlığına yardımcı olabilir; resmi uyumluluk doğrulaması değildir.",
      "en": "No. An event trail may support review preparation but is not formal compliance verification.",
      "ru": "Нет. Журнал может помочь подготовке проверки, но не подтверждает соответствие стандартам."
    }
  },
  "tahsilatai": {
    "steps": {
      "tr": [
        "Örnek alacak kayıtları",
        "Gecikme ve öncelik analizi",
        "Onaylı hatırlatma taslağı"
      ],
      "en": [
        "Sample receivables",
        "Delay and priority analysis",
        "Approved reminder draft"
      ],
      "ru": [
        "Примеры задолженности",
        "Анализ просрочки и приоритета",
        "Согласуемый черновик напоминания"
      ]
    },
    "question": {
      "tr": "Borçlulara otomatik ulaşır mı?",
      "en": "Does it contact debtors automatically?",
      "ru": "Связывается ли с должниками автоматически?"
    },
    "answer": {
      "tr": "Hayır; konsept aşamasında insan onaylı taslaklar araştırılıyor. Gerçek borçlu verisi ve gönderim gerekmez.",
      "en": "No; this concept explores human-reviewed drafts without requiring real debtor data or sending.",
      "ru": "Нет; концепция изучает черновики с ручным согласованием без реальных данных и отправки."
    }
  },
  "documind": {
    "steps": {
      "tr": [
        "İzinli belge koleksiyonu",
        "Erişim filtreli arama",
        "Kaynaklı cevap taslağı"
      ],
      "en": [
        "Authorized document collection",
        "Access-filtered search",
        "Grounded answer draft"
      ],
      "ru": [
        "Разрешённые документы",
        "Поиск с учётом доступа",
        "Черновик ответа с источниками"
      ]
    },
    "question": {
      "tr": "Tüm belgelere erişim gerekir mi?",
      "en": "Is access to all documents required?",
      "ru": "Нужен ли доступ ко всем документам?"
    },
    "answer": {
      "tr": "Hayır. Tasarım, yalnızca kullanıcının erişmeye yetkili olduğu belgelerle çalışmayı hedefler.",
      "en": "No. The design targets retrieval only from documents the user is authorized to access.",
      "ru": "Нет. Предполагается поиск только по документам, доступным пользователю."
    }
  },
  "modelforge": {
    "steps": {
      "tr": [
        "Lisanslı temel model ve veri",
        "LoRA / QLoRA pilot eğitimi",
        "Ayrılmış test ve adaptör"
      ],
      "en": [
        "Licensed base model and data",
        "LoRA / QLoRA pilot training",
        "Held-out evaluation and adapter"
      ],
      "ru": [
        "Лицензированная модель и данные",
        "Пилотное обучение LoRA / QLoRA",
        "Тестовая выборка и адаптер"
      ]
    },
    "question": {
      "tr": "GPU maliyeti nasıl belirlenir?",
      "en": "How is GPU cost estimated?",
      "ru": "Как рассчитывается стоимость GPU?"
    },
    "answer": {
      "tr": "Model, veri boyutu, eğitim süresi ve donanım uygunluğu incelenir; kiralama onaysız başlatılmaz.",
      "en": "Model, dataset size, training duration and hardware availability inform the quote; no rental without approval.",
      "ru": "Оценка учитывает модель, объём данных, время обучения и доступность GPU; аренда требует согласия."
    }
  },
  "dataset-studio": {
    "steps": {
      "tr": [
        "JSONL sohbet verisi",
        "Biçim doğrulama",
        "Satır bazlı hata listesi"
      ],
      "en": [
        "JSONL chat data",
        "Format validation",
        "Line-level error list"
      ],
      "ru": [
        "Диалоги JSONL",
        "Проверка формата",
        "Список ошибок по строкам"
      ]
    },
    "question": {
      "tr": "Doğrulama veri kalitesini garanti eder mi?",
      "en": "Does validation guarantee dataset quality?",
      "ru": "Гарантирует ли проверка качество данных?"
    },
    "answer": {
      "tr": "Hayır; biçim doğrulama ile içerik doğruluğu, gizlilik ve lisans uygunluğu farklı kontrollerdir.",
      "en": "No; format validation, factual quality, privacy and licensing are separate checks.",
      "ru": "Нет; формат, достоверность, конфиденциальность и лицензия проверяются отдельно."
    }
  },
  "evallab": {
    "steps": {
      "tr": [
        "Ayrılmış test örnekleri",
        "Temel ve uyarlanmış model testi",
        "Kalite, süre ve maliyet raporu"
      ],
      "en": [
        "Held-out test samples",
        "Base and adapted model tests",
        "Quality, latency and cost report"
      ],
      "ru": [
        "Отдельные тестовые примеры",
        "Тест базовой и адаптированной моделей",
        "Отчёт о качестве, задержке и затратах"
      ]
    },
    "question": {
      "tr": "En iyi modeli nasıl seçeriz?",
      "en": "How is the best model selected?",
      "ru": "Как выбрать лучшую модель?"
    },
    "answer": {
      "tr": "Pilot öncesi görev bazlı ölçütler ve sınırlar belirlenir. Tek bir genel skor tüm ihtiyaçları temsil etmez.",
      "en": "Task-specific metrics and constraints are agreed before a pilot. No single score represents every use case.",
      "ru": "Критерии и ограничения согласуются до пилота; единый балл не отражает все задачи."
    }
  },
  "private-ai": {
    "steps": {
      "tr": [
        "Yetkili işletme kaynakları",
        "Erişim kontrollü RAG",
        "Kaynaklı cevap ve devir"
      ],
      "en": [
        "Authorized business sources",
        "Access-controlled RAG",
        "Cited answer and handoff"
      ],
      "ru": [
        "Разрешённые источники бизнеса",
        "RAG с контролем доступа",
        "Ответ со ссылками и передача оператору"
      ]
    },
    "question": {
      "tr": "Veri dış sağlayıcıya gider mi?",
      "en": "Will data leave our environment?",
      "ru": "Передаются ли данные внешнему провайдеру?"
    },
    "answer": {
      "tr": "Barındırma ve model sağlayıcısı pilot kapsamına göre seçilir. Dış GPU veya API kullanımı önceden açıklanır.",
      "en": "Hosting and model providers are scoped explicitly; external GPU or API use is disclosed in advance.",
      "ru": "Размещение и провайдер согласуются; использование внешних GPU или API раскрывается заранее."
    }
  },
  "ai-gateway": {
    "steps": {
      "tr": [
        "İstemci ve erişim anahtarı",
        "Model yönlendirme ve kota",
        "Yanıt ve kullanım ölçümü"
      ],
      "en": [
        "Client and access key",
        "Model routing and quotas",
        "Response and usage metering"
      ],
      "ru": [
        "Клиент и ключ доступа",
        "Маршрутизация моделей и квоты",
        "Ответ и учёт использования"
      ]
    },
    "question": {
      "tr": "Herkese açık API var mı?",
      "en": "Is there a public API?",
      "ru": "Есть ли публичный API?"
    },
    "answer": {
      "tr": "Henüz genel üretim API'si yok; pilot kapasite, kimlik doğrulama ve uyumluluk ayrıca doğrulanır.",
      "en": "No general production API yet; pilot capacity, authentication and compatibility require validation.",
      "ru": "Общедоступного production API пока нет; ёмкость, аутентификация и совместимость проверяются в пилоте."
    }
  },
  "ai-academy": {
    "steps": {
      "tr": [
        "Hazırlık ve örnek veri",
        "Model uyarlama laboratuvarı",
        "Değerlendirme ve deployment"
      ],
      "en": [
        "Preparation and sample data",
        "Model adaptation lab",
        "Evaluation and deployment"
      ],
      "ru": [
        "Подготовка и примеры данных",
        "Лаборатория адаптации моделей",
        "Оценка и развёртывание"
      ]
    },
    "question": {
      "tr": "Kayıtlar açık mı?",
      "en": "Is enrollment open?",
      "ru": "Открыта ли запись?"
    },
    "answer": {
      "tr": "Henüz değil. Eğitim planlanıyor; çalışma ortamı, donanım ve kurs takvimi yayınlanınca netleşecek.",
      "en": "Not yet. The program is planned; environment, hardware and dates will be specified before enrollment.",
      "ru": "Пока нет. Среда, оборудование и даты будут уточнены перед записью."
    }
  },
  "sorupilot": {
    "steps": {
      "tr": [
        "Mağaza sorusu ve ürün bilgisi",
        "AI taslağı ve Telegram kontrolü",
        "Onaylı gönderim ve durum teyidi"
      ],
      "en": [
        "Shop question and product facts",
        "AI draft and Telegram review",
        "Approved submission and status check"
      ],
      "ru": [
        "Вопрос магазина и данные товара",
        "Черновик ИИ и проверка в Telegram",
        "Согласованная отправка и проверка статуса"
      ]
    },
    "question": {
      "tr": "Ürün bilgisi yetersizse ne olur?",
      "en": "What if product facts are missing?",
      "ru": "Что при нехватке данных о товаре?"
    },
    "answer": {
      "tr": "Cevap uydurmak yerine satıcının düzenlemesi veya atlaması gerekir. Pilot tek mağazada kontrollü yürütülmelidir.",
      "en": "The seller should edit or skip rather than invent an answer. Start with a controlled single-shop pilot.",
      "ru": "Продавец редактирует или пропускает вопрос вместо выдуманного ответа; пилот начинается с одного магазина."
    }
  },
  "stars": {
    "steps": {
      "tr": [
        "Dijital ürün kataloğu",
        "Telegram vitrin ve Stars akışı",
        "Sipariş ve teslimat teyidi"
      ],
      "en": [
        "Digital product catalog",
        "Telegram storefront and Stars flow",
        "Order and delivery confirmation"
      ],
      "ru": [
        "Каталог цифровых товаров",
        "Витрина Telegram и Stars",
        "Подтверждение заказа и доставки"
      ]
    },
    "question": {
      "tr": "İlk kurulum için ne gerekir?",
      "en": "What is needed for setup?",
      "ru": "Что нужно для настройки?"
    },
    "answer": {
      "tr": "Bot, bir dijital ürün ve teslimat kuralı hazırlanır. Ödeme ve abonelik akışları satış öncesinde test edilir.",
      "en": "Prepare a bot, one digital product and its delivery rule. Test payment and subscriptions before selling.",
      "ru": "Подготовьте бота, цифровой товар и правило доставки. Платежи и подписки тестируются до продаж."
    }
  },
  "mabeyn": {
    "steps": {
      "tr": [
        "İşletme bilgi tabanı",
        "Telegram Business mesajı ve AI yanıtı",
        "Gerekirse sahibine devir"
      ],
      "en": [
        "Business knowledge base",
        "Telegram Business message and AI reply",
        "Owner handoff when needed"
      ],
      "ru": [
        "База знаний бизнеса",
        "Сообщение Telegram Business и ответ ИИ",
        "Передача владельцу при необходимости"
      ]
    },
    "question": {
      "tr": "Bilmediği soruya nasıl yaklaşır?",
      "en": "How does it handle unknowns?",
      "ru": "Как отвечает на неизвестные вопросы?"
    },
    "answer": {
      "tr": "Bilgi tabanında bulunmayan veya hassas konuları sahibine devretmek hedeflenir; pilot kuralları işletmeyle belirlenir.",
      "en": "Unknown or sensitive matters are intended for owner handoff; pilot rules are agreed with the business.",
      "ru": "Неизвестные или чувствительные вопросы передаются владельцу; правила пилота согласуются с бизнесом."
    }
  },
  "botfabrika": {
    "steps": {
      "tr": [
        "Bot amacı ve FAQ",
        "Örnek yanıt yapılandırması",
        "Sahip incelemesi ve yayın testi"
      ],
      "en": [
        "Bot purpose and FAQ",
        "Configure sample responses",
        "Owner review and launch test"
      ],
      "ru": [
        "Назначение бота и FAQ",
        "Настройка примеров ответов",
        "Проверка владельцем и тест запуска"
      ]
    },
    "question": {
      "tr": "Kendi sunucum gerekiyor mu?",
      "en": "Do I need my own server?",
      "ru": "Нужен ли свой сервер?"
    },
    "answer": {
      "tr": "Hedef, kodsuz kurulumdur; mevcut geliştirme aşamasında barındırma, kota ve erişim koşulları pilotta netleşir.",
      "en": "No-code setup is the goal; hosting, quotas and access are confirmed during the pilot.",
      "ru": "Цель — настройка без кода; хостинг, квоты и доступ уточняются в пилоте."
    }
  },
  "okoshko": {
    "steps": {
      "tr": [
        "İşletme hizmet bilgisi",
        "Müşterinin dilinde AI yanıtı",
        "Belirsiz soruda operatör"
      ],
      "en": [
        "Business service information",
        "AI response in customer language",
        "Operator for uncertain questions"
      ],
      "ru": [
        "Информация об услугах",
        "Ответ ИИ на языке клиента",
        "Оператор при неопределённости"
      ]
    },
    "question": {
      "tr": "Hangi diller denenebilir?",
      "en": "Which languages can be tried?",
      "ru": "Какие языки можно попробовать?"
    },
    "answer": {
      "tr": "Katalogda RU, EN ve TR canlı demo olarak listelenmiştir; gerçek işletme kurulumu ayrıca kapsamlandırılır.",
      "en": "The catalog lists a live RU, EN and TR demo; actual business deployment is scoped separately.",
      "ru": "Каталог указывает демо на RU, EN и TR; внедрение для бизнеса согласуется отдельно."
    }
  },
  "yahyakaptanusta": {
    "steps": {
      "tr": [
        "Hizmet türü ve örnek talep",
        "CRM kayıt ve takip",
        "Teklif teyidi ve randevu"
      ],
      "en": [
        "Service type and sample request",
        "CRM record and follow-up",
        "Quote confirmation and appointment"
      ],
      "ru": [
        "Тип услуги и заявка",
        "Запись и обработка в CRM",
        "Подтверждение предложения и запись"
      ]
    },
    "question": {
      "tr": "Form doldurmak randevuyu kesinleştirir mi?",
      "en": "Does a form guarantee an appointment?",
      "ru": "Гарантирует ли заявка запись?"
    },
    "answer": {
      "tr": "Hayır; hizmet sağlayıcının fiyat, uygunluk ve iş kapsamı teyidi gerekir.",
      "en": "No; price, availability and work scope require provider confirmation.",
      "ru": "Нет; исполнитель должен подтвердить цену, доступность и объём работ."
    }
  },
  "nasip-business": {
    "steps": {
      "tr": [
        "QR menü ve örnek sepet",
        "İşletme sipariş ekranı",
        "Hazırlama ve teslimat kontrolü"
      ],
      "en": [
        "QR menu and sample cart",
        "Operator order screen",
        "Preparation and pickup check"
      ],
      "ru": [
        "QR-меню и пример корзины",
        "Экран заказов бизнеса",
        "Проверка подготовки и выдачи"
      ]
    },
    "question": {
      "tr": "Ödeme entegrasyonu hazır mı?",
      "en": "Is payment integration ready?",
      "ru": "Готова ли интеграция платежей?"
    },
    "answer": {
      "tr": "Katalogda ödeme ve pilot kullanımın doğrulama aşamasında olduğu belirtiliyor; örnek sepet gerçek ödeme almaz.",
      "en": "The catalog lists payment and pilot use as under validation; a sample cart takes no real payment.",
      "ru": "По каталогу платежи и пилот проверяются; пример корзины не принимает реальные платежи."
    }
  },
  "stars-commerce-cloud": {
    "steps": {
      "tr": [
        "Örnek ödeme olayı",
        "Tekil sipariş ve outbox kaydı",
        "Tekrar deneme ve teslimat teyidi"
      ],
      "en": [
        "Sample payment event",
        "Unique order and outbox record",
        "Retry and delivery confirmation"
      ],
      "ru": [
        "Пример события платежа",
        "Уникальный заказ и запись outbox",
        "Повтор и подтверждение доставки"
      ]
    },
    "question": {
      "tr": "Mini App Kit'ten farkı nedir?",
      "en": "How does it differ from the Mini App Kit?",
      "ru": "Чем отличается от Mini App Kit?"
    },
    "answer": {
      "tr": "Kit mağaza arayüzüne, Commerce Cloud ise ödeme olayları ve güvenilir sipariş işleme altyapısına odaklanır.",
      "en": "The Kit focuses on the storefront; Commerce Cloud targets payment events and reliable order processing.",
      "ru": "Kit ориентирован на витрину, Commerce Cloud — на события платежей и обработку заказов."
    }
  },
  "novadev": {
    "steps": {
      "tr": [
        "Python ve HTTP temelleri",
        "FastAPI geliştirme laboratuvarı",
        "Testli NovaCommerce projesi"
      ],
      "en": [
        "Python and HTTP fundamentals",
        "FastAPI development lab",
        "Tested NovaCommerce capstone"
      ],
      "ru": [
        "Основы Python и HTTP",
        "Лаборатория FastAPI",
        "Проект NovaCommerce с тестами"
      ]
    },
    "question": {
      "tr": "Kurs satın alınabiliyor mu?",
      "en": "Can the course be purchased?",
      "ru": "Можно ли купить курс?"
    },
    "answer": {
      "tr": "Henüz değil; katalog ilk kursu planlanan 2027 programı olarak tanımlıyor.",
      "en": "Not yet; the catalog describes the first course as a planned 2027 program.",
      "ru": "Пока нет; каталог описывает первый курс как план программы на 2027 год."
    }
  },
  "solradar": {
    "steps": {
      "tr": [
        "Devnet işlem örneği",
        "Zincir kayıt analizi",
        "Deneysel token raporu"
      ],
      "en": [
        "Devnet transaction sample",
        "On-chain record analysis",
        "Experimental token report"
      ],
      "ru": [
        "Пример транзакции devnet",
        "Анализ ончейн-записей",
        "Экспериментальный отчёт о токенах"
      ]
    },
    "question": {
      "tr": "Gerçek token satışı var mı?",
      "en": "Is this a live token sale?",
      "ru": "Есть ли реальная продажа токенов?"
    },
    "answer": {
      "tr": "Hayır; çalışma devnet deneyleriyle sınırlıdır, mainnet işlemi veya token satışı sunulmaz.",
      "en": "No; work is limited to devnet experiments with no mainnet transactions or token sales.",
      "ru": "Нет; только эксперименты devnet, без операций mainnet и продажи токенов."
    }
  },
  "levibot": {
    "steps": {
      "tr": [
        "Geçmiş veya sentetik piyasa verisi",
        "ML sinyal ve risk analizi",
        "Araştırma raporu"
      ],
      "en": [
        "Historical or synthetic market data",
        "ML signal and risk analysis",
        "Research report"
      ],
      "ru": [
        "Исторические или синтетические данные",
        "Анализ ML-сигналов и рисков",
        "Исследовательский отчёт"
      ]
    },
    "question": {
      "tr": "Getiri veya işlem başarısı garanti mi?",
      "en": "Are returns or trade success guaranteed?",
      "ru": "Гарантирована ли доходность?"
    },
    "answer": {
      "tr": "Hayır; canlı performans ve getiri doğrulanmamıştır. Örnek sinyaller yatırım tavsiyesi değildir.",
      "en": "No; live performance and returns are unverified. Example signals are not investment advice.",
      "ru": "Нет; реальные результаты и доходность не подтверждены. Примеры сигналов не являются инвестсоветом."
    }
  },
  "seferverse-1789": {
    "steps": {
      "tr": [
        "Kültürel dijital varlık taslağı",
        "Test kontratı ve dApp",
        "Yerel veya test ağı incelemesi"
      ],
      "en": [
        "Digital culture asset draft",
        "Test contract and dApp",
        "Local or test-network review"
      ],
      "ru": [
        "Черновик цифрового актива",
        "Тестовый контракт и dApp",
        "Локальная проверка или тестовая сеть"
      ]
    },
    "question": {
      "tr": "NFT ekonomik değer taşıyor mu?",
      "en": "Does the NFT have verified economic value?",
      "ru": "Подтверждена ли экономическая стоимость NFT?"
    },
    "answer": {
      "tr": "Katalog bir araştırma projesi tanımlar; ekonomik değer, yayın ve kontrat güvenlik denetimi doğrulanmış değildir.",
      "en": "The catalog describes research; economic value, deployment and contract audit are unverified.",
      "ru": "Каталог описывает исследование; стоимость, развёртывание и аудит контрактов не подтверждены."
    }
  },
  "echo-os": {
    "steps": {
      "tr": [
        "Hikâye ve görsel üretim brief'i",
        "Görev planı ve medya adaptörleri",
        "İnsan incelemeli üretim çıktısı"
      ],
      "en": [
        "Story and visual production brief",
        "Task plan and media adapters",
        "Human-reviewed production output"
      ],
      "ru": [
        "Бриф для истории и изображений",
        "План задач и медиаадаптеры",
        "Результат с ручной проверкой"
      ]
    },
    "question": {
      "tr": "Sınırsız üretim sağlıyor mu?",
      "en": "Does it provide unlimited generation?",
      "ru": "Предоставляет ли безлимитную генерацию?"
    },
    "answer": {
      "tr": "Hayır; üretim kapsamı, model erişimi, lisanslar ve altyapı maliyeti pilot öncesi doğrulanır.",
      "en": "No; scope, model access, licensing and infrastructure cost are verified before a pilot.",
      "ru": "Нет; объём, доступ к моделям, лицензии и стоимость инфраструктуры согласуются до пилота."
    }
  },
  "industrial-automation": {
    "steps": {
      "tr": [
        "Simüle sensör zaman serisi",
        "Görsel formül ve enerji analizi",
        "İncelenecek gösterge raporu"
      ],
      "en": [
        "Simulated sensor time series",
        "Visual formula and energy analysis",
        "Metrics report for review"
      ],
      "ru": [
        "Имитация рядов датчиков",
        "Визуальные формулы и энергоанализ",
        "Отчёт показателей для проверки"
      ]
    },
    "question": {
      "tr": "Gerçek üretim hattını kontrol eder mi?",
      "en": "Does it control a real production line?",
      "ru": "Управляет ли реальной линией производства?"
    },
    "answer": {
      "tr": "Hayır; mevcut MVP simüle edilmiş veriyle tanımlanıyor. Gerçek donanım bağlantısı ve performans doğrulanmamıştır.",
      "en": "No; the current MVP is described using simulated data. Hardware connectivity and performance are unverified.",
      "ru": "Нет; текущий MVP описан с симулированными данными. Подключение оборудования и производительность не подтверждены."
    }
  }
};

const l = (tr: string, en: string, ru: string): Copy => ({ tr, en, ru });
const stage: Record<Product['status'], Copy> = {
  live: l('Katalogda canlı olarak listeleniyor. Bağlantılı demoyu inceleyin; üretim kapsamı ve erişim koşulları ayrıca belirlenir.', 'Listed as live in the catalog. Explore the linked demo; production scope and access terms are confirmed separately.', 'В каталоге указан как доступный. Изучите демо; объём внедрения и условия доступа уточняются отдельно.'),
  building: l('Geliştirme aşamasında. Mevcut demo veya kaynak kodu inceleyebilirsiniz; entegrasyon ve teslimat koşulları pilot kapsamında doğrulanır.', 'In development. Review the available demo or source code; integration and delivery terms are validated during a pilot.', 'В разработке. Можно изучить доступное демо или код; интеграция и условия поставки проверяются в пилоте.'),
  prototype: l('Prototip / showcase aşamasında. Örnek akışlar üretim kapasitesi veya hizmet garantisi değildir.', 'Prototype / showcase stage. Example workflows do not guarantee production capacity or service availability.', 'Стадия прототипа / демонстрации. Примеры не гарантируют доступность или производительность в эксплуатации.'),
  concept: l('Ürün keşfi aşamasında. Akış önerilen tasarımı gösterir; çalışan üretim hizmeti veya satış taahhüdü değildir.', 'Product discovery stage. The workflow illustrates a proposed design; it is not an operating production service or sales commitment.', 'Стадия исследования. Схема показывает предлагаемую концепцию, а не действующий сервис или обязательство продажи.'),
};

export default function ProductGuide({ product }: { product: Product }) {
  const { t } = useLanguage();
  const guide = guides[product.slug];
  if (!guide) return null;
  const steps = t(guide.steps);
  const faqs = [
    { question: guide.question, answer: guide.answer },
    { question: l('Şu anda hangi aşamada?', 'What is the current stage?', 'На какой стадии продукт?'), answer: stage[product.status] },
  ];
  return (
    <section className="mt-20 space-y-12" aria-labelledby="workflow-title">
      <div>
        <h2 id="workflow-title" className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{t(l('Teknik kullanım akışı', 'Technical workflow', 'Технический процесс'))}</h2>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">{t(l('Önerilen kullanım modeli: girdiden incelenebilir çıktıya. Gerçek entegrasyonlar ürünün mevcut aşamasına göre doğrulanır.', 'Suggested usage model: from input to a reviewable output. Actual integrations are validated according to product stage.', 'Предлагаемая модель: от входных данных до проверяемого результата. Реальные интеграции подтверждаются с учётом стадии продукта.'))}</p>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {steps.map((step, i) => <li key={i} className="rounded-2xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 p-5 sm:p-6 flex items-start gap-4">
            <div className="flex-none text-cyan-700 dark:text-cyan-400 mt-1" aria-hidden="true">{i < steps.length - 1 ? <ArrowRight className="w-5 h-5" /> : <span className="block w-4 h-4 rounded-full border-2 border-current mt-0.5" />}</div>
            <div className="min-w-0"><div className="text-xs font-bold text-zinc-500 mb-2">{t([l('Girdi', 'Input', 'Вход'), l('İşleme', 'Processing', 'Обработка'), l('Çıktı', 'Output', 'Результат')][i])}</div><p className="text-lg font-semibold break-words">{step}</p></div>
          </li>)}
        </ol>
      </div>
      <div className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t(l('Sık sorulan sorular', 'Frequently asked questions', 'Частые вопросы'))}</h2>
        {faqs.map((faq, i) => <details key={i} className="group rounded-2xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-[#0a0a0a]">
          <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 font-bold cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500 rounded-2xl">{t(faq.question)}<ChevronDown className="w-5 h-5 flex-none text-cyan-600 dark:text-cyan-400 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
          <p className="px-5 sm:px-6 pb-6 text-zinc-600 dark:text-zinc-400 leading-relaxed">{t(faq.answer)}</p>
        </details>)}
      </div>
    </section>
  );
}
