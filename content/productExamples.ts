type Copy = { tr: string; en: string; ru: string };
const copy = (tr: string, en: string, ru: string): Copy => ({ tr, en, ru });
export const exampleLabels = {
  title: copy('Bir pilot nasıl görünür?', 'What would a pilot look like?', 'Как выглядит пилот?'),
  sample: copy('Örnek girdi', 'Example input', 'Пример входных данных'),
  output: copy('İncelenecek çıktı', 'Output to review', 'Результат для проверки'),
  limit: copy('Pilotun sınırı', 'Pilot boundary', 'Границы пилота'),
};

export const productExamples: Partial<Record<string, { sample: Copy; output: Copy; limit: Copy }>> = {
  sorupilot: {
    sample: copy('Trendyol’da “Bu çanta 15,6 inç laptop alır mı?” sorusu ve ürünün iç ölçüleri.', 'A Trendyol shopper asks whether a bag fits a 15.6-inch laptop; the seller supplies the bag’s inner dimensions.', 'Покупатель на Trendyol спрашивает, поместится ли ноутбук 15,6 дюйма; продавец предоставляет внутренние размеры сумки.'),
    output: copy('Ölçülere dayanan bir taslak, Telegram’da düzenleme veya onay ve gönderim ile yayının ayrı teyidi.', 'A draft based on dimensions, edit or approval in Telegram, and separate checks for submission and publication.', 'Черновик на основе размеров, правка или согласование в Telegram и раздельная проверка отправки и публикации.'),
    limit: copy('Ölçü eksikse uygunluk uydurulmaz. Pilot, bir mağazada ve satıcı onayıyla başlar.', 'No fit claim if measurements are missing. Start with one shop and seller approval.', 'Если размеров нет, совместимость не утверждается. Старт с одного магазина и согласования продавцом.'),
  },
  'growth-engine': {
    sample: copy('Tek ürün sayfasından, kaynağı “katalog” olarak etiketlenmiş bir test demo talebi.', 'One labeled test demo request from a product page, with the catalog recorded as its source.', 'Одна помеченная тестовая заявка с карточки продукта; источник — каталог.'),
    output: copy('Talebin ulaştığı doğrulanmış tek kayıt: ürün, kaynak, sorumlu ve sonraki takip adımı.', 'One verified received record showing product, source, owner and next follow-up.', 'Одна подтверждённая запись: продукт, источник, ответственный и следующий шаг.'),
    limit: copy('Form tıklaması veya tarayıcıya indirilen kayıt, alınmış talep sayılmaz; otomatik dış mesaj gönderimi yok.', 'A form click or local download does not count as a received lead; no automated outreach.', 'Клик или локальный экспорт не считаются полученной заявкой; автоматической рассылки нет.'),
  },
  answerrank: {
    sample: copy('Bir marka, birkaç önceden belirlenmiş Türkçe arama sorusu ve karşılaştırılacak iki tarih.', 'One brand, a small set of agreed Turkish search questions, and two measurement dates.', 'Один бренд, небольшой набор согласованных запросов на турецком и две даты замера.'),
    output: copy('Sorgu, model ve tarih bazında marka anılması; yanıtta alıntılanan bağlantılar ve doğrulanamayan bulgular ayrı.', 'Brand mentions by query, model and date, with cited URLs and unverified findings reported separately.', 'Упоминания по запросу, модели и дате; ссылки из ответов и неподтверждённые результаты указаны отдельно.'),
    limit: copy('Sonuç, ölçülen sorgu ve sağlayıcılarla sınırlıdır; genel sıralama veya görünürlük artışı garantisi değildir.', 'Results cover only tested prompts and providers, not a universal ranking or a visibility guarantee.', 'Выводы относятся только к проверенным запросам и сервисам; это не общий рейтинг и не гарантия роста.'),
  },
  vibeshield: {
    sample: copy('İnceleme izni verilmiş bir depoda tek bir değişiklik paketi.', 'One change set from a repository approved for review.', 'Один набор изменений из репозитория, разрешённого для проверки.'),
    output: copy('Dosya ve satır referansıyla incelenecek bulgular, önerilen düzeltmeler ve insan incelemesinin sonucu.', 'Findings with file and line references, suggested fixes, and human review decisions.', 'Замечания со ссылками на файл и строку, предложения по исправлению и решение специалиста.'),
    limit: copy('Yalnızca savunma amaçlı kod incelemesi; canlı sistem testi veya güvenlik sertifikası değil.', 'Defensive code review only, not live system testing or a security certification.', 'Только защитная проверка кода, без тестирования работающей системы или сертификации.'),
  },
  contractdelta: {
    sample: copy('Aynı tedarik sözleşmesinin iki sürümü; örneğin ödeme vadesi ve fesih maddesi değişmiş.', 'Two versions of a supplier contract, for example with changes to payment and termination terms.', 'Две версии договора поставки, например с изменениями условий оплаты и расторжения.'),
    output: copy('Eklenen, silinen ve değişen maddeler; her fark için iki metinden ilgili pasaj ve kontrol notu.', 'Added, removed and changed clauses, with source excerpts and review notes for each difference.', 'Добавленные, удалённые и изменённые пункты с выдержками из обеих версий и примечаниями.'),
    limit: copy('Araç, inceleme sırasını kolaylaştırır; hukuki görüş veya sözleşme onayı vermez.', 'Helps organize document review; does not give legal advice or approve a contract.', 'Упрощает проверку документа, но не даёт юридических заключений и не утверждает договор.'),
  },
  stablerecon: {
    sample: copy('Örnek stablecoin transferleri ve aynı döneme ait muhasebe dışa aktarımı.', 'Sample stablecoin transfers and an accounting export for the same period.', 'Пример переводов в стейблкоинах и выгрузка учёта за тот же период.'),
    output: copy('İşlem kimliği, tutar ve zaman üzerinden eşleşenler ile açıklama bekleyen farkların ayrı listesi.', 'Separate lists of matches by transaction ID, amount and time, and discrepancies requiring explanation.', 'Отдельные списки совпадений по ID, сумме и времени и расхождений, требующих уточнения.'),
    limit: copy('Salt okunur mutabakat; cüzdan anahtarı istemez ve transfer başlatmaz.', 'Read-only reconciliation; no wallet keys requested and no transfers initiated.', 'Сверка только для чтения: не требует ключей кошельков и не инициирует переводы.'),
  },
  agentledger: {
    sample: copy('Bir test ajanının araç çağrısı, operatör onayı ve maliyet olayları.', 'A test agent run with a tool call, operator approval and cost events.', 'Тестовый запуск агента: вызов инструмента, согласование оператором и события затрат.'),
    output: copy('Olay zaman çizelgesi: hangi adım ne zaman çalıştı, kim onayladı ve hangi maliyet kaydedildi.', 'A timeline showing what ran when, who approved it and which costs were logged.', 'Хронология: какое действие и когда выполнено, кто его согласовал и какие затраты записаны.'),
    limit: copy('Yalnızca kaydı alınan olayları gösterir; tek başına uyumluluk kanıtı veya değiştirilemez kayıt vaadi değildir.', 'Shows only captured events; not proof of compliance or a claim of tamper-proof records.', 'Отображает лишь записанные события; не подтверждает соответствие требованиям или неизменность журнала.'),
  },
};
