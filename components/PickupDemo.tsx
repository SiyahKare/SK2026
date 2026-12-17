import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../content/contact';

const menu = [
  { tr: 'Kaşarlı tost', en: 'Cheese toastie', ru: 'Тост с сыром' },
  { tr: 'Ayran', en: 'Ayran', ru: 'Айран' },
  { tr: 'Çay', en: 'Tea', ru: 'Чай' },
];

export default function PickupDemo() {
  const { t } = useLanguage();
  const [quantities, setQuantities] = useState(menu.map(() => 0));
  const [sent, setSent] = useState(false);
  const button = 'rounded-xl border border-cyan-500/40 px-4 py-2 font-semibold disabled:opacity-40';
  return (
    <section className="rounded-3xl border border-cyan-500/30 p-6 space-y-4 mb-8">
      <h2 className="text-2xl font-bold">{t({ tr: 'Gel-al sipariş demosu', en: 'Pickup order demo', ru: 'Демо заказа навынос' })}</h2>
      <p>{t({ tr: 'Bu örnek yalnızca tarayıcınızda çalışır. Ödeme alınmaz.', en: 'This example runs in your browser. No payment is taken.', ru: 'Пример работает в браузере. Оплата не взимается.' })}</p>
      {sent ? <div role="status" className="space-y-3">
        <h3 className="font-bold">{t({ tr: 'İşletme ekranı · Yeni sipariş', en: 'Merchant view · New order', ru: 'Панель заведения · Новый заказ' })}</h3>
        <ul>{menu.map((item, i) => quantities[i] > 0 && <li key={item.en}>{quantities[i]} × {t(item)}</li>)}</ul>
        <button className={button} onClick={() => { setQuantities(menu.map(() => 0)); setSent(false); }}>{t({ tr: 'Yeniden dene', en: 'Try again', ru: 'Попробовать снова' })}</button>
      </div> : <form className="space-y-3" onSubmit={e => { e.preventDefault(); setSent(true); }}>
        {menu.map((item, i) => <label className="flex items-center justify-between gap-4" key={item.en}>{t(item)}
          <select className="rounded border bg-white text-black px-3 py-2" value={quantities[i]} onChange={e => setQuantities(quantities.map((n, j) => i === j ? Number(e.target.value) : n))}>
            {[0,1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
          </select>
        </label>)}
        <button className={button} disabled={!quantities.some(Boolean)}>{t({ tr: 'Siparişi işletme ekranına gönder', en: 'Send to merchant view', ru: 'Отправить в панель заведения' })}</button>
      </form>}
      <a className="inline-block text-cyan-700 dark:text-cyan-400 underline" href={CONTACT.whatsapp + '?text=' + encodeURIComponent(t({ tr: 'NASİP için kendi menümden üç ürünle demo istiyorum.', en: 'I would like a NASİP demo with three items from my menu.', ru: 'Хочу демо NASİP с тремя позициями из своего меню.' }))}>{t({ tr: 'Kendi menümden üç ürünle demo iste', en: 'Request a demo with three items from my menu', ru: 'Запросить демо с тремя позициями моего меню' })}</a>
    </section>
  );
}
