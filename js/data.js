/* ═══════════════════════════════════════════════════════════════════
   js/data.js — لوحة تحكم العميل الوحيدة
   ───────────────────────────────────────────────────────────────────
   كل ما قد يتغيّر (أرقام، مواعيد، روابط، ملفات) موجود هنا فقط.
   عدِّل القيمة ثم احفظ وارفع — دون لمس أي ملف آخر إطلاقًا.
   ═══════════════════════════════════════════════════════════════════ */

const CLUB = {
  /* ─────────── 1) الهوية ─────────── */
  name: "نادي كولدن مين",
  fullName: "النادي الطلابي الإسلامي «كولدن مين»",
  tagline: "كولدن مين",

  /* ثلاث صيغ مقترحة لعنوان الصفحة الرئيسية — المعتمدة هي الأولى [0] */
  heroTitles: [
    "كولدن مين" /* ← المستعملة حاليًا */,
    "حيث تُربّى النخبةُ بكتابِ الله",
    "رفقةٌ صالحة… ونورٌ لا ينطفئ",
  ],
  heroSubtitle:
    " نادٍ ثقافيّ دينيّ لطلاب المعهد الوطني للإحصاء والاقتصاد التطبيقي، يسعى إلى بناء الوعي وتعزيز الجانب الثقافي والديني لدى الطلاب.",

  /* ─────────── 2) الإحصائيات (حدّثها في مطلع كل سنة) ─────────── */
  stats: {
    years: 5 /* سنوات النادي */,
    members: 120 /* أعضاء فاعلون */,
    weeklySessions: 3 /* مجالس أسبوعية */,
    graduates: 40 /* حفظة متخرجون */,
  },

  /* ─────────── 3) استمارة الانضمام ─────────── */
  /* الرابط المختصر — يُفتح في نافذة جديدة من زر الصفحة */
  joinFormUrl: "https://forms.gle/ZhPUaG9HFkAvS9u8A",

  /* رابط التضمين داخل الصفحة (iframe):
     من Google Forms: استمارتك ⇐ «إرسال» ⇐ أيقونة < ⇐ انسخ رابط embed
     ثم استبدل FORM_ID أدناه بالرابط الكامل. */
  joinFormEmbed:
    "https://docs.google.com/forms/d/e/1FAIpQLSfuKrUnv5DTV01bz6BQi_peSRegzNDkCOpNi8Zb4jQWQFJ11Q/viewform?usp=header",

  contactFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSc2BbWNguR7VHhiivoNX1ff9bnK2n07n782ujl2a-CPsL7uaA/viewform",
  contactFormEmbed:
    "https://docs.google.com/forms/d/e/1FAIpQLSc2BbWNguR7VHhiivoNX1ff9bnK2n07n782ujl2a-CPsL7uaA/viewform?embedded=true&hl=ar",

  /* ─────────── 4) التواصل ─────────── */
  social: {
    facebook:
      "https://www.facebook.com/593560277499706" /* ← ضع رابط صفحة فيسبوك */,
    instagram:
      "https://www.instagram.com/goldenmean_insea/" /* ← ضع رابط حساب إنستغرام */,
    linkedin:
      "https://www.linkedin.com/company/golden-mean-insea/home/" /* ← ضع رابط قناة يوتيوب */,
    email: "goldenmean@insea.ac.ma" /* ← بريد النادي */,
  },

  /* ─────────── 5) الأنشطة الأسبوعية ─────────── */
  weekly: [
    {
      name: "مجالس تربوية",
      icon: "book-open",
      place: "مسجد المعهد",
      desc: "عقد مجالس ولقاءات أسبوعية مخصصة لتدارس آيات الذكر الحكيم وأحاديث النبي عليه الصلاة والسلام بهدف تقوية الإيمان.",
    },
    {
      name: "حلقة حفظ القرآن",
      icon: "book-marked",
      place: "مسجد المعهد",
      desc: "حفظ كلام الله تعالى ضمن مشروع «مهندس حافظ»، وبمعدّلٍ يناسب مشاغل طالب الهندسة.",
    },
  ],

  /* ─────────── 6) الأنشطة الموسمية ─────────── */
  seasonal: [
    {
      name: "محاضرات عامة",
      icon: "presentation",
      season: "طوال العام",
      desc: "محاضرات دورية يقدّمها أساتذة و دعاةٌ في قضايا تهمّ الطالب الجامعي.",
    },
    {
      name: "خرجات ونزهات",
      icon: "mountain",
      season: "كل فصل",
      desc: "خرجات ترفيهية إيمانية تجمع بين الترويح ورفقة الخير وتجديد العزم.",
    },
    {
      name: "عروض توعوية",
      icon: "megaphone",
      season: "طوال العام",
      desc: "عروض توعوية داخل الحرم الجامعي تلفِت انتباه الطلبة إلى قضايا مهمة.",
    },
    {
      name: "مسابقة رمضان لحفظ القرآن",
      icon: "trophy",
      season: "رمضان",
      desc: "مسابقة في الحفظ والتجويد بمراحل وجوائز، تُختم بالأمسية القرآنية.",
    },
    {
      name: "أمسية قرآنية ختامية",
      icon: "sparkles",
      season: "ختام السنة",
      desc: "ليلةٌ قرآنية نختم بها العام: تلاواتٌ وتكريم الحفظة والمتسابقين.",
    },
  ],

  /* ─────────── 7) مشروع «مهندس حافظ» ─────────── */
  hafiz: {
    title: "مشروع «مهندس حافظ»",
    desc: "مجتمعٌ قرآنيٌّ دائم داخل المعهد؛ نحفظ فيه كتاب الله بمساقاتٍ محددة ورفقةٍ متواصلة تحت إشراف ومتابعة.",
    tracks: [
      { name: "مساق المفصل", detail: "من سورة ق إلى سورة الناس " },
      {
        name: " مساق استرداد ",
        detail: "استرداد ما تم حفظه خلال مراحل التعليم السابقة",
      },
      { name: "مساق الزهراوين", detail: "سورة البقرة و سورة آل عمران" },
    ],
  },

  /* ─────────── 8) أسئلة الانضمام الشائعة ─────────── */
  faq: [
    {
      q: "أنا في السنة الأولى، هل يمكنني الانضمام؟",
      a: "نعم، وكلُّ من في النادي بدأ كذلك. السنة الأولى أفضل وقت: تبدأ سندًا في لجنة، وتتدرّج حتى تقود فريقًا في السنوات الموالية.",
    },
  ],

  /* ─────────── 9) مكتبة الملفات (ضع ملفات PDF فعليًا في ./resources) ─────────── */
  resources: [
    {
      title: "أذكار بعد الصلاة",
      category: "دليل",
      file: "./resources/adkar-salat.pdf",
      size: "7.6 MB",
      desc: "أذكار بعد الصلاة جاهزة للطباعة بجودة عالية",
    },
    {
      title: "مطوية مختصر قواعد التجويد",
      category: "مطويات",
      file: "./resources/tajwid.pdf",
      size: "4.2 MB",
      desc: "مطوية مختصر قواعد التجويد برواية ورش عن نافع من طريق الأزرق جاهزة للطباعة بجودة عالية.",
    },
    {
      title: "عرض مقاصد تلقي القرآن الكريم وكيفية تحقيقها",
      category: "عروض",
      file: "./resources/summary-01.pdf",
      size: "14 MB",
      desc: "أبرز الفوائد من عرض مقاصد تلقي القرآن الكريم وكيفية تحقيقها.",
    },
  ],

  /* ─────────── 10) معرض الصور ───────────
     ضع الصور في مجلد ./resources/img ثم عدّل المسارات هنا؛
     قبل ذلك تظهر بطاقاتٌ زخرفية أنيقة تلقائيًا (placeholder). */
  gallery: [
	{
      title: "تقديم نادي كولدن مين",
      category: "عروض",
      icon: "trees",
      img: "./resources/img/تقديم النادي.png",
    },
    {
      title: "كتيب أبجدية الصلاة : رحلة الشباب إلى عمق الصلاة",
      category: "محاضرات",
      icon: "mountain",
      img: "./resources/img/أبجدية الصلاة.jpeg",
    },
    {
      title: "مسابقتي التجويد والحفظ في سورتي الرحمن والواقعة",
      category: "مسابقات",
      icon: "mountain",
      img: "./resources/img/حفظ القران الكريم.png",
    },
	{
      title: "محاضرة: إن هذا القرآن أنزل على سبعة أحرف",
      category: "أمسية قرآنية",
      icon: "sparkles",
      img: "./resources/img/محاضرة أمسية قرآنية.png",
    },
    {
      title: "أمسية قرآنية ختامية",
      category: "أمسية قرآنية",
      icon: "sparkles",
      img: "./resources/img/أمسية قرآنية.png",
    },
    {
      title: "محاضرة: الشباب المسلم وإشكالية الهوية",
      category: "محاضرات",
      icon: "presentation",
      img: "./resources/img/الشباب المسلم وإشكالية الهوية.jpeg",
    },
    {
      title: "أهم أسباب الأزمات المالية وعلاجها في الاقتصاد الإسلامي",
      category: "محاضرات",
      icon: "presentation",
      img: "./resources/img/محاضرة-1.png",
    },
    {
      title: "تنظيم مباريات كرة القدم وكرة السلة",
      category: "خرجات",
      icon: "trees",
      img: "./resources/img/kharja_football.png",
    },
    {
      title: "خرجة مع الشباب إلى غابة ابن سينا",
      category: "خرجات",
      icon: "trees",
      img: "./resources/img/karja_ibn_sina.png",
    },
    {
      title: "خرجة إلى بحيرة سد محمد بن عبد الله",
      category: "خرجات",
      icon: "trees",
      img: "./resources/img/kharja_lake.png",
    },
    {
      title: "نزهة لحديقة الحيوانات",
      category: "خرجات",
      icon: "trees",
      img: "./resources/img/حديقة الحيوانات.png",
    },
    {
      title: "خرجة إلى عين القصب : سحر الطبيعة في بنسليمان",
      category: "خرجات",
      icon: "trees",
      img: "./resources/img/عين القصب.png",
    },
    {
      title: "توصيات للاستعداد لشهر رمضان المبارك",
      category: "عروض",
      icon: "trees",
      img: "./resources/img/عرض رمضان.png",
    },
    {
      title: "عرض حول أحكام الصيام",
      category: "عروض",
      icon: "trees",
      img: "./resources/img/أحكام الصيام.png",
    },
    {
      title: "عرض حول مقاصد تلقي القرآن الكريم",
      category: "عروض",
      icon: "trees",
      img: "./resources/img/إعلان-1.png",
    },
    {
      title: "محاضرة : لماذا لا نتوب؟ إلى متى الهروب؟",
      category: "محاضرات",
      icon: "trees",
      img: "./resources/img/محاضرة2.jpeg",
    },
    {
      title: "محاضرة حول الكسب الحلال : أهميته و آثاره",
      category: "محاضرات",
      icon: "trees",
      img: "./resources/img/الكسب الحلال.jpeg",
    },
    {
      title: "بطولة كرة القدم لأعضاء النادي",
      category: "مسابقات",
      icon: "trees",
      img: "./resources/img/دوري.jpeg",
    },
  ],

  /* ─────────── 11) المقاطع المرئية ───────────
     استبدل XXXXXXX بمعرّف كل مقطع (مثال: watch?v=XXXXXXXXXXX) */
  videos: [
    {
      title:
        "محاضرة : لماذا لا نتوب ؟... إلى متى الهروب ؟ || الشيخ موسى الدخيلة",
      channel: "محاضرات النادي",
      url: "https://www.youtube.com/watch?v=olS61EqyMwY",
    },
    {
      title: "محاضرة : الشباب المسلم وإشكالية الهوية || الشيخ موسى الدخيلة",
      channel: "محاضرات النادي",
      url: "https://www.youtube.com/watch?v=LMHyu_k5mjg",
    },
    {
      title:
        "هل الاقتصاد الإسلامي الحل الأمثل لحل الأزمات الإقتصادية في العالم؟ || د. محمد طلال لحلو",
      channel: "محاضرات النادي",
      url: "https://www.youtube.com/watch?v=nHjpRbkTSq4",
    },
    {
      title: "كنتم خير أمة أخرجت للناس || الشيخ إبراهيم بقلال",
      channel: "محاضرات النادي",
      url: "https://www.youtube.com/watch?v=KeKtfhXj27Q",
    },
    {
      title:
        "أهم أسباب الأزمات المالية وعلاجها في الاقتصاد الإسلامي || د. محمد طلال لحلو",
      channel: "محاضرات النادي",
      url: "https://www.youtube.com/watch?v=c_kxDU7InQg",
    },
  ],
};

window.CLUB = CLUB;
