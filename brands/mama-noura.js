// MAMA NOURA (ماما نورة) — QR menü konsepti (v2). Gerçek zincir, resmi bağlantı yok.
// Ürün adı, açıklama ve fiyat kaynağı: Ninja teslimat menüsü (23.12.2026). Uydurma fiyat yok.
// Telefon, adres, saat ve puan: Google Maps (26.12.2026), Riyad'da en çok yorumu olan şube.
// Logo, renk ve font: brands/mama-noura/site/ (markanın kendi sitesinden doğrulandı). Ürün görselleri: Google Flow, referans markanın kendi ürün fotoğrafları.
// Düzen: sq/ = 600 px, sq/t/ = 320 px, hepsi aynı zemin + daire. QR menü: qr.html?b=mama-noura (sadece Arapça)
// Ürün: [ad, fiyat, null, görsel, açıklama, kalori]
document.documentElement.dataset.hcase = "normal";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="brands/mama-noura/qr-fonts.css"><link rel="icon" href="brands/mama-noura/sq/t/shawarma.webp">');
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#0871b0");
window.BRAND = {
  name: "ماما نورة",
  langs: ["ar"], defaultLang: "ar", baseLang: "ar",
  currency: { ar: "ر.س", symbol: "sar", decimals: 2 },
  colors: {"bg": "#f1f8fb", "fg": "#1d1d1b", "ink": "#1d1d1b", "muted": "#6b625a", "accent": "#0871b0", "accent2": "#eaf4f9", "line": "rgba(29,29,27,.1)"},
  fonts: {},
  contact: {"phone": "+966 9200 12026", "address": {"ar": "طريق الملك عبدالله، الرحمانية، الرياض 12343"}, "mapsUrl": "https://maps.google.com/?cid=16419186885457387527", "rating": {"score": "4.3", "count": 32310}, "hours": {"ar": [["كل الأيام", "5:30 ص – 3:00 ص"]]}},
  menu: {
    "c0": [
      ["ساندوتش شاورما الدجاج", 10.5, null, "shawarma.webp", null],
      ["صحن شاورما الدجاج", 40, null, "shawarmap.webp", null],
      ["بروستد", 35, null, "broasted.webp", {"ar": "بروستد ماما نورة مع البطاطس المقلية والخبز الطازج وصوص الثوم والمخلل مع إمكانية إضافة الحمص"}],
      ["صحن فلافل", 15, null, "falafelp.webp", null]
    ],
    "c1": [
      ["مشاوي مشكلة", 60, null, "grill.webp", null],
      ["أوصال", 58, null, "awsal.webp", null],
      ["كباب دجاج", 58, null, "ckebab.webp", null],
      ["كباب لحم", 58, null, "kebab.webp", null],
      ["شيش طاووق", 41, null, "tawook.webp", null],
      ["دجاج مشوي على الفحم", 32, null, "charcoal.webp", null]
    ],
    "c2": [
      ["فطيرة الجبن", 10.5, null, "cheese.webp", null],
      ["فطيرة اللحم", 10.5, null, "meat.webp", null],
      ["فطيرة السبانخ", 10.5, null, "spinach.webp", null],
      ["فطيرة الزعتر", 10.5, null, "zaatar.webp", null]
    ],
    "c3": [
      ["صحن حمص", 17, null, "hummus.webp", null],
      ["صحن متبل", 17, null, "mutabbal.webp", null],
      ["صحن تبولة", 13.5, null, "tabbouleh.webp", null],
      ["صحن ورق عنب", 12, null, "warak.webp", null],
      ["صحن مقبلات مشكل", 32, null, "mezzep.webp", null]
    ],
    "c4": [
      ["عصير الكوكتيل", 10.5, null, "jcocktail.webp", null],
      ["عصير الطبقات", 10.5, null, "jlayers.webp", null],
      ["عصير المانجو", 10.5, null, "jmango.webp", null],
      ["عصير البرتقال", 10.5, null, "jorange.webp", null],
      ["عصير الفراولة", 10.5, null, "jstraw.webp", null],
      ["عصير الأفوكادو", 10.5, null, "javocado.webp", null],
      ["عصير الليمون بالنعناع", 10.5, null, "jlemon.webp", null],
      ["عصير الرمان", 10.5, null, "jpom.webp", null],
      ["عصير التفاح", 10.5, null, "japple.webp", null]
    ]
  },
  qr: {
    theme: "clean", feedback: {}, defaultView: "list", hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-qr.webp", coverRatio: "1/1",
    logo: "site/logo.webp",
    title: {"ar": "ماما نورة"},
    subtitle: {"ar": "حبيبة الأوّلين والتّالين"},
    note: {"ar": "الأسعار كما ظهرت في تطبيق نينجا للتوصيل، ديسمبر 2026، وقد تختلف في الفروع. · العنوان والتقييم من خرائط Google لأحد فروع الرياض. · تصميم تجريبي غير رسمي · الصور مولّدة بالذكاء الاصطناعي"},
    cats: [
      {"ar": "الشاورما والبروستد", "from": ["c0"], "icon": "shawarma.webp"},
      {"ar": "المشاوي", "from": ["c1"], "icon": "grill.webp"},
      {"ar": "الفطائر", "from": ["c2"], "icon": "cheese.webp"},
      {"ar": "المقبلات", "from": ["c3"], "icon": "hummus.webp"},
      {"ar": "العصائر", "from": ["c4"], "icon": "jcocktail.webp"}
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
