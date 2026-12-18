// SiyahKare blogu. Her yazı build sırasında /blog/<slug>/ adresinde statik HTML olarak da üretilir
// (bkz. vite.config.ts), böylece arama motorları JavaScript çalıştırmadan okur.
// Yazılardaki her olgu yayın tarihinde kaynaklarla kontrol edildi; kurallar değişirse yazıyı güncelleyin.

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'note'; text: string }
  | { type: 'cta'; text: string; label: string; href: string };

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD, içerik sonradan güncellendiyse
  readMinutes: number;
  tags: string[];
  product?: string; // ilgili ürünün slug'ı (constants.tsx)
  body: BlogBlock[];
}

import { TRANSLATIONS } from './blogTranslations';

export type BlogLang = 'tr' | 'en' | 'ru';
export const BLOG_LANGS: BlogLang[] = ['tr', 'en', 'ru'];
export const BLOG_AUTHOR = 'Onur Bulut Mutlu';

export const POSTS: BlogPost[] = [
  {
    slug: 'trendyol-api-bilgileri-nerede',
    title: 'Trendyol API bilgileri nerede? Satıcı ID, API Key ve API Secret rehberi',
    description: 'Trendyol satıcı panelinde Satıcı ID, API Key ve API Secret bilgilerinin nerede olduğu, kimin görebildiği ve bu bilgileri bir uygulamaya verirken nelere dikkat etmeniz gerektiği.',
    date: '2026-12-19',
    readMinutes: 4,
    tags: ['Trendyol', 'API', 'Entegrasyon'],
    product: 'sorupilot',
    body: [
      { type: 'p', text: 'Muhasebe programı, kargo entegrasyonu ya da müşteri sorularına cevap yazan bir asistan… Trendyol mağazanızı başka bir yazılıma bağlamak istediğinizde size hep aynı üç bilgi sorulur: Satıcı ID, API Key ve API Secret. Bu yazıda bu bilgilerin nerede olduğunu, kimin görebildiğini ve paylaşırken nelere dikkat etmeniz gerektiğini anlatıyoruz.' },
      { type: 'h2', text: 'Üç bilgi ne işe yarar?' },
      { type: 'ul', items: [
        'Satıcı ID (supplierId): Trendyol\'un mağazanıza verdiği numara. Her API isteğinde hangi mağaza adına işlem yapıldığını belirtir.',
        'API Key: Uygulamanın kullanıcı adı gibi düşünün.',
        'API Secret: Uygulamanın şifresi. API Key ile birlikte kullanılır ve kimseyle düz metin olarak paylaşılmamalıdır.',
      ] },
      { type: 'p', text: 'Trendyol, entegrasyon isteklerinde bu bilgilerle kimlik doğrulaması (Basic Auth) yapar. Yani bu üçlüyü bilen bir yazılım, verdiğiniz yetkiler ölçüsünde mağazanız adına işlem yapabilir.' },
      { type: 'h2', text: 'Satıcı panelinde nerede?' },
      { type: 'ol', items: [
        'Trendyol satıcı paneline mağazanın ana kullanıcısıyla giriş yapın.',
        'Sağ üstte mağaza adınıza tıklayın ve "Hesap Bilgilerim" bölümüne girin.',
        '"Entegrasyon Bilgileri" sekmesini açın. Satıcı ID, API Key ve API Secret burada yazar.',
      ] },
      { type: 'note', text: 'Entegrasyon Bilgileri sayfasını yalnızca satıcı panelinin ana kullanıcısı görebilir. Panelde alt kullanıcıysanız bu sekmeyi göremezsiniz; bilgileri mağaza sahibinden istemeniz gerekir.' },
      { type: 'h2', text: 'Bilgileri bir uygulamaya verirken dikkat edin' },
      { type: 'ul', items: [
        'Bilgileri e-posta ya da mesajla düz metin olarak göndermeyin. Uygulamanın kendi güvenli formuna girin.',
        'Uygulamanın bu bilgileri şifreli sakladığını ve istediğinizde silebildiğinizi sorun.',
        'Uygulama ne yapacak? Sadece okuma mı (rapor, analiz) yoksa yazma mı (cevap gönderme, stok güncelleme)? Bunu baştan netleştirin.',
        'Bir uygulamayla çalışmayı bıraktığınızda bağlantıyı kaldırın. Bilgilerin sızdığından şüpheleniyorsanız vakit kaybetmeden Trendyol satıcı desteğine başvurun.',
      ] },
      { type: 'h2', text: 'Test ortamı ayrı' },
      { type: 'p', text: 'Kendi yazılım ekibinizle entegrasyon geliştiriyorsanız, canlı mağazanızı riske atmadan denemek için Trendyol\'un test ortamını kullanabilirsiniz. Test ortamı erişimi ve IP yetkilendirmesi için Partner Destek ekranında "Entegrasyon Sürecini Kendi Yazılım Ekibim İle Yöneteceğim" başlığıyla talep açmanız gerekir.' },
      { type: 'h2', text: 'Bu bilgilerle neler yapılabilir?' },
      { type: 'p', text: 'Ürün ve stok güncelleme, sipariş ve fatura işlemleri, müşteri sorularını okuma ve cevaplama gibi işlerin hepsi bu API üzerinden yapılır. Örneğin müşteri sorularınızın son haftalardaki cevaplanma sürelerini görmek için bu bilgiler yeterlidir.' },
      { type: 'cta', text: 'Mağazanızın son 28 günde kaç soru aldığını, ortalama kaç saatte cevapladığını ve şu an kaç sorunun beklediğini ücretsiz rapor olarak görün. Rapor sadece okur; Trendyol\'a hiçbir cevap göndermez.', label: 'Ücretsiz soru-cevap raporu', href: 'https://sorupilot.siyahkare.com/ucretsiz-rapor' },
    ],
  },
  {
    slug: 'trendyol-musteri-sorulari-cevap-suresi',
    title: 'Trendyol\'da müşteri sorularına ne kadar hızlı cevap veriyorsunuz? Ölçmenin 3 yolu',
    description: 'Trendyol mağazanızda "Satıcıya Sor" sorularına cevap sürenizi nasıl ölçersiniz? Elle örnekleme, panel takibi ve API ile otomatik rapor; hangi rakamlara bakmalısınız.',
    date: '2026-12-19',
    updated: '2026-12-19',
    readMinutes: 6,
    tags: ['Trendyol', 'Müşteri soruları', 'E-ticaret'],
    product: 'sorupilot',
    body: [
      { type: 'p', text: 'Ürün sayfasında "Satıcıya Sor" butonuna basan biri genelde satın almaya çok yakındır: bedenini, kargosunu ya da orijinal olup olmadığını öğrenmek ister. Cevap gelene kadar aynı ürünü başka bir satıcıda bulması ise birkaç saniye sürer. Çoğu satıcı cevap süresini tahmin eder; bu yazıda tahmin yerine nasıl ölçeceğinizi anlatıyoruz.' },
      { type: 'h2', text: 'Önce kurallar: Trendyol ne kadar süre tanıyor?' },
      { type: 'ul', items: [
        'Trendyol\'un geliştirici dokümanına göre 3 iş günü içinde cevaplanmayan soru "cevaplanmadı" olarak kapanır ve bir daha cevaplanamaz.',
        'Satıcılara yönelik "Müşteri Soruları Özelliği Kuralları"na göre sorular 24 saat içinde cevaplanmalıdır. Cevaplanmazsa hatırlatma e-postası gelir ve 24 saat ek süre verilir; toplam süre 48 saattir. Geç cevap satıcı puanını olumsuz etkiler.',
        '"En kısa sürede dönüş yapacağız" gibi ara cevaplar süreyi durdurmaz; sorunun kendisini cevaplamanız gerekir.',
        'Cevaplarda telefon, e-posta, web sitesi, link gibi iletişim bilgisi ya da reklam olamaz. Yasaklı kelime içeren cevap reddedilir; tekrarlanan redlerde soru kalıcı olarak kapanır.',
      ] },
      { type: 'note', text: 'Kurallar zaman içinde değişebilir. Güncel metni satıcı panelinizden kontrol edin. Puanınızı korumak için 24 saati hedef, 3 iş gününü mutlak son sınır olarak düşünün.' },
      { type: 'h2', text: 'Hangi rakamlara bakmalısınız?' },
      { type: 'ul', items: [
        'Ortanca (medyan) cevap süresi: Soruların yarısı bu süreden kısa, yarısı uzun sürede cevaplanmıştır. Birkaç uç değer ortalamayı bozar; medyan bozmaz.',
        '24 saati geçen cevapların oranı: Müşterinin çoktan başka yerden aldığı soruları gösterir.',
        'Şu an bekleyen sorular ve en eskisinin yaşı: Bugün kaybettiğiniz fırsatlar.',
        'Mesai dışı yük: Soruların ne kadarı akşam, gece ve hafta sonu geliyor? Cevaplar en çok burada gecikir.',
        'Konu dağılımı: Beden, kargo, stok, iade… Aynı soru sürekli geliyorsa cevabı ürün açıklamasına eklemek soru yükünü azaltır.',
      ] },
      { type: 'h2', text: '1. Elle örnekleme (ücretsiz, 30 dakika)' },
      { type: 'p', text: 'En çok satan 5 ürününüzün sayfasını açın, "Satıcıya Sor" bölümündeki son 10\'ar soruya bakın. Her sorunun sorulduğu ve cevaplandığı zamanı bir tabloya yazın. 50 soruluk bir örnek, kabaca nerede durduğunuzu gösterir. Eksisi: zahmetli ve sadece seçtiğiniz ürünleri kapsar.' },
      { type: 'h2', text: '2. Satıcı panelinden düzenli takip' },
      { type: 'p', text: 'Satıcı panelindeki ürün soruları ekranı, bekleyen soruları görmenin en kolay yolu. Günde iki kez (sabah ve akşam) kontrol etmeyi alışkanlık haline getirmek bile cevap süresini belirgin şekilde kısaltır. Eksisi: geçmişe dönük süre istatistiği vermez; gece ve hafta sonu boşluğunu kapatmaz.' },
      { type: 'h2', text: '3. API ile otomatik rapor' },
      { type: 'p', text: 'Trendyol\'un satıcı API\'si, mağazanıza gelen soruları ve cevaplanma zamanlarını tarih aralığıyla verir. Bu veriyle yukarıdaki rakamların hepsi tüm mağaza için birkaç saniyede hesaplanır. Bunun için Satıcı ID, API Key ve API Secret bilgileriniz gerekir; nerede bulacağınızı ayrı bir yazıda anlattık.' },
      { type: 'note', text: 'Trendyol cevapların 10 ile 2000 karakter arasında olmasını ister. Tek kelimelik "Var." ya da "Evet." cevapları kabul edilmez; kısa ama tam cümleyle cevap verin.' },
      { type: 'h2', text: 'Sürede iyileşme nereden gelir?' },
      { type: 'ul', items: [
        'Sık sorulanları ürün açıklamasına ve görsellere taşıyın (beden tablosu, kumaş, kargo süresi).',
        'Hazır cevap şablonları oluşturun, ama her cevabı ürüne göre düzenleyin.',
        'Akşam ve hafta sonu için bir nöbet ya da bildirim düzeni kurun.',
        'Bir AI asistanın cevap taslağı hazırlamasına izin verin; siz sadece onaylayın. Emin olmadığı ya da şikâyet, iade gibi konuları her zaman size bırakmalı.',
      ] },
      { type: 'cta', text: 'Bu rakamların hepsini kendi mağazanız için ücretsiz görün: son 28 günün soruları, cevap süreniz, bekleyen sorular ve SoruPilot\'un bu sorulara yazacağı örnek taslaklar.', label: 'Ücretsiz raporumu al', href: 'https://sorupilot.siyahkare.com/ucretsiz-rapor' },
    ],
  },
  {
    slug: 'telegram-stars-dijital-urun-satisi',
    title: 'Telegram Stars ile dijital ürün satmak: nasıl çalışır, kimler için uygun?',
    description: 'Telegram Stars nedir, botlar ve Mini App\'ler dijital ürünleri neden Stars ile satar, kazanç nasıl çekilir ve fiziksel ürünlerde durum ne? İşletmeler için sade bir rehber.',
    date: '2026-12-19',
    readMinutes: 5,
    tags: ['Telegram', 'Telegram Stars', 'Mini App', 'Dijital ürün'],
    product: 'stars',
    body: [
      { type: 'p', text: 'E-kitap, online kurs, şablon, kapalı kanal üyeliği ya da oyun içi eşya… Dijital bir ürün satıyorsanız ve müşterileriniz zaten Telegram\'daysa, ödemeyi Telegram\'ın içinde almak mümkün. Bunun yolu Telegram Stars.' },
      { type: 'h2', text: 'Telegram Stars nedir?' },
      { type: 'p', text: 'Stars, Telegram\'ın kendi içindeki sanal birimidir. Kullanıcılar Stars\'ı Apple ve Google mağazalarındaki uygulama içi satın alma ile ya da Telegram\'ın PremiumBot\'u üzerinden alır; sonra bunları botların ve Mini App\'lerin sunduğu dijital ürünlere harcar.' },
      { type: 'h2', text: 'Neden dijital ürünlerde Stars?' },
      { type: 'p', text: 'Apple ve Google\'ın uygulama mağazası kuralları, mobil uygulamalar içinde dijital ürün satışına sıkı şartlar koyuyor. Telegram Stars bu kurallarla uyumlu olacak şekilde tasarlandı. Bu yüzden Telegram\'daki botlar ve Mini App\'ler dijital ürün ve hizmetleri Stars ile satar.' },
      { type: 'note', text: 'Fiziksel ürünlerde (kargo ile gönderilen her şey) durum farklı: bunlar Telegram\'ın desteklediği ödeme sağlayıcılarıyla, eskisi gibi satılmaya devam ediyor.' },
      { type: 'h2', text: 'Kazanç nasıl çekilir?' },
      { type: 'p', text: 'Botunuzun ya da kanalınızın kazandığı Stars, Fragment platformu üzerinden Toncoin (TON) olarak çekilebilir. Telegram\'ın kendi panellerinde kazanç istatistikleri ve bakiye de görünür. Çekim kuralları, bekleme süreleri ve oranlar zaman içinde değişebildiği için satışa başlamadan önce Telegram\'ın geliştirici şartlarını ve ödeme rehberini kontrol edin.' },
      { type: 'h2', text: 'Kimler için uygun?' },
      { type: 'ul', items: [
        'Kitlesi Telegram kanalında ya da grubunda olan içerik üreticileri ve eğitmenler',
        'Kapalı/VIP kanal ya da topluluk üyeliği satanlar',
        'Şablon, e-kitap, preset, rehber gibi indirilebilir ürün satanlar',
        'Telegram içinde oyun ya da Mini App işletenler',
      ] },
      { type: 'p', text: 'Ödeme, müşterinin zaten bulunduğu uygulamada tek dokunuşla tamamlandığı için ayrı bir web sitesine yönlendirme, kart formu ya da üyelik adımı gerekmez. Bu, özellikle küçük tutarlı ve anlık satın almalarda dönüşümü kolaylaştırır.' },
      { type: 'h2', text: 'Başlamak için neye ihtiyacınız var?' },
      { type: 'ol', items: [
        'Bir Telegram botu (BotFather üzerinden ücretsiz açılır).',
        'Ürünlerinizi gösteren bir vitrin: basit bir bot menüsü ya da bir Mini App.',
        'Stars ile fatura oluşturan ve ödeme sonrası ürünü teslim eden (dosya, davet linki, erişim kodu) bir arka uç.',
        'İade ve destek için net bir süreç.',
      ] },
      { type: 'cta', text: 'SiyahKare Stars kurulum paketi; Mini App vitrini, Stars ile tek dokunuşla ödeme ve aylık Stars abonelikleri ile kendi Telegram mağazanızı kurar.', label: 'Stars paketini incele', href: '/products/stars/' },
    ],
  },
  {
    slug: 'telegram-ai-bot-kurma',
    title: 'İşletmeniz için Telegram\'da AI bot: ayrı bir bot mu, hesabınıza bağlı asistan mı?',
    description: 'Telegram\'da müşterilere cevap veren bir AI bot kurmanın iki yolu: kendi botunuz ya da Telegram Business ile hesabınıza bağlanan asistan. Farkları, Premium gerekip gerekmediği ve güvenlik.',
    date: '2026-12-19',
    readMinutes: 5,
    tags: ['Telegram', 'AI bot', 'Telegram Business'],
    product: 'botfabrika',
    body: [
      { type: 'p', text: 'Müşterileriniz size Telegram\'dan yazıyorsa, gece gelen "fiyat ne?", "stokta var mı?", "kargo ne zaman?" sorularına bir yapay zekâ asistanının cevap vermesi mümkün. Bunun iki farklı yolu var ve hangisinin size uyduğu, müşterinin kime yazdığına bağlı.' },
      { type: 'h2', text: 'Yol 1: Ayrı bir bot (@IsletmenizBot)' },
      { type: 'p', text: 'Telegram\'da BotFather üzerinden kendi botunuzu açarsınız; müşteri bu bota yazar, bot cevap verir. Kanalınıza, grubunuza ya da web sitenize "bize Telegram\'dan yazın" linki olarak koyabilirsiniz.' },
      { type: 'ul', items: [
        'Artısı: Kişisel hesabınızdan tamamen ayrıdır. Menü, buton, ödeme (Stars) ve Mini App ekleyebilirsiniz.',
        'Eksisi: Müşterinin sizin kişisel ya da iş hesabınıza değil, bota yazması gerekir. Size doğrudan yazan müşteriye bot cevap veremez.',
      ] },
      { type: 'h2', text: 'Yol 2: Telegram Business ile hesabınıza bağlı asistan' },
      { type: 'p', text: 'Telegram Business, bir botu kendi hesabınıza bağlamanıza izin verir. Bağlanan bot, size gelen özel mesajları alır ve sizin adınıza cevap verebilir. Hangi sohbetlere erişeceğini siz seçersiniz. Müşteri hiçbir şey değiştirmeden size yazmaya devam eder.' },
      { type: 'note', text: '8 Mayıs 2026\'dan bu yana Business botlarıyla hesap otomasyonu için Telegram Premium aboneliği gerekmiyor. Botun BotFather\'da "Business Mode" açık olmalı; bağlantı Ayarlar > Telegram Business > Chatbots bölümünden yapılır.' },
      { type: 'ul', items: [
        'Artısı: Müşteri sizinle konuşmaya devam eder; asistan arka planda cevap yazar. İstediğiniz an Telegram ayarlarından durdurabilir ya da bağlantıyı kaldırabilirsiniz.',
        'Eksisi: Asistan sizin adınıza konuştuğu için yanlış bir cevabın maliyeti daha yüksektir. Onay modu ve net kurallar şart.',
      ] },
      { type: 'h2', text: 'İyi bir AI asistanda olması gerekenler' },
      { type: 'ul', items: [
        'Kendi bilginizle çalışmalı: ürünler, fiyatlar, kargo ve iade kuralları. Bilmediği konuda uydurmamalı.',
        'Emin olmadığında ya da şikâyet, iade, ödeme gibi hassas konularda işi size devretmeli.',
        'Başlangıçta onay modunda çalışmalı: taslağı yazar, siz onaylarsınız. Güvendikçe basit soruları otomatik cevaplatırsınız.',
        'Konuşma geçmişini ve verileri nerede, ne kadar süre sakladığını açıkça söylemeli.',
      ] },
      { type: 'h2', text: 'Hangisini seçmelisiniz?' },
      { type: 'p', text: 'Kanal ya da topluluk yönetiyor, ürün satıyor ve müşteriyi bir akışa (menü, ödeme, kayıt) sokmak istiyorsanız ayrı bir bot daha uygun. Müşterileriniz zaten size doğrudan yazıyorsa ve bu konuşmaları hızlandırmak istiyorsanız, hesabınıza bağlı bir asistan daha doğal. İkisi birlikte de kullanılabilir.' },
      { type: 'cta', text: 'BotFabrika ile kendi AI destekli Telegram botunuzu kod yazmadan kurun. Hesabınıza bağlı asistan için Mabeyn\'e göz atın.', label: 'BotFabrika\'yı incele', href: '/products/botfabrika/' },
    ],
  },
];

const prefix = (lang: BlogLang) => (lang === 'tr' ? '' : `/${lang}`);
export const postUrl = (slug: string, lang: BlogLang = 'tr') => `${prefix(lang)}/blog/${slug}/`;
export const blogIndexUrl = (lang: BlogLang = 'tr') => `${prefix(lang)}/blog/`;

/** Yazının istenen dildeki başlık, açıklama, etiket ve gövdesi (çeviri yoksa Türkçe). */
export function localizePost(post: BlogPost, lang: BlogLang): BlogPost {
  if (lang === 'tr') return post;
  const copy = TRANSLATIONS[post.slug]?.[lang];
  return copy ? { ...post, ...copy } : post;
}

/** /en/... ve /ru/... adreslerinden dili çıkarır. */
export const langFromPath = (pathname: string): BlogLang | null => {
  const m = pathname.match(/^\/(en|ru)(\/|$)/);
  return m ? (m[1] as BlogLang) : null;
};
