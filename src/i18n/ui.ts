/*
 * The site in three languages. English sits at the root, Arabic at /ar and Turkish at /tr.
 * This file holds the page chrome and the hand-written copy (hero, about); the project
 * data is translated through the dictionaries in ar.json and tr.json (see data.ts).
 */

import type { Kind } from "@/data/work";

export const locales = ["en", "ar", "tr"] as const;
export type Locale = (typeof locales)[number];

export const languages: Record<Locale, { short: string; name: string; og: string }> = {
  en: { short: "EN", name: "English", og: "en_US" },
  ar: { short: "عربي", name: "العربية", og: "ar_AR" },
  tr: { short: "TR", name: "Türkçe", og: "tr_TR" },
};

export const isRtl = (l: Locale) => l === "ar";

/* The locale of a page, from its URL. */
export const localeOf = (url: URL): Locale => {
  const first = url.pathname.split("/")[1]?.replace(/\.html$/, "");
  return first === "ar" || first === "tr" ? first : "en";
};

/* A page's path with the locale taken off: "/ar/work/x" → "/work/x", "/tr" → "/". The build names
   the home page index.html, which is no path of its own. */
export const unlocalized = (url: URL) =>
  url.pathname.replace(/(\/index)?\.html$/, "").replace(/^\/(ar|tr)(?=\/|$)/, "") || "/";

/* A site path in a locale: ("/work/x", "ar") → "/ar/work/x", ("/#work", "tr") → "/tr#work". */
export const localized = (path: string, l: Locale) =>
  l === "en" ? path : `/${l}${path.replace(/^\/(?=$|#)/, "")}`;

type Strings = {
  name: string;
  role: string;
  description: string;
  share: string;
  nav: { work: string; archive: string; about: string; experience: string; skills: string; contact: string };
  sections: string;
  language: string;
  hero: { title: string; muted: string; intro: string };
  /* The about section: a statement (its first sentence, then the rest in grey) and the story,
     one chapter per city. */
  about: { title: string; muted: string; story: { place: string; years: string; text: string }[] };
  design: string;
  technical: string;
  /* The tools row in Skills, and the logo wall: its heading and its two groups. */
  tools: string;
  clients: { title: string; workedAt: string; workedFor: string };
  phone: string;
  basedIn: string;
  city: string;
  cityCountry: string;
  studioSite: string;
  contact: { title: string; muted: string };
  menu: string;
  toTop: string;
  localTime: string;
  cities: { london: string; newYork: string; dubai: string; tokyo: string };
  all: string;
  filter: string;
  kinds: Record<Kind, string>;
  listSep: string;
  allWork: string;
  next: string;
  moreWork: string;
  project: string;
  scope: string;
  palette: string;
  sampledAll: string;
  sampledSome: (names: string) => string;
  caseStudy: string;
  roleLabel: string;
  liveSite: string;
  enlarge: (alt: string) => string;
  enlargeImage: string;
  viewer: string;
  close: string;
  prev: string;
  nextImage: string;
  theme: string;
  themes: { auto: string; light: string; dark: string };
  notFound: { title: string; heading: string; body: string; back: string };
  /* The archive of earlier work (/archive), and the link to it under the work index. */
  /* known: the row of known brands on top of the archive (KNOWN in src/data/work.ts, KNOWN_ARCHIVE in archive.ts). */
  archive: { link: string; back: string; title: string; muted: string; intro: string; description: string; known: string; knownNote: string };
  more: { link: (n: number) => string; title: string; muted: string; intro: string; description: string };
};

export const ui: Record<Locale, Strings> = {
  en: {
    name: "Awab Elkhalil",
    role: "Designer & Developer",
    description:
      "Work and CV of Awab Elkhalil — brand identity, campaigns, websites and products, designed and built end to end. Based in Istanbul.",
    share: "Brand identity, campaigns, websites and products — designed and built end to end.",
    nav: { work: "Work", archive: "Archive", about: "About", experience: "Experience", skills: "Skills", contact: "Contact" },
    sections: "Sections",
    language: "Language",
    hero: {
      title: "I design it, then I build it.",
      muted: "Brand, interface, code — end to end.",
      intro:
        "Designer and developer in Istanbul. A decade of graphic design — identities, campaigns, print, motion, 3D and photography — five years building two brands from the ground up, and now websites and products too, which I design and build myself, down to the server they run on. Mostly multilingual, mostly with Arabic.",
    },
    about: {
      title: "I am a digital artisan.",
      muted: "I hack, I play, I mold projects until they hit their targets — or until the work speaks for itself.",
      story: [
        {
          place: "Khartoum",
          years: "2016 – 2020",
          text: "Logos, print and my first web pages at icare-net, then leading design teams and co-founding a production studio.",
        },
        {
          place: "Istanbul",
          years: "2020 – Present",
          text: "Two brands for a dental company, from logo to social to web, and the team to run them. Then the products: their site in ten languages and a patient app, and Vuedent, practice software of my own.",
        },
      ],
    },
    design: "Design",
    technical: "Technical",
    tools: "Tools",
    clients: { title: "Clients & companies", workedAt: "Worked at", workedFor: "Clients" },
    phone: "Phone",
    basedIn: "Based in",
    city: "Istanbul",
    cityCountry: "Istanbul, Türkiye",
    studioSite: "Studio site",
    contact: { title: "Have something to build?", muted: "Email me, or message me." },
    menu: "Menu",
    toTop: "Back to top",
    localTime: "Local time",
    cities: { london: "London", newYork: "New York", dubai: "Dubai", tokyo: "Tokyo" },
    all: "All",
    filter: "Filter by discipline",
    kinds: {
      brand: "Brand",
      web: "Web",
      product: "Product",
      campaign: "Campaign",
      "3d": "3D",
      motion: "Motion",
      print: "Print",
      photo: "Photo",
    },
    listSep: ", ",
    allWork: "← All work",
    next: "Next",
    moreWork: "More work",
    project: "project",
    scope: "Scope",
    palette: "Palette",
    sampledAll: "Sampled from the artwork",
    sampledSome: (names) => `${names} sampled from the artwork; the rest as specified`,
    caseStudy: "Case study",
    roleLabel: "Role",
    liveSite: "Live site",
    enlarge: (alt) => `Enlarge: ${alt}`,
    enlargeImage: "Enlarge image",
    viewer: "Image viewer",
    close: "Close",
    prev: "Previous image",
    nextImage: "Next image",
    theme: "Colour theme",
    themes: { auto: "Auto", light: "Light", dark: "Dark" },
    archive: {
      link: "Earlier work, 2014–2020 →",
      back: "← Archive",
      title: "Earlier work,",
      muted: "2014–2020.",
      intro:
        "Six years in Khartoum, from university to the studio I co-founded: client work, agency work at Boost and work of my own. These are the smaller projects, a few pictures each; the bigger ones are under More projects.",
      description: "Earlier work by Awab Elkhalil from Khartoum, 2014–2020: logos, print, campaigns, 3D, motion and photography.",
      known: "Known brands",
      knownNote: "Pasgianos drinks, Italy Pizza, the Hala 96 FM radio station and La Taste, all from Khartoum.",
    },
    more: {
      link: (n) => `All work (${n}) →`,
      title: "All work,",
      muted: "2014–2026.",
      intro:
        "Everything I have made, in one place: the projects with a page of their own first, then the earlier work from Khartoum, 2014–2020, a few pictures each.",
      description: "All work by Awab Elkhalil, 2014–2026: brands, sites, products, campaigns, print, motion, 3D and photography, from Khartoum and Istanbul.",
    },
    notFound: {
      title: "Nothing here",
      heading: "Nothing here.",
      body: "The page you’re looking for doesn’t exist or has moved.",
      back: "← See the work",
    },
  },

  ar: {
    name: "أواب الخليل",
    role: "مصمم ومطوّر",
    description:
      "أعمال أواب الخليل وسيرته الذاتية — هويات بصرية وحملات ومواقع ومنتجات، صممها وبناها من البداية إلى النهاية. مقيم في إسطنبول.",
    share: "هويات بصرية وحملات ومواقع ومنتجات — صممها وبناها من البداية إلى النهاية.",
    nav: { work: "الأعمال", archive: "الأرشيف", about: "نبذة", experience: "الخبرات", skills: "المهارات", contact: "تواصل" },
    sections: "الأقسام",
    language: "اللغة",
    hero: {
      title: "أصممه، ثم أبنيه.",
      muted: "الهوية، والواجهة، والكود — من البداية إلى النهاية.",
      intro:
        "مصمم ومطوّر في إسطنبول. عشر سنوات في التصميم الجرافيكي — هويات بصرية وحملات ومطبوعات وموشن وتصميم ثلاثي الأبعاد وتصوير فوتوغرافي — وخمس سنوات في بناء علامتين تجاريتين من الصفر، واليوم المواقع والمنتجات أيضًا، أصممها وأبنيها بنفسي حتى الخادم الذي تعمل عليه. أغلب أعمالي متعددة اللغات، وأغلبها بالعربية أيضًا.",
    },
    about: {
      title: "أنا حِرفي رقمي.",
      muted: "أجرّب وألعب وأشكّل المشاريع حتى تصيب أهدافها — أو حتى يتحدث العمل عن نفسه.",
      story: [
        {
          place: "الخرطوم",
          years: "2016 – 2020",
          text: "شعارات ومطبوعات وأولى صفحاتي على الويب في icare-net، ثم قيادة فرق التصميم والمشاركة في تأسيس استوديو إنتاج.",
        },
        {
          place: "إسطنبول",
          years: "2020 – حتى الآن",
          text: "علامتان تجاريتان لشركة طب أسنان، من الشعار إلى التواصل الاجتماعي والويب، وفريق يديرهما. ثم المنتجات: موقعهما بعشر لغات وتطبيق للمرضى، وVuedent، برنامج عيادات من صنعي.",
        },
      ],
    },
    design: "التصميم",
    technical: "التقنية",
    tools: "الأدوات",
    clients: { title: "العملاء والشركات", workedAt: "عملت في", workedFor: "العملاء" },
    phone: "الهاتف",
    basedIn: "المقر",
    city: "إسطنبول",
    cityCountry: "إسطنبول، تركيا",
    studioSite: "موقع الاستوديو",
    contact: { title: "لديك ما تريد بناءه؟", muted: "راسلني بالبريد، أو برسالة." },
    menu: "القائمة",
    toTop: "العودة إلى الأعلى",
    localTime: "التوقيت المحلي",
    cities: { london: "لندن", newYork: "نيويورك", dubai: "دبي", tokyo: "طوكيو" },
    all: "الكل",
    filter: "تصفية حسب المجال",
    kinds: {
      brand: "هوية",
      web: "ويب",
      product: "منتجات",
      campaign: "حملات",
      "3d": "ثلاثي الأبعاد",
      motion: "موشن",
      print: "مطبوعات",
      photo: "تصوير",
    },
    listSep: "، ",
    allWork: "→ كل الأعمال",
    next: "التالي",
    moreWork: "أعمال أخرى",
    project: "المشروع",
    scope: "النطاق",
    palette: "الألوان",
    sampledAll: "مأخوذة من العمل نفسه",
    sampledSome: (names) => `${names} مأخوذة من العمل نفسه، والبقية كما حُددت`,
    caseStudy: "دراسة حالة",
    roleLabel: "الدور",
    liveSite: "الموقع",
    enlarge: (alt) => `تكبير: ${alt}`,
    enlargeImage: "تكبير الصورة",
    viewer: "عارض الصور",
    close: "إغلاق",
    prev: "الصورة السابقة",
    nextImage: "الصورة التالية",
    theme: "سمة الألوان",
    themes: { auto: "تلقائي", light: "فاتح", dark: "داكن" },
    archive: {
      link: "أعمال سابقة، 2014–2020 ←",
      back: "→ الأرشيف",
      title: "أعمال سابقة،",
      muted: "2014–2020.",
      intro:
        "ست سنوات في الخرطوم، من الجامعة إلى الاستوديو الذي شاركت في تأسيسه: أعمال للعملاء، وأعمال في وكالة Boost، وأعمال خاصة بي. هنا المشاريع الأصغر ببضع صور لكل منها؛ أما الأكبر ففي «مشاريع أخرى».",
      description: "أعمال سابقة لأواب الخليل من الخرطوم، 2014–2020: شعارات ومطبوعات وحملات وتصميم ثلاثي الأبعاد وموشن وتصوير.",
      known: "علامات معروفة",
      knownNote: "مشروبات Pasgianos وItaly Pizza وإذاعة Hala 96 FM وLa Taste، كلها من الخرطوم.",
    },
    more: {
      link: (n) => `كل الأعمال (${n}) ←`,
      title: "كل الأعمال،",
      muted: "2014–2026.",
      intro:
        "كل ما صنعته في مكان واحد: المشاريع التي لها صفحاتها الخاصة أولا، ثم الأعمال الأقدم من الخرطوم، 2014–2020، ببضع صور لكل منها.",
      description: "كل أعمال أواب الخليل، 2014–2026: هويات ومواقع ومنتجات وحملات ومطبوعات وموشن وتصميم ثلاثي الأبعاد وتصوير، من الخرطوم وإسطنبول.",
    },
    notFound: {
      title: "لا شيء هنا",
      heading: "لا شيء هنا.",
      body: "الصفحة التي تبحث عنها غير موجودة أو نُقلت.",
      back: "→ شاهد الأعمال",
    },
  },

  tr: {
    name: "Awab Elkhalil",
    role: "Tasarımcı ve Geliştirici",
    description:
      "Awab Elkhalil'in işleri ve özgeçmişi — marka kimliği, kampanyalar, web siteleri ve ürünler; uçtan uca tasarlandı ve geliştirildi. İstanbul'da.",
    share: "Marka kimliği, kampanyalar, web siteleri ve ürünler — uçtan uca tasarlandı ve geliştirildi.",
    nav: { work: "İşler", archive: "Arşiv", about: "Hakkımda", experience: "Deneyim", skills: "Yetkinlikler", contact: "İletişim" },
    sections: "Bölümler",
    language: "Dil",
    hero: {
      title: "Önce tasarlarım, sonra geliştiririm.",
      muted: "Marka, arayüz, kod — uçtan uca.",
      intro:
        "İstanbul'da tasarımcı ve geliştirici. On yıllık grafik tasarım — kimlikler, kampanyalar, basılı işler, hareketli grafik, 3D ve fotoğraf — iki markayı sıfırdan kurmaya geçen beş yıl ve artık web siteleri ve ürünler de; hepsini kendim tasarlayıp geliştiriyorum, çalıştıkları sunucuya kadar. İşlerimin çoğu çok dilli, çoğunda Arapça da var.",
    },
    about: {
      title: "Dijital bir zanaatkârım.",
      muted: "Kurcalarım, denerim, projeleri hedeflerine ulaşana kadar şekillendiririm — ya da iş kendini anlatana kadar.",
      story: [
        {
          place: "Hartum",
          years: "2016 – 2020",
          text: "icare-net'te logolar, basılı işler ve ilk web sayfalarım; ardından tasarım ekiplerini yönetmek ve bir prodüksiyon stüdyosunun kurucu ortağı olmak.",
        },
        {
          place: "İstanbul",
          years: "2020 – Günümüz",
          text: "Bir diş kliniği şirketi için iki marka, logodan sosyal medyaya ve web'e, bir de onları yürüten ekip. Sonra ürünler: on dilli siteleri ve bir hasta uygulaması, bir de kendi klinik yazılımım Vuedent.",
        },
      ],
    },
    design: "Tasarım",
    technical: "Teknik",
    tools: "Araçlar",
    clients: { title: "Müşteriler ve şirketler", workedAt: "Çalıştığım yerler", workedFor: "Müşteriler" },
    phone: "Telefon",
    basedIn: "Konum",
    city: "İstanbul",
    cityCountry: "İstanbul, Türkiye",
    studioSite: "Stüdyo sitesi",
    contact: { title: "Yapılacak bir işiniz mi var?", muted: "E-posta atın ya da mesaj yazın." },
    menu: "Menü",
    toTop: "Başa dön",
    localTime: "Yerel saat",
    cities: { london: "Londra", newYork: "New York", dubai: "Dubai", tokyo: "Tokyo" },
    all: "Tümü",
    filter: "Alana göre filtrele",
    kinds: {
      brand: "Marka",
      web: "Web",
      product: "Ürün",
      campaign: "Kampanya",
      "3d": "3D",
      motion: "Motion",
      print: "Baskı",
      photo: "Fotoğraf",
    },
    listSep: ", ",
    allWork: "← Tüm işler",
    next: "Sıradaki",
    moreWork: "Diğer işler",
    project: "proje",
    scope: "Kapsam",
    palette: "Renk paleti",
    sampledAll: "Çalışmadan örneklendi",
    sampledSome: (names) => `${names} çalışmadan örneklendi; diğerleri belirtildiği gibi`,
    caseStudy: "Vaka çalışması",
    roleLabel: "Rol",
    liveSite: "Canlı site",
    enlarge: (alt) => `Büyüt: ${alt}`,
    enlargeImage: "Görseli büyüt",
    viewer: "Görsel görüntüleyici",
    close: "Kapat",
    prev: "Önceki görsel",
    nextImage: "Sonraki görsel",
    theme: "Renk teması",
    themes: { auto: "Otomatik", light: "Açık", dark: "Koyu" },
    archive: {
      link: "Önceki işler, 2014–2020 →",
      back: "← Arşiv",
      title: "Önceki işler,",
      muted: "2014–2020.",
      intro:
        "Hartum'da altı yıl, üniversiteden kurucu ortağı olduğum stüdyoya: müşteri işleri, Boost ajansındaki işler ve kendi çalışmalarım. Burada küçük projeler var, her biri birkaç görselle; büyükler Diğer projeler sayfasında.",
      description: "Awab Elkhalil'in Hartum'daki önceki işleri, 2014–2020: logolar, basılı işler, kampanyalar, 3D, hareketli grafik ve fotoğraf.",
      known: "Bilinen markalar",
      knownNote: "Pasgianos içecekleri, Italy Pizza, Hala 96 FM radyosu ve La Taste, hepsi Hartum'dan.",
    },
    more: {
      link: (n) => `Tüm işler (${n}) →`,
      title: "Tüm işler,",
      muted: "2014–2026.",
      intro:
        "Yaptığım her şey tek bir yerde: önce kendi sayfası olan projeler, ardından Hartum'daki ilk işlerim, 2014–2020, her biri birkaç görselle.",
      description: "Awab Elkhalil'in tüm işleri, 2014–2026: Hartum ve İstanbul'dan marka, web sitesi, ürün, kampanya, basılı iş, hareketli grafik, 3D ve fotoğraf.",
    },
    notFound: {
      title: "Burada bir şey yok",
      heading: "Burada bir şey yok.",
      body: "Aradığınız sayfa yok ya da taşındı.",
      back: "← İşlere göz atın",
    },
  },
};
