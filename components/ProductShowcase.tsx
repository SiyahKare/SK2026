import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../types';
import { Download, FlaskConical } from 'lucide-react';

type Copy = Record<Language, string>;
type Outcome = 'pass' | 'review' | 'blocked';
type Row = { id: string; input: Copy; result: Copy; outcome: Outcome };
type Example = { title: Copy; description: Copy; input: Copy; output: Copy; success: Copy; rows: Row[] };
const l = (tr: string, en: string, ru: string): Copy => ({ tr, en, ru });
const row = (id: string, input: Copy, result: Copy, outcome: Outcome): Row => ({ id, input, result, outcome });

const examples: Record<string, Example> = {
  'growth-engine': {
    title: l('CRM önceliklendirme', 'CRM prioritization', 'Приоритизация лидов'),
    description: l('Örnek lead kayıtlarını incele; iletişim izni olmayan kayıtlar gönderime hazır sayılmaz.', 'Review sample leads; records without consent are not eligible for outreach.', 'Проверьте примеры лидов: записи без согласия не готовы к рассылке.'),
    input: l('Lead / kaynak', 'Lead / source', 'Лид / источник'),
    output: l('Sonraki adım', 'Next action', 'Следующий шаг'),
    success: l('Takibe hazır', 'Ready for follow-up', 'Готовы к обработке'),
    rows: [
      row('CRM-01', l('Atlas • demo formu', 'Atlas • demo form', 'Atlas • демо-форма'), l('İzin mevcut; operatör takibi', 'Consent present; operator follow-up', 'Согласие есть; проверка оператором'), 'pass'),
      row('CRM-02', l('Nova • webinar', 'Nova • webinar', 'Nova • вебинар'), l('İletişim iznini doğrula', 'Verify contact consent', 'Проверить согласие'), 'review'),
      row('CRM-03', l('Orion • etkinlik', 'Orion • event', 'Orion • мероприятие'), l('İzin yok; gönderim kapalı', 'No consent; sending disabled', 'Нет согласия; отправка отключена'), 'blocked'),
      row('CRM-04', l('Lumen • gelen talep', 'Lumen • inbound request', 'Lumen • входящий запрос'), l('Talebi operatöre ata', 'Assign request to operator', 'Назначить запрос оператору'), 'pass'),
    ]
  },
  answerrank: {
    title: l('AI görünürlük kanıtları', 'AI visibility evidence', 'Доказательства видимости в ИИ'),
    description: l('Dört sentetik sorguda marka görünürlüğü ve kaynak kanıtını karşılaştır. Bu oran gerçek bir SEO skoru değildir.', 'Compare brand visibility and citation evidence in four synthetic queries. This ratio is not a real SEO score.', 'Сравните видимость бренда и источники в четырёх синтетических запросах. Это не реальный SEO-показатель.'),
    input: l('Örnek sorgu', 'Sample query', 'Пример запроса'),
    output: l('Kanıt durumu', 'Evidence state', 'Статус доказательств'),
    success: l('Kaynaklı sonuç', 'Cited results', 'Ответы с источниками'),
    rows: [
      row('Q-01', l('AI denetim araçları', 'AI audit tools', 'Инструменты аудита ИИ'), l('Marka + örnek kaynak A', 'Brand + sample source A', 'Бренд + пример источника A'), 'pass'),
      row('Q-02', l('GEO analizi', 'GEO analytics', 'GEO-аналитика'), l('Marka var; kaynak yok', 'Brand mentioned; citation missing', 'Бренд упомянут; источника нет'), 'review'),
      row('Q-03', l('AI arama raporu', 'AI search report', 'Отчёт по поиску ИИ'), l('Örnek kaynak B mevcut', 'Sample source B present', 'Есть пример источника B'), 'pass'),
      row('Q-04', l('Marka karşılaştırması', 'Brand comparison', 'Сравнение брендов'), l('Yanıt yok; değerlendirme dışı', 'No response; excluded from assessment', 'Нет ответа; исключён из оценки'), 'blocked'),
    ]
  },
  vibeshield: {
    title: l('Güvenlik bulgusu triyajı', 'Security finding triage', 'Триаж находок безопасности'),
    description: l('Sentetik kod inceleme bulgularını risk durumuna göre ayır. Gerçek kod veya güvenlik taraması yapılmaz.', 'Triage synthetic code-review findings by risk status. No real code or security scan is performed.', 'Распределите синтетические находки по статусу риска. Реальное сканирование кода не выполняется.'),
    input: l('Bileşen / bulgu', 'Component / finding', 'Компонент / находка'),
    output: l('İnceleme sonucu', 'Review outcome', 'Результат проверки'),
    success: l('Kontrolü geçen', 'Checks passed', 'Проверки пройдены'),
    rows: [
      row('SEC-01', l('API • erişim kontrolü', 'API • access control', 'API • контроль доступа'), l('Örnek kontrol başarılı', 'Sample check passed', 'Пример проверки пройден'), 'pass'),
      row('SEC-02', l('Bağımlılık • eski sürüm', 'Dependency • outdated version', 'Зависимость • старая версия'), l('Orta risk; insan doğrulaması', 'Medium risk; human verification', 'Средний риск; ручная проверка'), 'review'),
      row('SEC-03', l('Yapılandırma • açığa çıkmış anahtar örneği', 'Config • sample exposed key', 'Config • пример раскрытого ключа'), l('Yüksek risk; yayın öncesi düzelt', 'High risk; fix before release', 'Высокий риск; исправить до релиза'), 'blocked'),
      row('SEC-04', l('Oturum • süre sınırı', 'Session • expiry', 'Сессия • срок действия'), l('Örnek kontrol başarılı', 'Sample check passed', 'Пример проверки пройден'), 'pass'),
    ]
  },
  stablerecon: {
    title: l('Stablecoin mutabakatı', 'Stablecoin reconciliation', 'Сверка стейблкоинов'),
    description: l('Örnek zincir kayıtları ile muhasebe değerlerini karşılaştır. Rakamlar sentetiktir; cüzdan bağlantısı yoktur.', 'Compare sample chain records and ledger entries. Amounts are synthetic; no wallet is connected.', 'Сравните примеры ончейн-записей и учётных данных. Суммы синтетические; кошелёк не подключён.'),
    input: l('Transfer / defter', 'Transfer / ledger', 'Перевод / учёт'),
    output: l('Mutabakat sonucu', 'Reconciliation result', 'Результат сверки'),
    success: l('Tam eşleşme', 'Exact matches', 'Точные совпадения'),
    rows: [
      row('TX-01', l('250 / 250 USDC', '250 / 250 USDC', '250 / 250 USDC'), l('Fark: 0 USDC', 'Difference: 0 USDC', 'Разница: 0 USDC'), 'pass'),
      row('TX-02', l('100 / 99 USDC', '100 / 99 USDC', '100 / 99 USDC'), l('Fark: 1 USDC; incele', 'Difference: 1 USDC; review', 'Разница: 1 USDC; проверить'), 'review'),
      row('TX-03', l('75 USDC / kayıt yok', '75 USDC / no entry', '75 USDC / нет записи'), l('Muhasebe kaydı eksik', 'Missing ledger entry', 'Нет учётной записи'), 'blocked'),
      row('TX-04', l('500 / 500 USDC', '500 / 500 USDC', '500 / 500 USDC'), l('Fark: 0 USDC', 'Difference: 0 USDC', 'Разница: 0 USDC'), 'pass'),
    ]
  },
  agentledger: {
    title: l('Ajan işlem izi', 'Agent execution trail', 'Журнал действий агента'),
    description: l('Örnek ajan olaylarını maliyet ve operatör onayı açısından incele. Hiçbir ajan çalıştırılmaz.', 'Review sample agent events for cost and operator approval. No agent is executed.', 'Проверьте примеры событий агента по затратам и согласованию. Агент не запускается.'),
    input: l('Olay / maliyet', 'Event / cost', 'Событие / стоимость'),
    output: l('Politika kararı', 'Policy decision', 'Решение политики'),
    success: l('İzinli olay', 'Allowed events', 'Разрешённые события'),
    rows: [
      row('RUN-01', l('Doküman okuma • $0', 'Read document • $0', 'Чтение документа • $0'), l('Salt okunur; izinli', 'Read-only; allowed', 'Только чтение; разрешено'), 'pass'),
      row('RUN-02', l('Model çağrısı • $0.02', 'Model call • $0.02', 'Вызов модели • $0.02'), l('Operatör onayı bekleniyor', 'Awaiting operator approval', 'Ожидает согласования'), 'review'),
      row('RUN-03', l('Dış mesaj • $0', 'External message • $0', 'Внешнее сообщение • $0'), l('Onay yok; bloke', 'No approval; blocked', 'Нет согласования; заблокировано'), 'blocked'),
      row('RUN-04', l('Taslak rapor • $0', 'Draft report • $0', 'Черновик отчёта • $0'), l('Yerel çıktı; izinli', 'Local output; allowed', 'Локальный результат; разрешено'), 'pass'),
    ]
  },
  contractdelta: {
    title: l('Sözleşme sürüm farkları', 'Contract version differences', 'Различия версий договора'),
    description: l('İki örnek metin sürümündeki farkları incele. Bu demo hukuki değerlendirme veya tavsiye değildir.', 'Inspect differences between two sample text versions. This demo is not legal advice or legal review.', 'Изучите различия двух примеров текста. Демо не является юридической консультацией.'),
    input: l('Madde / önce → sonra', 'Clause / before → after', 'Пункт / до → после'),
    output: l('Değişiklik durumu', 'Change status', 'Статус изменения'),
    success: l('Değişmeyen madde', 'Unchanged clauses', 'Неизменённые пункты'),
    rows: [
      row('CL-01', l('Ödeme: 30 gün → 45 gün', 'Payment: 30 days → 45 days', 'Оплата: 30 дней → 45 дней'), l('Süre uzatıldı; incele', 'Term extended; review', 'Срок увеличен; проверить'), 'review'),
      row('CL-02', l('Dil: TR → TR', 'Language: TR → TR', 'Язык: TR → TR'), l('Değişmedi', 'Unchanged', 'Без изменений'), 'pass'),
      row('CL-03', l('Fesih bildirimi: 30 gün → kaldırıldı', 'Termination notice: 30 days → removed', 'Уведомление: 30 дней → удалено'), l('Madde silindi; onay gerekli', 'Clause removed; approval required', 'Пункт удалён; нужно согласование'), 'blocked'),
      row('CL-04', l('Teslimat: 10 gün → 10 gün', 'Delivery: 10 days → 10 days', 'Поставка: 10 дней → 10 дней'), l('Değişmedi', 'Unchanged', 'Без изменений'), 'pass'),
    ]
  }
};

const labels = {
  all: l('Tümü', 'All', 'Все'),
  pass: l('Uygun', 'Passed', 'Пройдено'),
  review: l('İncele', 'Review', 'Проверить'),
  blocked: l('Dikkat', 'Attention', 'Внимание'),
};
const colors: Record<Outcome, string> = {
  pass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  review: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  blocked: 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
};

type Filter = 'all' | Outcome;
const Demo: React.FC<{ slug: string; example: Example }> = ({ slug, example }) => {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');
  const filtered = example.rows.filter(r => filter === 'all' || r.outcome === filter);
  const passed = example.rows.filter(r => r.outcome === 'pass').length;
  const percent = Math.round(passed / example.rows.length * 100);
  const download = () => {
    const data = { synthetic: true, product: slug, language, filter, total: example.rows.length, passed, shown: filtered.length, rows: filtered.map(r => ({ id: r.id, input: t(r.input), result: t(r.result), outcome: r.outcome })) };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = slug + '-synthetic-example.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <section className="rounded-[32px] border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-[#0a0a0a] p-5 sm:p-8 space-y-6" aria-labelledby="showcase-heading">
      <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-cyan-700 dark:text-cyan-400">
        <FlaskConical className="w-4 h-4" aria-hidden="true" /> {t(l('Etkileşimli simülasyon', 'Interactive simulation', 'Интерактивная симуляция'))}
      </div>
      <h2 id="showcase-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">{t(example.title)}</h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{t(example.description)}</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4">
          <div className="text-xs text-zinc-500">{t(l('Örnek kayıt', 'Sample records', 'Примеры записей'))}</div>
          <div className="text-3xl font-bold tabular-nums mt-1">{example.rows.length}</div>
        </div>
        <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4">
          <div className="text-xs text-zinc-500">{t(example.success)}</div>
          <div className="text-3xl font-bold text-cyan-700 dark:text-cyan-400 tabular-nums mt-1">{passed}/{example.rows.length} <span className="text-xs">({percent}%)</span></div>
          <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10 mt-2 overflow-hidden" aria-hidden="true"><div className="h-full bg-cyan-500 rounded-full" style={{ width: percent + '%' }} /></div>
        </div>
      </div>
      <div role="group" aria-label={t(l('Duruma göre filtrele', 'Filter by status', 'Фильтр по статусу'))} className="flex flex-wrap gap-2">
        {(['all', 'pass', 'review', 'blocked'] as const).map(key => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)} className={'px-3 py-2 rounded-xl text-xs font-bold border transition-colors ' + (filter === key ? 'bg-cyan-500 border-cyan-500 text-black' : 'border-black/10 dark:border-white/10 hover:border-cyan-500')}>{t(labels[key])}</button>)}
      </div>
      <div aria-live="polite" className="space-y-2">
        <p className="text-xs text-zinc-500">{t(l('Gösterilen kayıt', 'Showing records', 'Показано записей'))}: {filtered.length}/{example.rows.length}</p>
        {filtered.map(r => <article key={r.id} className="bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono text-zinc-500">{r.id}</span>
            <span className={'text-xs font-bold px-2 py-1 rounded-lg ' + colors[r.outcome]}>{t(labels[r.outcome])}</span>
          </div>
          <div className="text-xs text-zinc-500">{t(example.input)}</div>
          <p className="font-semibold text-sm break-words">{t(r.input)}</p>
          <div className="text-xs text-zinc-500">{t(example.output)}</div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 break-words">{t(r.result)}</p>
        </article>)}
      </div>
      <button type="button" onClick={download} className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-cyan-500/40 hover:bg-cyan-500/10 font-bold text-sm">
        <Download className="w-4 h-4" aria-hidden="true" /> {t(l('Filtrelenmiş örnek raporu indir (JSON)', 'Download filtered sample report (JSON)', 'Скачать выбранные примеры (JSON)'))}
      </button>
      <p className="text-xs leading-relaxed text-zinc-500">{t(l('Sentetik veriler • Sonuçlar gerçek ürün performansını göstermez. API çağrısı, ücretli işlem veya dış mesaj yapılmaz.', 'Synthetic data • Results do not indicate actual product performance. No API calls, paid actions or external messages.', 'Синтетические данные • Результаты не отражают реальную производительность. Нет API-вызовов, платных действий или внешних сообщений.'))}</p>
    </section>
  );
};

export default function ProductShowcase({ slug }: { slug: string }) {
  const example = examples[slug];
  return example ? <Demo key={slug} slug={slug} example={example} /> : null;
}
