import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { validateDataset } from '../content/datasetValidation';

const SAMPLE = '{"messages":[{"role":"user","content":"What are your business hours?"},{"role":"assistant","content":"We are open Monday through Friday, 9–5."}]}';

export default function DatasetValidator() {
  const { t } = useLanguage();
  const [source, setSource] = useState(SAMPLE);
  const [result, setResult] = useState<ReturnType<typeof validateDataset> | null>(null);
  return <section className="p-6 rounded-[28px] border border-cyan-500/20 bg-zinc-50 dark:bg-[#0a0a0a] space-y-4">
    <h2 className="text-2xl font-bold">{t({en:'JSONL format validator',tr:'JSONL biçim doğrulayıcı',ru:'Проверка формата JSONL'})}</h2>
    <p className="text-sm text-zinc-600 dark:text-zinc-400">{t({en:'Runs in your browser without uploading text. Checks structure only; it does not train a model or verify data quality. Use sample or non-sensitive data.',tr:'Metin yüklemeden tarayıcınızda çalışır. Yalnızca biçimi kontrol eder; model eğitmez veya veri kalitesini doğrulamaz. Örnek ya da hassas olmayan veri kullanın.',ru:'Работает в браузере без отправки текста. Проверяет только структуру, не обучает модель и не оценивает качество данных. Используйте нечувствительные примеры.'})}</p>
    <label htmlFor="dataset-jsonl" className="block text-sm font-semibold">JSONL · messages[]</label>
    <textarea id="dataset-jsonl" value={source} maxLength={200000} rows={8} onChange={e=>{setSource(e.target.value);setResult(null)}} spellCheck={false} className="w-full rounded-xl p-3 text-xs font-mono bg-white dark:bg-black border border-black/10 dark:border-white/10 focus:ring-2 focus:ring-cyan-500" />
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={()=>setResult(validateDataset(source))} className="px-5 py-3 rounded-xl bg-cyan-500 text-black font-bold">{t({en:'Validate',tr:'Doğrula',ru:'Проверить'})}</button>
      <button type="button" onClick={()=>{setSource(SAMPLE);setResult(null)}} className="px-5 py-3 rounded-xl border border-black/10 dark:border-white/10">{t({en:'Reset sample',tr:'Örneği sıfırla',ru:'Сбросить пример'})}</button>
    </div>
    {result && <div aria-live="polite" className="space-y-2">
      <p className="font-bold">{t({en:'Valid rows',tr:'Geçerli satır',ru:'Верные строки'})}: {result.valid} / {result.total}</p>
      {result.total === 0 && <p>{t({en:'Enter at least one JSONL row.',tr:'En az bir JSONL satırı girin.',ru:'Введите хотя бы одну строку JSONL.'})}</p>}
      {result.errors.length > 0 && <ul className="max-h-48 overflow-y-auto text-sm text-red-600 dark:text-red-400 space-y-1">{result.errors.map(e=><li key={e.line}>{t({en:'Line',tr:'Satır',ru:'Строка'})} {e.line}: {t(e.message)}</li>)}</ul>}
    </div>}
  </section>;
}
