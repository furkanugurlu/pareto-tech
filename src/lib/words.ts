export type WordType = "Adjective" | "Verb" | "Noun" | "Adverb" | "Phrase";

export type Category =
  | "Tech & Code"
  | "UI / UX"
  | "Error & Debug"
  | "Daily Conversation"
  | "Professional";

export interface Word {
  id: number;
  word: string;
  type: WordType;
  category: Category;
  translation: string;
  contextEn: string;
  contextTr: string;
}

export const words: Word[] = [
  // ─── Tech & Code ──────────────────────────────────────────────────────────
  {
    id: 1,
    word: "Deprecated",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Kullanımdan kaldırılmış / Eski",
    contextEn:
      "Warning: This API endpoint is deprecated and will be removed in the next major release.",
    contextTr:
      "Uyarı: Bu API uç noktası kullanımdan kaldırılmıştır ve bir sonraki ana sürümde silinecektir.",
  },
  {
    id: 2,
    word: "Fetch",
    type: "Verb",
    category: "Tech & Code",
    translation: "Getirmek / Veri Çekmek",
    contextEn:
      "Failed to fetch user data from the server. Please check your network connection.",
    contextTr:
      "Kullanıcı verisi sunucudan getirilemedi. Lütfen ağ bağlantınızı kontrol edin.",
  },
  {
    id: 3,
    word: "Render",
    type: "Verb",
    category: "Tech & Code",
    translation: "Ekrana çizmek / Oluşturmak",
    contextEn:
      "The component failed to render because the state was undefined.",
    contextTr:
      "Durum (state) tanımsız olduğu için bileşen ekrana çizilemedi.",
  },
  {
    id: 4,
    word: "Scaffold",
    type: "Verb",
    category: "Tech & Code",
    translation: "İskelet oluşturmak / Temel yapı kurmak",
    contextEn:
      "Use the CLI to scaffold a new project with the default template and folder structure.",
    contextTr:
      "Varsayılan şablon ve klasör yapısıyla yeni bir proje iskeletini oluşturmak için CLI'yi kullanın.",
  },
  {
    id: 5,
    word: "Asynchronous",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Eş zamansız / Asenkron",
    contextEn:
      "The database query is asynchronous; always await the promise before accessing the result.",
    contextTr:
      "Veritabanı sorgusu eş zamansızdır; sonuca erişmeden önce her zaman promise'i bekleyin.",
  },
  {
    id: 6,
    word: "Throttle",
    type: "Verb",
    category: "Tech & Code",
    translation: "Hız kesmek / Sınırlandırmak",
    contextEn:
      "Rate limiter will throttle requests exceeding 100 calls per minute from a single IP.",
    contextTr:
      "Hız sınırlayıcı, tek bir IP'den dakikada 100 çağrıyı aşan istekleri kısıtlayacaktır.",
  },
  {
    id: 7,
    word: "Iterate",
    type: "Verb",
    category: "Tech & Code",
    translation: "Yinelemek / Adım adım geliştirmek",
    contextEn:
      "We iterate over the array of components to inject the required props at build time.",
    contextTr:
      "Derleme sırasında gerekli prop'ları enjekte etmek için bileşen dizisi üzerinde yineliyoruz.",
  },
  {
    id: 8,
    word: "Mutable",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Değiştirilebilir / Dönüşebilir",
    contextEn:
      "Avoid mutable state in reducers; always return a new object to preserve immutability.",
    contextTr:
      "Reducer'larda değiştirilebilir durumdan kaçının; değişmezliği korumak için her zaman yeni bir nesne döndürün.",
  },
  {
    id: 9,
    word: "Debounce",
    type: "Verb",
    category: "Tech & Code",
    translation: "Geciktirerek tetiklemek",
    contextEn:
      "Debounce the search input handler by 300 ms to avoid flooding the server with requests.",
    contextTr:
      "Sunucuyu isteklerle doldurmaktan kaçınmak için arama girişi işleyicisini 300 ms gecikmeyle tetikleyin.",
  },
  {
    id: 10,
    word: "Concurrent",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Eş zamanlı / Paralel",
    contextEn:
      "React 18 introduces concurrent rendering, allowing the UI to remain interactive during heavy updates.",
    contextTr:
      "React 18, yoğun güncellemeler sırasında kullanıcı arayüzünün etkileşimli kalmasına olanak tanıyan eş zamanlı render'ı tanıtıyor.",
  },
  {
    id: 11,
    word: "Serialize",
    type: "Verb",
    category: "Tech & Code",
    translation: "Seri hale getirmek / Kodlamak",
    contextEn:
      "The middleware will serialize the session object into a secure, signed cookie before sending it.",
    contextTr:
      "Ara katman yazılımı, göndermeden önce oturum nesnesini güvenli, imzalı bir çereze dönüştürecektir.",
  },
  {
    id: 12,
    word: "Refactor",
    type: "Verb",
    category: "Tech & Code",
    translation: "Yeniden yapılandırmak / Kodu düzenlemek",
    contextEn:
      "We need to refactor the authentication module before adding OAuth 2.0 support.",
    contextTr:
      "OAuth 2.0 desteği eklemeden önce kimlik doğrulama modülünü yeniden yapılandırmamız gerekiyor.",
  },
  {
    id: 13,
    word: "Deploy",
    type: "Verb",
    category: "Tech & Code",
    translation: "Yayına almak / Dağıtmak",
    contextEn:
      "We deploy the application to production every Friday after the QA team signs off.",
    contextTr:
      "QA ekibi onay verdikten sonra uygulamayı her Cuma üretim ortamına yayınlarız.",
  },
  {
    id: 14,
    word: "Compile",
    type: "Verb",
    category: "Tech & Code",
    translation: "Derlemek",
    contextEn:
      "The TypeScript compiler will compile all .ts files into JavaScript before the build step.",
    contextTr:
      "TypeScript derleyicisi, derleme adımından önce tüm .ts dosyalarını JavaScript'e dönüştürecektir.",
  },
  {
    id: 15,
    word: "Dependency",
    type: "Noun",
    category: "Tech & Code",
    translation: "Bağımlılık / Gereksinim",
    contextEn:
      "Always lock your dependency versions to prevent unexpected breaking changes after a fresh install.",
    contextTr:
      "Yeni kurulumdan sonra beklenmedik kırıcı değişiklikleri önlemek için bağımlılık sürümlerinizi her zaman sabitleyin.",
  },
  {
    id: 16,
    word: "Repository",
    type: "Noun",
    category: "Tech & Code",
    translation: "Depo / Kod havuzu",
    contextEn:
      "Please fork the repository, make your changes, and open a pull request for review.",
    contextTr:
      "Lütfen depoyu fork'layın, değişikliklerinizi yapın ve inceleme için bir pull request açın.",
  },
  {
    id: 17,
    word: "Legacy",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Eski / Miras kalmış",
    contextEn:
      "The legacy codebase uses jQuery and has no test coverage — refactor with caution.",
    contextTr:
      "Eski kod tabanı jQuery kullanıyor ve hiç test kapsamı yok — dikkatli refactor edin.",
  },
  {
    id: 18,
    word: "Scalable",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Ölçeklenebilir / Büyümeye uygun",
    contextEn:
      "Our microservices architecture is designed to be scalable to millions of concurrent users.",
    contextTr:
      "Mikro hizmet mimarimiz, milyonlarca eş zamanlı kullanıcıya ölçeklenebilecek şekilde tasarlanmıştır.",
  },
  {
    id: 19,
    word: "Integrate",
    type: "Verb",
    category: "Tech & Code",
    translation: "Entegre etmek / Birleştirmek",
    contextEn:
      "We need to integrate the payment gateway before the product launch next month.",
    contextTr:
      "Önümüzdeki ay ürün lansmanından önce ödeme geçidini entegre etmemiz gerekiyor.",
  },
  {
    id: 20,
    word: "Boilerplate",
    type: "Noun",
    category: "Tech & Code",
    translation: "Hazır şablon / Tekrar eden kalıp kod",
    contextEn:
      "This boilerplate includes routing, auth, and a pre-configured CI/CD pipeline out of the box.",
    contextTr:
      "Bu şablon, kutudan çıkar çıkmaz routing, kimlik doğrulama ve önceden yapılandırılmış bir CI/CD pipeline'ı içerir.",
  },
  {
    id: 21,
    word: "Verbose",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Ayrıntılı / Fazla bilgi veren",
    contextEn:
      "Enable verbose logging in the config to capture every request and response cycle.",
    contextTr:
      "Her istek ve yanıt döngüsünü yakalamak için yapılandırmada ayrıntılı günlüğü etkinleştirin.",
  },
  {
    id: 22,
    word: "Middleware",
    type: "Noun",
    category: "Tech & Code",
    translation: "Ara katman yazılımı",
    contextEn:
      "The authentication middleware validates the JWT token on every protected route request.",
    contextTr:
      "Kimlik doğrulama ara katmanı, her korumalı rota isteğinde JWT token'ını doğrular.",
  },
  {
    id: 23,
    word: "Cache",
    type: "Verb",
    category: "Tech & Code",
    translation: "Önbelleğe almak",
    contextEn:
      "We cache the API response for 60 seconds to reduce database load during peak hours.",
    contextTr:
      "Yoğun saatlerde veritabanı yükünü azaltmak için API yanıtını 60 saniye boyunca önbelleğe alırız.",
  },
  {
    id: 24,
    word: "Endpoint",
    type: "Noun",
    category: "Tech & Code",
    translation: "Uç nokta / API adresi",
    contextEn:
      "POST /api/v2/users is the endpoint responsible for creating new user accounts.",
    contextTr:
      "POST /api/v2/users, yeni kullanıcı hesapları oluşturmaktan sorumlu uç noktadır.",
  },
  // ─── UI / UX ──────────────────────────────────────────────────────────────
  {
    id: 25,
    word: "Seamless",
    type: "Adjective",
    category: "UI / UX",
    translation: "Kusursuz / Kesintisiz",
    contextEn:
      "We aim to provide a seamless user experience across all mobile and web platforms.",
    contextTr:
      "Tüm mobil ve web platformlarında kesintisiz bir kullanıcı deneyimi sunmayı hedefliyoruz.",
  },
  {
    id: 26,
    word: "Responsive",
    type: "Adjective",
    category: "UI / UX",
    translation: "Duyarlı / Ekrana uyumlu",
    contextEn:
      "The layout must be fully responsive, adapting to viewport widths from 320px to 2560px.",
    contextTr:
      "Düzen, 320px ile 2560px arasındaki görüntü alanı genişliklerine uyum sağlayarak tamamen duyarlı olmalıdır.",
  },
  {
    id: 27,
    word: "Hierarchy",
    type: "Noun",
    category: "UI / UX",
    translation: "Hiyerarşi / Öncelik sırası",
    contextEn:
      "A clear visual hierarchy guides the user's eye from the headline to the call-to-action.",
    contextTr:
      "Net bir görsel hiyerarşi, kullanıcının gözünü başlıktan harekete geçirici mesaja yönlendirir.",
  },
  {
    id: 28,
    word: "Prototype",
    type: "Noun",
    category: "UI / UX",
    translation: "Prototip / İlk taslak",
    contextEn:
      "Share the clickable prototype with stakeholders before writing a single line of code.",
    contextTr:
      "Tek bir satır kod yazmadan önce tıklanabilir prototipi paydaşlarla paylaşın.",
  },
  {
    id: 29,
    word: "Wireframe",
    type: "Noun",
    category: "UI / UX",
    translation: "Tel kafes / Sayfa iskelet taslağı",
    contextEn:
      "The wireframe shows the layout structure without any colour or typography decisions yet.",
    contextTr:
      "Tel kafes, henüz herhangi bir renk veya tipografi kararı olmadan düzen yapısını göstermektedir.",
  },
  {
    id: 30,
    word: "Affordance",
    type: "Noun",
    category: "UI / UX",
    translation: "Kullanılabilirlik ipucu / Görsel öneri",
    contextEn:
      "The raised button has strong affordance — users instantly know they can click it.",
    contextTr:
      "Yükseltilmiş düğme güçlü bir kullanılabilirlik ipucuna sahiptir — kullanıcılar tıklayabileceklerini hemen anlar.",
  },
  {
    id: 31,
    word: "Iterate",
    type: "Verb",
    category: "UI / UX",
    translation: "Üzerinde çalışmak / Tekrar tekrar geliştirmek",
    contextEn:
      "Design teams iterate on prototypes based on usability test feedback every sprint.",
    contextTr:
      "Tasarım ekipleri, her sprint'te kullanılabilirlik testi geri bildirimlerine dayanarak prototipler üzerinde çalışır.",
  },
  {
    id: 32,
    word: "Consistent",
    type: "Adjective",
    category: "UI / UX",
    translation: "Tutarlı / Uyumlu",
    contextEn:
      "Consistent spacing and colour tokens across all screens reduce cognitive load.",
    contextTr:
      "Tüm ekranlarda tutarlı boşluk ve renk token'ları bilişsel yükü azaltır.",
  },
  {
    id: 33,
    word: "Accessible",
    type: "Adjective",
    category: "UI / UX",
    translation: "Erişilebilir / Herkes için kullanılabilir",
    contextEn:
      "All form inputs must be accessible — every field needs a proper label and ARIA attribute.",
    contextTr:
      "Tüm form girişleri erişilebilir olmalıdır — her alanın uygun bir etiketi ve ARIA niteliği olması gerekir.",
  },
  {
    id: 34,
    word: "Intuitive",
    type: "Adjective",
    category: "UI / UX",
    translation: "Sezgisel / Kolayca anlaşılan",
    contextEn:
      "The onboarding flow should be so intuitive that users never need to read the docs.",
    contextTr:
      "Kullanıcı katılım akışı, kullanıcıların belgeleri okumaya hiç ihtiyaç duymayacağı kadar sezgisel olmalıdır.",
  },
  {
    id: 35,
    word: "Whitespace",
    type: "Noun",
    category: "UI / UX",
    translation: "Boş alan / Nefes alanı",
    contextEn:
      "Generous whitespace around content blocks makes the interface feel premium and uncluttered.",
    contextTr:
      "İçerik bloklarının etrafındaki geniş boşluk, arayüzü üst düzey ve dağınıklıktan arınmış hissettirirer.",
  },
  {
    id: 36,
    word: "Contrast",
    type: "Noun",
    category: "UI / UX",
    translation: "Kontrast / Renk zıtlığı",
    contextEn:
      "WCAG 2.1 AA requires a minimum contrast ratio of 4.5:1 for normal text.",
    contextTr:
      "WCAG 2.1 AA, normal metin için minimum 4.5:1 kontrast oranı gerektirir.",
  },
  {
    id: 37,
    word: "Component",
    type: "Noun",
    category: "UI / UX",
    translation: "Bileşen / Yapı taşı",
    contextEn:
      "Each component in the design system is documented with usage guidelines and code snippets.",
    contextTr:
      "Tasarım sistemindeki her bileşen, kullanım yönergeleri ve kod parçacıklarıyla belgelenmiştir.",
  },
  {
    id: 38,
    word: "Microinteraction",
    type: "Noun",
    category: "UI / UX",
    translation: "Mikro etkileşim / Küçük animasyon",
    contextEn:
      "A subtle loading spinner is a microinteraction that reassures users something is happening.",
    contextTr:
      "Ince bir yükleme animasyonu, kullanıcılara bir şeylerin gerçekleştiğini hissettiren bir mikro etkileşimdir.",
  },
  // ─── Error & Debug ────────────────────────────────────────────────────────
  {
    id: 39,
    word: "Invalid",
    type: "Adjective",
    category: "Error & Debug",
    translation: "Geçersiz",
    contextEn:
      "Error 401: Provided authentication token is invalid or has expired.",
    contextTr:
      "Hata 401: Sağlanan kimlik doğrulama token'ı geçersiz veya süresi dolmuş.",
  },
  {
    id: 40,
    word: "Parse",
    type: "Verb",
    category: "Error & Debug",
    translation: "Ayrıştırmak / Çözümlemek",
    contextEn:
      "SyntaxError: Failed to parse the JSON response — unexpected token '<' at position 0.",
    contextTr:
      "SyntaxError: JSON yanıtı ayrıştırılamadı — 0. konumda beklenmeyen '<' belirteci.",
  },
  {
    id: 41,
    word: "Propagate",
    type: "Verb",
    category: "Error & Debug",
    translation: "Yaymak / İletmek",
    contextEn:
      "Uncaught error will propagate up the call stack until it reaches the nearest error boundary.",
    contextTr:
      "Yakalanmamış hata, en yakın hata sınırına ulaşana kadar çağrı yığını boyunca yukarı doğru yayılacaktır.",
  },
  {
    id: 42,
    word: "Redundant",
    type: "Adjective",
    category: "Error & Debug",
    translation: "Gereksiz / Fazladan",
    contextEn:
      "Refactor the pipeline to remove redundant API calls that duplicate cached data.",
    contextTr:
      "Önbelleğe alınmış verileri tekrarlayan gereksiz API çağrılarını kaldırmak için pipeline'ı yeniden düzenleyin.",
  },
  {
    id: 43,
    word: "Nullable",
    type: "Adjective",
    category: "Error & Debug",
    translation: "Boş değer alabilir / Null olabilir",
    contextEn:
      "TypeError: Cannot read property 'id' of null — the nullable field was not guarded.",
    contextTr:
      "TypeError: null'un 'id' özelliği okunamıyor — null olabilir alan korunmadı.",
  },
  {
    id: 44,
    word: "Trace",
    type: "Verb",
    category: "Error & Debug",
    translation: "İzlemek / Takip etmek",
    contextEn:
      "Use the stack trace to trace the exact line where the null pointer exception occurred.",
    contextTr:
      "Null pointer istisnasının gerçekleştiği tam satırı bulmak için yığın izini kullanın.",
  },
  {
    id: 45,
    word: "Exception",
    type: "Noun",
    category: "Error & Debug",
    translation: "İstisna / Beklenmedik hata",
    contextEn:
      "An unhandled exception crashed the worker process — wrap the call in a try-catch block.",
    contextTr:
      "İşlenmemiş bir istisna işçi sürecini çökertti — çağrıyı try-catch bloğuna sarın.",
  },
  {
    id: 46,
    word: "Timeout",
    type: "Noun",
    category: "Error & Debug",
    translation: "Zaman aşımı",
    contextEn:
      "Error 504: Gateway timeout — the upstream service did not respond within 30 seconds.",
    contextTr:
      "Hata 504: Ağ geçidi zaman aşımı — yukarı akış hizmeti 30 saniye içinde yanıt vermedi.",
  },
  {
    id: 47,
    word: "Fallback",
    type: "Noun",
    category: "Error & Debug",
    translation: "Yedek / Geri dönüş",
    contextEn:
      "If the primary CDN fails, traffic is routed to the fallback server automatically.",
    contextTr:
      "Birincil CDN başarısız olursa, trafik otomatik olarak yedek sunucuya yönlendirilir.",
  },
  {
    id: 48,
    word: "Breakpoint",
    type: "Noun",
    category: "Error & Debug",
    translation: "Kesme noktası / Duraklatma",
    contextEn:
      "Set a breakpoint on line 42 to inspect the value of the token before it is sent.",
    contextTr:
      "Token gönderilmeden önce değerini incelemek için 42. satıra bir kesme noktası koyun.",
  },
  {
    id: 49,
    word: "Regression",
    type: "Noun",
    category: "Error & Debug",
    translation: "Gerileme / Eski hatanın geri dönmesi",
    contextEn:
      "The latest merge introduced a regression — the login button no longer works on Safari.",
    contextTr:
      "Son birleştirme bir gerilemeye yol açtı — giriş düğmesi artık Safari'de çalışmıyor.",
  },
  {
    id: 50,
    word: "Verbose",
    type: "Adjective",
    category: "Error & Debug",
    translation: "Ayrıntılı log modu",
    contextEn:
      "Run the test suite with the --verbose flag to see each assertion's pass/fail status.",
    contextTr:
      "Her iddia'nın geçme/başarısızlık durumunu görmek için test paketini --verbose bayrağıyla çalıştırın.",
  },
  // ─── Daily Conversation ───────────────────────────────────────────────────
  {
    id: 51,
    word: "Acknowledge",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Kabul etmek / Onaylamak",
    contextEn:
      "Could you acknowledge receipt of this email so I know you received the files?",
    contextTr:
      "Dosyaları aldığınızı bilmem için bu e-postanın alındığını onaylayabilir misiniz?",
  },
  {
    id: 52,
    word: "Clarify",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Açıklamak / Netleştirmek",
    contextEn:
      "Could you clarify what you mean by 'done'? Is it merged, deployed, or both?",
    contextTr:
      "'Tamamlandı' ile ne demek istediğinizi açıklar mısınız? Birleştirildi mi, yayınlandı mı yoksa her ikisi de mi?",
  },
  {
    id: 53,
    word: "Feasible",
    type: "Adjective",
    category: "Daily Conversation",
    translation: "Uygulanabilir / Mümkün",
    contextEn:
      "Is it feasible to ship the dark mode feature before the end of this sprint?",
    contextTr:
      "Karanlık mod özelliğini bu sprint bitmeden göndermek uygulanabilir mi?",
  },
  {
    id: 54,
    word: "Prioritize",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Önceliklendirmek / Sıraya koymak",
    contextEn:
      "Let's prioritize the bug fixes over new features until the crash rate drops below 0.1%.",
    contextTr:
      "Çökme oranı yüzde 0,1'in altına düşene kadar yeni özellikler yerine hata düzeltmelerini önceliklendirelim.",
  },
  {
    id: 55,
    word: "Align",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Hizalamak / Aynı fikirde olmak",
    contextEn:
      "We need to align on the API contract before the frontend and backend teams split work.",
    contextTr:
      "Frontend ve backend ekipleri işi bölmeden önce API sözleşmesi konusunda hemfikir olmamız gerekiyor.",
  },
  {
    id: 56,
    word: "Straightforward",
    type: "Adjective",
    category: "Daily Conversation",
    translation: "Basit / Açık / Anlaşılır",
    contextEn:
      "The fix is straightforward — just update the env variable and restart the service.",
    contextTr:
      "Düzeltme basit — sadece env değişkenini güncelleyin ve servisi yeniden başlatın.",
  },
  {
    id: 57,
    word: "Regarding",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "... ile ilgili olarak / Hakkında",
    contextEn:
      "Regarding your question about authentication, we use JWT with a 7-day expiry.",
    contextTr:
      "Kimlik doğrulama sorunuzla ilgili olarak, 7 günlük sona erme süresiyle JWT kullanıyoruz.",
  },
  {
    id: 58,
    word: "At the moment",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Şu anda / Şu an için",
    contextEn:
      "At the moment, the staging environment is down for scheduled maintenance.",
    contextTr:
      "Şu anda, hazırlık ortamı planlı bakım için kapalı.",
  },
  {
    id: 59,
    word: "Bear in mind",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Aklında bulundurmak / Unutmamak",
    contextEn:
      "Bear in mind that the free tier has a 500 ms cold start latency on serverless functions.",
    contextTr:
      "Ücretsiz katmanın sunucusuz işlevlerde 500 ms soğuk başlatma gecikmesi olduğunu aklında bulundur.",
  },
  {
    id: 60,
    word: "Look into",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "İncelemek / Araştırmak",
    contextEn:
      "I'll look into the performance issue and get back to you by end of day.",
    contextTr:
      "Performans sorununu inceleyeceğim ve gün sonuna kadar sana geri döneceğim.",
  },
  {
    id: 61,
    word: "Reach out",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "İletişime geçmek / Ulaşmak",
    contextEn:
      "Feel free to reach out on Slack if you get stuck on any step of the setup.",
    contextTr:
      "Kurulumun herhangi bir adımında takılırsanız Slack üzerinden bana ulaşmaktan çekinmeyin.",
  },
  {
    id: 62,
    word: "Get back to",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Geri dönmek / Yanıt vermek",
    contextEn:
      "Let me check with the design team and I'll get back to you within the hour.",
    contextTr:
      "Tasarım ekibiyle kontrol edeyim ve bir saat içinde sana geri döneceğim.",
  },
  {
    id: 63,
    word: "Heads-up",
    type: "Noun",
    category: "Daily Conversation",
    translation: "Ön uyarı / Bilgilendirme",
    contextEn:
      "Just a heads-up — we're rotating the API keys on Thursday morning.",
    contextTr:
      "Küçük bir bilgilendirme — Perşembe sabahı API anahtarlarını yeniliyoruz.",
  },
  {
    id: 64,
    word: "Handle",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Üstlenmek / Halletmek",
    contextEn:
      "Can you handle the client call tomorrow? I have a conflicting standup.",
    contextTr:
      "Yarınki müşteri görüşmesini sen üstlenebilir misin? Benim çakışan bir standup toplantım var.",
  },
  {
    id: 65,
    word: "Wrap up",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Tamamlamak / Bitirmek",
    contextEn:
      "Let's wrap up this PR review and then do a quick retrospective.",
    contextTr:
      "Şu PR incelemesini bitirelim ve ardından hızlı bir retrospektif yapalım.",
  },
  {
    id: 66,
    word: "In terms of",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "... açısından / ... konusunda",
    contextEn:
      "In terms of performance, the new algorithm is 40% faster than the old one.",
    contextTr:
      "Performans açısından, yeni algoritma eskisinden yüzde 40 daha hızlıdır.",
  },
  {
    id: 67,
    word: "As far as I know",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bildiğim kadarıyla",
    contextEn:
      "As far as I know, the mobile team hasn't started working on push notifications yet.",
    contextTr:
      "Bildiğim kadarıyla, mobil ekip henüz push bildirimler üzerinde çalışmaya başlamadı.",
  },
  {
    id: 68,
    word: "Trade-off",
    type: "Noun",
    category: "Daily Conversation",
    translation: "Uzlaşma / Değiş tokuş / Ödün",
    contextEn:
      "The trade-off between speed and accuracy depends on the use case — discuss with the PM.",
    contextTr:
      "Hız ve doğruluk arasındaki ödün, kullanım senaryosuna bağlıdır — PM ile tartışın.",
  },
  {
    id: 69,
    word: "Spike",
    type: "Noun",
    category: "Daily Conversation",
    translation: "Keşif görevi / Araştırma sprinti",
    contextEn:
      "Let's do a two-day spike to evaluate three WebSocket libraries before committing.",
    contextTr:
      "Taahhütte bulunmadan önce üç WebSocket kütüphanesini değerlendirmek için iki günlük bir keşif görevi yapalım.",
  },
  {
    id: 70,
    word: "Blockers",
    type: "Noun",
    category: "Daily Conversation",
    translation: "Engelleyiciler / Takılınan konular",
    contextEn:
      "Any blockers today? Mention them in standup so we can unblock you quickly.",
    contextTr:
      "Bugün herhangi bir engelleyici var mı? Sizi hızla çözmek için standup'ta belirtin.",
  },
  // ─── Professional ─────────────────────────────────────────────────────────
  {
    id: 71,
    word: "Leverage",
    type: "Verb",
    category: "Professional",
    translation: "Kullanmak / Avantajından yararlanmak",
    contextEn:
      "We can leverage the existing CDN infrastructure to reduce latency globally.",
    contextTr:
      "Global gecikmeyi azaltmak için mevcut CDN altyapısından yararlanabiliriz.",
  },
  {
    id: 72,
    word: "Bandwidth",
    type: "Noun",
    category: "Professional",
    translation: "Kapasite / Zaman / İş yükü",
    contextEn:
      "I don't have the bandwidth to take on another project this quarter.",
    contextTr:
      "Bu çeyrekte başka bir projeyi üstlenmek için kapasitem yok.",
  },
  {
    id: 73,
    word: "Deliverable",
    type: "Noun",
    category: "Professional",
    translation: "Teslim edilecek çıktı / İş ürünü",
    contextEn:
      "The main deliverable for Q3 is a fully tested MVP shipped to production.",
    contextTr:
      "Q3 için ana teslimat, üretime gönderilmiş tam test edilmiş bir MVP'dir.",
  },
  {
    id: 74,
    word: "Stakeholder",
    type: "Noun",
    category: "Professional",
    translation: "Paydaş / İlgili taraf",
    contextEn:
      "Present the architecture diagram to all stakeholders before the sprint planning session.",
    contextTr:
      "Sprint planlama oturumundan önce mimari diyagramı tüm paydaşlara sunun.",
  },
  {
    id: 75,
    word: "Milestone",
    type: "Noun",
    category: "Professional",
    translation: "Kilometre taşı / Önemli aşama",
    contextEn:
      "Reaching 10,000 active users is a major milestone for the product team.",
    contextTr:
      "10.000 aktif kullanıcıya ulaşmak ürün ekibi için önemli bir kilometre taşıdır.",
  },
  {
    id: 76,
    word: "Bottleneck",
    type: "Noun",
    category: "Professional",
    translation: "Darboğaz / Yavaşlama noktası",
    contextEn:
      "The database read is the bottleneck — a proper index would cut query time by 80%.",
    contextTr:
      "Veritabanı okuması darboğaz — uygun bir dizin sorgu süresini yüzde 80 azaltır.",
  },
  {
    id: 77,
    word: "Robust",
    type: "Adjective",
    category: "Professional",
    translation: "Sağlam / Güvenilir",
    contextEn:
      "We need a robust error handling strategy before the app goes to production.",
    contextTr:
      "Uygulama üretime geçmeden önce sağlam bir hata işleme stratejisine ihtiyacımız var.",
  },
  {
    id: 78,
    word: "Concise",
    type: "Adjective",
    category: "Professional",
    translation: "Kısa ve öz / Özlü",
    contextEn:
      "Keep commit messages concise — 50 characters for the subject, 72 for the body.",
    contextTr:
      "Commit mesajlarını kısa ve öz tutun — konu için 50 karakter, gövde için 72 karakter.",
  },
  {
    id: 79,
    word: "Scope",
    type: "Noun",
    category: "Professional",
    translation: "Kapsam / Sınırlar",
    contextEn:
      "That feature is out of scope for this sprint — add it to the backlog.",
    contextTr:
      "Bu özellik bu sprint'in kapsamı dışında — backlog'a ekleyin.",
  },
  {
    id: 80,
    word: "Estimate",
    type: "Verb",
    category: "Professional",
    translation: "Tahmin etmek / Süre hesaplamak",
    contextEn:
      "Please estimate the story points for the new onboarding flow before tomorrow's planning.",
    contextTr:
      "Lütfen yarınki planlamadan önce yeni kullanıcı katılım akışı için hikaye puanlarını tahmin edin.",
  },
  {
    id: 81,
    word: "Iterate",
    type: "Verb",
    category: "Professional",
    translation: "Döngülerle geliştirmek / Tekrar etmek",
    contextEn:
      "Ship early, iterate fast — waiting for perfection costs more than a quick release.",
    contextTr:
      "Erken yayınla, hızlı geliştir — mükemmellik beklemek hızlı bir sürümden daha pahalıya mal olur.",
  },
  {
    id: 82,
    word: "Ownership",
    type: "Noun",
    category: "Professional",
    translation: "Sahiplenme / Sorumluluk alma",
    contextEn:
      "Engineers are encouraged to take full ownership of features from design to deployment.",
    contextTr:
      "Mühendisler, tasarımdan dağıtıma kadar özelliklerin tam sahipliğini üstlenmeye teşvik edilmektedir.",
  },
  {
    id: 83,
    word: "Feedback",
    type: "Noun",
    category: "Professional",
    translation: "Geri bildirim",
    contextEn:
      "Share constructive feedback on the PR — point to the docs if proposing an alternative.",
    contextTr:
      "PR'daki yapıcı geri bildirimi paylaşın — bir alternatif öneriyorsanız dokümanlara işaret edin.",
  },
  {
    id: 84,
    word: "Transparent",
    type: "Adjective",
    category: "Professional",
    translation: "Şeffaf / Açık",
    contextEn:
      "Be transparent about blockers in your daily standup instead of waiting for the deadline.",
    contextTr:
      "Son tarihi beklemek yerine günlük standup'ınızda engelleyiciler hakkında şeffaf olun.",
  },
  {
    id: 85,
    word: "Proactive",
    type: "Adjective",
    category: "Professional",
    translation: "Önleyici / İnisiyatif alan",
    contextEn:
      "Be proactive — open a ticket before a minor warning turns into a production incident.",
    contextTr:
      "İnisiyatif alın — küçük bir uyarı üretim olayına dönüşmeden önce bir bilet açın.",
  },
  {
    id: 86,
    word: "Accountable",
    type: "Adjective",
    category: "Professional",
    translation: "Hesap verebilir / Sorumlu",
    contextEn:
      "Every task in the sprint must have one accountable engineer — not a shared bucket.",
    contextTr:
      "Sprint'teki her görevin bir hesap verebilir mühendisi olmalıdır — paylaşılan bir kova değil.",
  },
  {
    id: 87,
    word: "Streamline",
    type: "Verb",
    category: "Professional",
    translation: "Kolaylaştırmak / Sadeleştirmek",
    contextEn:
      "We want to streamline the review process to reduce time-to-merge from 3 days to same day.",
    contextTr:
      "İnceleme sürecini sadeleştirerek birleştirme süresini 3 günden aynı güne indirmek istiyoruz.",
  },
  {
    id: 88,
    word: "Overhead",
    type: "Noun",
    category: "Professional",
    translation: "Ek yük / Gereksiz iş yükü",
    contextEn:
      "Too many meetings add overhead — protect at least 4 hours of focus time daily.",
    contextTr:
      "Çok fazla toplantı ek yük oluşturur — günlük en az 4 saatlik odak süresini koruyun.",
  },
  {
    id: 89,
    word: "Rollback",
    type: "Noun",
    category: "Professional",
    translation: "Geri alma / Önceki sürüme dönmek",
    contextEn:
      "If the error rate spikes above 5%, trigger an automatic rollback to the previous release.",
    contextTr:
      "Hata oranı yüzde 5'in üzerine çıkarsa, önceki sürüme otomatik geri almayı tetikleyin.",
  },
  {
    id: 90,
    word: "Sanity check",
    type: "Phrase",
    category: "Professional",
    translation: "Hızlı doğrulama / Akıl sağlığı testi",
    contextEn:
      "Do a quick sanity check in staging before promoting the build to production.",
    contextTr:
      "Derlemeyi üretime taşımadan önce hazırlık ortamında hızlı bir doğrulama yapın.",
  },
  // ─── More Tech & Code ─────────────────────────────────────────────────────
  {
    id: 91,
    word: "Abstract",
    type: "Verb",
    category: "Tech & Code",
    translation: "Soyutlamak / Genelleştirmek",
    contextEn:
      "Abstract the database logic into a service layer so it's easy to swap providers later.",
    contextTr:
      "Veritabanı mantığını bir servis katmanında soyutlayın, böylece daha sonra sağlayıcı değiştirmek kolay olsun.",
  },
  {
    id: 92,
    word: "Inject",
    type: "Verb",
    category: "Tech & Code",
    translation: "Enjekte etmek / İçine gömmek",
    contextEn:
      "Inject the logger service into the constructor rather than importing it directly.",
    contextTr:
      "Logger servisini doğrudan içe aktarmak yerine yapıcıya enjekte edin.",
  },
  {
    id: 93,
    word: "Idempotent",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Tekrarlanabilir / Aynı sonucu veren",
    contextEn:
      "PUT requests should be idempotent — calling them multiple times must yield the same result.",
    contextTr:
      "PUT istekleri tekrarlanabilir olmalıdır — birden fazla kez çağrılmaları aynı sonucu vermelidir.",
  },
  {
    id: 94,
    word: "Payload",
    type: "Noun",
    category: "Tech & Code",
    translation: "Veri yükü / Gönderilen veri",
    contextEn:
      "Validate the request payload with a schema before passing it to the business logic layer.",
    contextTr:
      "İstek veri yükünü iş mantığı katmanına iletmeden önce bir şemayla doğrulayın.",
  },
  {
    id: 95,
    word: "Scope",
    type: "Noun",
    category: "Tech & Code",
    translation: "Kapsam / Değişken erişim alanı",
    contextEn:
      "The variable is not accessible because it was declared outside the function's scope.",
    contextTr:
      "Değişken, fonksiyonun kapsamı dışında bildirildiği için erişilebilir değil.",
  },
  {
    id: 96,
    word: "Override",
    type: "Verb",
    category: "Tech & Code",
    translation: "Geçersiz kılmak / Üzerine yazmak",
    contextEn:
      "You can override the default theme tokens by extending the Tailwind config object.",
    contextTr:
      "Tailwind yapılandırma nesnesini genişleterek varsayılan tema token'larını geçersiz kılabilirsiniz.",
  },
  {
    id: 97,
    word: "Merge",
    type: "Verb",
    category: "Tech & Code",
    translation: "Birleştirmek / Merge etmek",
    contextEn:
      "Squash and merge the feature branch once all review comments are resolved.",
    contextTr:
      "Tüm inceleme yorumları çözüldükten sonra özellik dalını sıkıştırıp birleştirin.",
  },
  {
    id: 98,
    word: "Patch",
    type: "Verb",
    category: "Tech & Code",
    translation: "Yama yapmak / Küçük düzeltme",
    contextEn:
      "We pushed a hotfix to patch the XSS vulnerability found during the security audit.",
    contextTr:
      "Güvenlik denetimi sırasında bulunan XSS güvenlik açığını yamak için bir acil düzeltme gönderdik.",
  },
  {
    id: 99,
    word: "Automate",
    type: "Verb",
    category: "Tech & Code",
    translation: "Otomatikleştirmek",
    contextEn:
      "Automate the test run and linting checks in CI so no broken code reaches main.",
    contextTr:
      "Hatalı kodun ana dala ulaşmaması için CI'da test çalıştırma ve lint denetimlerini otomatikleştirin.",
  },
  {
    id: 100,
    word: "Persistent",
    type: "Adjective",
    category: "Tech & Code",
    translation: "Kalıcı / Sürekli",
    contextEn:
      "Use a persistent volume mount so container restarts don't erase the uploaded files.",
    contextTr:
      "Konteyner yeniden başlatmalarının yüklenen dosyaları silmemesi için kalıcı bir birim bağlantısı kullanın.",
  },
  // ─── More Daily Conversation ───────────────────────────────────────────────
  {
    id: 101,
    word: "Follow up",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Takip etmek / Sonrasını sormak",
    contextEn:
      "I'll follow up with the vendor about the SLA response time tomorrow morning.",
    contextTr:
      "Yarın sabah SLA yanıt süresi hakkında tedarikçiyle takip edeceğim.",
  },
  {
    id: 102,
    word: "Urgent",
    type: "Adjective",
    category: "Daily Conversation",
    translation: "Acil / İvedi",
    contextEn:
      "The payment processor is down — this is urgent, please drop everything and investigate.",
    contextTr:
      "Ödeme işlemcisi çöktü — bu acil, lütfen her şeyi bırakın ve araştırın.",
  },
  {
    id: 103,
    word: "On track",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Yolunda / Planlandığı gibi gidiyor",
    contextEn:
      "The migration is on track to be completed by end of week as planned.",
    contextTr:
      "Taşıma, planlandığı gibi hafta sonuna kadar tamamlanma yolunda.",
  },
  {
    id: 104,
    word: "Brainstorm",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Beyin fırtınası yapmak / Fikir üretmek",
    contextEn:
      "Let's brainstorm solutions to the performance issue before the next sprint.",
    contextTr:
      "Bir sonraki sprint'ten önce performans sorununa çözümler bulmak için beyin fırtınası yapalım.",
  },
  {
    id: 105,
    word: "Make sense",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Mantıklı olmak / Anlaşılmak",
    contextEn:
      "Does this architecture make sense to everyone, or should I explain it differently?",
    contextTr:
      "Bu mimari herkese mantıklı geliyor mu, yoksa farklı bir şekilde açıklamam gerekiyor mu?",
  },
  {
    id: 106,
    word: "Take a shot at",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Denemek / Bir şansını vermek",
    contextEn:
      "I'll take a shot at optimizing the query — if it doesn't help, we'll revisit.",
    contextTr:
      "Sorguyu optimize etmeyi deneyeceğim — yardımcı olmazsa tekrar değerlendiririz.",
  },
  {
    id: 107,
    word: "Roughly",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Kabaca / Yaklaşık olarak",
    contextEn:
      "Roughly speaking, the feature will take about two sprints to complete.",
    contextTr:
      "Kabaca söylemek gerekirse, özelliğin tamamlanması yaklaşık iki sprint sürecektir.",
  },
  {
    id: 108,
    word: "Onboard",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Sürece dahil etmek / İşe alıştırmak",
    contextEn:
      "We need to onboard three new engineers before the feature freeze next month.",
    contextTr:
      "Önümüzdeki ay özellik dondurulmasından önce üç yeni mühendisi sürece dahil etmemiz gerekiyor.",
  },
  {
    id: 109,
    word: "Catch up",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Yetişmek / Güncel olmak",
    contextEn:
      "I was on vacation — let me catch up on the thread before I comment.",
    contextTr:
      "Tatildeyim — yorum yapmadan önce konuya yetişeyim.",
  },
  {
    id: 110,
    word: "Actually",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Aslında / Gerçekte",
    contextEn:
      "Actually, the bug was introduced in the previous release, not the latest one.",
    contextTr:
      "Aslında, hata en son sürümde değil, önceki sürümde ortaya çıktı.",
  },
  {
    id: 111,
    word: "Eventually",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Sonunda / Er ya da geç",
    contextEn:
      "Eventually consistent systems may show stale data for a few seconds after a write.",
    contextTr:
      "Sonunda tutarlı sistemler, bir yazmadan birkaç saniye sonra eski verileri gösterebilir.",
  },
  {
    id: 112,
    word: "Presumably",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Muhtemelen / Büyük ihtimalle",
    contextEn:
      "Presumably the test passed in CI because the environment variables were set correctly.",
    contextTr:
      "Muhtemelen test, ortam değişkenleri doğru ayarlandığı için CI'da geçti.",
  },
  // ─── More UI / UX ─────────────────────────────────────────────────────────
  {
    id: 113,
    word: "Friction",
    type: "Noun",
    category: "UI / UX",
    translation: "Sürtüşme / Engel / Kullanıcıyı yavaşlatan etken",
    contextEn:
      "Every extra click adds friction — simplify the checkout flow to three steps maximum.",
    contextTr:
      "Her ekstra tıklama sürtünme ekler — ödeme akışını en fazla üç adıma indirgeyin.",
  },
  {
    id: 114,
    word: "Delight",
    type: "Verb",
    category: "UI / UX",
    translation: "Keyif vermek / Şaşırtmak",
    contextEn:
      "Small animations can delight users and make an ordinary action feel rewarding.",
    contextTr:
      "Küçük animasyonlar kullanıcılara keyif verebilir ve sıradan bir eylemi ödüllendirici hissettireer.",
  },
  {
    id: 115,
    word: "Onboarding",
    type: "Noun",
    category: "UI / UX",
    translation: "Kullanıcı karşılama akışı / İlk kullanım deneyimi",
    contextEn:
      "A great onboarding flow reduces churn by 30% in the first week after sign-up.",
    contextTr:
      "Harika bir karşılama akışı, kayıt sonrası ilk haftada kaybı yüzde 30 azaltır.",
  },
  {
    id: 116,
    word: "Empty state",
    type: "Noun",
    category: "UI / UX",
    translation: "Boş durum ekranı",
    contextEn:
      "Design a helpful empty state with a clear CTA instead of leaving a blank screen.",
    contextTr:
      "Boş bir ekran bırakmak yerine net bir CTA ile yararlı bir boş durum ekranı tasarlayın.",
  },
  {
    id: 117,
    word: "Affordance",
    type: "Noun",
    category: "UI / UX",
    translation: "Kullanılabilirlik ipucu",
    contextEn:
      "Underlined text has strong affordance as a link — don't style non-links that way.",
    contextTr:
      "Altı çizili metin, bağlantı olarak güçlü bir kullanılabilirlik ipucuna sahiptir — bu şekilde bağlantı olmayan öğeleri stilize etmeyin.",
  },
  {
    id: 118,
    word: "Handoff",
    type: "Noun",
    category: "UI / UX",
    translation: "Tasarımdan geliştirmeye devir / Teslim",
    contextEn:
      "Export assets and annotate spacing in Figma so the developer handoff is smooth.",
    contextTr:
      "Geliştirici devri sorunsuz olsun diye Figma'da varlıkları dışa aktarın ve boşlukları açıklayın.",
  },
  {
    id: 119,
    word: "Skeleton screen",
    type: "Noun",
    category: "UI / UX",
    translation: "İskelet yükleme ekranı",
    contextEn:
      "Replace the loading spinner with a skeleton screen to reduce perceived loading time.",
    contextTr:
      "Algılanan yükleme süresini azaltmak için yükleme çubuğunu iskelet ekranıyla değiştirin.",
  },
  {
    id: 120,
    word: "Call to action",
    type: "Noun",
    category: "UI / UX",
    translation: "Harekete geçirme düğmesi / CTA",
    contextEn:
      "The primary call to action should be the most visually dominant element on the screen.",
    contextTr:
      "Birincil harekete geçirme düğmesi, ekrandaki görsel olarak en baskın öğe olmalıdır.",
  },

  // ─── Daily Conversation — Expanded ────────────────────────────────────────
  {
    id: 121,
    word: "Let me know",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bana haber ver / Bildir",
    contextEn:
      "Let me know if you run into any issues during the setup process.",
    contextTr:
      "Kurulum sırasında herhangi bir sorunla karşılaşırsan bana haber ver.",
  },
  {
    id: 122,
    word: "Figure out",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Çözmek / Anlamak / Bulmak",
    contextEn:
      "I need some time to figure out why the build is failing on the CI server.",
    contextTr:
      "CI sunucusunda derlemenin neden başarısız olduğunu anlamak için biraz zamana ihtiyacım var.",
  },
  {
    id: 123,
    word: "Sort out",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Halletmek / Düzene sokmak",
    contextEn:
      "Give me 10 minutes to sort out the merge conflict and I'll push the fix.",
    contextTr:
      "Birleştirme çakışmasını halletmek için bana 10 dakika ver ve düzeltmeyi göndereceğim.",
  },
  {
    id: 124,
    word: "Point out",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Dikkat çekmek / Belirtmek",
    contextEn:
      "I just want to point out that this approach violates our current coding standards.",
    contextTr:
      "Sadece bu yaklaşımın mevcut kodlama standartlarımızı ihlal ettiğine dikkat çekmek istiyorum.",
  },
  {
    id: 125,
    word: "Go ahead",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Devam et / Buyur",
    contextEn:
      "Go ahead and deploy to staging — I've already reviewed the PR.",
    contextTr:
      "Hazırlık ortamına dağıtmaya devam et — PR'ı zaten inceledim.",
  },
  {
    id: 126,
    word: "In the meantime",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bu arada / Bu süreçte",
    contextEn:
      "The fix is being reviewed. In the meantime, use the workaround in the wiki.",
    contextTr:
      "Düzeltme inceleniyor. Bu arada wiki'deki geçici çözümü kullanın.",
  },
  {
    id: 127,
    word: "Long story short",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Kısacası / Özetle",
    contextEn:
      "Long story short, the root cause was a missing environment variable in production.",
    contextTr:
      "Kısacası, kök neden üretim ortamında eksik bir ortam değişkeniydi.",
  },
  {
    id: 128,
    word: "Feel free to",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Çekinmeden ... yapabilirsiniz",
    contextEn:
      "Feel free to open a ticket if you find any edge cases I haven't covered.",
    contextTr:
      "Ele almadığım herhangi bir sınır durum bulursanız çekinmeden bilet açabilirsiniz.",
  },
  {
    id: 129,
    word: "Bear with me",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Biraz sabır / Anlayışla karşıla",
    contextEn:
      "Bear with me while I pull up the error logs from last night.",
    contextTr:
      "Dün geceki hata günlüklerini açarken biraz sabır göster.",
  },
  {
    id: 130,
    word: "As soon as possible",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "En kısa sürede / ASAP",
    contextEn:
      "Please review the security patch as soon as possible — it's blocking the release.",
    contextTr:
      "Lütfen güvenlik yamasını en kısa sürede inceleyin — sürümü engelliyor.",
  },
  {
    id: 131,
    word: "On the other hand",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Öte yandan / Diğer taraftan",
    contextEn:
      "React renders fast; on the other hand, the bundle size is larger without code splitting.",
    contextTr:
      "React hızlı render eder; öte yandan kod bölme olmadan paket boyutu daha büyüktür.",
  },
  {
    id: 132,
    word: "In a nutshell",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Özetle / Kısaca söylemek gerekirse",
    contextEn:
      "In a nutshell, the API returns a paginated list of users sorted by creation date.",
    contextTr:
      "Özetle, API oluşturulma tarihine göre sıralanmış sayfalandırılmış bir kullanıcı listesi döndürür.",
  },
  {
    id: 133,
    word: "Hang on",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bir saniye / Dur bakalım",
    contextEn:
      "Hang on — before we proceed, let me confirm the database migration ran successfully.",
    contextTr:
      "Bir saniye — devam etmeden önce, veritabanı geçişinin başarıyla tamamlandığını doğrulayayım.",
  },
  {
    id: 134,
    word: "Run into",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Karşılaşmak / Takılmak",
    contextEn:
      "Did you run into any permission errors when accessing the S3 bucket?",
    contextTr:
      "S3 klasörüne erişirken herhangi bir izin hatasıyla karşılaştın mı?",
  },
  {
    id: 135,
    word: "Work around",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Geçici çözüm bulmak / Etrafından dolaşmak",
    contextEn:
      "We can work around the rate limit by batching requests into groups of 50.",
    contextTr:
      "İstekleri 50'li gruplar halinde toplu hale getirerek hız sınırını geçici olarak aşabiliriz.",
  },
  {
    id: 136,
    word: "Basically",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Temelde / Özünde",
    contextEn:
      "Basically, every component in the app reads from the same global store.",
    contextTr:
      "Temelde, uygulamadaki her bileşen aynı global depodan okur.",
  },
  {
    id: 137,
    word: "Technically",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Teknik olarak / Aslında doğrusu",
    contextEn:
      "Technically, that's not a bug — the spec says the field is optional.",
    contextTr:
      "Teknik olarak bu bir hata değil — spesifikasyon, alanın isteğe bağlı olduğunu söylüyor.",
  },
  {
    id: 138,
    word: "Ideally",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "İdeal olarak / En iyi durumda",
    contextEn:
      "Ideally, we should have 80% test coverage before shipping this feature.",
    contextTr:
      "İdeal olarak, bu özelliği göndermeden önce yüzde 80 test kapsamına sahip olmalıyız.",
  },
  {
    id: 139,
    word: "Essentially",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Özünde / Esasen",
    contextEn:
      "Essentially, a hook is just a function that lets you tap into React state.",
    contextTr:
      "Özünde, bir hook yalnızca React state'ine erişmenizi sağlayan bir fonksiyondur.",
  },
  {
    id: 140,
    word: "Apparently",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Görünüşe göre / Anlaşılan o ki",
    contextEn:
      "Apparently the SSL certificate expired last night and nobody got the alert.",
    contextTr:
      "Görünüşe göre SSL sertifikası dün gece sona erdi ve kimse uyarı almadı.",
  },
  {
    id: 141,
    word: "Definitely",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Kesinlikle / Mutlaka",
    contextEn:
      "We should definitely add input validation before the API goes live.",
    contextTr:
      "API canlıya geçmeden önce kesinlikle giriş doğrulaması eklememiz gerekiyor.",
  },
  {
    id: 142,
    word: "Honestly",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Dürüstçe / Açıkçası",
    contextEn:
      "Honestly, I think we underestimated the complexity of this feature.",
    contextTr:
      "Açıkçası, bu özelliğin karmaşıklığını küçümsediğimizi düşünüyorum.",
  },
  {
    id: 143,
    word: "Typically",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Genellikle / Tipik olarak",
    contextEn:
      "Typically a cold start on Lambda takes between 200ms and 500ms.",
    contextTr:
      "Tipik olarak Lambda'da soğuk başlatma 200ms ile 500ms arasında sürer.",
  },
  {
    id: 144,
    word: "Initially",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Başlangıçta / İlk başta",
    contextEn:
      "Initially the plan was to ship monthly, but we switched to a weekly cadence.",
    contextTr:
      "Başlangıçta plan aylık göndermekti, ancak haftalık bir ritme geçtik.",
  },
  {
    id: 145,
    word: "Regardless",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Ne olursa olsun / Her durumda",
    contextEn:
      "Regardless of the outcome, always write a post-mortem after a production incident.",
    contextTr:
      "Sonuç ne olursa olsun, bir üretim olayından sonra her zaman bir post-mortem yazın.",
  },
  {
    id: 146,
    word: "Consequently",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Sonuç olarak / Dolayısıyla",
    contextEn:
      "The memory leak was not caught in testing; consequently, the server crashed in production.",
    contextTr:
      "Bellek sızıntısı testte yakalanmadı; sonuç olarak sunucu üretimde çöktü.",
  },
  {
    id: 147,
    word: "Nevertheless",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Bununla birlikte / Yine de",
    contextEn:
      "The PR is large; nevertheless, please review it before end of day.",
    contextTr:
      "PR büyük; bununla birlikte, lütfen gün sonundan önce inceleyin.",
  },
  {
    id: 148,
    word: "Furthermore",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Dahası / Ayrıca",
    contextEn:
      "The design is unclear. Furthermore, the acceptance criteria haven't been defined yet.",
    contextTr:
      "Tasarım belirsiz. Dahası, kabul kriterleri henüz tanımlanmamış.",
  },
  {
    id: 149,
    word: "Therefore",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Bu nedenle / Dolayısıyla",
    contextEn:
      "The token has no expiry; therefore, rotate it manually every 90 days.",
    contextTr:
      "Token'ın sona erme tarihi yok; bu nedenle her 90 günde bir manuel olarak döndürün.",
  },
  {
    id: 150,
    word: "Meanwhile",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Bu sırada / Öte yandan",
    contextEn:
      "The backend team is fixing the bug. Meanwhile, show a friendly error message to users.",
    contextTr:
      "Backend ekibi hatayı düzeltiyor. Bu sırada, kullanıcılara kullanıcı dostu bir hata mesajı gösterin.",
  },
  {
    id: 151,
    word: "Otherwise",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Aksi takdirde / Yoksa",
    contextEn:
      "Sanitise the input first; otherwise you risk a SQL injection attack.",
    contextTr:
      "Önce girdiyi temizleyin; aksi takdirde SQL enjeksiyon saldırısı riskiyle karşı karşıya kalırsınız.",
  },
  {
    id: 152,
    word: "Elaborate",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Ayrıntılandırmak / Açmak",
    contextEn:
      "Could you elaborate on what you mean by 'optimise the pipeline'?",
    contextTr:
      "'Pipeline'ı optimize et' ile ne demek istediğinizi biraz ayrıntılandırabilir misiniz?",
  },
  {
    id: 153,
    word: "Summarise",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Özetlemek",
    contextEn:
      "Can you summarise the key decisions from today's architecture meeting?",
    contextTr:
      "Bugünkü mimari toplantısındaki temel kararları özetleyebilir misiniz?",
  },
  {
    id: 154,
    word: "Ensure",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Sağlamak / Emin olmak",
    contextEn:
      "Please ensure the staging environment mirrors production before running the tests.",
    contextTr:
      "Lütfen testleri çalıştırmadan önce hazırlık ortamının üretimi yansıttığından emin olun.",
  },
  {
    id: 155,
    word: "Reconsider",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Yeniden düşünmek / Gözden geçirmek",
    contextEn:
      "We should reconsider the monorepo approach — it's slowing down the CI pipeline.",
    contextTr:
      "Monorepo yaklaşımını yeniden düşünmeliyiz — CI pipeline'ını yavaşlatıyor.",
  },
  {
    id: 156,
    word: "Coordinate",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Koordine etmek / Bir araya getirmek",
    contextEn:
      "We need to coordinate with the DevOps team before we push to production.",
    contextTr:
      "Üretime göndermeden önce DevOps ekibiyle koordine olmamız gerekiyor.",
  },
  {
    id: 157,
    word: "Anticipate",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Öngörmek / Beklemek",
    contextEn:
      "Anticipate failure — design every microservice with a fallback in mind.",
    contextTr:
      "Başarısızlığı öngörün — her mikro hizmeti bir yedek plan göz önünde bulundurarak tasarlayın.",
  },
  {
    id: 158,
    word: "Relevant",
    type: "Adjective",
    category: "Daily Conversation",
    translation: "İlgili / Uygun / Alakalı",
    contextEn:
      "Please share only the relevant part of the stack trace, not the entire log.",
    contextTr:
      "Lütfen tüm günlüğü değil, yalnızca yığın izinin ilgili bölümünü paylaşın.",
  },
  {
    id: 159,
    word: "Flexible",
    type: "Adjective",
    category: "Daily Conversation",
    translation: "Esnek / Uyarlanabilir",
    contextEn:
      "The architecture needs to be flexible enough to support multiple payment providers.",
    contextTr:
      "Mimari, birden fazla ödeme sağlayıcısını destekleyecek kadar esnek olmalıdır.",
  },
  {
    id: 160,
    word: "Crucial",
    type: "Adjective",
    category: "Daily Conversation",
    translation: "Kritik / Çok önemli",
    contextEn:
      "It's crucial to document the API contract before both teams start building.",
    contextTr:
      "Her iki ekip de geliştirmeye başlamadan önce API sözleşmesini belgelemek kritik öneme sahiptir.",
  },
  {
    id: 161,
    word: "Comprehensive",
    type: "Adjective",
    category: "Daily Conversation",
    translation: "Kapsamlı / Eksiksiz",
    contextEn:
      "Write a comprehensive README so new contributors can onboard without help.",
    contextTr:
      "Yeni katkıda bulunanların yardım almadan sürece dahil olabilmesi için kapsamlı bir README yazın.",
  },
  {
    id: 162,
    word: "Efficient",
    type: "Adjective",
    category: "Daily Conversation",
    translation: "Verimli / Etkin",
    contextEn:
      "The new algorithm is more efficient — it processes the same data in half the time.",
    contextTr:
      "Yeni algoritma daha verimli — aynı veriyi yarı sürede işliyor.",
  },

  // ─── Daily Conversation — Simple & Everyday ───────────────────────────────
  {
    id: 163,
    word: "By the way",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bu arada (geçerken söylemek)",
    contextEn:
      "By the way, did you see the new feature we shipped yesterday?",
    contextTr:
      "Bu arada, dün yayınladığımız yeni özelliği gördün mü?",
  },
  {
    id: 164,
    word: "Never mind",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Boşver / Önemli değil",
    contextEn:
      "Never mind, I found the answer in the docs. Thanks anyway!",
    contextTr:
      "Boşver, cevabı dokümanlarda buldum. Yine de teşekkürler!",
  },
  {
    id: 165,
    word: "No worries",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Sorun değil / Takma kafana",
    contextEn:
      "No worries, take your time. The deadline is Friday, not today.",
    contextTr:
      "Sorun değil, acele etme. Son tarih bugün değil Cuma.",
  },
  {
    id: 166,
    word: "Of course",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Tabii ki / Elbette",
    contextEn:
      "Of course I can help you review the pull request — send me the link.",
    contextTr:
      "Tabii ki pull request'i incelemenize yardımcı olabilirim — linki gönderin.",
  },
  {
    id: 167,
    word: "Fair enough",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Makul / Anlaşıldı / Tamam",
    contextEn:
      "Fair enough, let's go with the simpler solution for now and refactor later.",
    contextTr:
      "Makul, şimdilik daha basit çözüme gidelim ve sonra yeniden düzenleriz.",
  },
  {
    id: 168,
    word: "It depends",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Duruma göre değişir / Bağlı",
    contextEn:
      "It depends on how much traffic we expect — let's look at the analytics first.",
    contextTr:
      "Ne kadar trafik beklediğimize bağlı — önce analizlere bakalım.",
  },
  {
    id: 169,
    word: "I have no idea",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Hiçbir fikrim yok",
    contextEn:
      "I have no idea why the tests are passing locally but failing in CI.",
    contextTr:
      "Testlerin yerel olarak geçip CI'da neden başarısız olduğu hakkında hiçbir fikrim yok.",
  },
  {
    id: 170,
    word: "That makes sense",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bu mantıklı / Anlıyorum",
    contextEn:
      "That makes sense — caching at the edge would definitely reduce latency.",
    contextTr:
      "Bu mantıklı — edge'de önbelleğe almak gecikmeyi kesinlikle azaltır.",
  },
  {
    id: 171,
    word: "Just in case",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Her ihtimale karşı / Olur ya",
    contextEn:
      "I'll keep the old branch just in case we need to roll back quickly.",
    contextTr:
      "Hızla geri dönmemiz gerekirse diye her ihtimale karşı eski dalı saklayacağım.",
  },
  {
    id: 172,
    word: "I mean",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Yani / Demek istediğim",
    contextEn:
      "I mean, we could do it that way, but it will take twice as long.",
    contextTr:
      "Yani, onu o şekilde yapabiliriz, ama iki kat daha uzun sürer.",
  },
  {
    id: 173,
    word: "Kind of",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bir çeşit / Biraz / Sanki",
    contextEn:
      "The UI is kind of confusing right now — users don't know where to click.",
    contextTr:
      "Kullanıcı arayüzü şu an biraz kafa karıştırıcı — kullanıcılar nereye tıklayacaklarını bilmiyor.",
  },
  {
    id: 174,
    word: "Sort of",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bir nevi / Hani biraz",
    contextEn:
      "It's sort of working, but there are still edge cases we haven't handled.",
    contextTr:
      "Bir nevi çalışıyor, ama henüz ele almadığımız sınır durumlar var.",
  },
  {
    id: 175,
    word: "To be honest",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Açıkçası / Doğrusu",
    contextEn:
      "To be honest, I think we should scrap this approach and start fresh.",
    contextTr:
      "Açıkçası, bu yaklaşımı bir kenara bırakıp sıfırdan başlamalıyız diye düşünüyorum.",
  },
  {
    id: 176,
    word: "At least",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "En azından",
    contextEn:
      "The page is slow, but at least it doesn't crash anymore.",
    contextTr:
      "Sayfa yavaş, ama en azından artık çökmüyor.",
  },
  {
    id: 177,
    word: "Anyway",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Her neyse / Neyse",
    contextEn:
      "Anyway, let's move on — we can revisit this decision next sprint.",
    contextTr:
      "Her neyse, devam edelim — bu karara bir sonraki sprint'te tekrar bakabiliriz.",
  },
  {
    id: 178,
    word: "Though",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Ama / Yine de (cümle sonunda)",
    contextEn:
      "The fix worked. It took all day, though.",
    contextTr:
      "Düzeltme işe yaradı. Tüm günü aldı ama.",
  },
  {
    id: 179,
    word: "Pretty",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Oldukça / Epey",
    contextEn:
      "The build time is pretty long — let's see if we can optimise the pipeline.",
    contextTr:
      "Derleme süresi oldukça uzun — pipeline'ı optimize edip edemeyeceğimize bakalım.",
  },
  {
    id: 180,
    word: "Quite",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Oldukça / Hayli",
    contextEn:
      "The new design is quite clean — the team did a great job.",
    contextTr:
      "Yeni tasarım oldukça temiz — ekip harika bir iş çıkardı.",
  },
  {
    id: 181,
    word: "Maybe",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Belki / Olabilir",
    contextEn:
      "Maybe we should ask the designer before changing the colour palette.",
    contextTr:
      "Renk paletini değiştirmeden önce belki tasarımcıya sormalıyız.",
  },
  {
    id: 182,
    word: "Probably",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Muhtemelen / Büyük ihtimalle",
    contextEn:
      "It will probably take two days to integrate the new payment gateway.",
    contextTr:
      "Yeni ödeme geçidini entegre etmek muhtemelen iki gün sürecektir.",
  },
  {
    id: 183,
    word: "Somehow",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Bir şekilde / Nasılsa",
    contextEn:
      "The tests were all green, but somehow the app broke after deployment.",
    contextTr:
      "Testlerin hepsi yeşildi, ama uygulama dağıtımdan sonra bir şekilde bozuldu.",
  },
  {
    id: 184,
    word: "Yet",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Henüz / Hâlâ (olumsuz/soru)",
    contextEn:
      "Have you pushed the fix yet? The QA team is waiting.",
    contextTr:
      "Düzeltmeyi henüz gönderdin mi? QA ekibi bekliyor.",
  },
  {
    id: 185,
    word: "Still",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Hâlâ / Yine de",
    contextEn:
      "I updated the package, but the error is still there.",
    contextTr:
      "Paketi güncelledim ama hata hâlâ orada.",
  },
  {
    id: 186,
    word: "Again",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Yine / Tekrar",
    contextEn:
      "The login page is broken again — third time this week.",
    contextTr:
      "Giriş sayfası yine bozulmuş — bu haftanın üçüncüsü.",
  },
  {
    id: 187,
    word: "Somehow",
    type: "Adverb",
    category: "Daily Conversation",
    translation: "Bir şekilde",
    contextEn:
      "We somehow shipped the feature on time despite all the blockers.",
    contextTr:
      "Tüm engellemelere rağmen özelliği bir şekilde zamanında gönderdik.",
  },
  {
    id: 188,
    word: "Grab",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Almak / Hızlıca çekmek",
    contextEn:
      "Can you grab the latest branch and run the tests on your machine?",
    contextTr:
      "En son dalı alıp kendi makinende testleri çalıştırabilir misin?",
  },
  {
    id: 189,
    word: "Mention",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Bahsetmek / Söylemek",
    contextEn:
      "You didn't mention that the API requires an API key — that would have saved an hour.",
    contextTr:
      "API'nin bir API anahtarı gerektirdiğinden bahsetmedin — bu bir saat kazandırırdı.",
  },
  {
    id: 190,
    word: "Skip",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Atlamak / Geçmek",
    contextEn:
      "Let's skip the design review today and focus on fixing the critical bug.",
    contextTr:
      "Bugün tasarım incelemesini atlayalım ve kritik hatayı düzeltmeye odaklanalım.",
  },
  {
    id: 191,
    word: "Check",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Kontrol etmek / Bakmak",
    contextEn:
      "Check the console — there might be a helpful error message there.",
    contextTr:
      "Konsola bak — orada yararlı bir hata mesajı olabilir.",
  },
  {
    id: 192,
    word: "Stick with",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bağlı kalmak / Devam etmek",
    contextEn:
      "Let's stick with the current design for now — no need to over-engineer it.",
    contextTr:
      "Şimdilik mevcut tasarıma bağlı kalalım — fazla mühendislik yapmaya gerek yok.",
  },
  {
    id: 193,
    word: "Pick up",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Öğrenmek / Kavramak (bir şeyi hızlıca)",
    contextEn:
      "She picked up TypeScript really fast — she's already writing generics.",
    contextTr:
      "TypeScript'i gerçekten hızlı kavradı — zaten generic'ler yazıyor.",
  },
  {
    id: 194,
    word: "Drop",
    type: "Verb",
    category: "Daily Conversation",
    translation: "Bırakmak / Vazgeçmek",
    contextEn:
      "We had to drop the feature because it conflicted with the new API spec.",
    contextTr:
      "Yeni API spesifikasyonuyla çeliştiği için özelliği bırakmak zorunda kaldık.",
  },
  {
    id: 195,
    word: "Deal with",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "İle uğraşmak / Halletmek",
    contextEn:
      "I'll deal with the browser compatibility issues after the main feature is done.",
    contextTr:
      "Ana özellik tamamlandıktan sonra tarayıcı uyumluluk sorunlarıyla uğraşacağım.",
  },
  {
    id: 196,
    word: "Come up with",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bulmak / Ortaya çıkarmak (fikir)",
    contextEn:
      "Can we come up with a cleaner naming convention for our React hooks?",
    contextTr:
      "React hook'larımız için daha temiz bir isimlendirme kuralı bulabilir miyiz?",
  },
  {
    id: 197,
    word: "Cut down",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Azaltmak / Kısaltmak",
    contextEn:
      "We need to cut down the number of API calls on page load to improve performance.",
    contextTr:
      "Performansı iyileştirmek için sayfa yüklemesindeki API çağrı sayısını azaltmamız gerekiyor.",
  },
  {
    id: 198,
    word: "What do you think?",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Ne düşünüyorsun? / Fikrin ne?",
    contextEn:
      "I'm leaning towards using Redis for the session store — what do you think?",
    contextTr:
      "Oturum deposu için Redis kullanmaya meyilliyim — ne düşünüyorsun?",
  },
  {
    id: 199,
    word: "Good to know",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bilmek güzel / Bilmekte fayda var",
    contextEn:
      "Good to know — I'll make sure to set that environment variable before testing.",
    contextTr:
      "Bilmek güzel — test etmeden önce o ortam değişkenini ayarladığımdan emin olacağım.",
  },
  {
    id: 200,
    word: "That said",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bununla birlikte / Ancak",
    contextEn:
      "The performance looks good. That said, let's add monitoring before going live.",
    contextTr:
      "Performans iyi görünüyor. Bununla birlikte, canlıya geçmeden önce izleme ekleyelim.",
  },
  {
    id: 201,
    word: "At some point",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Bir noktada / Eninde sonunda",
    contextEn:
      "At some point we'll need to rewrite this module — the tech debt is piling up.",
    contextTr:
      "Bir noktada bu modülü yeniden yazmamız gerekecek — teknik borç birikiyor.",
  },
  {
    id: 202,
    word: "Sounds good",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Kulağa iyi geliyor / Tamam",
    contextEn:
      "You'll push the fix after lunch? Sounds good — I'll test it then.",
    contextTr:
      "Öğle yemeğinden sonra düzeltmeyi mi göndereceksin? Kulağa iyi geliyor — o zaman test ederim.",
  },
  {
    id: 203,
    word: "Not sure",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Emin değilim / Bilmiyorum tam olarak",
    contextEn:
      "I'm not sure why the login fails on iOS — can you share the exact error message?",
    contextTr:
      "iOS'ta girişin neden başarısız olduğundan emin değilim — tam hata mesajını paylaşabilir misin?",
  },
  {
    id: 204,
    word: "Come on",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Hadi ya / Yok artık",
    contextEn:
      "Come on, the bug has been open for three sprints — let's just fix it today.",
    contextTr:
      "Hadi ya, hata üç sprinttir açık — hadi bugün düzeltelim.",
  },
  {
    id: 205,
    word: "Keep in mind",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Aklında tut / Unutma",
    contextEn:
      "Keep in mind that mobile users have slower connections than desktop users.",
    contextTr:
      "Mobil kullanıcıların masaüstü kullanıcılarından daha yavaş bağlantılara sahip olduğunu aklında tut.",
  },
  {
    id: 206,
    word: "You know what I mean?",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Ne demek istediğimi anlıyor musun?",
    contextEn:
      "The UX just feels off — you know what I mean? It's hard to explain.",
    contextTr:
      "UX sadece yanlış hissettiriyor — ne demek istediğimi anlıyor musun? Açıklamak zor.",
  },
  {
    id: 207,
    word: "Quick question",
    type: "Phrase",
    category: "Daily Conversation",
    translation: "Hızlı bir soru / Bir şey soracaktım",
    contextEn:
      "Quick question — does the API support pagination or do we get all records at once?",
    contextTr:
      "Hızlı bir soru — API sayfalandırmayı destekliyor mu yoksa tüm kayıtları bir anda mı alıyoruz?",
  },
];
