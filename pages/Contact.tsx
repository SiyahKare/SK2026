import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, MessageCircle, Mail, Copy, Check, Download } from 'lucide-react';
import { CONTACT } from '../content/contact';
import { PRODUCTS } from '../constants.tsx';
import { l, productOffers } from '../content/productOffers';

type Props = { initialProduct?: string; initialOffer?: string };
const fieldClass = 'w-full rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0a0a0a] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500';

const Contact: React.FC<Props> = ({ initialProduct = '', initialOffer = '' }) => {
  const { t, language } = useLanguage();
  const fileIdentity = useRef<{ value: string; id: string } | null>(null);
  const [slug, setSlug] = useState(PRODUCTS.some(p => p.slug === initialProduct) ? initialProduct : '');
  const [offerId, setOfferId] = useState(productOffers[initialProduct]?.some(o => o.id === initialOffer) ? initialOffer : '');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [goal, setGoal] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const product = PRODUCTS.find(p => p.slug === slug);
  const offers = productOffers[slug] || [];
  const offer = offers.find(o => o.id === offerId);
  const label = product?.name || t(l('Genel proje görüşmesi', 'General project enquiry', 'Общий запрос по проекту'));
  const subject = 'SiyahKare — ' + label;
  const brief = [
    t(l('Merhaba SiyahKare, bir proje/pilot görüşmesi yapmak istiyorum.', 'Hello SiyahKare, I would like to discuss a project or pilot.', 'Здравствуйте, SiyahKare, хочу обсудить проект или пилот.')),
    t(l('Ürün', 'Product', 'Продукт')) + ': ' + label,
    ...(offer ? [t(l('Teklif', 'Offer', 'Предложение')) + ': ' + t(offer.title)] : []),
    ...(company.trim() ? [t(l('İşletme', 'Business', 'Компания')) + ': ' + company.trim()] : []),
    ...(website.trim() ? [t(l('Web sitesi', 'Website', 'Сайт')) + ': ' + website.trim()] : []),
    ...(goal.trim() ? [t(l('İhtiyaç', 'Goal', 'Задача')) + ': ' + goal.trim()] : []),
    t(l('Kaynak: SiyahKare ürün kataloğu', 'Source: SiyahKare product catalog', 'Источник: каталог SiyahKare')),
  ].join('\n');
  const resetCopy = () => { setCopied(false); setCopyFailed(false); };
  const copyBrief = async () => {
    resetCopy();
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopyFailed(true);
    }
  };
  const downloadEnquiry = () => {
    if (!goal.trim()) return;
    const payload = { schema_version: 1, source: 'siyahkare-product-catalog', product_id: slug, offer_id: offer?.id || '', company: company.trim(), website: website.trim(), goal: goal.trim(), locale: language };
    const value = JSON.stringify(payload);
    if (!fileIdentity.current || fileIdentity.current.value !== value) fileIdentity.current = { value, id: crypto.randomUUID() };
    const blob = new Blob([JSON.stringify({ ...payload, request_id: fileIdentity.current.id }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'siyahkare-enquiry.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const channels = [
    { name: 'WhatsApp', value: CONTACT.whatsappNumber, icon: MessageCircle, href: CONTACT.whatsapp + '?text=' + encodeURIComponent(brief), hint: t(l('Hazır mesajı aç', 'Open draft message', 'Открыть черновик')) },
    { name: 'Telegram', value: CONTACT.telegramHandle, icon: Send, href: CONTACT.telegram, hint: t(l('Taslağı kopyalayıp sohbete yapıştır', 'Copy and paste the draft into chat', 'Скопируйте черновик в чат')) },
    { name: t(l('E-posta', 'E-mail', 'Эл. почта')), value: CONTACT.email, icon: Mail, href: 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(brief), hint: t(l('E-posta taslağını aç', 'Open email draft', 'Открыть письмо')) },
  ];
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">{t(l('Projenizi konuşalım', 'Let’s discuss your project', 'Обсудим ваш проект'))}</h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10">{t(l('Ürünü seçin, ihtiyacınızı yazın ve size uygun kanaldan talebinizi iletin.', 'Choose a product, describe your needs and send your enquiry through your preferred channel.', 'Выберите продукт, опишите задачу и отправьте запрос удобным способом.'))}</p>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-5 sm:p-7 rounded-3xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 space-y-5">
            <h2 className="text-xl font-bold">{t(l('Talep bilgileri', 'Enquiry details', 'Данные запроса'))}</h2>
            <label className="block space-y-2 font-medium text-sm">
              <span>{t(l('Ürün', 'Product', 'Продукт'))}</span>
              <select className={fieldClass} value={slug} onChange={e => { setSlug(e.target.value); setOfferId(''); resetCopy(); }}>
                <option value="">{t(l('Genel proje görüşmesi', 'General project enquiry', 'Общий запрос по проекту'))}</option>
                {PRODUCTS.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </select>
            </label>
            {offers.length > 0 && <label className="block space-y-2 font-medium text-sm"><span>{t(l('İlgilendiğiniz teklif', 'Offer of interest', 'Интересующее предложение'))}</span>
              <select className={fieldClass} value={offerId} onChange={e => { setOfferId(e.target.value); resetCopy(); }}>
                <option value="">{t(l('Henüz karar vermedim', 'Not decided yet', 'Пока не решил'))}</option>
                {offers.map(o => <option key={o.id} value={o.id}>{t(o.title)} — {t(o.price)}</option>)}
              </select>
            </label>}
            <label className="block space-y-2 font-medium text-sm"><span>{t(l('İşletme adı (isteğe bağlı)', 'Business name (optional)', 'Название компании (необязательно)'))}</span><input className={fieldClass} value={company} onChange={e => { setCompany(e.target.value); resetCopy(); }} maxLength={120} /></label>
            <label className="block space-y-2 font-medium text-sm"><span>{t(l('Web sitesi (isteğe bağlı)', 'Website (optional)', 'Сайт (необязательно)'))}</span><input className={fieldClass} value={website} onChange={e => { setWebsite(e.target.value); resetCopy(); }} maxLength={180} placeholder="https://" /></label>
            <label className="block space-y-2 font-medium text-sm"><span>{t(l('Neyi çözmek istiyorsunuz?', 'What would you like to solve?', 'Какую задачу хотите решить?'))}</span><textarea className={fieldClass + ' min-h-32 resize-y'} value={goal} onChange={e => { setGoal(e.target.value); resetCopy(); }} maxLength={600} placeholder={t(l('İhtiyaç, entegrasyon, zaman planı…', 'Needs, integrations, timeline…', 'Задачи, интеграции, сроки…'))} /></label>
            <p className="text-xs text-zinc-500 leading-relaxed">{t(l('Şifre, API anahtarı veya hassas müşteri verisi paylaşmayın.', 'Do not include passwords, API keys or sensitive customer data.', 'Не указывайте пароли, API-ключи или чувствительные данные клиентов.'))}</p>
          </div>
          <div className="p-5 sm:p-7 rounded-3xl border border-black/10 dark:border-white/10 space-y-5">
            <h2 className="text-xl font-bold">{t(l('Talep taslağınız', 'Your enquiry draft', 'Ваш черновик запроса'))}</h2>
            <textarea aria-label={t(l('Talep taslağı', 'Enquiry draft', 'Черновик запроса'))} className={fieldClass + ' min-h-56 resize-y leading-relaxed'} readOnly value={brief} />
            <button type="button" onClick={copyBrief} className="flex items-center gap-2 justify-center font-bold rounded-xl bg-cyan-500 text-black px-5 py-3 w-full">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}{copied ? t(l('Kopyalandı', 'Copied', 'Скопировано')) : t(l('Taslağı kopyala', 'Copy draft', 'Копировать черновик'))}</button>
            <button type="button" disabled={!goal.trim()} onClick={downloadEnquiry} className="flex items-center gap-2 justify-center font-bold rounded-xl border border-cyan-500/40 px-5 py-3 w-full disabled:opacity-40 disabled:cursor-not-allowed"><Download className="w-4 h-4" />{t(l('Talep dosyasını indir (JSON)', 'Download enquiry file (JSON)', 'Скачать запрос (JSON)'))}</button>
            <p className="text-xs text-zinc-500">{t(l('İsterseniz bu dosyayı bize seçtiğiniz iletişim kanalıyla gönderin. Dosya tek başına gönderim değildir; yetkili operatör doğruladıktan sonra CRM kaydı yapılabilir.', 'Optionally send this file through your chosen channel. Downloading does not send it; a CRM record may be created after an authorized operator verifies it.', 'При желании отправьте файл удобным каналом. Скачивание не отправляет данные; запись CRM возможна после проверки оператором.'))}</p>
            {copyFailed && <p role="status" className="text-sm text-zinc-500">{t(l('Otomatik kopyalanamadı; metni seçerek kopyalayabilirsiniz.', 'Could not copy automatically; you can select the text and copy it manually.', 'Не удалось скопировать автоматически; выделите текст и скопируйте вручную.'))}</p>}
            <p className="text-sm text-zinc-500 leading-relaxed">{t(l('Bu bilgiler yalnızca tarayıcıda hazırlanır. Aşağıda bir kanal açıp mesajı kendiniz gönderene kadar bize ulaşmaz; otomatik CRM kaydı veya ödeme oluşturulmaz.', 'These details are prepared only in your browser. Nothing reaches us until you open a channel and send the message yourself; no automatic CRM record or payment is created.', 'Данные формируются только в браузере. Мы получим их, только если вы откроете канал и отправите сообщение сами; записи CRM и платежи автоматически не создаются.'))}</p>
          </div>
        </section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {channels.map(({ name, value, icon: Icon, href, hint }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="p-6 rounded-3xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 hover:border-cyan-500/50 transition-all">
              <Icon className="w-7 h-7 text-cyan-500 mb-4" aria-hidden="true" />
              <h2 className="font-bold text-lg mb-1">{name}</h2>
              <p className="text-zinc-500 text-sm break-all mb-3">{value}</p>
              <p className="text-sm font-medium">{hint}</p>
            </a>)}
        </div>
        <p className="text-zinc-500 mt-8">{CONTACT.city}, {CONTACT.region} · {t(l('Türkiye', 'Turkey', 'Турция'))} · {t(l('Uzaktan çalışıyoruz', 'We work remotely', 'Работаем удалённо'))}</p>
      </div>
    </div>
  );
};
export default Contact;
