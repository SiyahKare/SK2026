import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Github, Linkedin, ArrowRight, Instagram, Youtube } from 'lucide-react';
import { CONTACT } from '../content/contact';

const card = 'p-8 rounded-3xl border border-black/5 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03]';
const muted = 'text-zinc-600 dark:text-zinc-400';

const About: React.FC = () => {
  const { t } = useLanguage();

  const principles = [
    { h: { en: 'Say the real status', tr: 'Aşamayı olduğu gibi söyleriz', ru: 'Честный статус' },
      p: { en: 'Each product is marked as live or in development.', tr: 'Her ürünün yayında mı, geliştiriliyor mu olduğu yazılıdır.', ru: 'У каждого продукта указано: работает или в разработке.' } },
    { h: { en: 'No invented answers', tr: 'Uydurma cevap istemeyiz', ru: 'Без выдуманных ответов' },
      p: { en: 'Our assistants are built to rely on what the business told them, and to hand over when they do not know.', tr: 'Asistanlarımız işletmenin verdiği bilgiye dayanacak, bilmediğinde işi insana devredecek şekilde tasarlanır.', ru: 'Ассистенты опираются на информацию бизнеса и передают диалог человеку, когда не знают ответа.' } },
    { h: { en: 'The owner decides', tr: 'Son söz işletmede', ru: 'Решает владелец' },
      p: { en: 'Approval comes first; automation is something you switch on.', tr: 'Önce onaylı çalışır; otomatik mod isteyenin açtığı bir seçenektir.', ru: 'Сначала подтверждение; автоматический режим включается по желанию.' } },
    { h: { en: 'No unproven claims', tr: 'Kanıtsız iddia yok', ru: 'Без недоказанных обещаний' },
      p: { en: 'No invented reviews, sales figures or return promises. A concept image is never presented as a working screen.', tr: 'Uydurma yorum, satış rakamı ya da getiri vaadi kullanmayız. Konsept görseli gerçek ürün ekranı gibi sunmayız.', ru: 'Никаких выдуманных отзывов, цифр продаж и обещаний дохода. Концепт не выдаётся за рабочий экран.' } },
  ];

  const steps = [
    { en: 'Discovery', tr: 'Keşif', ru: 'Изучение' }, { en: 'Design', tr: 'Tasarım', ru: 'Проектирование' },
    { en: 'Build', tr: 'Geliştirme', ru: 'Разработка' }, { en: 'Test', tr: 'Test', ru: 'Тестирование' },
    { en: 'Launch', tr: 'Yayın', ru: 'Запуск' },
  ];

  const services = [
    { en: 'Custom model fine-tuning, dataset preparation and evaluation pilots', tr: 'Özel model eğitimi, veri seti hazırlama ve değerlendirme pilotları', ru: 'Пилоты дообучения моделей, подготовки данных и оценки' },
    { en: 'Private AI and managed model deployment pilots', tr: 'Özel AI ve yönetilen model dağıtım pilotları', ru: 'Пилоты частного ИИ и развёртывания моделей' },
    { en: 'AI assistants for businesses', tr: 'İşletmeler için yapay zekâ asistanları', ru: 'ИИ-ассистенты для бизнеса' },
    { en: 'Telegram bots, Mini Apps and Stars payments', tr: 'Telegram botları, Mini App ve Stars ödemeleri', ru: 'Telegram-боты, Mini App и оплата Stars' },
    { en: 'Web3 development', tr: 'Web3 geliştirme', ru: 'Web3-разработка' },
    { en: 'Custom websites, business dashboards and SaaS', tr: 'Özel web siteleri, işletme panelleri ve SaaS', ru: 'Сайты, панели для бизнеса и SaaS' },
  ];

  const toolbox = [
    ['AI', 'Claude · OpenAI · Gemini · agents · MCP · RAG · Qwen · PyTorch · PEFT'],
    ['Backend', 'Python · FastAPI · Node.js · PostgreSQL · SQLite · Redis'],
    ['Frontend', 'TypeScript · React · Next.js · Tailwind CSS · Telegram Mini Apps'],
    ['Web3', 'Solidity · Hardhat · OpenZeppelin'],
    ['Deploy', 'Docker · Cloudflare Workers · Railway'],
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">{t({ en: 'About', tr: 'Hakkımızda', ru: 'О нас' })}</h1>
        <p className={`text-xl md:text-2xl font-light leading-relaxed mb-20 ${muted}`}>
          {t({
            en: 'SiyahKare is an independent technology studio in İzmit, Kocaeli, founded by Onur Bulut Mutlu. Our technology work began in 1995; the siyahkare.com domain has been ours since 1999. We build AI assistants and automation, Telegram and messaging products, crypto and token research, and web and SaaS software for businesses in Turkey and Russia.',
            tr: 'SiyahKare, Onur Bulut Mutlu\'nun kurduğu, İzmit/Kocaeli merkezli bağımsız bir teknoloji stüdyosu. Teknoloji faaliyetlerimiz 1995\'te başladı; siyahkare.com alan adı 1999\'dan beri bizde. Türkiye ve Rusya\'daki işletmeler için yapay zekâ asistanları ve otomasyon, Telegram ve mesajlaşma ürünleri, kripto ve token araştırmaları, web ve SaaS yazılımları geliştiriyoruz.',
            ru: 'SiyahKare — независимая технологическая студия из Измита (Коджаэли), основанная Онуром Булутом Мутлу. Мы занимаемся технологиями с 1995 года, домен siyahkare.com принадлежит нам с 1999 года. Мы делаем ИИ-ассистентов и автоматизацию, продукты для Telegram и мессенджеров, исследования в области крипто и токенов, веб- и SaaS-решения для бизнеса в Турции и России.'
          })}
        </p>

        <h2 className="text-3xl font-bold mb-8">{t({ en: 'How we work', tr: 'Nasıl çalışırız', ru: 'Как мы работаем' })}</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {principles.map((x) => (
            <div key={x.h.en} className={card}>
              <h3 className="font-bold text-lg mb-3">{t(x.h)}</h3>
              <p className={muted}>{t(x.p)}</p>
            </div>
          ))}
        </div>

        <ol className="flex flex-wrap items-center gap-3 mb-20">
          {steps.map((s, i) => (
            <li key={s.en} className="px-5 py-3 rounded-full border border-black/10 dark:border-white/10"><span className="text-cyan-500 font-mono mr-2">{i + 1}</span>{t(s)}</li>
          ))}
        </ol>

        <h2 className="text-3xl font-bold mb-8">{t({ en: 'What we take on', tr: 'Hangi işleri alıyoruz', ru: 'За что берёмся' })}</h2>
        <ul className="space-y-3 mb-20">
          {services.map((s) => (
            <li key={s.en} className="flex items-center gap-3 text-lg"><ArrowRight className="w-4 h-4 text-cyan-500 shrink-0" />{t(s)}</li>
          ))}
        </ul>

        <h2 className="text-3xl font-bold mb-8">{t({ en: 'Toolbox', tr: 'Kullandığımız araçlar', ru: 'Инструменты' })}</h2>
        <dl className={`${card} mb-16 space-y-4`}>
          {toolbox.map(([k, v]) => (
            <div key={k} className="sm:flex gap-6">
              <dt className="w-28 shrink-0 font-bold">{k}</dt>
              <dd className={muted}>{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-4">
          <a href="#/contact" className="px-8 py-4 rounded-xl bg-cyan-500 text-black font-bold hover:bg-cyan-400">{t({ en: 'Talk to us', tr: 'Bize yazın', ru: 'Написать нам' })}</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="px-6 py-4 rounded-xl border border-black/10 dark:border-white/10 flex items-center gap-2"><Linkedin className="w-4 h-4" />Onur Mutlu</a>
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="px-6 py-4 rounded-xl border border-black/10 dark:border-white/10 flex items-center gap-2"><Github className="w-4 h-4" />GitHub</a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="px-6 py-4 rounded-xl border border-black/10 dark:border-white/10 flex items-center gap-2"><Instagram className="w-4 h-4" />Instagram</a>
          <a href={CONTACT.linkedinCompany} target="_blank" rel="noopener noreferrer" className="px-6 py-4 rounded-xl border border-black/10 dark:border-white/10 flex items-center gap-2"><Linkedin className="w-4 h-4" />{t({ tr: 'Şirket sayfası', en: 'Company page', ru: 'Страница компании' })}</a>
          <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" className="px-6 py-4 rounded-xl border border-black/10 dark:border-white/10 flex items-center gap-2"><Youtube className="w-4 h-4" />YouTube</a>
        </div>
      </div>
    </div>
  );
};

export default About;
