// Content of the original SiyahKare micro-nation site (onurmutlu/siyahkare-landing), EN/TR/RU.
import type { Language } from '../types';

export const microNation = {
  tr: {
    meta: {
      title: 'SiyahKare | AI Tarafından Yönetilen Mikro-Devlet',
    },
    nav: {
      about: 'Hakkında',
      benefits: 'Avantajlar',
      economy: 'Ekonomi',
      governance: 'Yönetim',
      roadmap: 'Yol Haritası',
      citizenPortal: 'Citizen Portal',
      whitepaper: 'Whitepaper',
      constitution: 'Anayasa'
    },
    hero: {
      phase: 'GENESIS PHASE LIVE',
      titleHighlight: 'Anayasal Mikro-Devlet Denemesi',
      titlePrefix: 'AI Tarafından Yönetilen',
      subtitle: "Telegram üzerinde denenen bir dijital topluluk yönetimi: görevler, anayasa ve test ağındaki NCR puanı.",
      bullets: {
        telegram: { title: 'Telegram Tabanlı', desc: 'AI-first devlet yapısı' },
        tasks: { title: 'Günlük Görevler', desc: "Görev yap, test NCR topla" },
        ai: { title: 'AI + Anayasa', desc: 'Şeffaf ekonomi yönetimi' },
        actor: { title: 'Hak Sahibi Aktör', desc: 'Vatandaş = Kullanıcı değil' }
      },
      cta: {
        enter: "Citizen Portal'a Gir",
        whitepaper: 'Whitepaper v1.0'
      }
    },
    whatIs: {
      title: 'SiyahKare Nedir?',
      p1: 'SiyahKare, Web3 projesi değildir. Bir uygulama da değildir.',
      highlight: 'SiyahKare, yapay zekâ tarafından yönetilen, anayasal sınırlarla korunan bir dijital mikro-devlettir.',
      p2: 'Temeli, şeffaf bir anayasa ve otonom ekonomik dengeye dayanır. Burada kararları keyfi adminler değil, kodlanmış mantık ve topluluk çıkarı verir.',
      stack: 'Yönetim → Ekonomi → Vatandaşlar → MiniAppler → Telegram',
      layers: {
        l1: { title: 'President.BARON', sub: 'Human Governance & Veto' },
        l2: { title: 'AI Council', sub: 'Neural Governor • Fiscal AI • Yield Balancer' },
        l3: { title: 'NCR Economy', sub: 'State Currency • Treasury' },
        l4: { title: 'Citizen System', sub: 'Identity • Rank • Nasip Tasks' },
        l5: { title: 'MiniApps + Telegram', sub: 'Infrastructure Layer' }
      }
    },
    benefits: {
      title: 'Neden SiyahKare Vatandaşı Olayım?',
      subtitle: "SiyahKare, topluluk yönetimi ve oyunlaştırma üzerine bir denemedir.",
      b1: {
        title: "Günlük görevler",
        desc: "Kısa görevlerle test ağında NCR ve XP toplanır.",
        details: ["NCR bir test puanıdır, parasal değeri yoktur", "Seviye ve rütbe sistemi denenir", "Gelir ya da getiri vaadi yoktur"]
      },
      b2: {
        title: 'Anayasal Güvence',
        desc: 'Ödüller formülle belirlenir, "keyfî admin" yok.',
        details: ['Emission & Burn AI kontrolünde', 'Şeffaf ekonomik kararlar', 'Vatandaş denetimine açık loglar']
      },
      b3: {
        title: 'Statü, Level & Nasip Bar',
        desc: 'Kullanıcı değil, Citizen olursun.',
        details: ['Level (0–100) ve Rank sistemi', 'Nasip Bar ile puan çarpanı', 'Yükselen öncelik ve haklar']
      }
    },
    tasks: {
      title: 'Nasip Tasks:',
      titleHighlight: "\"Çaba → Puan\" denemesi",
      desc: "Küçük görevler yapılır; sistem bunları test NCR puanına ve XP'ye çevirir.",
      cats: { title: '5 Görev Kategorisi', desc: 'Growth, Engagement, GMV, Creator, Prestige' },
      rewards: { title: 'Dinamik Ödüller (DRM)', desc: 'Ödüller ekonomi sağlığına göre AI tarafından ayarlanır.' },
      loop: {
        title: 'Günlük Loop',
        items: ['Günlük check-in (NCR + XP)', '1 MiniApp kullan (GMV Katkısı)', 'Yeni vatandaş davet et (Bonus)', 'Nasip Bar kontrolü']
      }
    },
    economy: {
      title: 'NCR: Devletin Para Birimi',
      desc: 'NCR bir meme coin değildir. Sadece "utility token" de değildir. NCR, SiyahKare ekonomisinin yapay zekâ tarafından yönetilen, anayasal sınırlarla korunan resmi para birimidir.',
      cards: {
        c1: { title: 'Dynamic Supply', desc: 'Emission ve burn AI tarafından dengelenir; hedef net sıfır enflasyon bandıdır.' },
        c2: { title: "Ekonomi Kuralları", desc: "Puan arzı için deneme amaçlı sınır ve kurallar tanımlıdır." },
        c3: { title: 'Sinks & Staking', desc: 'NCR; staking, premium özellikler, creator boost ve sigorta havuzlarında kilitlenebilir.' }
      },
      cta: 'Economy & NCR Tokenomics Bölümünü Oku'
    },
    governance: {
      title: 'AI Council',
      subtitle: 'Ekonomiyi insan değil, Anayasal Yapay Zekâ yönetir.',
      cards: {
        c1: { name: 'Neural Governor', role: 'Yürütme Organı', desc: 'Ödül, vergi, sübvansiyon, sink, emission ayarlarını optimize eder.' },
        c2: { name: 'Yield Balancer', role: 'Para Politikası Beyni', desc: 'NCR ödüllerini ve emisyonu dengeler, DRM\'i belirler.' },
        c3: { name: 'Fiscal AI', role: 'Vergi & Sübvansiyon', desc: 'Alt seviye vatandaşı korur, üst seviyedekilerden makul pay alır.' },
        c4: { name: 'Economic Guard', role: 'Anayasa Mahkemesi', desc: 'Diğer AI\'ların kararlarını denetler, meltdown riskini bloke eder.' }
      },
      human: { title: 'Son söz hâlâ insanda', desc: 'President.BARON, kritik durumlarda override ve veto hakkına sahiptir. AI, insanı değil; insan, AI\'ı çerçeveler.' }
    },
    target: {
      title: 'SiyahKare Kimin İçin?',
      c1: { title: 'Citizens', sub: 'Worker / Everyday User', desc: "Görevleri ve seviye sistemini denemek isteyenler." },
      c2: { title: 'Creators', sub: 'Performers & Influencers', desc: "Topluluk içi oyunlaştırmayı kendi kitlesiyle denemek isteyenler." },
      c3: { title: 'Builders', sub: 'Developers & Operators', desc: "Telegram botu ve Mini App geliştirip bu deneme ortamında sınamak isteyenler." }
    },
    roadmap: {
      title: 'Roadmap',
      subtitle: 'Deneme aşamaları',
      phases: {
        p1: { name: 'Genesis', items: ['NovaCore Altyapısı', 'Whitepaper v1.0', 'Nasip Tasks Engine v1.0', 'Citizen Portal MVP'] },
        p2: { name: 'Foundation', items: ["AI Governance v1.0", "NCR Simülasyonu", "İlk MiniApp Seti", "Küçük test topluluğu"] },
        p3: { name: 'Growth', items: ["TON test ağı denemeleri", "Daha fazla MiniApp"] },
        p4: { name: 'Autonomous', items: ["AI Council denemelerinin genişletilmesi", "Cognitive Constitution taslağı"] }
      }
    },
    faq: {
      title: 'Sıkça Sorulanlar',
      q1: { q: 'SiyahKare bir coin mi, yoksa devlet mi?', a: 'SiyahKare, bir coin\'in etrafına kurulmuş proje değildir. Tam tersi: Bir mikro-devlet tasarlandı ve NCR, bu devletin para birimi olarak tanımlandı. Coin = araç; devlet = sistemdir.' },
      q2: { q: "Buradan para kazanabilir miyim?", a: "Hayır. Bu bir deneme projesidir. NCR test ağında bir puandır; satılamaz, gelir ya da getiri vaadi yoktur." },
      q3: { q: "Risk ne?", a: "Sistem deneme aşamasındadır; kurallar değişebilir, veriler sıfırlanabilir. Para yatırmanız istenmez." },
      q4: { q: "NCR'nin bir fiyatı var mı?", a: "Hayır. NCR satışta değildir ve parasal değeri yoktur." },
      q5: { q: 'Devleti kim yönetiyor? AI mi, Baron mu?', a: 'İkisi de, ama aynı anda değil. Günlük ekonomi AI Council tarafından; Anayasa ve kriz override yetkileri President.BARON tarafından yönetilir. AI, insanı değil; insan, AI\'ı çerçeveler.' }
    },
    footer: {
      claim: '"SiyahKare, kullanıcı ekonomisi devrini kapatıp, vatandaş ekonomisi devrini açmak için kuruldu."',
      rights: '© 2024 SiyahKare. Authority: BARON. All Rights Reserved.',
      back: 'Başkente Dön'
    },
    legal: {
        constTitle: "SiyahKare Anayasası",
        wpTitle: "Whitepaper v1.0",
        back: "Başkente Dön",
        updated: "ARALIK 2024",
        authority: "Otorite: BARON",
        version: "Sürüm 1.0",
        download: "PDF İndir (Yakında)",
        content: {
          constitution: {
            art1: { title: "Madde I: Devletin Tanımı", body: "SiyahKare bir şirket veya topluluk değil, Telegram ağında var olan egemen bir dijital mikro-devlettir. Egemenliği, Vatandaşlarının kolektif mutabakatından ve AI Konseyi'nin algoritmik icrasından kaynaklanır." },
            art2: { title: "Madde II: Vatandaşlık Hakları", body: "Vatandaşlar görevlerle test NCR puanı toplayabilir, yönetim kayıtlarını görebilir ve rütbelerini koruyabilir." },
            art3: { title: "Madde III: AI Konseyi", body: "Yürütme ekonomik yetkisi AI Konseyi'ne (Neural Governor, Yield Balancer, Fiscal AI, Economic Guard) verilmiştir. Bu varlıklar Anayasa'nın katı sınırları içinde çalışır. Tier-1 Referandumu olmadan Anayasa'yı değiştiremezler." },
            art4: { title: "Madde IV: NCR Para Birimi", body: "NCR, deneme ortamında kullanılan bir puandır. Arzı ve yakımı deneme kurallarıyla yönetilir; parasal değeri yoktur." },
            disclaimer: "* Bu belge bir deneme metninin özetidir; hukuki bağlayıcılığı yoktur."
          },
          whitepaper: {
            abstract: { title: "Özet", body: "SiyahKare, Telegram üzerinde yapay zekâ destekli topluluk yönetimini ve oyunlaştırmayı deneyen bir çalışmadır." },
            intro: { title: "1. Giriş", body: "SiyahKare oyunlaştırılmış bir mikro-devlet denemesidir. 'Nasip Tasks Engine' görevleri doğrular, NCR ise test puanı olarak dağıtılır." },
            tokenomics: { title: "2. NCR Tokenomisi", body: "Tür: Utility & Governance. Politika: Net-Sıfır Enflasyon Hedefi. AI Konseyi 'musluğu' (görevlerden gelen emisyonlar) ve 'gideri' (hizmetler/vergilerden gelen yakımlar) izler. Enflasyon güvenli bandı aşarsa, Fiscal AI ekonomiyi soğutmak için görev ödüllerini (DRM) otomatik olarak ayarlar." },
            governance: { title: "3. Yönetişim Yapısı", body: "Yönetişim hibrittir. Başkan (Baron) vizyon ve veto yetkisine sahiptir. AI Konseyi günlük matematiksel icrayı yönetir. Vatandaşlar, Rütbe ve Katkı Puanlarına orantılı olarak oy hakkı kazanır." },
            roadmap: { title: "4. Yol Haritası Özeti", body: "Şu anda Genesis Aşamasındayız. Odak noktası çekirdek vatandaş tabanını oluşturmak ve Nasip algoritmalarını iyileştirmektir. 2. Aşama, tam AI Konseyi kurulumunu tanıtacaktır." }
          }
        }
    }
  },
  en: {
    meta: {
      title: 'SiyahKare | AI-Governed Micro-Nation',
    },
    nav: {
      about: 'About',
      benefits: 'Benefits',
      economy: 'Economy',
      governance: 'Governance',
      roadmap: 'Roadmap',
      citizenPortal: 'Citizen Portal',
      whitepaper: 'Whitepaper',
      constitution: 'Constitution'
    },
    hero: {
      phase: 'GENESIS PHASE LIVE',
      titleHighlight: 'Constitutional Micro-Nation',
      titlePrefix: 'AI-Governed',
      subtitle: "An experiment in running a digital community on Telegram: tasks, a constitution and NCR, a test-network point.",
      bullets: {
        telegram: { title: 'Telegram Based', desc: 'AI-first state structure' },
        tasks: { title: 'Daily Tasks', desc: "Do tasks, collect test NCR" },
        ai: { title: 'AI + Constitution', desc: 'Transparent economy management' },
        actor: { title: 'Rights Holder', desc: 'Citizen ≠ User' }
      },
      cta: {
        enter: "Enter Citizen Portal",
        whitepaper: 'Whitepaper v1.0'
      }
    },
    whatIs: {
      title: 'What is SiyahKare?',
      p1: 'SiyahKare is not a Web3 project. It is not an app.',
      highlight: 'SiyahKare is a digital micro-nation governed by AI and protected by constitutional boundaries.',
      p2: 'Its foundation rests on a transparent constitution and autonomous economic balance. Decisions here are made by coded logic and community interest, not arbitrary admins.',
      stack: 'Governance → Economy → Citizens → MiniApps → Telegram',
      layers: {
        l1: { title: 'President.BARON', sub: 'Human Governance & Veto' },
        l2: { title: 'AI Council', sub: 'Neural Governor • Fiscal AI • Yield Balancer' },
        l3: { title: 'NCR Economy', sub: 'State Currency • Treasury' },
        l4: { title: 'Citizen System', sub: 'Identity • Rank • Nasip Tasks' },
        l5: { title: 'MiniApps + Telegram', sub: 'Infrastructure Layer' }
      }
    },
    benefits: {
      title: 'Why Become a Citizen?',
      subtitle: "SiyahKare is an experiment in community governance and gamification.",
      b1: {
        title: "Daily tasks",
        desc: "Short tasks earn NCR and XP on a test network.",
        details: ["NCR is a test point with no monetary value", "Levels and ranks are being tried out", "No income or returns are promised"]
      },
      b2: {
        title: 'Constitutional Assurance',
        desc: 'Rewards determined by formula, no "arbitrary admin".',
        details: ['Emission & Burn under AI control', 'Transparent economic decisions', 'Logs open to citizen audit']
      },
      b3: {
        title: 'Status, Level & Nasip Bar',
        desc: 'You become a Citizen, not a user.',
        details: ['Level (0–100) and Rank system', 'Nasip Bar multiplier', 'Rising priority and rights']
      }
    },
    tasks: {
      title: 'Nasip Tasks:',
      titleHighlight: "\"Effort → Points\" experiment",
      desc: "You do small tasks; the system turns them into test NCR points and XP.",
      cats: { title: '5 Task Categories', desc: 'Growth, Engagement, GMV, Creator, Prestige' },
      rewards: { title: 'Dynamic Rewards (DRM)', desc: 'Rewards adjusted by AI based on economic health.' },
      loop: {
        title: 'Daily Loop',
        items: ['Daily check-in (NCR + XP)', 'Use 1 MiniApp (GMV Contribution)', 'Invite new citizen (Bonus)', 'Check Nasip Bar']
      }
    },
    economy: {
      title: 'NCR: State Currency',
      desc: 'NCR is not a meme coin. It is not just a "utility token". NCR is the official currency of the SiyahKare economy, managed by AI and protected by constitutional boundaries.',
      cards: {
        c1: { title: 'Dynamic Supply', desc: 'Emission and burn balanced by AI; target is net zero inflation band.' },
        c2: { title: "Economy rules", desc: "Experimental limits and rules govern the point supply." },
        c3: { title: 'Sinks & Staking', desc: 'NCR can be locked in staking, premium features, creator boosts, and insurance pools.' }
      },
      cta: 'Read Economy & NCR Tokenomics'
    },
    governance: {
      title: 'AI Council',
      subtitle: 'The economy is managed by Constitutional AI, not humans.',
      cards: {
        c1: { name: 'Neural Governor', role: 'Executive Branch', desc: 'Optimizes reward, tax, subsidy, sink, and emission settings.' },
        c2: { name: 'Yield Balancer', role: 'Monetary Policy Brain', desc: 'Balances NCR rewards and emissions, determines DRM.' },
        c3: { name: 'Fiscal AI', role: 'Tax & Subsidy', desc: 'Protects lower-level citizens, takes reasonable share from upper levels.' },
        c4: { name: 'Economic Guard', role: 'Constitutional Court', desc: 'Audits decisions of other AIs, blocks meltdown risks.' }
      },
      human: { title: 'The final word is human', desc: 'President.BARON holds override and veto power in critical situations. AI frames the human; the human frames the AI.' }
    },
    target: {
      title: 'Who is SiyahKare For?',
      c1: { title: 'Citizens', sub: 'Worker / Everyday User', desc: "People who want to try the tasks and the level system." },
      c2: { title: 'Creators', sub: 'Performers & Influencers', desc: "People who want to try community gamification with their audience." },
      c3: { title: 'Builders', sub: 'Developers & Operators', desc: "Developers who want to test Telegram bots and Mini Apps in this sandbox." }
    },
    roadmap: {
      title: 'Roadmap',
      subtitle: 'Stages of the experiment',
      phases: {
        p1: { name: 'Genesis', items: ['NovaCore Infrastructure', 'Whitepaper v1.0', 'Nasip Tasks Engine v1.0', 'Citizen Portal MVP'] },
        p2: { name: 'Foundation', items: ["AI Governance v1.0", "NCR Simulation", "First MiniApp Set", "Small test community"] },
        p3: { name: 'Growth', items: ["TON testnet trials", "More MiniApps"] },
        p4: { name: 'Autonomous', items: ["Wider AI Council trials", "Cognitive Constitution draft"] }
      }
    },
    faq: {
      title: 'FAQ',
      q1: { q: 'Is SiyahKare a coin or a state?', a: 'SiyahKare is not a project built around a coin. Conversely: A micro-nation was designed, and NCR was defined as its currency. Coin = tool; state = system.' },
      q2: { q: "Can I earn money here?", a: "No. This is an experiment. NCR is a point on a test network; it cannot be sold and no income or return is promised." },
      q3: { q: "What is the risk?", a: "The system is experimental: rules can change and data can be reset. You are not asked to put in money." },
      q4: { q: "Does NCR have a price?", a: "No. NCR is not for sale and has no monetary value." },
      q5: { q: 'Who runs the state? AI or Baron?', a: 'Both, but not at the same time. Daily economy by AI Council; Constitution and crisis overrides by President.BARON. AI does not frame the human; human frames the AI.' }
    },
    footer: {
      claim: '"SiyahKare was founded to close the user economy era and open the citizen economy era."',
      rights: '© 2024 SiyahKare. Authority: BARON. All Rights Reserved.',
      back: 'Back to Capital'
    },
    legal: {
        constTitle: "SiyahKare Constitution",
        wpTitle: "Whitepaper v1.0",
        back: "Back to Capital",
        updated: "DECEMBER 2024",
        authority: "Authority: BARON",
        version: "Version 1.0",
        download: "Download PDF (Coming Soon)",
        content: {
          constitution: {
            art1: { title: "Article I: Definition of State", body: "SiyahKare is defined not as a corporation or a community, but as a sovereign digital micro-nation existing on the Telegram network. Its sovereignty is derived from the collective consensus of its Citizens and the algorithmic enforcement of the AI Council." },
            art2: { title: "Article II: Rights of Citizens", body: "Citizens may collect test NCR points through tasks, see governance records and keep their rank." },
            art3: { title: "Article III: The AI Council", body: "Executive economic power is vested in the AI Council (Neural Governor, Yield Balancer, Fiscal AI, Economic Guard). These entities operate within the strict bounds of this Constitution. They cannot alter the Constitution itself without a Tier-1 Referendum." },
            art4: { title: "Article IV: The NCR Currency", body: "NCR is a point used in the sandbox. Its supply and burning follow experimental rules; it has no monetary value." },
            disclaimer: "* This is a summary of an experimental text; it is not legally binding."
          },
          whitepaper: {
            abstract: { title: "Abstract", body: "SiyahKare is an experiment in AI-assisted community governance and gamification on Telegram." },
            intro: { title: "1. Introduction", body: "SiyahKare is a gamified micro-nation experiment. The 'Nasip Tasks Engine' verifies tasks and NCR is handed out as a test point." },
            tokenomics: { title: "2. The NCR Tokenomics", body: "Ticker: NCR. Type: Utility & Governance. Policy: Net-Zero Inflation Target. The AI Council monitors the 'faucet' (emissions from tasks) and the 'sink' (burns from services/taxes). If inflation exceeds the safe band, the Fiscal AI automatically adjusts task rewards (DRM) to cool the economy down." },
            governance: { title: "3. Governance Structure", body: "Governance is hybrid. The President (Baron) holds the vision and veto power. The AI Council manages the daily mathematical execution. Citizens gain voting power proportional to their Rank and Contribution Score." },
            roadmap: { title: "4. Roadmap Summary", body: "We are currently in the Genesis Phase. The focus is on building the core citizen base and refining the Nasip algorithms. Phase 2 will introduce the full AI Council deployment." }
          }
        }
    }
  },
  ru: {
    meta: {
      title: 'SiyahKare | Микрогосударство с ИИ-управлением',
    },
    nav: {
      about: 'О нас',
      benefits: 'Преимущества',
      economy: 'Экономика',
      governance: 'Управление',
      roadmap: 'Дорожная карта',
      citizenPortal: 'Портал Гражданина',
      whitepaper: 'Whitepaper',
      constitution: 'Конституция'
    },
    hero: {
      phase: 'ФАЗА ГЕНЕЗИСА АКТИВНА',
      titleHighlight: 'Конституционное Микрогосударство',
      titlePrefix: 'Управляемое ИИ',
      subtitle: "Эксперимент по управлению цифровым сообществом в Telegram: задания, конституция и NCR — очки в тестовой сети.",
      bullets: {
        telegram: { title: 'База в Telegram', desc: 'AI-first структура государства' },
        tasks: { title: 'Ежедневные Задания', desc: "Выполняйте задания, копите тестовые NCR" },
        ai: { title: 'ИИ + Конституция', desc: 'Прозрачное управление экономикой' },
        actor: { title: 'Правообладатель', desc: 'Гражданин ≠ Пользователь' }
      },
      cta: {
        enter: "Войти в Портал",
        whitepaper: 'Whitepaper v1.0'
      }
    },
    whatIs: {
      title: 'Что такое SiyahKare?',
      p1: 'SiyahKare — это не Web3 проект. И не приложение.',
      highlight: 'SiyahKare — это цифровое микрогосударство, управляемое ИИ и защищенное конституционными границами.',
      p2: 'Его основа — прозрачная конституция и автономный экономический баланс. Решения здесь принимаются не произволом админов, а кодовой логикой и интересами сообщества.',
      stack: 'Управление → Экономика → Граждане → MiniApps → Telegram',
      layers: {
        l1: { title: 'President.BARON', sub: 'Человеческое управление и Вето' },
        l2: { title: 'AI Совет', sub: 'Нейронный Губернатор • Фискальный ИИ • Балансировщик Дохода' },
        l3: { title: 'Экономика NCR', sub: 'Государственная Валюта • Казначейство' },
        l4: { title: 'Система Гражданства', sub: 'Личность • Ранг • Nasip Tasks' },
        l5: { title: 'MiniApps + Telegram', sub: 'Инфраструктурный Слой' }
      }
    },
    benefits: {
      title: 'Зачем становиться гражданином?',
      subtitle: "SiyahKare — эксперимент с управлением сообществом и геймификацией.",
      b1: {
        title: "Ежедневные задания",
        desc: "За короткие задания начисляются NCR и XP в тестовой сети.",
        details: ["NCR — тестовые очки без денежной стоимости", "Проверяется система уровней и рангов", "Доход и прибыль не обещаются"]
      },
      b2: {
        title: 'Конституционная Гарантия',
        desc: 'Награды по формуле, никакого "произвола админов".',
        details: ['Эмиссия и сжигание под контролем ИИ', 'Прозрачные экономические решения', 'Логи открыты для аудита граждан']
      },
      b3: {
        title: 'Статус, Уровень и Nasip Bar',
        desc: 'Вы становитесь Гражданином, а не пользователем.',
        details: ['Система уровней (0–100) и рангов', 'Множитель Nasip Bar', 'Растущий приоритет и права']
      }
    },
    tasks: {
      title: 'Nasip Tasks:',
      titleHighlight: "Эксперимент «Усилие → Очки»",
      desc: "Вы выполняете небольшие задания, а система превращает их в тестовые NCR и XP.",
      cats: { title: '5 Категорий Заданий', desc: 'Рост, Вовлечение, GMV, Создатель, Престиж' },
      rewards: { title: 'Динамические Награды (DRM)', desc: 'Награды регулируются ИИ в зависимости от здоровья экономики.' },
      loop: {
        title: 'Дневной Цикл',
        items: ['Ежедневный вход (NCR + XP)', 'Исп. 1 MiniApp (Вклад в GMV)', 'Пригласить гражданина (Бонус)', 'Проверка Nasip Bar']
      }
    },
    economy: {
      title: 'NCR: Валюта Государства',
      desc: 'NCR — это не мем-коин. Это не просто "утилитарный токен". NCR — официальная валюта экономики SiyahKare, управляемая ИИ и защищенная конституцией.',
      cards: {
        c1: { title: 'Динамическое Предложение', desc: 'Эмиссия и сжигание балансируются ИИ; цель — нетто-нулевая инфляция.' },
        c2: { title: "Правила экономики", desc: "Эмиссия очков ограничена экспериментальными правилами." },
        c3: { title: 'Синки и Стейкинг', desc: 'NCR можно блокировать в стейкинге, премиум-функциях, бустах создателей и страховых пулах.' }
      },
      cta: 'Читать про Экономику и Токеномику'
    },
    governance: {
      title: 'Совет ИИ',
      subtitle: 'Экономикой управляет Конституционный ИИ, а не люди.',
      cards: {
        c1: { name: 'Нейронный Губернатор', role: 'Исполнительная Власть', desc: 'Оптимизирует награды, налоги, субсидии, сжигание и эмиссию.' },
        c2: { name: 'Балансировщик Дохода', role: 'Мозг Монетарной Политики', desc: 'Балансирует награды NCR и эмиссию, определяет DRM.' },
        c3: { name: 'Фискальный ИИ', role: 'Налоги и Субсидии', desc: 'Защищает граждан низкого уровня, берет разумную долю с высоких уровней.' },
        c4: { name: 'Экономический Страж', role: 'Конституционный Суд', desc: 'Аудирует решения других ИИ, блокирует риски краха.' }
      },
      human: { title: 'Последнее слово за человеком', desc: 'President.BARON имеет право вето в критических ситуациях. ИИ не ограничивает человека; человек ограничивает ИИ.' }
    },
    target: {
      title: 'Для кого SiyahKare?',
      c1: { title: 'Граждане', sub: 'Рабочий / Повседневный юзер', desc: "Те, кто хочет попробовать задания и уровни." },
      c2: { title: 'Криэйторы', sub: 'Перформеры и Инфлюенсеры', desc: "Те, кто хочет испытать геймификацию со своей аудиторией." },
      c3: { title: 'Строители', sub: 'Разработчики и Операторы', desc: "Разработчики, которые хотят тестировать Telegram-ботов и Mini App в этой песочнице." }
    },
    roadmap: {
      title: 'Дорожная карта',
      subtitle: 'Этапы эксперимента',
      phases: {
        p1: { name: 'Генезис', items: ['Инфраструктура NovaCore', 'Whitepaper v1.0', 'Движок Nasip Tasks v1.0', 'MVP Портала Гражданина'] },
        p2: { name: 'Фундамент', items: ["ИИ Управление v1.0", "Симуляция NCR", "Первый набор MiniApp", "Небольшое тестовое сообщество"] },
        p3: { name: 'Рост', items: ["Испытания в тестовой сети TON", "Больше MiniApp"] },
        p4: { name: 'Автономия', items: ["Расширение испытаний Совета ИИ", "Черновик когнитивной конституции"] }
      }
    },
    faq: {
      title: 'FAQ',
      q1: { q: 'SiyahKare — это коин или государство?', a: 'SiyahKare не проект вокруг коина. Наоборот: Было спроектировано микрогосударство, и NCR определен как его валюта. Коин = инструмент; государство = система.' },
      q2: { q: "Можно ли здесь заработать?", a: "Нет. Это эксперимент. NCR — очки в тестовой сети: их нельзя продать, доход не обещается." },
      q3: { q: "В чём риск?", a: "Система экспериментальная: правила могут меняться, данные могут обнуляться. Вносить деньги не нужно." },
      q4: { q: "Есть ли у NCR цена?", a: "Нет. NCR не продаётся и не имеет денежной стоимости." },
      q5: { q: 'Кто управляет государством? ИИ или Барон?', a: 'Оба, но не одновременно. Ежедневная экономика — Совет ИИ; Конституция и кризисное управление — President.BARON. ИИ не ограничивает человека; человек ограничивает ИИ.' }
    },
    footer: {
      claim: '"SiyahKare была основана, чтобы закрыть эру экономики пользователей и открыть эру экономики граждан."',
      rights: '© 2024 SiyahKare. Authority: BARON. All Rights Reserved.',
      back: 'Вернуться в Столицу'
    },
    legal: {
        constTitle: "Конституция SiyahKare",
        wpTitle: "Whitepaper v1.0",
        back: "Вернуться в Столицу",
        updated: "ДЕКАБРЬ 2024",
        authority: "Authority: BARON",
        version: "Версия 1.0",
        download: "Скачать PDF (Скоро)",
        content: {
          constitution: {
            art1: { title: "Статья I: Определение Государства", body: "SiyahKare определяется не как корпорация или сообщество, а как суверенное цифровое микрогосударство в сети Telegram. Его суверенитет проистекает из коллективного консенсуса Граждан и алгоритмического исполнения Советом ИИ." },
            art2: { title: "Статья II: Права Граждан", body: "Граждане могут получать тестовые NCR за задания, видеть записи управления и сохранять свой ранг." },
            art3: { title: "Статья III: Совет ИИ", body: "Исполнительная экономическая власть возложена на Совет ИИ (Нейронный Губернатор, Балансировщик Дохода, Фискальный ИИ, Экономический Страж). Эти сущности действуют в строгих рамках данной Конституции. Они не могут изменять саму Конституцию без Референдума 1-го Уровня." },
            art4: { title: "Статья IV: Валюта NCR", body: "NCR — очки в песочнице. Их выпуск и сжигание идут по экспериментальным правилам; денежной стоимости нет." },
            disclaimer: "* Это краткое изложение экспериментального текста; юридической силы оно не имеет."
          },
          whitepaper: {
            abstract: { title: "Абстракт", body: "SiyahKare — эксперимент с управлением сообществом и геймификацией в Telegram с помощью ИИ." },
            intro: { title: "1. Введение", body: "SiyahKare — экспериментальное геймифицированное микрогосударство. 'Движок Nasip Tasks' проверяет задания, а NCR начисляется как тестовые очки." },
            tokenomics: { title: "2. Токеномика NCR", body: "Тикер: NCR. Тип: Утилитарный и Управление. Политика: Цель Нетто-Нулевой Инфляции. Совет ИИ мониторит 'кран' (эмиссия от задач) и 'слив' (сжигание от услуг/налогов). Если инфляция превышает безопасный диапазон, Фискальный ИИ автоматически регулирует награды за задачи (DRM), чтобы охладить экономику." },
            governance: { title: "3. Структура Управления", body: "Управление гибридное. Президент (Барон) держит видение и право вето. Совет ИИ управляет ежедневным математическим исполнением. Граждане получают право голоса пропорционально их Рангу и Очкам Вклада." },
            roadmap: { title: "4. Резюме Дорожной Карты", body: "Мы находимся в Фазе Генезиса. Фокус на создании базы граждан и уточнении алгоритмов Nasip. Фаза 2 представит полное развертывание Совета ИИ." }
          }
        }
    }
  }
};
