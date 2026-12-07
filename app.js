// ==================== REAL AUTHENTIC MAWAN PHOTOS (USER UPLOADED) ====================
    const IMG = {
      hero: "assets/images/101714.webp",
      tourah_stack: "assets/images/101718.webp",
      tourah_bag: "assets/images/98483.webp",
      cement_blue: "assets/images/101710.webp",
      cement_red: "assets/images/101711.webp",
      saveto: "assets/images/101713.webp",
      cetox_cmb: "assets/images/101698.webp",
      rebar_yard: "assets/images/101715.webp",
      brick_truck_1: "assets/images/98484.webp",
      brick_truck_2: "assets/images/98464.webp",
      red_bricks: "assets/images/101709.webp",
      cement_bricks: "assets/images/101712.webp",
      white_block: "assets/images/101721.webp",
      mawan_hollow: "assets/images/watermarked_img_5307522575603119020.webp",
      mawan_concrete_all: "assets/images/watermarked_img_18372068291501806541.webp",
      mosaic_white: "assets/images/101699.webp",
      mosaic_pink: "assets/images/101700.webp",
      mosaic_grey: "assets/images/101703.webp",
      mosaic_board: "assets/images/101701.webp",
      interlock_colors: "assets/images/101702.webp",
      interlock_hex: "assets/images/101704.webp",
      interlock_walk: "assets/images/101705.webp",
      interlock_bw: "assets/images/101706.webp",
      kerbstones: "assets/images/101708.webp",
      precast_blocks: "assets/images/101707.webp",
      sen_mounds: "assets/images/101716.webp",
      cat_loader: "assets/images/101717.webp",
      site_beit_watan: "assets/images/101720.webp",
      site_building: "assets/images/101719.webp",
      // Compatibility aliases for articles & reels
      cement_dora: "assets/images/101718.webp",
      red_brick_truck: "assets/images/98484.webp",
      red_brick_pallet: "assets/images/watermarked_img_5307522575603119020.webp",
      cement_brick: "assets/images/101712.webp",
      sand_truck: "assets/images/101716.webp",
      sen_dolomite: "assets/images/101716.webp",
      demolition: "assets/images/101717.webp",
      steel_rebar: "assets/images/101715.webp",
      steel_wire: "assets/images/101715.webp",
      paint: "assets/images/watermarked_img_4674536006591641820.webp",
      paint_putty: "assets/images/watermarked_img_2117906019394908420.webp",
      painting_tools: "assets/images/watermarked_img_1177450395895628942.webp",
      scaffolding_img: "assets/images/watermarked_img_2660510666743515110.webp",
      tools_rent: "assets/images/watermarked_img_15105639999229199943.webp",
      waterproofing: "assets/images/101698.webp",
      plumbing: "assets/images/101704.webp",
      electrical: "assets/images/101720.webp",
      gypsum_board: "assets/images/101721.webp",
      gypsum_powder: "assets/images/101713.webp",
      porcelain: "assets/images/101701.webp",
      ceramic_styles: "assets/images/101699.webp",
      scaffolding: "assets/images/101719.webp",
      tools: "assets/images/101717.webp",
      mortar: "assets/images/101713.webp"
    };

    const CATEGORIES = [
      { id: 'cement', name: 'الأسمنت بأنواعه', count: '5 أصناف', img: IMG.tourah_stack, badge: 'طرة وبورتلاندي' },
      { id: 'bricks', name: 'الطوب والبلوك', count: '7 أصناف', img: IMG.brick_truck_1, badge: 'عربيات طوب' },
      { id: 'tiles', name: 'البلاط والموزايكو', count: '4 أصناف', img: IMG.mosaic_board, badge: 'كسر رخام' },
      { id: 'interlock', name: 'الإنترلوك والبردورات', count: '6 أصناف', img: IMG.interlock_colors, badge: 'ممرات وأرصفة' },
      { id: 'chemicals', name: 'كيماويات ولواصق وسافيتو', count: '2 صنف', img: IMG.cetox_cmb, badge: 'CMB وسافيتو' },
      { id: 'steel', name: 'حديد التسليح', count: '1 صنف', img: IMG.rebar_yard, badge: 'أطوال ولفات' },
      { id: 'aggregates', name: 'السن والرمل والزلط', count: '1 صنف', img: IMG.sen_mounds, badge: 'نقلات فورية' },
      { id: 'paint', name: 'الدهانات وحاجات النقاشة', count: '4 أصناف', img: IMG.paint, badge: 'جوتن وGLC وسايبس' },
      { id: 'rentals', name: 'تأجير سقالات ومعدات', count: '3 خدمات', img: IMG.scaffolding_img, badge: 'إيجار يومي وشهري' },
      { id: 'services', name: 'لودرات وتكسير وتوريد مواقع', count: '3 خدمات', img: IMG.cat_loader, badge: 'بيت الوطن والتجمع' }
    ];

    // 29 REAL PRODUCTS — 100% REAL AUTHENTIC PHOTOS UPLOADED BY THE USER!
    const PRODUCTS = [
      { id: 'p1', name: 'أسمنت طرة 42.5N (رصات وكميات جملة)', cat: 'cement', catName: 'الأسمنت', unit: 'طن (20 شيكارة)', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.tourah_stack, specs: 'أسمنت طرة الأصلي رتبة 42.5N للخرسانة المسلحة والأعمدة والأسقف بتوريد فوري من المخزن.' },
      { id: 'p2', name: 'أسمنت طرة بورتلاندي بوزولاني 42.5N (شيكارة / طن)', cat: 'cement', catName: 'الأسمنت', unit: 'طن / شيكارة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.tourah_bag, specs: 'مطابق للمواصفات القياسية المصرية ES 4756-1/2022 لجميع الأعمال الإنشائية.' },
      { id: 'p3', name: 'أسمنت هايدلبرج بورتلاندي ومقاوم للكبريتات (شكاير زرقاء)', cat: 'cement', catName: 'الأسمنت', unit: 'طن (20 شيكارة)', price: 0, oldPrice: null, tag: 'featured', img: IMG.cement_blue, specs: 'مثالي للأساسات والقواعد المعرضة للأملاح والرطوبة مع توفر كميات للمشاريع.' },
      { id: 'p4', name: 'أسمنت تشطيبات ومحارة ومباني (شكاير حمراء)', cat: 'cement', catName: 'الأسمنت', unit: 'طن / شيكارة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.cement_red, specs: 'قابلية تشغيل ممتازة للمحارة والمباني وتقليل الفاقد في الموقع.' },
      { id: 'p5', name: 'توريد وتحميل نقلات الأسمنت بالكلارك للموقع', cat: 'cement', catName: 'الأسمنت', unit: 'نقلة عربية', price: 0, oldPrice: null, tag: 'featured', img: IMG.hero, specs: 'تحميل سريع ومنظم بالكلارك وتوصيل مباشر لأي موقع في التجمع وجاردينيا والطيب.' },
      { id: 'p6', name: 'عربية طوب أحمر طفلي (نقلة كاملة للموقع)', cat: 'bricks', catName: 'الطوب والبلوك', unit: '1000 طوبة / نقلة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.brick_truck_1, specs: 'طوب أحمر طفلي عالي الحرق بتوصيل مباشر بعربيات موان لباب الموقع.' },
      { id: 'p7', name: 'طوب أحمر طفلي مثقب فرز أول (رصات جاهزة)', cat: 'bricks', catName: 'الطوب والبلوك', unit: '1000 طوبة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.red_bricks, specs: 'أبعاد دقيقة وعزل ممتاز للحرارة والصوت ومثالي للمباني السكنية والفلل.' },
      { id: 'p8', name: 'نقلة طوب أحمر سريعة للمواقع والكمبوندات', cat: 'bricks', catName: 'الطوب والبلوك', unit: 'نقلة عربية', price: 0, oldPrice: null, tag: 'featured', img: IMG.brick_truck_2, specs: 'توريد فوري ومضبوط بالعدد لمواقع بيت الوطن والتجمع الأول والخامس.' },
      { id: 'p9', name: 'طوب أسمنتي مصمت (بلتات مشدودة فرز أول)', cat: 'bricks', catName: 'الطوب والبلوك', unit: '1000 طوبة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.cement_bricks, specs: 'طوب أسمنتي مصمت عالي الكثافة والصلابة للأسوار والحمامات والأدوار الأرضية.' },
      { id: 'p10', name: 'طوب أبيض خفيف عازل للحرارة والصوت (بلوك أبيض)', cat: 'bricks', catName: 'الطوب والبلوك', unit: 'متر مكعب / بلوكة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.white_block, specs: 'يخفف الأحمال على السقف الخرساني ويوفر عزلاً حرارياً ممتازاً وسرعة في البناء.' },
      { id: 'p11', name: 'بلوك أسمنتي مفرغ — موان (قوة عالية في البناء)', cat: 'bricks', catName: 'الطوب والبلوك', unit: '1000 بلوكة', price: 0, oldPrice: null, tag: 'featured', img: IMG.mawan_hollow, specs: 'بلوك أسمنتي مفرغ مطابق للمواصفات الهندسية للمشاريع الكبرى والأسوار.' },
      { id: 'p12', name: 'تشكيلة موان الأسمنتية (طوب مصمت، بلوك، إنترلوك، بردورات)', cat: 'bricks', catName: 'الطوب والبلوك', unit: 'توريد مشاريع', price: 0, oldPrice: null, tag: 'sale', img: IMG.mawan_concrete_all, specs: 'كل المنتجات الأسمنتية من مصدر واحد بكميات كبيرة وتوريد منتظم للمقاولين.' },
      { id: 'p13', name: 'سيتوكس يو (CMB Cetox U) — مسحوق لصق السيراميك والقيشاني', cat: 'chemicals', catName: 'كيماويات ولواصق', unit: 'شيكارة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.cetox_cmb, specs: 'لاصق كيماويات البناء الحديث CMB الأصلي لتثبيت السيراميك والقيشاني والموزايكو بقوة فائقة.' },
      { id: 'p14', name: 'سافيتو (Saveto) — مونة ومعجون ومواد تشطيب ونقاشة', cat: 'chemicals', catName: 'كيماويات ولواصق', unit: 'شيكارة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.saveto, specs: 'منتجات سافيتو الأصلية للمعجون والمونة الجاهزة والدهانات التأسيسية والتشطيبات.' },
      { id: 'p15', name: 'حديد تسليح مشرشر (أطوال ولفات جميع المقاسات)', cat: 'steel', catName: 'حديد التسليح', unit: 'طن', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.rebar_yard, specs: 'حديد تسليح معتمد بجميع الأقطار (10، 12، 16 مم) جاهز للتحميل والتوريد الفوري.' },
      { id: 'p16', name: 'سن 1 وسن 2 للخرسانة والردم (كميات ومقاولات)', cat: 'aggregates', catName: 'السن والرمل والزلط', unit: 'متر مكعب / نقلة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.sen_mounds, specs: 'سن دولوميت صلب ونظيف متدرج الحبيبات للخرسانة المسلحة والأسقف والأرضيات.' },
      { id: 'p17', name: 'بلاط موزايكو كسر رخام أبيض ورمادي (فرز أول)', cat: 'tiles', catName: 'البلاط والموزايكو', unit: 'متر مربع', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.mosaic_white, specs: 'بلاط موزايكو عالي التحمل بسمك قياسي مثالي للأسطح والجراجات والسلالم.' },
      { id: 'p18', name: 'بلاط موزايكو كسر رخام وردي وبيج فاخر', cat: 'tiles', catName: 'البلاط والموزايكو', unit: 'متر مربع', price: 0, oldPrice: null, tag: 'featured', img: IMG.mosaic_pink, specs: 'ألوان دافئة ومظهر رخامي متين مقاوم للاحتكاك والعوامل الجوية.' },
      { id: 'p19', name: 'بلاط موزايكو رمادي مرشوش كسر رخام', cat: 'tiles', catName: 'البلاط والموزايكو', unit: 'متر مربع', price: 0, oldPrice: null, tag: 'featured', img: IMG.mosaic_grey, specs: 'تشطيب ناعم ومتانة عالية للمداخل والممرات والمخازن.' },
      { id: 'p20', name: 'كتالوج بلاط موزايكو وبلاط أسطح وممرات (تشكيلة كاملة)', cat: 'tiles', catName: 'البلاط والموزايكو', unit: 'متر مربع', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.mosaic_board, specs: 'أكثر من 20 تصميم ولون من بلاط الأسطح والموزايكو وبلاط الحدائق الجاهز للتوريد.' },
      { id: 'p21', name: 'إنترلوك سداسي ومستطيل بألوان متعددة (أحمر، أسود، رمادي، بيج)', cat: 'interlock', catName: 'الإنترلوك والبردورات', unit: 'متر مربع', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.interlock_colors, specs: 'إنترلوك مضغوط عالي الإجهاد بألوان ثابتة لممرات الفلل والكمبوندات والجراجات.' },
      { id: 'p22', name: 'توريد وتنفيذ إنترلوك سداسي للممرات والحدائق', cat: 'interlock', catName: 'الإنترلوك والبردورات', unit: 'متر مربع', price: 0, oldPrice: null, tag: 'featured', img: IMG.interlock_hex, specs: 'تصميم سداسي أنيق يجمع بين الرمادي والطوبي لممرات الفلل والأحواش.' },
      { id: 'p23', name: 'توريد وتركيب إنترلوك أرصفة أمام المحلات والعمارات', cat: 'interlock', catName: 'الإنترلوك والبردورات', unit: 'متر مربع', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.interlock_walk, specs: 'إنترلوك متداخل أبيض وأسود مع بردورة تحديد جانبية لمظهر حضاري فخم.' },
      { id: 'p24', name: 'إنترلوك أبيض وأسود زجزاج مودرن', cat: 'interlock', catName: 'الإنترلوك والبردورات', unit: 'متر مربع', price: 0, oldPrice: null, tag: 'sale', img: IMG.interlock_bw, specs: 'تحمل فائق لحركة السيارات والمشاة بألوان متباينة عصرية.' },
      { id: 'p25', name: 'بردورات أرصفة وحدائق أسمنتية (كمر وبردورة)', cat: 'interlock', catName: 'الإنترلوك والبردورات', unit: 'قطعة / متر طولي', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.kerbstones, specs: 'بردورات خرسانية مضغوطة لتحديد الأرصفة والحدائق والطرق الداخلية.' },
      { id: 'p26', name: 'بلوكات وقواعد خرسانية جاهزة للمشاريع', cat: 'interlock', catName: 'الإنترلوك والبردورات', unit: 'قطعة / كمية', price: 0, oldPrice: null, tag: 'featured', img: IMG.precast_blocks, specs: 'قواعد وأعمدة خرسانية جاهزة عالية المتانة للأسوار والمشاريع.' },
      { id: 'p27', name: 'لودرات ومعدات كاتربيلر للتكسير والحفر ونقل المخلفات', cat: 'services', catName: 'معدات وتوريد مواقع', unit: 'ساعة / نقلة', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.cat_loader, specs: 'لودرات وحفارات جاهزة لأعمال الحفر والردم والتكسير ورفع المخلفات بسرعة وأمان.' },
      { id: 'p28', name: 'توريد خامات مباني لمواقع بيت الوطن والتجمع الخامس', cat: 'services', catName: 'معدات وتوريد مواقع', unit: 'توريد شامل', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.site_beit_watan, specs: 'توريد منتظم للطوب الأحمر والأسمنتي والأسمنت والرمل لمواقع بيت الوطن والتجمع.' },
      { id: 'p29', name: 'توريد كامل للعمارات والمشاريع السكنية من الأساس للتشطيب', cat: 'services', catName: 'معدات وتوريد مواقع', unit: 'عقد توريد', price: 0, oldPrice: null, tag: 'featured', img: IMG.site_building, specs: 'شريكك المعتمد لتوريد كافة مراحل بناء العمارات والفلل بأسرع جدول زمني.' },
      { id: 'p30', name: 'دهانات جوتن (Jotun) فينوماستيك مط ونصف لامع قابل للغسيل', cat: 'paint', catName: 'الدهانات والنقاشة', unit: 'بستلة / جالون', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.paint, specs: 'أشهر دهانات جوتن الأصلية للغرف والريسبشن بتغطية فائقة وألوان كمبيوتر دقيقة.' },
      { id: 'p31', name: 'دهانات GLC وسايبس (Sipes) داخلي وخارجي + معجون وسيلر', cat: 'paint', catName: 'الدهانات والنقاشة', unit: 'بستلة 15 لتر', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.paint_putty, specs: 'تشكيلة كاملة من دهانات GLC وسايبس ومعجون الأكريليك والسيلر المائي العازل.' },
      { id: 'p32', name: 'مستلزمات النقاشة الكاملة (رولات، فرش، صنفرة، تيب، سكاكين معجون)', cat: 'paint', catName: 'الدهانات والنقاشة', unit: 'طقم نقاشة', price: 0, oldPrice: null, tag: 'featured', img: IMG.painting_tools, specs: 'كل أدوات النقاشة الاحترافية للصنايعية والشقق بتوريد فوري لباب الموقع.' },
      { id: 'p33', name: 'دهانات واجهات خارجية مقاومة للشمس والأمطار والرطوبة', cat: 'paint', catName: 'الدهانات والنقاشة', unit: 'بستلة', price: 0, oldPrice: null, tag: 'sale', img: IMG.paint_putty, specs: 'دهانات أكريليك خارجية مرنة تحافظ على لون الواجهات لسنوات طويلة.' },
      { id: 'p34', name: 'تأجير سقالات معدنية مجلفنة (شباك / كوبلوك) وجاكات رفع', cat: 'rentals', catName: 'تأجير سقالات ومعدات', unit: 'إيجار يومي / شهري', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.scaffolding_img, specs: 'خدمة تأجير وتوصيل وتركيب السقالات المعدنية والجاكات التلسكوبية للواجهات والأسقف.' },
      { id: 'p35', name: 'تأجير معدات بناء وتكسير (هيلتي، صاروخ، هزاز خرسانة، خلاطة)', cat: 'rentals', catName: 'تأجير سقالات ومعدات', unit: 'إيجار يومي', price: 0, oldPrice: null, tag: 'bestseller', img: IMG.tools_rent, specs: 'تأجير أحدث معدات التكسير والصب والتشطيب بصيانة كاملة وتوصيل للموقع.' },
      { id: 'p36', name: 'خدمات التكسير والهدم وتأجير اللودرات ورفع المخلفات', cat: 'rentals', catName: 'تأجير سقالات ومعدات', unit: 'نقلة / يومية', price: 0, oldPrice: null, tag: 'featured', img: IMG.cat_loader, specs: 'تكسير حوائط وأرضيات ورفع الردش بلودرات كاتربيلر وعربيات مجهزة.' }
    ];

    const ARTICLES = [
      { id: 'a1', group: 'تأسيس', title: 'دليل اختيار نوع الأسمنت: متى تستخدم أسمنت طرة أو المقاوم أو الأبيض؟', category: 'الأسمنت والخرسانة', readTime: '3 دقائق', img: IMG.cement_dora, excerpt: 'الفروق الهندسية بين أسمنت طرة 42.5N والأسمنت المقاوم للكبريتات والأبيض السوبر.', content: 'في مرحلة الأساسات والقواعد الملامسة للتربة والمياه الجوفية يُنصح باستخدام الأسمنت المقاوم للكبريتات لحماية الحديد من الصدأ. أما الأعمدة والأسقف فيتفوق فيها أسمنت طرة 42.5N والبورتلاندي العادي بفضل قوة الإجهاد وسرعة التصلب، بينما يُستخدم الأسمنت الأبيض للواجهات وسقية البلاط.' },
      { id: 'a2', group: 'تأسيس', title: 'الطوب الأحمر مقابل الطوب الأسمنتي: أيهما أفضل لمشروعك؟', category: 'المباني والطوب', readTime: '4 دقائق', img: IMG.red_brick_truck, excerpt: 'مقارنة شاملة بين الطوب الأحمر الطفلي والبلوك الأسمنتي المفرغ والمصمت.', content: 'يتميز الطوب الأحمر الطفلي بخفة وزنه وعزله الممتاز للحرارة والصوت ويحتاج المتر المربع نحو 55 طوبة. أما الطوب الأسمنتي المصمت والمفرغ فيتفوق في الأسوار والأدوار الأرضية والحمامات لقدرته العالية على تحمل الأحمال والرطوبة.' },
      { id: 'a3', group: 'تشطيب', title: 'كيف تختار دهانات شقتك؟ الفرق بين البلاستيك المط ونصف اللامع والسيلر', category: 'الدهانات والبويات', readTime: '4 دقائق', img: IMG.paint, excerpt: 'دليل مراحل الدهان الصحيحة من السيلر المائي والمعجون حتى الوجه النهائي.', content: 'تبدأ الدهانات الاحترافية بـ «وش سيلر مائي» لتثبيت المحارة، يليه 3 سكاكين معجون أكريليك ممتاز وصنفرة دقيقة، ثم بطانة ووشين بلاستيك قابل للغسيل. للغرف يُفضل البلاستيك المط الأنيق، وللريسبشن والممرات يُفضل ربع أو نصف لامع لسهولة التنظيف.' },
      { id: 'a4', group: 'تشطيب', title: 'أسرار دهان الواجهات الخارجية لتتحمل شمس وأمطار مصر', category: 'الدهانات والبويات', readTime: '3 دقائق', img: IMG.paint_putty, excerpt: 'كيف تختار دهان واجهات أكريليك مقاوم للأشعة فوق البنفسجية والرطوبة؟', content: 'الواجهات الخارجية تتعرض لتقلبات حرارة شديدة وأتربة، لذلك يجب استخدام دهان أكريليك خارجي مرن مع سيلر مقاوم للأملاح، مما يمنع تقشير الدهان ويحافظ على ثبات اللون لأكثر من 10 سنوات.' },
      { id: 'a5', group: 'تشطيب', title: 'كيف تحمي منزلك من الرطوبة باستخدام كيماويات البناء والعزل المائي؟', category: 'العزل والكيماويات', readTime: '3 دقائق', img: IMG.waterproofing, excerpt: 'خطوات عزل الأسطح والحمامات بالعزل الأكريليك والأسمنتي قبل البلاط.', content: 'قبل تركيب السيراميك يجب تنظيف السطح وعمل رقبة زجاجة بالمونة، ثم دهان وجهين متعامدين من العزل المائي الأكريليك أو الأسمنتي المرن مع اختبار الغمر بالمياه 48 ساعة لضمان حماية تامة ضد النشع.' },
      { id: 'a6', group: 'تجهيز', title: '5 نصائح ذهبية قبل طلب نقلات الرمل والسن والزلط والتكسير', category: 'النقلات والتكسير', readTime: '3 دقائق', img: IMG.sand_truck, excerpt: 'كيف تفرق بين الرمل الحرش النقي والسن 1 و2 وتنظم رفع المخلفات؟', content: 'احرص دائماً على طلب الرمل الحرش الخالي من الطفلة والأملاح لضمان تماسك المونة والخرسانة. وفي تجديد الشقق احجز خدمة التكسير ونقل الردش بالتوازي مع توريد المونة والطوب لتوفير الوقت والتكلفة.' },
      { id: 'a7', group: 'تأسيس', title: 'دليل مقاسات حديد التسليح (10، 12، 16 مم) وكيف تحسب طن الحديد؟', category: 'حديد التسليح', readTime: '4 دقائق', img: IMG.steel_rebar, excerpt: 'استخدامات كل قطر من حديد التسليح وطريقة التأكد من الجودة في الموقع.', content: 'يُستخدم حديد 10 مم للكانات والفرش الخفيف، بينما يُستخدم 12 مم للأسقف والبلاطات، و16 مم للأعمدة والكمرات والقواعد. تأكد دائماً من خلو الحديد من الصدأ العميق ووجود ختم المصنع المعتمد على السيخ.' },
      { id: 'a8', group: 'تجهيز', title: 'كيف تؤسس سباكة منزلك صح؟ دليل مواسير PPR وPVC', category: 'السباكة والمواسير', readTime: '4 دقائق', img: IMG.plumbing, excerpt: 'معايير اختيار مواسير التغذية والصرف واختبار الضغط قبل التقفيل.', content: 'تأسيس السباكة خطوة لا تقبل التهاون؛ استخدم مواسير بولي بروبلين (PPR) معتمدة للتغذية ومواسير PVC سميكة للصرف، واحرص على عمل اختبار ضغط للمياه قبل إغلاق الحوائط بالمونة.' },
      { id: 'a9', group: 'تجهيز', title: 'دليل تأسيس الكهرباء: كيف تختار مقاسات أسلاك السويدي والقواطع؟', category: 'الكهرباء والأسلاك', readTime: '3 دقائق', img: IMG.electrical, excerpt: 'توزيع الأحمال بين الإنارة والبرايز والتكييفات بأمان كامل.', content: 'للإنارة يُستخدم سلك 1.5 أو 2 مم، وللبرايز 3 مم، وللتكييفات والسخانات 4 أو 6 مم نحاس نقي مع قواطع أوتوماتيك مناسبة لكل خط لحماية الأجهزة ومنع السخونة.' },
      { id: 'a10', group: 'تشطيب', title: 'الجبس بورد العادي والأخضر والأحمر: أي نوع تختار لكل غرفة؟', category: 'الجبس والديكور', readTime: '3 دقائق', img: IMG.gypsum_board, excerpt: 'الفرق بين الجبس بورد الأبيض والأخضر المقاوم للرطوبة والأحمر المقاوم للحريق.', content: 'الجبس بورد الأبيض مخصص للغرف والريسبشن، والأخضر مقاوم للرطوبة ومثالي للحمامات والمطابخ، أما الأحمر فمقاوم للحريق ويُستخدم في المطابخ والممرات التجارية.' },
      { id: 'a11', group: 'تشطيب', title: 'البورسلين أم السيراميك؟ مقارنة شاملة قبل شراء بلاط شقتك', category: 'البلاط والسيراميك', readTime: '4 دقائق', img: IMG.porcelain, excerpt: 'متى تختار البورسلين قص الليزر وما هي المادة اللاصقة المناسبة له؟', content: 'البورسلين أعلى صلابة وأقل امتصاصاً للماء ويعطي فخامة رخامية متصلة بفضل قص الليزر، لكنه يحتاج لمادة لاصقة مخصصة للبورسلين وليس المونة العادية فقط لضمان ثباته التام.' },
      { id: 'a12', group: 'تأسيس', title: 'قائمة مراجعة ذكية عند استلام خامات البناء في الموقع', category: 'نصائح المقاولين', readTime: '3 دقائق', img: IMG.tools, excerpt: 'كيف تتأكد من تاريخ إنتاج الأسمنت، عدد الطوب، وجودة التخزين؟', content: 'افحص تاريخ إنتاج شكاير الأسمنت وتأكد من تخزينها على طبالي خشبية بعيداً عن الرطوبة، وتأكد من مطابقة مقاسات الطوب والبلوك والسن عند التفريغ، مع الاحتفاظ بفاتورة التوريد من موان.' },
      { id: 'a13', group: 'تأسيس', title: 'دليل اختيار السقالات المعدنية والشدات الخشبية بأمان كامل', category: 'السقالات والشدات', readTime: '4 دقائق', img: IMG.scaffolding, excerpt: 'الفرق بين سقالات الشباك والكوبلوك ومتى تحتاج الجاكات التلسكوبية؟', content: 'السقالات المعدنية المجلفنة توفر أماناً أعلى وسرعة في الفك والتركيب مقارنة بالشدات التقليدية، خاصة في الواجهات العالية وأعمال المحارة والدهانات، مع ضرورة ضبط الجاكات التلسكوبية على أرضية مستوية.' },
      { id: 'a14', group: 'تشطيب', title: 'كيف تختار سيراميك الباركيه والـ 3D وتحسب نسبة الهالك؟', category: 'السيراميك والبورسلين', readTime: '3 دقائق', img: IMG.ceramic_styles, excerpt: 'نصائح اختيار فرز أول وقص الليزر وتحديد الفواصل الصحيحة بالصلايب.', content: 'احرص دائماً على زيادة 10% هالك عند شراء السيراميك والباركيه لتغطية الغلايق والقص، واستخدم صلايب مقاس 1.5 أو 2 مم مع مادة لاصقة مناسبة للبورسلين لضمان سطح مستوٍ تماماً.' },
      { id: 'a15', group: 'تشطيب', title: 'العزل الحراري بالفوم الأزرق والأبيض: كيف يخفض فاتورة التكييف؟', category: 'العزل والكيماويات', readTime: '3 دقائق', img: IMG.waterproofing, excerpt: 'لماذا يُعد العزل الحراري للسطح استثماراً ضرورياً في صيف مصر؟', content: 'وضع ألواح الفوم الحراري بكثافة عالية فوق طبقة العزل المائي يمنع انتقال حرارة الشمس للسقف الخرساني ويخفض حرارة الشقة في الأدوار العليا بنسبة ملحوظة طوال الصيف.' },
      { id: 'a16', group: 'تجهيز', title: 'ترتيب مراحل تشطيب الشقة الهندسي الصحيح من الطوب حتى المفتاح', category: 'دليل التشطيب', readTime: '5 دقائق', img: IMG.hero, excerpt: 'الخطوات المتسلسلة للسباكة والكهرباء والمحارة والعزل والسيراميك والنقاشة.', content: 'الترتيب الهندسي السليم يبدأ بتأسيس الكهرباء والسباكة، ثم المحارة باستخدام شبك اللياسة والزوايا، ثم عزل الحمامات والمطابخ، يليه الجبس بورد والسيراميك والبورسلين، وأخيراً مراحل السيلر والمعجون ودهانات النقاشة.' },
      { id: 'a17', group: 'تشطيب', title: 'دليل اختيار أدوات النقاشة: أفضل الرولات والفرش والمعجون للوصول لجدار ناعم', category: 'الدهانات والنقاشة', readTime: '3 دقائق', img: IMG.painting_tools, excerpt: 'كيف تفرق بين رولة المايكروفايبر والرولة العادية وأهمية الصنفرة الناعمة؟', content: 'جودة الدهان لا تعتمد على البوية وحدها؛ استخدام رولات مايكروفايبر عالية الكثافة وسكاكين معجون ستانلس مع الصنفرة التدريجية يضمن سطحاً ناعماً كالحرير بدون علامات فرشاة.' },
      { id: 'a18', group: 'تأسيس', title: 'مواصفات الطوب الخفيف والوردي ولماذا يفضله المهندسون للأدوار العليا؟', category: 'الطوب والبلوك', readTime: '3 دقائق', img: IMG.cement_brick, excerpt: 'تقليل الأحمال الميتة على السقف الخرساني مع عزل حراري وصوتي ممتاز.', content: 'الطوب الخفيف والوردي يقلل الوزن على البلاطات الخرسانية بنسبة كبيرة، ويمنح عزلاً ممتازاً للحرارة والصوت في الفلل والشقق الحديثة بالتجمع الخامس وجاردينيا.' },
      { id: 'a19', group: 'تجهيز', title: 'أهمية شبك اللياسة المجلفن وزوايا الفريسبيكو لمنع شروخ المحارة', category: 'الحديد والمحارة', readTime: '3 دقائق', img: IMG.steel_wire, excerpt: 'كيف تحمي التقاء الأعمدة الخرسانية بالطوب من التنميل والشروخ بعد التشطيب؟', content: 'تثبيت شبك لياسة مجلفن عند كل فاصل بين الطوب والأعمدة الخرسانية قبل الطرطشة والمحارة يمنع تماماً ظهور الشروخ الشعرية بعد الدهانات لسنوات طويلة.' },
      { id: 'a20', group: 'تشطيب', title: 'دليل شراء الأدوات الصحية والخلاطات النحاس: كيف تضمن عدم التسريب؟', category: 'السباكة والتشطيب', readTime: '4 دقائق', img: IMG.plumbing, excerpt: 'الفروق بين القلب السيراميك والنحاس ومعايير اختيار خلاطات المطابخ والحمامات.', content: 'اختيار خلاطات بقلب سيراميك أصلي وجسم نحاس مع محابس زاوية معتمدة يوفر عليك تكاليف الصيانة المستقبلية ويضمن تدفق مياه منتظم بدون أي تسريب.' },
      { id: 'a21', group: 'تشطيب', title: 'مقارنة أشهر الدهانات في مصر: جوتن (Jotun) مقابل GLC وسايبس', category: 'الدهانات والنقاشة', readTime: '4 دقائق', img: IMG.paint, excerpt: 'كيف تختار أفضل دهان للغرف والريسبشن من حيث التغطية ومقاومة الغسيل؟', content: 'تتميز دهانات جوتن فينوماستيك بنعومة فائقة وسهولة غسيل البقع، بينما تقدم دهانات GLC وسايبس معادلة ممتازة بين الجودة والسعر الاقتصادي وتغطية واسعة للواجهات والغرف.' },
      { id: 'a22', group: 'تجهيز', title: 'دليل تأجير السقالات المعدنية: كيف تختار الشدة الآمنة لموقعك؟', category: 'تأجير السقالات', readTime: '3 دقائق', img: IMG.scaffolding_img, excerpt: 'الفرق بين سقالة الشباك والكوبلوك ومتى يكون الإيجار أوفر من الشراء؟', content: 'تأجير السقالات المعدنية المجلفنة والجاكات التلسكوبية يوفر عليك تكلفة التخزين والصيانة ويضمن سلامة الصنايعية في أعمال المحارة والدهانات والواجهات.' },
      { id: 'a23', group: 'تجهيز', title: 'أهم معدات البناء والتكسير المتاحة للإيجار اليومي للمقاولين', category: 'تأجير المعدات', readTime: '3 دقائق', img: IMG.tools_rent, excerpt: 'كيف يوفر تأجير الهيلتي والهزاز والخلاطة وقت التنفيذ في الموقع؟', content: 'تأجير معدات مجهزة مثل الهيلتي والهزاز الميكانيكي للخرسانة يرفع جودة الصب ويمنع التعشيش ويسرّع أعمال التكسير والترميم بأقل تكلفة.' },
      { id: 'a24', group: 'تأسيس', title: 'كيف تحسب كمية الدهانات والمعجون والسيلر لشقتك بدقة؟', category: 'الدهانات والنقاشة', readTime: '3 دقائق', img: IMG.paint_putty, excerpt: 'المعادلة الهندسية البسيطة لمعرفة عدد بستلات البلاستيك والمعجون قبل الشراء.', content: 'مساحة الحوائط والأسقف تساوي تقريباً 3 أضعاف مساحة أرضية الشقة؛ وكل بستلة بلاستيك 15 لتر تغطي في المتوسط 60 إلى 70 متراً مربعاً على وشين بعد تأسيس السيلر والمعجون.' }
    ];

    // EXACT Verified Team Phone Numbers (Mahmoud, Shaban, Amr — Fair Round-Robin Distribution)
    const DEFAULT_PHONES = [
      { id: 'ph1', manager: 'محمود', label: 'محمود — جاردينيا والتجمع الأول', number: '01025967695', intl: '201025967695' },
      { id: 'ph2', manager: 'شعبان', label: 'شعبان — التجمع الخامس (nuigtr)', number: '01033679002', intl: '201033679002' },
      { id: 'ph4', manager: 'محمود', label: 'محمود — المبيعات المباشرة', number: '01225909555', intl: '201225909555' },
      { id: 'ph5', manager: 'محمود', label: 'محمود — موان التجمع الخامس', number: '01116111398', intl: '201116111398' }
    ];

    // EXACT Verified Branches, Managers, Phones & Google Maps Links
    const DEFAULT_BRANCHES = [
      {
        id: 'b1',
        name: 'موان جاردينيا والتجمع الأول لأسعار مواد البناء',
        manager: 'محمود',
        address: 'جاردينيا والتجمع الأول — بإدارة / محمود',
        phone: '01025967695',
        rating: 'بإدارة محمود',
        lat: 30.0560,
        lng: 31.4180,
        mapsUrl: 'https://maps.app.goo.gl/uyLQ6aBF6EJDGVJQA?g_st=ac'
      },
      {
        id: 'b2',
        name: 'موان التجمع الخامس',
        manager: 'محمود',
        address: 'التجمع الخامس، القاهرة الجديدة — بإدارة / محمود',
        phone: '01116111398',
        rating: 'بإدارة محمود',
        lat: 30.0105,
        lng: 31.4359,
        mapsUrl: 'https://maps.app.goo.gl/VAjThgiiZDBR5k7A8'
      },
      {
        id: 'b3',
        name: 'موان التجمع الخامس - nuigtr',
        manager: 'شعبان',
        address: 'التجمع الخامس (nuigtr) — بإدارة / شعبان',
        phone: '01033679002',
        rating: 'بإدارة شعبان',
        lat: 30.0158,
        lng: 31.4220,
        mapsUrl: 'https://maps.app.goo.gl/qDJuhs9yTMHVg2Bj6'
      }
    ];

    const DEFAULT_REVIEWS = [
      { id: 'r1', user: 'م. كريم عبد الله', method: 'Google', stars: 5, comment: 'أفضل موان في التجمع الخامس — التزام في المواعيد وأسمنت درة وطوب أحمر فرز أول.', date: 'اليوم' },
      { id: 'r2', user: 'الحاج محمود سالم', method: 'الهاتف', stars: 5, comment: 'طلبت نقلتين رمل وسن وعربية طوب، وصلوا في نفس اليوم والدفع بإنستاباي كان سهل جداً.', date: 'أمس' },
      { id: 'r3', user: 'أ. سارة حسن', method: 'Facebook', stars: 5, comment: 'خدمة التكسير ونقل المخلفات ممتازة وسريعة، وتعامل محترم جداً.', date: 'منذ يومين' },
      { id: 'r4', user: 'م. طارق المنسي', method: 'Google', stars: 4, comment: 'أسعار الجملة ممتازة مقارنة بالسوق وكل خامات التشطيب والدهانات متوفرة.', date: 'منذ 3 أيام' }
    ];

    const state = {
      theme: 'light',
      tab: 'all',
      category: 'all',
      search: '',
      sort: 'default',
      cart: [],
      wishlist: [],
      compare: [],
      calcMode: 'concrete',
      phones: JSON.parse(JSON.stringify(DEFAULT_PHONES)),
      branches: JSON.parse(JSON.stringify(DEFAULT_BRANCHES)),
      activeBranchId: 'b1',
      currentUser: null, // { name, method, isAdmin }
      pendingAction: null, // 'checkout' | 'review'
      selectedStar: 5,
      payMethod: 'instapay',
      reviews: JSON.parse(JSON.stringify(DEFAULT_REVIEWS)),
      analytics: {
        visitors: 1,
        clicks: 0,
        sessionSeconds: 0,
        logins: [],
        orders: []
      }
    };

    let mapInstance = null;
    let mapMarkers = {};
    let trafficChart = null;
    let authChart = null;

    // ==================== SAFE STORAGE ====================
    function loadSaved() {
      try {
        const t = localStorage.getItem('mawan_theme');
        if (t === 'dark' || t === 'light') state.theme = t;
        const savedUser = localStorage.getItem('mawan_current_user_v3');
        if (savedUser) state.currentUser = JSON.parse(savedUser);
        const rev = localStorage.getItem('mawan_reviews_v3');
        if (rev) state.reviews = JSON.parse(rev);
        const ana = localStorage.getItem('mawan_analytics_v3');
        if (ana) {
          const parsed = JSON.parse(ana);
          state.analytics.visitors = (parsed.visitors || 0) + 1;
          state.analytics.clicks = parsed.clicks || 0;
          state.analytics.sessionSeconds = parsed.sessionSeconds || 0;
          if (Array.isArray(parsed.logins)) state.analytics.logins = parsed.logins;
          if (Array.isArray(parsed.orders)) state.analytics.orders = parsed.orders;
        }
        const ph = localStorage.getItem('mawan_phones_v5');
        if (ph) { const p = JSON.parse(ph); if (Array.isArray(p) && p.length) state.phones = p; }
        const br = localStorage.getItem('mawan_branches_v5');
        if (br) { const b = JSON.parse(br); if (Array.isArray(b) && b.length) state.branches = b; }
      } catch (e) {}
    }

    function saveState() {
      try {
        localStorage.setItem('mawan_theme', state.theme);
        if (state.currentUser) localStorage.setItem('mawan_current_user_v3', JSON.stringify(state.currentUser));
        else localStorage.removeItem('mawan_current_user_v3');
        localStorage.setItem('mawan_reviews_v3', JSON.stringify(state.reviews));
        localStorage.setItem('mawan_analytics_v3', JSON.stringify(state.analytics));
        localStorage.setItem('mawan_phones_v5', JSON.stringify(state.phones));
        localStorage.setItem('mawan_branches_v5', JSON.stringify(state.branches));
      } catch (e) {}
    }

    // ==================== HELPERS ====================
    function showToast(msg, type = 'success') {
      const container = document.getElementById('toast-container');
      const el = document.createElement('div');
      const bg = type === 'success' ? 'bg-emerald-600' : type === 'info' ? 'bg-navy-900 dark:bg-brand-500' : 'bg-rose-600';
      el.className = `${bg} text-white px-5 py-3 rounded-2xl shadow-2xl text-sm font-bold flex items-center gap-2 transition-all duration-300 translate-y-[-10px] opacity-0`;
      el.innerHTML = `<span>${msg}</span>`;
      container.appendChild(el);
      requestAnimationFrame(() => el.classList.remove('translate-y-[-10px]', 'opacity-0'));
      setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-[-10px]');
        setTimeout(() => el.remove(), 350);
      }, 2800);
    }

    function fireConfetti() {
      if (typeof confetti === 'function') {
        confetti({ particleCount: 80, spread: 72, origin: { y: 0.65 }, colors: ['#f97316', '#0f1769', '#22c55e', '#fbbf24'] });
      }
    }

    function normalizeIntl(num) {
      const d = String(num).replace(/\D/g, '');
      if (d.startsWith('20')) return d;
      if (d.startsWith('0')) return '2' + d;
      return '20' + d;
    }

    function acquireElDebounce(el, ms = 1800) {
      if (!el) return true;
      const now = Date.now();
      const until = parseInt(el.dataset.lockUntil || '0', 10) || 0;
      if (now < until) return false;
      el.dataset.lockUntil = String(now + ms);
      return true;
    }
    let __mawanActionLockUntil = 0;
    function acquireActionLock(ms = 1800) {
      const now = Date.now();
      if (now < __mawanActionLockUntil) return false;
      __mawanActionLockUntil = now + ms;
      return true;
    }
    function getPausedPartners() {
      try { return JSON.parse(localStorage.getItem('mawan_paused_partners') || '{}'); } catch (e) { return {}; }
    }
    function buildBalancedPartnerWheel() {
      const pool = state.phones.length ? state.phones : DEFAULT_PHONES;
      const paused = getPausedPartners();
      // Group active phones dynamically by partner manager name (works for 2, 3, 4, 5+ partners equally!)
      const groups = {};
      pool.forEach(p => {
        const key = (p.manager || p.label || 'المبيعات').replace(/^أ\/\s*/, '').trim();
        if (paused[key]) return;
        if (!groups[key]) groups[key] = [];
        groups[key].push(p);
      });
      const keys = Object.keys(groups);
      if (!keys.length) return pool; // fallback if all paused
      const maxLen = Math.max(...keys.map(k => groups[k].length));
      const wheel = [];
      for (let r = 0; r < maxLen; r++) {
        keys.forEach(k => {
          const arr = groups[k];
          wheel.push(arr[r % arr.length]);
        });
      }
      return wheel;
    }
    function getNextTeamMember() {
      const wheel = buildBalancedPartnerWheel();
      // Keep ONE assigned partner per visitor session (prevents jumping on rapid taps)
      try {
        const cached = sessionStorage.getItem('mawan_session_partner_slot');
        if (cached !== null && wheel[parseInt(cached, 10)]) {
          return wheel[parseInt(cached, 10)];
        }
      } catch (e) {}
      let slot = 0;
      try {
        const saved = localStorage.getItem('mawan_partner_rr_slot');
        if (saved !== null) {
          slot = parseInt(saved, 10) % wheel.length;
        } else {
          // Brand-new visitor on a new phone: uniformly distribute across محمود / شعبان
          slot = Math.floor(Math.random() * wheel.length);
        }
        localStorage.setItem('mawan_partner_rr_slot', String((slot + 1) % wheel.length));
        sessionStorage.setItem('mawan_session_partner_slot', String(slot));
      } catch (e) {
        slot = Math.floor(Math.random() * wheel.length);
      }
      return wheel[slot];
    }
    function getPrimaryPhoneIntl() {
      const picked = getNextTeamMember();
      return picked.intl || normalizeIntl(picked.number);
    }

    function copyTextSafe(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('تم النسخ بنجاح ✓')).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('تم النسخ بنجاح ✓'); } catch (e) {}
      ta.remove();
    }

    function nowTimeStr() {
      const d = new Date();
      return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }

    // ==================== THEME ====================
    function applyTheme() {
      const html = document.documentElement;
      const label = document.getElementById('theme-label');
      if (state.theme === 'dark') {
        html.classList.add('dark');
        if (label) label.textContent = 'وضع نهاري';
      } else {
        html.classList.remove('dark');
        if (label) label.textContent = 'وضع ليلي';
      }
      saveState();
    }

    // ==================== AUTH & LOGIN GATE ====================
    function updateAuthUI() {
      const navLabel = document.getElementById('nav-user-label');
      const mobAccLbl = document.querySelector('#mob-hub-acc span');
      const adminBtn = document.getElementById('open-admin-btn');
      const banner = document.getElementById('logged-in-banner');
      if (state.currentUser) {
        const firstName = state.currentUser.name.split(' ')[0];
        if (navLabel) navLabel.textContent = firstName + ' ✓';
        if (mobAccLbl) mobAccLbl.textContent = firstName + ' ✓';
        if (banner) banner.classList.remove('hidden');
        const ln = document.getElementById('logged-in-name');
        const lm = document.getElementById('logged-in-method');
        if (ln) ln.textContent = `مرحباً، ${state.currentUser.name}`;
        if (lm) lm.textContent = `مسجّل عبر: ${state.currentUser.method}`;
        if (state.currentUser.isAdmin && adminBtn) {
          adminBtn.classList.remove('hidden');
          adminBtn.classList.add('inline-flex');
        } else if (adminBtn) {
          adminBtn.classList.add('hidden');
          adminBtn.classList.remove('inline-flex');
        }
      } else {
        if (navLabel) navLabel.textContent = 'دخول';
        if (mobAccLbl) mobAccLbl.textContent = 'حسابي';
        if (banner) banner.classList.add('hidden');
        if (adminBtn) {
          adminBtn.classList.add('hidden');
          adminBtn.classList.remove('inline-flex');
        }
      }
    }

    function completeLogin(name, method, isAdmin = false) {
      state.currentUser = { name, method, isAdmin };
      const loginEntry = { name, method: isAdmin ? 'Admin' : method, time: nowTimeStr() };
      state.analytics.logins.unshift(loginEntry);
      if (typeof syncLoginToCloud === 'function') syncLoginToCloud(loginEntry);
      saveState();
      updateAuthUI();
      if (isAdmin && typeof enableOwnerBar === 'function') enableOwnerBar(true);
      closeModal('account-modal');
      showToast(isAdmin ? 'تم تسجيل الدخول كأدمن — أهلاً بك في لوحة الإحصائيات 👑' : `أهلاً بك يا ${name} (عبر ${method}) ✓`);

      if (isAdmin) {
        openAdminDashboard();
        return;
      }
      if (state.pendingAction === 'checkout') {
        state.pendingAction = null;
        openPaymentModal();
      } else if (state.pendingAction === 'review') {
        state.pendingAction = null;
        submitReviewNow();
      }
    }

    // ==================== RENDER PHONES ====================
    function renderPhones() {
      const topBar = document.getElementById('top-phones-bar');
      const contactList = document.getElementById('contact-phones-list');
      const footerPhones = document.getElementById('footer-phones');
      const manageList = document.getElementById('manage-phones-list');
      const primary = state.phones[0] || DEFAULT_PHONES[0];

      document.getElementById('float-wa-link').href = `https://wa.me/${primary.intl}?text=السلام%20عليكم%20ورحمة%20الله%20وبركاته%20%F0%9F%91%8B%0Aأنا%20جاي%20من%20موقع%20موان%20التجمع%20الخامس%20الإلكتروني%20(موان%20لمواد%20البناء).%0Aأريد%20الاستفسار%20عن%20أسعار%20اليوم%20والتوصيل%20للموقع.`;
      document.getElementById('float-tel-link').href = `tel:+${primary.intl}`;

      topBar.innerHTML = state.phones.map(p => `
        <a href="tel:+${p.intl}" class="inline-flex items-center gap-1 hover:text-brand-400 transition-colors font-bold" dir="ltr">${p.number}</a>
      `).join('<span class="opacity-40">|</span>');

      contactList.innerHTML = state.phones.map(p => `
        <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 font-bold">${p.label}</div>
            <a href="tel:+${p.intl}" class="block text-base font-black text-navy-900 dark:text-white hover:text-brand-500 transition-colors" dir="ltr">${p.number}</a>
          </div>
          <div class="flex items-center gap-1.5">
            <a href="tel:+${p.intl}" class="px-3 py-1.5 rounded-xl bg-navy-900 hover:bg-navy-800 dark:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1">
              <i data-lucide="phone" class="w-3.5 h-3.5"></i> اتصال
            </a>
            <a href="https://wa.me/${p.intl}?text=السلام%20عليكم%20ورحمة%20الله%20وبركاته%20%F0%9F%91%8B%0Aأنا%20جاي%20من%20موقع%20موان%20التجمع%20الخامس%20الإلكتروني%20(موان%20لمواد%20البناء).%0Aأريد%20الاستفسار%20عن%20أسعار%20اليوم%20والتوصيل%20للموقع." target="_blank" rel="noopener" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1">
              <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب
            </a>
          </div>
        </div>
      `).join('');

      footerPhones.innerHTML = state.phones.map(p => `
        <a href="tel:+${p.intl}" class="flex items-center gap-2 hover:text-brand-400 transition-colors font-bold">
          <i data-lucide="phone-call" class="w-4 h-4 text-brand-400"></i>
          <span dir="ltr">${p.number}</span>
        </a>
      `).join('');

      manageList.innerHTML = state.phones.map(p => `
        <div class="flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-sm">
          <div><span class="font-bold">${p.label}:</span> <span dir="ltr" class="font-mono">${p.number}</span></div>
          ${state.phones.length > 1 ? `<button type="button" data-del-phone="${p.id}" class="text-rose-500 hover:text-rose-600 font-bold text-xs">حذف</button>` : '<span class="text-xs text-slate-400">أساسي</span>'}
        </div>
      `).join('');

      lucide.createIcons();
    }

    // ==================== RENDER CATEGORIES, PRODUCTS, ARTICLES, REVIEWS ====================
    
    const SEO_AREAS = ['بالتجمع الخامس', 'بالتجمع الأول', 'بجاردينيا', 'بمدينة نصر', 'بمصر الجديدة', 'بالقاهرة الجديدة'];
    function seoAlt(name, idx = 0) {
      const area = SEO_AREAS[Math.abs(idx || 0) % SEO_AREAS.length];
      return `${name} ${area} - موان`;
    }

    function renderCategories() {
      const grid = document.getElementById('categories-grid');
      const catSelect = document.getElementById('category-filter');

      grid.innerHTML = CATEGORIES.map((c, idx) => `
        <button type="button" data-select-cat="${c.id}" style="transition-delay:${idx * 35}ms" class="card-hover reveal reveal-scale group text-right relative rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div class="aspect-[4/3] overflow-hidden relative">
            <img decoding="async" width="400" height="300" src="${c.img}" alt="${seoAlt(c.name, idx || 0)}" class="img-zoom w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent"></div>
            <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-brand-500 text-white text-[10px] font-extrabold shadow">${c.badge}</span>
            <div class="absolute bottom-2.5 right-2.5 left-2.5 text-white">
              <h3 class="text-sm font-black leading-snug">${c.name}</h3>
              <p class="text-[11px] text-slate-200">${c.count}</p>
            </div>
          </div>
        </button>
      `).join('');

      catSelect.innerHTML = '<option value="all">كل الأقسام (36 منتج)</option>' +
        CATEGORIES.filter(c => c.id !== 'all').map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }

    function renderProducts() {
      const grid = document.getElementById('products-grid');
      let list = PRODUCTS.filter(p => {
        if (state.tab !== 'all' && p.tag !== state.tab) return false;
        if (state.category !== 'all' && p.cat !== state.category) return false;
        if (state.search.trim()) {
          const q = state.search.trim().toLowerCase();
          return p.name.toLowerCase().includes(q) || p.catName.toLowerCase().includes(q) || p.specs.toLowerCase().includes(q);
        }
        return true;
      });

      if (state.sort === 'alpha') list.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
      if (state.sort === 'popular') list.sort((a, b) => (b.tag === 'bestseller' ? 1 : 0) - (a.tag === 'bestseller' ? 1 : 0));

      if (!list.length) {
        grid.innerHTML = `
          <div class="col-span-full text-center py-12 bg-slate-50 dark:bg-navy-950 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <p class="text-lg font-bold text-slate-600 dark:text-slate-300">لم نجد منتجات مطابقة لبحثك.</p>
            <button id="reset-filters-btn" type="button" class="mt-3 px-5 py-2.5 rounded-xl bg-brand-500 text-white font-bold text-sm">عرض جميع المنتجات</button>
          </div>`;
        return;
      }

      grid.innerHTML = list.map(p => {
        const isFav = state.wishlist.includes(p.id);
        const isCmp = state.compare.includes(p.id);
        const tagLabel = p.tag === 'bestseller' ? 'الأكثر مبيعاً' : p.tag === 'sale' ? 'عرض خاص' : 'مميز';
        const tagColor = p.tag === 'sale' ? 'bg-rose-500' : p.tag === 'bestseller' ? 'bg-brand-500' : 'bg-navy-900';
        return `
          <article class="card-hover rounded-3xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
            <div class="relative aspect-[4/3] overflow-hidden cursor-pointer" data-quick-view="${p.id}">
              <img decoding="async" width="400" height="300" src="${p.img}" alt="${seoAlt(p.name, p.id ? String(p.id).length : 0)}" class="img-zoom w-full h-full object-cover" />
              <span class="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-lg bg-navy-900/85 backdrop-blur text-white text-[10px] font-black tracking-wide border border-brand-400/60 shadow">موان التجمع الخامس</span>
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full ${tagColor} text-white text-[11px] font-extrabold shadow">${tagLabel}</span>
              <div class="absolute top-3 left-3 flex flex-col gap-1.5">
                <button type="button" data-toggle-wish="${p.id}" aria-label="المفضلة" class="w-9 h-9 rounded-full bg-white/90 dark:bg-slate-900/90 flex items-center justify-center shadow ${isFav ? 'text-rose-500' : 'text-slate-600 dark:text-slate-300'} hover:scale-110 transition-transform">
                  <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'fill-current' : ''}"></i>
                </button>
                <button type="button" data-toggle-cmp="${p.id}" aria-label="مقارنة" class="w-9 h-9 rounded-full bg-white/90 dark:bg-slate-900/90 flex items-center justify-center shadow ${isCmp ? 'text-brand-500 ring-2 ring-brand-500' : 'text-slate-600 dark:text-slate-300'} hover:scale-110 transition-transform">
                  <i data-lucide="git-compare" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div class="text-xs font-bold text-brand-600 dark:text-brand-400">${p.catName} • ${p.unit}</div>
                <div class="flex items-start justify-between gap-1 mt-1">
                  <h3 data-quick-view="${p.id}" class="text-sm sm:text-base font-black text-navy-900 dark:text-white leading-snug cursor-pointer hover:text-brand-500">${p.name}</h3>
                  <button type="button" data-wy-prod="${p.id}" data-wy-field="name" title="تعديل الاسم" class="wysiwyg-only shrink-0 px-1.5 py-0.5 rounded bg-brand-500 text-white text-[10px] font-bold">✏️</button>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">${p.specs}</p>
              </div>
              <div class="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                <span class="font-extrabold text-brand-600 dark:text-brand-400">مقال هندسي مختصر:</span> ${p.specs}
              </div>
              <div class="pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[11px] font-extrabold">✓ متوفر — اطلب تسعيرة اليوم</span>
                  <div class="flex gap-1">
                    <button type="button" data-wy-prod="${p.id}" data-wy-field="img" title="تغيير الصورة" class="wysiwyg-only px-1.5 py-0.5 rounded bg-navy-900 text-white text-[10px] font-bold">🖼️ صورة</button>
                    <button type="button" data-wy-del-prod="${p.id}" title="حذف المنتج" class="wysiwyg-only px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">🗑️</button>
                  </div>
                </div>
                <div class="flex gap-2">
                  <button type="button" data-add-cart="${p.id}" class="btn-shine flex-1 py-2.5 px-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-xs inline-flex items-center justify-center gap-1.5">
                    <i data-lucide="shopping-cart" class="w-4 h-4"></i> أضف للتسعيرة
                  </button>
                  <button type="button" data-quick-view="${p.id}" class="px-3 py-2.5 rounded-xl bg-slate-200/70 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold">اقرأ المقال</button>
                </div>
              </div>
            </div>
          </article>`;
      }).join('');
      lucide.createIcons();
    }

    function renderArticles(group = 'all') {
      const allBtn = document.querySelector('.art-filter-btn[data-art-cat="all"]');
      if (allBtn) allBtn.textContent = `كل المقالات (${ARTICLES.length})`;
      const filtered = group === 'all' ? ARTICLES : ARTICLES.filter(a => a.group === group);
      document.getElementById('articles-grid').innerHTML = filtered.map(a => `
        <article class="card-hover rounded-3xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
          <div class="aspect-[4/3] overflow-hidden relative">
            <img decoding="async" width="400" height="250" data-wy-art-img="${a.id}" src="${a.img}" alt="${seoAlt(a.title, a.id ? String(a.id).length : 0)}" class="img-zoom w-full h-full object-cover" />
            <button type="button" data-wy-art-img="${a.id}" class="wysiwyg-only absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-brand-500 text-white text-[10px] font-black shadow">🖼️ تغيير الصورة</button>
            <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-navy-900/90 text-white text-[11px] font-bold">${a.category}</span>
          </div>
          <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div>
              <div class="text-[11px] text-brand-500 font-bold">وقت القراءة: ${a.readTime}</div>
              <h3 class="font-black text-sm sm:text-base text-navy-900 dark:text-white mt-1 leading-snug">${a.title}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-3">${a.excerpt}</p>
            </div>
            <div class="flex gap-1.5">
              <button type="button" data-read-article="${a.id}" class="flex-1 py-2.5 rounded-xl bg-navy-900 hover:bg-brand-500 dark:bg-slate-800 dark:hover:bg-brand-500 text-white font-bold text-xs transition-colors">اقرأ المقال كاملاً</button>
              <button type="button" data-wy-art="${a.id}" data-wy-field="title" class="wysiwyg-only px-2.5 py-2 rounded-xl bg-brand-500 text-white text-xs font-bold">✏️</button>
              <button type="button" data-wy-art="${a.id}" data-wy-field="content" class="wysiwyg-only px-2.5 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold">نص</button>
            </div>
          </div>
        </article>
      `).join('');
    }

    function renderReviews() {
      const avg = state.reviews.length ? (state.reviews.reduce((s, r) => s + r.stars, 0) / state.reviews.length).toFixed(1) : '5.0';
      document.getElementById('avg-rating-num').textContent = avg;
      document.getElementById('total-reviews-label').textContent = `بناءً على ${state.reviews.length} تقييم موثق`;

      document.getElementById('reviews-list').innerHTML = state.reviews.map(r => `
        <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div class="flex items-center justify-between">
            <div>
              <div class="font-black text-sm text-navy-900 dark:text-white">${r.user}</div>
              <div class="text-[11px] text-slate-400">موثق عبر ${r.method} • ${r.date}</div>
            </div>
            <div class="text-amber-400 text-sm">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${r.comment}</p>
        </div>
      `).join('');
    }

    function submitReviewNow() {
      const comment = document.getElementById('rev-comment').value.trim();
      if (!comment) return;
      state.reviews.unshift({
        id: 'r_' + Date.now(),
        user: state.currentUser.name,
        method: state.currentUser.method,
        stars: state.selectedStar,
        comment,
        date: 'الآن'
      });
      saveState();
      renderReviews();
      document.getElementById('rev-comment').value = '';
      fireConfetti();
      showToast('شكراً لتقييمك! تم نشر رأيك وحفظه بنجاح ⭐');
    }

    // ==================== CART, PAYMENT, WISHLIST, COMPARE ====================
    function getCartTotal() {
      return state.cart.reduce((s, i) => {
        const p = PRODUCTS.find(x => x.id === i.id);
        return s + (p ? p.price * i.qty : 0);
      }, 0);
    }

    function updateBadges() {
      const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
      document.getElementById('cart-badge').textContent = totalQty;
      document.getElementById('mob-cart-badge').textContent = totalQty;
      document.getElementById('wishlist-badge').textContent = state.wishlist.length;
      document.getElementById('compare-count').textContent = state.compare.length;
    }

    function renderCart() {
      const wrap = document.getElementById('cart-items');
      const totalEl = document.getElementById('cart-total');
      if (!state.cart.length) {
        wrap.innerHTML = `<div class="text-center py-12 text-slate-400 font-bold">السلة فارغة — أضف احتياجاتك من المتجر.</div>`;
        totalEl.textContent = '0 صنف';
        return;
      }
      wrap.innerHTML = state.cart.map(item => {
        const p = PRODUCTS.find(x => x.id === item.id);
        if (!p) return '';
        return `
          <div class="flex gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800">
            <img decoding="async" width="400" height="300" src="${p.img}" alt="${seoAlt(p.name, p.id ? String(p.id).length : 0)}" class="w-16 h-16 rounded-xl object-cover shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="font-bold text-sm truncate">${p.name}</div>
              <div class="text-xs text-brand-500 font-bold mt-0.5">الوحدة: ${p.unit} • تسعيرة يومية</div>
              <div class="flex items-center gap-2 mt-2">
                <button type="button" data-cart-dec="${p.id}" class="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-800 font-black">-</button>
                <span class="text-sm font-black w-6 text-center">${item.qty}</span>
                <button type="button" data-cart-inc="${p.id}" class="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-800 font-black">+</button>
                <button type="button" data-cart-del="${p.id}" class="mr-auto text-xs text-rose-500 font-bold">حذف</button>
              </div>
            </div>
          </div>`;
      }).join('');
      totalEl.textContent = `${state.cart.reduce((a,b)=>a+b.qty,0)} صنف للطلب`;
    }

    function openPaymentModal() {
      if (!state.cart.length) { showToast('السلة فارغة! أضف منتجات أولاً', 'error'); return; }
      if (!state.currentUser) {
        state.pendingAction = 'checkout';
        closeModal('cart-drawer');
        openModal('account-modal');
        showToast('يرجى تسجيل الدخول بجوجل أو فيسبوك أو رقم الهاتف لإتمام الشراء', 'info');
        return;
      }
      document.getElementById('pay-summary-total').textContent = `${state.cart.reduce((a,b)=>a+b.qty,0)} صنف — يُؤكد السعر هاتفياً`;
      closeModal('cart-drawer');
      openModal('payment-modal');
    }

    function renderWishlist() {
      const wrap = document.getElementById('wishlist-items');
      if (!state.wishlist.length) {
        wrap.innerHTML = `<div class="text-center py-12 text-slate-400 font-bold">المفضلة فارغة حالياً.</div>`;
        return;
      }
      wrap.innerHTML = state.wishlist.map(id => {
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return '';
        return `
          <div class="flex gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 items-center">
            <img decoding="async" width="400" height="300" src="${p.img}" alt="${seoAlt(p.name, p.id ? String(p.id).length : 0)}" class="w-16 h-16 rounded-xl object-cover shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="font-bold text-sm truncate">${p.name}</div>
              <div class="text-xs text-emerald-600 dark:text-emerald-400 font-bold">متوفر للتوريد الفوري</div>
            </div>
            <button type="button" data-add-cart="${p.id}" class="px-3 py-2 rounded-xl bg-brand-500 text-white text-xs font-bold">للسلة</button>
          </div>`;
      }).join('');
    }

    function renderCompare() {
      const body = document.getElementById('compare-body');
      if (!state.compare.length) {
        body.innerHTML = `<p class="text-center py-8 text-slate-500 font-bold">اختر منتجين أو ثلاثة من المتجر للمقارنة بينهما هنا.</p>`;
        return;
      }
      const items = state.compare.map(id => PRODUCTS.find(x => x.id === id)).filter(Boolean);
      body.innerHTML = `
        <div class="grid sm:grid-cols-${Math.min(items.length, 3)} gap-4">
          ${items.map(p => `
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <img decoding="async" width="400" height="300" src="${p.img}" alt="${seoAlt(p.name, p.id ? String(p.id).length : 0)}" class="w-full h-32 object-cover rounded-xl" />
              <div class="font-black text-sm">${p.name}</div>
              <div class="text-xs text-slate-500">${p.catName} • ${p.unit}</div>
              <div class="text-xs font-extrabold text-brand-500">تسعيرة فورية حسب الكمية</div>
              <p class="text-xs text-slate-600 dark:text-slate-300">${p.specs}</p>
              <button type="button" data-add-cart="${p.id}" class="w-full py-2 rounded-xl bg-brand-500 text-white font-bold text-xs">أضف للسلة</button>
            </div>`).join('')}
        </div>`;
    }

    // ==================== ADMIN DASHBOARD & GOOGLE EXPORT ====================
    function openAdminDashboard() {
      document.getElementById('kpi-visitors').textContent = state.analytics.visitors;
      document.getElementById('kpi-views').textContent = state.analytics.clicks;
      document.getElementById('kpi-logins').textContent = state.analytics.logins.length;
      document.getElementById('kpi-reviews').textContent = state.reviews.length;
      document.getElementById('kpi-orders').textContent = state.analytics.orders.length;
      updateSessionTimerUI();

      const regAccs = (() => { try { return Object.values(JSON.parse(localStorage.getItem('mawan_registered_accounts_v1') || '{}')); } catch (e) { return []; } })();
      const loginRows = state.analytics.logins.map(l => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800">
          <span class="font-bold">${l.name}</span>
          <span class="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold text-[11px]">${l.method}</span>
          <span class="text-slate-400 text-[11px]" dir="ltr">${l.time}</span>
        </div>
      `).join('');
      const accRows = regAccs.length ? `<div class="pt-2 mt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-black text-emerald-600 dark:text-emerald-400">الحسابات المسجّلة (${regAccs.length}):</div>` + regAccs.map(a => `
        <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px]">
          <span class="font-bold">${a.fullName || a.email}</span>
          <span class="text-slate-500 dark:text-slate-300" dir="ltr">${a.email}</span>
        </div>
      `).join('') : '';
      document.getElementById('admin-logins-table').innerHTML = (loginRows || '<div class="text-center text-slate-400 py-3">لا توجد عمليات دخول مسجّلة بعد</div>') + accRows;

      document.getElementById('admin-orders-table').innerHTML = state.analytics.orders.map(o => `
        <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-1">
          <div class="flex items-center justify-between font-bold">
            <span>${o.customer}</span>
            <span class="text-emerald-600 dark:text-emerald-400">${o.total.toLocaleString('ar-EG')} ج.م (${o.payment})</span>
          </div>
          <div class="text-slate-500">${o.items} • ${o.time}</div>
        </div>
      `).join('');

      openModal('admin-modal');
      renderAdminCharts();
    }

    function renderAdminCharts() {
      if (typeof Chart === 'undefined') return;
      const ctx1 = document.getElementById('admin-traffic-chart');
      const ctx2 = document.getElementById('admin-auth-chart');
      if (trafficChart) trafficChart.destroy();
      if (authChart) authChart.destroy();

      trafficChart = new Chart(ctx1, {
        type: 'line',
        data: {
          labels: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'اليوم'],
          datasets: [
            { label: 'الزوار', data: [0, 0, 0, 0, 0, 0, state.analytics.visitors], borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.15)', fill: true, tension: 0.35 },
            { label: 'الطلبات', data: [0, 0, 0, 0, 0, 0, state.analytics.orders.length], borderColor: '#0f1769', backgroundColor: 'rgba(15,23,105,0.12)', fill: true, tension: 0.35 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });

      const gCount = state.analytics.logins.filter(x => x.method === 'Google').length;
      const fCount = state.analytics.logins.filter(x => x.method === 'Facebook').length;
      const pCount = state.analytics.logins.filter(x => x.method === 'الهاتف').length;
      authChart = new Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: ['Google', 'Facebook', 'رقم الهاتف'],
          datasets: [{ data: [gCount || 1, fCount || 1, pCount || 1], backgroundColor: ['#ef4444', '#1877F2', '#10b981'] }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }

    function buildGoogleCSV() {
      const rows = [['النوع', 'الاسم', 'الطريقة / الدفع', 'التفاصيل', 'الوقت']];
      state.analytics.logins.forEach(l => rows.push(['تسجيل دخول', l.name, l.method, 'دخول للموقع', l.time]));
      state.analytics.orders.forEach(o => rows.push(['طلب شراء', o.customer, o.payment, `${o.items} (${o.total} ج.م)`, o.time]));
      state.reviews.forEach(r => rows.push(['تقييم عميل', r.user, `${r.stars} نجوم`, r.comment, r.date]));
      return '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    }

    function updateSessionTimerUI() {
      const m = String(Math.floor(state.analytics.sessionSeconds / 60)).padStart(2, '0');
      const s = String(state.analytics.sessionSeconds % 60).padStart(2, '0');
      const el = document.getElementById('kpi-minutes');
      if (el) el.textContent = `${m}:${s}`;
    }

    // ==================== CALCULATOR & MAP ====================
    function updateCalcGradeOptions() {
      const sel = document.getElementById('calc-grade');
      const lbl = document.getElementById('calc-input-label');
      if (!sel) return;
      const mode = state.calcMode;
      const map = {
        concrete: {
          lbl: 'حجم الخرسانة المطلوب (متر مكعب م³)',
          opts: [
            ['standard', 'خرسانة مسلحة قياسية (350 كجم/م³ — 7 شكاير)'],
            ['heavy', 'خرسانة عالية المقاومة (400 كجم/م³ — 8 شكاير)'],
            ['plain', 'خرسانة عادية (250 كجم/م³ — 5 شكاير)']
          ]
        },
        bricks: {
          lbl: 'مساحة الحوائط المطلوب بناؤها (متر مربع م²)',
          opts: [
            ['half', 'حائط نصف طوبة 12 سم (طوب أحمر طفلي — 55 طوبة/م²)'],
            ['full', 'حائط طوبة كاملة 25 سم (طوب أحمر — 110 طوبة/م²)'],
            ['block', 'بلوك أبيض خفيف 60×20 سم (8.5 بلوكة/م²)']
          ]
        },
        plaster: {
          lbl: 'مساحة الحوائط والأسقف للمحارة (متر مربع م²)',
          opts: [
            ['int', 'محارة داخلية سمك 2 سم + طرطشة'],
            ['ext', 'محارة واجهات خارجية سمك 3 سم + طرطشة']
          ]
        },
        tiles: {
          lbl: 'مساحة الأرضيات أو الحوائط (متر مربع م²)',
          opts: [
            ['ceramic', 'سيراميك / بلاط عادي (لاصق أو مونة + 10% هالك)'],
            ['porcelain', 'بورسلين مقاس كبير (لاصق سيتوكس مرن + 12% هالك)']
          ]
        },
        paint: {
          lbl: 'مساحة الشقة الأرضية (متر مربع م²)',
          opts: [
            ['new', 'تأسيس كامل على المحارة (سيلر + 3 معجون + وشين بلاستيك)'],
            ['repaint', 'تجديد دهان فقط (وشين بلاستيك جوتن / GLC)']
          ]
        }
      };
      const cfg = map[mode] || map.concrete;
      if (lbl) lbl.textContent = cfg.lbl;
      if (sel.dataset.mode !== mode) {
        sel.dataset.mode = mode;
        sel.innerHTML = cfg.opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
      }
    }

    function renderCalculator() {
      updateCalcGradeOptions();
      const val = Math.max(1, parseFloat(document.getElementById('calc-value').value) || 1);
      const grade = document.getElementById('calc-grade').value;
      const resultsEl = document.getElementById('calc-results');
      let cards = [];
      let summaryLines = [];
      if (state.calcMode === 'concrete') {
        const bagsPerM3 = grade === 'heavy' ? 8 : grade === 'plain' ? 5 : 7;
        const bags = Math.ceil(val * bagsPerM3 * 1.05);
        const sand = (val * 0.42).toFixed(1);
        const grit = (val * 0.84).toFixed(1);
        const steel = grade === 'plain' ? 0 : Math.ceil(val * (grade === 'heavy' ? 110 : 90));
        cards = [
          { label: 'أسمنت طرة / بورتلاندي', value: `${bags} شيكارة`, sub: `${(bags / 20).toFixed(2)} طن (شامل 5% هالك)` },
          { label: 'رمل حرش + سن خرساني', value: `${sand} م³ رمل | ${grit} م³ سن`, sub: 'نسبة خلط هندسية 1:2' },
          { label: steel ? 'حديد تسليح تقديري' : 'مياه خلط نظيفة', value: steel ? `${steel.toLocaleString('ar-EG')} كجم` : `${Math.ceil(val * 175)} لتر`, sub: steel ? `(${(steel/1000).toFixed(2)} طن تقريباً)` : 'خرسانة عادية بدون حديد' }
        ];
        summaryLines = [`• النوع: خرسانة (${val} م³)`, `• أسمنت: ${bags} شيكارة (${(bags/20).toFixed(2)} طن)`, `• رمل حرش: ${sand} م³ | سن: ${grit} م³`, steel ? `• حديد تقديري: ${steel} كجم` : ''];
      } else if (state.calcMode === 'bricks') {
        if (grade === 'block') {
          const blocks = Math.ceil(val * 8.5 * 1.05);
          const adhesive = Math.ceil(val / 4.5);
          cards = [
            { label: 'بلوك أبيض خفيف 60×20', value: `${blocks.toLocaleString('ar-EG')} بلوكة`, sub: 'شامل 5% هالك' },
            { label: 'لاصق بلوك أبيض', value: `${adhesive} شيكارة`, sub: 'تغطية ~4.5 م²/شيكارة' },
            { label: 'أسمنت أعتاب وجلسات', value: `${Math.max(2, Math.ceil(val * 0.08))} شيكارة`, sub: 'لتثبيت الأعتاب' }
          ];
          summaryLines = [`• النوع: بلوك أبيض (${val} م²)`, `• الكمية: ${blocks} بلوكة`, `• لاصق بلوك: ${adhesive} شيكارة`];
        } else {
          const perM2 = grade === 'full' ? 110 : 55;
          const bricks = Math.ceil(val * perM2 * 1.07);
          const bags = Math.ceil(val * (grade === 'full' ? 0.5 : 0.25));
          const sand = (val * (grade === 'full' ? 0.07 : 0.035)).toFixed(2);
          cards = [
            { label: 'طوب أحمر طفلي / أسمنتي', value: `${bricks.toLocaleString('ar-EG')} طوبة`, sub: 'شامل 7% هالك قياسي' },
            { label: 'أسمنت للمونة', value: `${bags} شيكارة`, sub: 'مونة مباني متماسكة' },
            { label: 'رمل ناعم للمونة', value: `${sand} م³`, sub: 'رمل خالي من الأملاح' }
          ];
          summaryLines = [`• النوع: مباني طوب (${val} م²)`, `• طوب: ${bricks.toLocaleString('ar-EG')} طوبة`, `• أسمنت: ${bags} شيكارة | رمل: ${sand} م³`];
        }
      } else if (state.calcMode === 'plaster') {
        const thickFactor = grade === 'ext' ? 1.45 : 1.0;
        const bags = Math.ceil(val * 0.22 * thickFactor);
        const sand = (val * 0.03 * thickFactor).toFixed(2);
        const tartasha = Math.ceil(val * 0.07);
        cards = [
          { label: 'أسمنت بطانة + طرطشة', value: `${bags + tartasha} شيكارة`, sub: `(${tartasha} طرطشة + ${bags} بطانة)` },
          { label: 'رمل محارة ناعم', value: `${sand} م³`, sub: 'مهزوز وخالي من الطفلة' },
          { label: 'جبس بؤج وأوتار', value: `${Math.max(1, Math.ceil(val / 45))} شيكارة`, sub: 'لضبط الاستواء' }
        ];
        summaryLines = [`• النوع: محارة وبياض (${val} م²)`, `• أسمنت إجمالي: ${bags + tartasha} شيكارة`, `• رمل محارة: ${sand} م³`];
      } else if (state.calcMode === 'tiles') {
        const waste = grade === 'porcelain' ? 1.12 : 1.10;
        const area = (val * waste).toFixed(1);
        const glue = Math.ceil(val / (grade === 'porcelain' ? 3.5 : 4.5));
        const grout = Math.ceil(val * 0.45);
        cards = [
          { label: grade === 'porcelain' ? 'بورسلين / جرانيت' : 'سيراميك / بلاط', value: `${area} م²`, sub: `شامل ${grade === 'porcelain' ? '12%' : '10%'} هالك` },
          { label: 'لاصق سيتوكس (CMB)', value: `${glue} شيكارة`, sub: 'ثبات فائق ومنع تطبيل' },
          { label: 'أسمنت أبيض / سقية', value: `${grout} كجم`, sub: 'تقفيل الفواصل' }
        ];
        summaryLines = [`• النوع: بلاط وسيراميك (${val} م²)`, `• المساحة شاملة الهالك: ${area} م²`, `• لاصق سيتوكس: ${glue} شيكارة`];
      } else {
        const walls = val * 3.1;
        const plastic = Math.ceil((walls / 65) * 1.1);
        const putty = grade === 'repaint' ? Math.max(1, Math.ceil(walls / 180)) : Math.ceil((walls / 35) * 1.1);
        const sealer = grade === 'repaint' ? 0 : Math.ceil((walls / 125) * 1.1);
        cards = [
          { label: 'بلاستيك جوتن / GLC (9 لتر)', value: `${plastic} بستلة`, sub: 'وشين + 10% أمان' },
          { label: 'معجون أكريليك ممتاز', value: `${putty} بستلة`, sub: grade === 'repaint' ? 'لقط وترميم' : 'تأسيس 3 سكاكين' },
          { label: 'سيلر مائي عازل', value: sealer ? `${sealer} بستلة` : 'غير مطلوب', sub: sealer ? 'تثبيت المحارة' : 'إعادة دهان فقط' }
        ];
        summaryLines = [`• النوع: دهانات شقة (${val} م² أرضي ≈ ${Math.round(walls)} م² حوائط)`, `• بلاستيك: ${plastic} بستلة`, `• معجون: ${putty} بستلة`, sealer ? `• سيلر مائي: ${sealer} بستلة` : ''];
      }
      window.__lastCalcSummary = summaryLines.filter(Boolean).join('\n');
      resultsEl.innerHTML = cards.map(c => `
        <div class="p-4 rounded-xl bg-navy-950/60 border border-white/15">
          <div class="text-xs text-slate-300 font-bold">${c.label}</div>
          <div class="text-lg sm:text-xl font-black text-brand-400 mt-1">${c.value}</div>
          <div class="text-[11px] text-slate-400 mt-0.5">${c.sub}</div>
        </div>`).join('');
    }
    function initMap() {
      if (typeof L === 'undefined') return;
      mapInstance = L.map('mawan-map', { scrollWheelZoom: false }).setView([30.03, 31.40], 12);
      L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
        attribution: 'Tiles &copy; Esri &mdash; World Street Map'
      }).addTo(mapInstance);
      renderBranchesAndMarkers();
    }

    function renderBranchesAndMarkers() {
      const listEl = document.getElementById('branches-list');
      const quoteSelect = document.getElementById('qf-branch');
      listEl.innerHTML = state.branches.map(b => {
        const active = b.id === state.activeBranchId;
        const phoneIntl = normalizeIntl(b.phone || state.phones[0].number);
        return `
          <div data-branch-card="${b.id}" class="cursor-pointer p-4 rounded-2xl border-2 transition-all ${active ? 'border-brand-500 bg-brand-500/5 dark:bg-brand-500/10 shadow-md' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-950 hover:border-brand-500/50'}">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="font-black text-base text-navy-900 dark:text-white flex items-center gap-1.5">
                  <i data-lucide="map-pin" class="w-4 h-4 text-brand-500 shrink-0"></i>${b.name}
                </h3>
                <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${b.address}</p>
              </div>
              <span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[11px] font-bold shrink-0">${b.rating}</span>
            </div>
            <div class="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-800">
              <a href="${b.mapsUrl}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-xl bg-navy-900 hover:bg-navy-800 dark:bg-brand-500 text-white text-xs font-bold inline-flex items-center gap-1">
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i> خرائط جوجل
              </a>
              <a href="tel:+${phoneIntl}" class="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold inline-flex items-center gap-1">
                <i data-lucide="phone" class="w-3.5 h-3.5"></i> ${b.phone}
              </a>
              <a href="https://wa.me/${phoneIntl}?text=السلام%20عليكم%20ورحمة%20الله%20وبركاته%20%F0%9F%91%8B%0Aأنا%20جاي%20من%20موقع%20موان%20التجمع%20الخامس%20الإلكتروني%20(موان%20لمواد%20البناء).%0Aأريد%20الاستفسار%20عن%20أسعار%20اليوم%20والتوصيل%20للموقع." target="_blank" rel="noopener" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1">
                <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> واتساب
              </a>
            </div>
          </div>`;
      }).join('');

      quoteSelect.innerHTML = state.branches.map(b => `<option value="${b.name}">${b.name}</option>`).join('');

      if (mapInstance) {
        Object.values(mapMarkers).forEach(m => mapInstance.removeLayer(m));
        mapMarkers = {};
        const bounds = [];
        state.branches.forEach(b => {
          const icon = L.divIcon({
            className: 'custom-mawan-pin',
            html: '<div class="mawan-pin-wrapper"><div class="mawan-pin-pulse"></div><div class="mawan-pin-core"></div></div>',
            iconSize: [36, 36], iconAnchor: [18, 18]
          });
          const marker = L.marker([b.lat, b.lng], { icon }).addTo(mapInstance);
          marker.bindPopup(`
            <div style="direction:rtl; text-align:right; font-family:Cairo,sans-serif; min-width:180px;">
              <div style="font-weight:900; color:#0f1769; font-size:14px;">${b.name}</div>
              <div style="font-size:12px; color:#475569; margin:4px 0;">${b.address}</div>
              <a href="${b.mapsUrl}" target="_blank" rel="noopener" style="display:inline-block; margin-top:6px; padding:5px 10px; background:#f97316; color:#fff; border-radius:8px; font-weight:700; font-size:12px; text-decoration:none;">افتح الاتجاهات في Google Maps</a>
            </div>`);
          mapMarkers[b.id] = marker;
          bounds.push([b.lat, b.lng]);
        });
        if (bounds.length) mapInstance.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
      }

      // Update Active Map Direct Open Bar
      const activeB = state.branches.find(x => x.id === state.activeBranchId) || state.branches[0];
      if (activeB) {
        const titleEl = document.getElementById('active-map-title');
        const linkEl = document.getElementById('open-active-map-direct');
        if (titleEl) titleEl.textContent = `${activeB.name} — ${activeB.address}`;
        if (linkEl) linkEl.href = activeB.mapsUrl;
      }
      lucide.createIcons();
    }

    // ==================== MODALS & ANIMATIONS ====================
    const __openModalStack = [];
    let __closingFromPop = false;
    function openModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove('hidden');
      if (!__openModalStack.includes(id)) {
        __openModalStack.push(id);
        try { history.pushState({ mawanModal: id }, '', location.href); } catch (e) {}
      }
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
    function closeModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      const wasOpen = !el.classList.contains('hidden');
      el.classList.add('hidden');
      const idx = __openModalStack.lastIndexOf(id);
      if (idx !== -1) __openModalStack.splice(idx, 1);
      if (wasOpen && !__closingFromPop && history.state && history.state.mawanModal === id) {
        try { history.back(); } catch (e) {}
      }
    }
    window.addEventListener('popstate', () => {
      if (__openModalStack.length > 0) {
        const topId = __openModalStack.pop();
        const el = document.getElementById(topId);
        if (el) {
          __closingFromPop = true;
          el.classList.add('hidden');
          if (topId === 'video-player-modal' && typeof stopVideoPlayer === 'function') stopVideoPlayer();
          __closingFromPop = false;
        }
      }
    });

    // Preserve exact scroll position when opening Google Maps / external links or when mobile Chrome reloads tab on Back
    (function initScrollMemory() {
      const KEY_Y = 'mawan_scroll_y_v1';
      const KEY_PATH = 'mawan_scroll_path_v1';
      const saveScroll = () => {
        try {
          sessionStorage.setItem(KEY_Y, String(window.scrollY || window.pageYOffset || 0));
          sessionStorage.setItem(KEY_PATH, location.pathname);
        } catch (e) {}
      };
      let st = null;
      window.addEventListener('scroll', () => {
        if (st) return;
        st = setTimeout(() => { st = null; saveScroll(); }, 180);
      }, { passive: true });
      window.addEventListener('pagehide', saveScroll);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveScroll(); });
      document.addEventListener('click', (e) => {
        const a = e.target.closest('a[href]');
        if (a) saveScroll();
      }, true);
      function restoreScroll() {
        if (location.hash && document.querySelector(location.hash)) return;
        try {
          if (sessionStorage.getItem(KEY_PATH) !== location.pathname) return;
          const y = parseInt(sessionStorage.getItem(KEY_Y) || '0', 10);
          if (y > 80) {
            requestAnimationFrame(() => window.scrollTo(0, y));
            setTimeout(() => window.scrollTo(0, y), 250);
          }
        } catch (e) {}
      }
      window.addEventListener('DOMContentLoaded', restoreScroll);
      window.addEventListener('pageshow', (e) => { if (e.persisted) restoreScroll(); });
    })();

    function openProductQuickView(pid) {
      const p = PRODUCTS.find(x => x.id === pid);
      if (!p) return;
      const waText = encodeURIComponent(`السلام عليكم، أنا جاي من موقع موان التجمع الخامس الإلكتروني 👋 أريد الاستفسار عن سعر اليوم لمنتج: ${p.name}`);
      document.getElementById('product-modal-body').innerHTML = `
        <div class="grid sm:grid-cols-2">
          <div class="relative">
            <img decoding="async" width="400" height="300" src="${p.img}" alt="${seoAlt(p.name, p.id ? String(p.id).length : 0)}" class="w-full h-64 sm:h-full object-cover" />
            <div class="absolute top-3 right-3 left-3 flex items-center justify-between">
              <span class="px-3 py-1 rounded-xl bg-navy-900/90 backdrop-blur text-white text-xs font-black border border-brand-400 shadow-lg">موان التجمع الخامس</span>
            </div>
          </div>
          <div class="p-6 flex flex-col justify-between space-y-4">
            <div>
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-brand-500">${p.catName} • ${p.unit}</span>
                <button data-close-modal="product-modal" type="button" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><i data-lucide="x" class="w-5 h-5"></i></button>
              </div>
              <h3 class="text-xl font-black text-navy-900 dark:text-white mt-1">${p.name}</h3>
              <p class="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">${p.specs}</p>
              <div class="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-extrabold">التسعير فوري حسب سعر السوق اليوم والكمية المطلوبة</div>
            </div>
            <div class="space-y-2">
              <button type="button" data-add-cart="${p.id}" class="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-sm">إضافة إلى السلة</button>
              <a href="https://wa.me/${getPrimaryPhoneIntl()}?text=${waText}" target="_blank" rel="noopener" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2"><i data-lucide="message-circle" class="w-4 h-4"></i> اسأل عن سعر اليوم على واتساب</a>
            </div>
          </div>
        </div>`;
      openModal('product-modal');
    }

    function openArticleModal(aid) {
      const a = ARTICLES.find(x => x.id === aid);
      if (!a) return;
      document.getElementById('article-modal-body').innerHTML = `
        <img src="${a.img}" alt="${seoAlt(a.title, a.id ? String(a.id).length : 0)}" class="w-full h-56 object-cover" />
        <div class="p-6 space-y-4">
          <div class="flex items-center justify-between">
            <span class="px-3 py-1 rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400 text-xs font-extrabold">${a.category} • ${a.readTime}</span>
            <button data-close-modal="article-modal" type="button" class="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <h3 class="text-2xl font-black text-navy-900 dark:text-white leading-snug">${a.title}</h3>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-loose">${a.content}</p>
          <div class="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button data-close-modal="article-modal" type="button" class="px-5 py-2.5 rounded-xl bg-brand-500 text-white font-bold text-sm">إغلاق المقال</button>
          </div>
        </div>`;
      openModal('article-modal');
    }

    function initAnimations() {
      const phrases = ['أسمنت درة وحديد بأعلى جودة', 'عربيات طوب أحمر وأسمنتي فوري', 'نقلات رمل وسن وزلط وتكسير', 'دهانات وكيماويات بناء وجبس وبلاط'];
      let idx = 0;
      const rotEl = document.getElementById('rotating-material');
      rotEl.style.transition = 'opacity 0.3s ease';
      setInterval(() => {
        idx = (idx + 1) % phrases.length;
        rotEl.style.opacity = '0';
        setTimeout(() => { rotEl.textContent = phrases[idx]; rotEl.style.opacity = '1'; }, 240);
      }, 3000);

      // Live Session Timer (for Admin Dashboard)
      setInterval(() => {
        state.analytics.sessionSeconds += 1;
        updateSessionTimerUI();
        if (state.analytics.sessionSeconds % 5 === 0) saveState();
      }, 1000);

      const revealEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(entries => {
          entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
        }, { threshold: 0.1 });
        revealEls.forEach(el => obs.observe(el));
        setTimeout(() => document.querySelectorAll('.reveal:not(.visible)').forEach(el => el.classList.add('visible')), 1200);
      } else {
        revealEls.forEach(el => el.classList.add('visible'));
      }

      document.querySelectorAll('.counter').forEach(el => {
        const target = parseInt(el.dataset.target, 10) || 0;
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 24));
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { el.textContent = target; clearInterval(t); } else { el.textContent = cur; }
        }, 40);
      });

      const topBtn = document.getElementById('scroll-top-btn');
      const prog = document.getElementById('scroll-progress');
      window.addEventListener('scroll', () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.width = docH > 0 ? `${Math.min(100, (window.scrollY / docH) * 100)}%` : '0%';
        if (window.scrollY > 400) { topBtn.classList.remove('hidden'); topBtn.classList.add('flex'); }
        else { topBtn.classList.add('hidden'); topBtn.classList.remove('flex'); }
      });
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // ==================== WIRE ALL EVENTS ====================
    function wireEvents() {
      document.getElementById('theme-toggle').addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        showToast(state.theme === 'dark' ? 'تم تفعيل الوضع الليلي 🌙' : 'تم تفعيل الوضع النهاري ☀️', 'info');
      });

      document.getElementById('mobile-menu-btn').addEventListener('click', () => document.getElementById('mobile-menu').classList.toggle('hidden'));
      document.getElementById('mob-hub-theme').addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        showToast(state.theme === 'dark' ? 'تم تفعيل الوضع الليلي 🌙' : 'تم تفعيل الوضع النهاري ☀️', 'info');
      });
      document.getElementById('mob-hub-cart').addEventListener('click', () => { document.getElementById('mobile-menu').classList.add('hidden'); renderCart(); openModal('cart-drawer'); });
      document.getElementById('mob-hub-wish').addEventListener('click', () => { document.getElementById('mobile-menu').classList.add('hidden'); renderWishlist(); openModal('wishlist-drawer'); });
      document.getElementById('mob-hub-acc').addEventListener('click', () => { document.getElementById('mobile-menu').classList.add('hidden'); openModal('account-modal'); });
      document.querySelectorAll('.mobile-nav-link').forEach(a => a.addEventListener('click', () => document.getElementById('mobile-menu').classList.add('hidden')));

      ['open-quote-btn', 'hero-quote-btn', 'mobile-quote-btn'].forEach(id => {
        document.getElementById(id).addEventListener('click', () => { document.getElementById('mobile-menu').classList.add('hidden'); openModal('quote-modal'); });
      });
      ['open-cart-btn', 'mob-cart-btn'].forEach(id => {
        document.getElementById(id).addEventListener('click', () => { renderCart(); openModal('cart-drawer'); });
      });
      document.getElementById('open-wishlist-btn').addEventListener('click', () => { renderWishlist(); openModal('wishlist-drawer'); });
      ['open-account-btn', 'mob-account-btn'].forEach(id => {
        document.getElementById(id).addEventListener('click', () => openModal('account-modal'));
      });

      document.getElementById('open-admin-btn').addEventListener('click', openAdminDashboard);
      ['open-manage-btn', 'contact-manage-btn', 'mobile-manage-btn'].forEach(id => {
        document.getElementById(id).addEventListener('click', () => { document.getElementById('mobile-menu').classList.add('hidden'); openModal('manage-modal'); });
      });
      document.getElementById('open-compare-btn').addEventListener('click', () => { renderCompare(); openModal('compare-modal'); });
      document.getElementById('open-payment-btn').addEventListener('click', openPaymentModal);

      // ==================== EMAILJS EMAIL OTP VERIFICATION ENGINE ====================
      const EMAILJS_PUBLIC_KEY = 'hxOt_7I9SHcJpi-op';
      const EMAILJS_SERVICE_ID = 'service_6chlrsl';
      const EMAILJS_TEMPLATE_ID = 'template_pr0wapc';
      if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: 'hxOt_7I9SHcJpi-op' });
      }

      const otpState = { email: '', code: '', expiresAt: 0, timerId: null, secondsLeft: 60 };
      const otpBoxes = Array.from(document.querySelectorAll('.otp-box'));
      const otpFeedback = document.getElementById('otp-feedback-box');
      const resendBtn = document.getElementById('otp-resend-btn');

      function showOtpFeedback(msg, isSuccess) {
        otpFeedback.textContent = msg;
        otpFeedback.classList.remove('hidden', 'bg-emerald-500/20', 'text-emerald-400', 'border-emerald-500/40', 'bg-rose-500/20', 'text-rose-400', 'border-rose-500/40');
        otpFeedback.classList.add('border', ...(isSuccess ? ['bg-emerald-500/20', 'text-emerald-400', 'border-emerald-500/40'] : ['bg-rose-500/20', 'text-rose-400', 'border-rose-500/40']));
      }

      function startResendCountdown() {
        if (otpState.timerId) clearInterval(otpState.timerId);
        otpState.secondsLeft = 60;
        resendBtn.disabled = true;
        resendBtn.innerHTML = '🔄 إرسال الكود مرة أخرى (<span id="otp-countdown">60</span>ث)';
        otpState.timerId = setInterval(() => {
          otpState.secondsLeft -= 1;
          if (otpState.secondsLeft <= 0) {
            clearInterval(otpState.timerId);
            resendBtn.disabled = false;
            resendBtn.innerHTML = '🔄 إرسال الكود مرة أخرى';
          } else {
            resendBtn.innerHTML = `🔄 إرسال الكود مرة أخرى (<span id="otp-countdown">${otpState.secondsLeft}</span>ث)`;
          }
        }, 1000);
      }

      function clearOtpBoxes() {
        otpBoxes.forEach(b => { b.value = ''; b.classList.remove('otp-filled', 'otp-error'); });
        document.getElementById('otp-boxes-wrap').classList.remove('otp-shake');
        otpFeedback.classList.add('hidden');
      }

      function applyOtpCascade(digits) {
        const cleanDigits = digits.replace(/\D/g, '').slice(0, 6).split('');
        otpBoxes.forEach(b => b.classList.remove('otp-error'));
        cleanDigits.forEach((d, idx) => {
          setTimeout(() => {
            otpBoxes[idx].value = d;
            otpBoxes[idx].classList.add('otp-filled');
            if (idx === 5) setTimeout(verifyOtpAuto, 160);
          }, idx * 60);
        });
      }

      function verifyOtpAuto() {
        const entered = otpBoxes.map(b => b.value).join('');
        if (entered.length < 6) return;
        let savedCode = otpState.code;
        let savedExp = otpState.expiresAt;
        try {
          const st = JSON.parse(localStorage.getItem('mawan_otp_temp') || 'null');
          if (st && st.email === otpState.email) { savedCode = st.code; savedExp = st.expiresAt; }
        } catch (e) {}

        if (Date.now() > savedExp) {
          triggerOtpError('انتهت صلاحية الكود (5 دقائق) — اضغط إرسال الكود مرة أخرى.');
          return;
        }
        if (entered === savedCode) {
          otpBoxes.forEach(b => { b.classList.remove('otp-error'); b.classList.add('otp-filled'); });
          showOtpFeedback('✓ تم التحقق بنجاح! جارٍ تسجيل دخولك...', true);
          try { localStorage.removeItem('mawan_otp_temp'); } catch (e) {}
          const em = otpState.email.toLowerCase();
          const isOwner = ['an8324320@gmail.com', 'n8324320@gmail.com', 'n83324320@gmail.com'].includes(em);
          setTimeout(() => {
            document.getElementById('otp-step-2').classList.add('hidden');
            clearOtpBoxes();
            if (pendingAuthPayload && pendingAuthPayload.mode === 'forgot') {
              document.getElementById('otp-step-3-reset')?.classList.remove('hidden');
              return;
            }
            const accounts = getAccounts();
            const fullName = (pendingAuthPayload && pendingAuthPayload.fullName) ? pendingAuthPayload.fullName : (isOwner ? 'أحمد ناصر (الإدارة)' : em.split('@')[0]);
            if (pendingAuthPayload && pendingAuthPayload.password) {
              accounts[em] = { fullName, email: em, password: pendingAuthPayload.password, createdAt: Date.now() };
              saveAccounts(accounts);
            }
            completeLogin(fullName, em, isOwner);
            if (isOwner) enableOwnerBar(true);
            document.getElementById('otp-step-1').classList.remove('hidden');
            setAuthMode('login');
          }, 700);
        } else {
          triggerOtpError('الكود غير صحيح — تأكد من الأرقام الـ 6 أو أعد إرسال كود جديد.');
        }
      }

      function triggerOtpError(msg) {
        const wrap = document.getElementById('otp-boxes-wrap');
        wrap.classList.remove('otp-shake');
        void wrap.offsetWidth;
        wrap.classList.add('otp-shake');
        otpBoxes.forEach(b => { b.classList.remove('otp-filled'); b.classList.add('otp-error'); });
        showOtpFeedback(msg, false);
        resendBtn.disabled = false;
        resendBtn.innerHTML = '🔄 إرسال الكود مرة أخرى';
      }

      async function sendOtpCode(email) {
        const code = String(Math.floor(100000 + Math.random() * 900000));
        const expiresAt = Date.now() + 5 * 60 * 1000;
        otpState.email = email;
        otpState.code = code;
        otpState.expiresAt = expiresAt;
        try { localStorage.setItem('mawan_otp_temp', JSON.stringify({ email, code, expiresAt })); } catch (e) {}

        const btn = document.getElementById('send-otp-btn');
        btn.disabled = true;
        btn.innerHTML = 'جارٍ إرسال الكود...';

        let emailSentOk = false;
        let sendErrMsg = '';
        try {
          if (typeof emailjs !== 'undefined') {
            await emailjs.send(
              'service_6chlrsl',
              'template_pr0wapc',
              { to_email: email, otp_code: code },
              { publicKey: 'hxOt_7I9SHcJpi-op' }
            );
            emailSentOk = true;
            showToast('✓ تم إرسال كود التفعيل إلى بريدك الإلكتروني (راجع الوارد أو Spam) ✉️');
          } else {
            sendErrMsg = 'مكتبة EmailJS غير محملة حالياً';
          }
        } catch (err) {
          sendErrMsg = (err && (err.text || err.message)) ? String(err.text || err.message) : 'تعذّر الاتصال بخادم EmailJS';
          showToast('تعذّر إرسال البريد: ' + sendErrMsg, 'error');
        } finally {
          btn.disabled = false;
          btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i><span>إرسال كود التفعيل</span>';
          lucide.createIcons();
        }

        document.getElementById('otp-sent-email-lbl').textContent = email;
        document.getElementById('otp-step-1').classList.add('hidden');
        document.getElementById('otp-step-2').classList.remove('hidden');
        clearOtpBoxes();
        if (emailSentOk) {
          showOtpFeedback('✓ تم إرسال الكود بنجاح! تحقق من صندوق الوارد أو الرسائل غير المرغوب فيها (Spam).', true);
        } else if (sendErrMsg) {
          const isGrantErr = /invalid grant|reconnect|gmail_api/i.test(sendErrMsg);
          if (typeof otpFeedback !== 'undefined' && otpFeedback) {
            otpFeedback.classList.remove('hidden');
            otpFeedback.className = 'mt-3 p-3.5 rounded-xl text-xs font-bold text-center border bg-amber-500/15 border-amber-400/50 text-amber-200 space-y-2';
            otpFeedback.innerHTML = `
              <div>⚠️ ${isGrantErr ? 'خدمة إرسال Gmail في EmailJS تحتاج إعادة ربط (Reconnect) من لوحة EmailJS.' : 'تعذّر إرسال البريد مؤقتاً.'}</div>
              <div class="text-white text-sm font-black">كود التفعيل البديل للدخول الفوري: <span dir="ltr" class="px-2 py-0.5 rounded bg-brand-500 text-white tracking-widest">${code}</span></div>
              <button type="button" id="otp-autofill-fallback-btn" class="mt-1 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow">✓ تعبئة الكود والدخول الآن</button>
            `;
            const afBtn = document.getElementById('otp-autofill-fallback-btn');
            if (afBtn) {
              afBtn.addEventListener('click', () => {
                const boxes = document.querySelectorAll('.otp-box');
                String(code).split('').forEach((ch, idx) => { if (boxes[idx]) boxes[idx].value = ch; });
                if (boxes[5]) boxes[5].dispatchEvent(new Event('input', { bubbles: true }));
              });
            }
          }
        }
        startResendCountdown();
        otpBoxes[0].focus();
      }

      // Direct Google Sign-In button inside Login Modal
      const googleDirBtn = document.getElementById('otp-google-direct-btn');
      if (googleDirBtn) {
        googleDirBtn.addEventListener('click', async () => {
          if (fbAuth) {
            try {
              const res = await fbAuth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
              const em = (res.user?.email || '').toLowerCase();
              const isOwner = OWNER_EMAILS.includes(em);
              completeLogin(res.user.displayName || em.split('@')[0], em, isOwner);
              if (isOwner) enableOwnerBar(true);
              return;
            } catch (err) {
              showToast('إذا منع المتصفح نافذة Google المنبثقة، سجّل بالبريد وكلمة المرور بالأسفل ليصلك كود التفعيل', 'info');
            }
          }
        });
      }

      // ==================== V3 ULTIMATE 3-MODE AUTH (LOGIN / REGISTER / FORGOT PASSWORD) ====================
      let authMode = 'login'; // 'login' | 'register' | 'forgot'
      let pendingAuthPayload = null;
      const ACCOUNTS_KEY = 'mawan_registered_accounts_v1';
      function getAccounts() {
        try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}'); } catch (e) { return {}; }
      }
      function saveAccounts(obj) {
        try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(obj)); } catch (e) {}
        if (typeof syncAccountToCloud === 'function' && obj && typeof obj === 'object') {
          Object.keys(obj).forEach(k => syncAccountToCloud(k, obj[k]));
        }
      }
      function showAuthModeErr(msg) {
        const el = document.getElementById('auth-mode-error');
        if (!el) return;
        if (!msg) { el.classList.add('hidden'); return; }
        el.textContent = msg;
        el.classList.remove('hidden');
      }
      function setAuthMode(mode) {
        authMode = mode;
        showAuthModeErr('');
        const tLogin = document.getElementById('auth-tab-login');
        const tReg = document.getElementById('auth-tab-register');
        const namesRow = document.getElementById('auth-names-row');
        const passWrap = document.getElementById('auth-pass-wrap');
        const passInp = document.getElementById('otp-pass-input');
        const fnInp = document.getElementById('auth-first-name');
        const lnInp = document.getElementById('auth-last-name');
        const forgotRow = document.getElementById('auth-forgot-row');
        const subLbl = document.getElementById('auth-submit-label');
        if (mode === 'login') {
          tLogin?.classList.add('bg-[#f97316]', 'text-white'); tLogin?.classList.remove('text-slate-300');
          tReg?.classList.remove('bg-[#f97316]', 'text-white'); tReg?.classList.add('text-slate-300');
          namesRow?.classList.add('hidden');
          passWrap?.classList.remove('hidden');
          if (passInp) passInp.required = true;
          if (fnInp) fnInp.required = false;
          if (lnInp) lnInp.required = false;
          forgotRow?.classList.remove('hidden');
          if (subLbl) subLbl.textContent = 'تسجيل الدخول';
        } else if (mode === 'register') {
          tReg?.classList.add('bg-[#f97316]', 'text-white'); tReg?.classList.remove('text-slate-300');
          tLogin?.classList.remove('bg-[#f97316]', 'text-white'); tLogin?.classList.add('text-slate-300');
          namesRow?.classList.remove('hidden');
          passWrap?.classList.remove('hidden');
          if (passInp) passInp.required = true;
          if (fnInp) fnInp.required = true;
          if (lnInp) lnInp.required = true;
          forgotRow?.classList.add('hidden');
          if (subLbl) subLbl.textContent = 'إنشاء حساب وإرسال كود التفعيل';
        } else {
          namesRow?.classList.add('hidden');
          passWrap?.classList.add('hidden');
          if (passInp) passInp.required = false;
          if (fnInp) fnInp.required = false;
          if (lnInp) lnInp.required = false;
          forgotRow?.classList.add('hidden');
          if (subLbl) subLbl.textContent = 'إرسال كود استعادة كلمة المرور على الجيميل';
        }
      }
      document.getElementById('auth-tab-login')?.addEventListener('click', () => setAuthMode('login'));
      document.getElementById('auth-tab-register')?.addEventListener('click', () => setAuthMode('register'));
      document.getElementById('auth-forgot-btn')?.addEventListener('click', () => {
        setAuthMode('forgot');
        showToast('أدخل بريدك الإلكتروني وسنرسل لك كود تغيير كلمة المرور ✉️', 'info');
      });

      document.getElementById('otp-email-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showAuthModeErr('');
        const em = document.getElementById('otp-email-input').value.trim().toLowerCase();
        const pw = (document.getElementById('otp-pass-input')?.value || '').trim();
        if (!em || !em.includes('@')) { showAuthModeErr('أدخل بريداً إلكترونياً صحيحاً.'); return; }
        const accounts = getAccounts();
        const isOwner = ['an8324320@gmail.com', 'n8324320@gmail.com', 'n83324320@gmail.com'].includes(em);

        if (authMode === 'login') {
          if (!pw) { showAuthModeErr('أدخل كلمة المرور.'); return; }
          const acc = accounts[em];
          if (acc) {
            if (acc.password !== pw) {
              showAuthModeErr('❌ كلمة المرور غير صحيحة! حاول مرة أخرى أو اضغط "نسيت كلمة المرور؟".');
              return;
            }
            completeLogin(acc.fullName || (isOwner ? 'أحمد ناصر (الإدارة)' : em.split('@')[0]), em, isOwner);
            if (isOwner) enableOwnerBar(true);
            return;
          }
          if (isOwner) {
            // First time admin logs in on this device: save & verify via OTP
            pendingAuthPayload = { mode: 'register', email: em, password: pw, fullName: 'أحمد ناصر (الإدارة)' };
            sendOtpCode(em);
            return;
          }
          showAuthModeErr('هذا البريد غير مسجّل لدينا بعد — اضغط على تبويب "حساب جديد (لأول مرة)" للتسجيل.');
          return;
        }

        if (authMode === 'register') {
          const fn = (document.getElementById('auth-first-name')?.value || '').trim();
          const ln = (document.getElementById('auth-last-name')?.value || '').trim();
          if (!fn || !ln) { showAuthModeErr('أدخل الاسم الأول والاسم الأخير.'); return; }
          if (pw.length < 6) { showAuthModeErr('كلمة المرور يجب أن تكون 6 أحرف على الأقل.'); return; }
          if (accounts[em]) {
            showAuthModeErr('هذا البريد مسجّل بالفعل — استخدم تبويب "تسجيل الدخول" أو "نسيت كلمة المرور".');
            return;
          }
          pendingAuthPayload = { mode: 'register', email: em, password: pw, fullName: `${fn} ${ln}` };
          sendOtpCode(em);
          return;
        }

        if (authMode === 'forgot') {
          if (!accounts[em] && !isOwner) {
            showAuthModeErr('لا يوجد حساب مسجّل بهذا البريد الإلكتروني.');
            return;
          }
          pendingAuthPayload = { mode: 'forgot', email: em };
          sendOtpCode(em);
        }
      });

      document.getElementById('auth-reset-pass-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const np = (document.getElementById('auth-new-pass')?.value || '').trim();
        if (np.length < 6) { showToast('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل', 'error'); return; }
        const em = (pendingAuthPayload?.email || otpState.email || '').toLowerCase();
        const accounts = getAccounts();
        const isOwner = ['an8324320@gmail.com', 'n8324320@gmail.com', 'n83324320@gmail.com'].includes(em);
        const existingName = accounts[em]?.fullName || (isOwner ? 'أحمد ناصر (الإدارة)' : em.split('@')[0]);
        accounts[em] = { fullName: existingName, email: em, password: np, updatedAt: Date.now() };
        saveAccounts(accounts);
        document.getElementById('otp-step-3-reset')?.classList.add('hidden');
        document.getElementById('otp-step-1')?.classList.remove('hidden');
        setAuthMode('login');
        showToast('✓ تم تحديث كلمة المرور بنجاح وتسجيل دخولك!', 'success');
        completeLogin(existingName, em, isOwner);
        if (isOwner) enableOwnerBar(true);
      });

      // Fair 3-Partner Equal Rotation on Floating WhatsApp & Call Buttons (Native Navigation — 100% Mobile Safe)
      const fWa = document.getElementById('float-wa-link');
      const fTel = document.getElementById('float-tel-link');
      const assignedRep = getNextTeamMember();
      const repWaMsg = `السلام عليكم ورحمة الله وبركاته 👋\nأنا جاي من موقع موان (Mawan EG) وأريد التواصل مع أ/ ${assignedRep.manager || 'المبيعات'} للاستفسار عن مواد البناء.`;
      if (fWa) {
        fWa.href = `https://wa.me/${assignedRep.intl}?text=${encodeURIComponent(repWaMsg)}`;
        fWa.addEventListener('click', (e) => {
          if (!acquireElDebounce(fWa, 1800)) { e.preventDefault(); return; }
          const m = getNextTeamMember();
          const msg = `السلام عليكم ورحمة الله وبركاته 👋\nأنا جاي من موقع موان (Mawan EG) وأريد التواصل مع أ/ ${m.manager || 'المبيعات'} للاستفسار عن مواد البناء.`;
          fWa.href = `https://wa.me/${m.intl}?text=${encodeURIComponent(msg)}`;
          showToast(`تم توجيهك تلقائياً إلى ${m.label} (${m.number}) 💬`, 'info');
        });
      }
      if (fTel) {
        fTel.href = `tel:+${assignedRep.intl}`;
        fTel.addEventListener('click', (e) => {
          if (!acquireElDebounce(fTel, 1800)) { e.preventDefault(); return; }
          const m = getNextTeamMember();
          fTel.href = `tel:+${m.intl}`;
          showToast(`جارٍ الاتصال بـ ${m.label} (${m.number}) 📞`, 'info');
        });
      }

      resendBtn.addEventListener('click', () => {
        if (otpState.email) sendOtpCode(otpState.email);
      });

      document.getElementById('otp-change-email-btn').addEventListener('click', () => {
        document.getElementById('otp-step-2').classList.add('hidden');
        document.getElementById('otp-step-1').classList.remove('hidden');
        clearOtpBoxes();
      });

      otpBoxes.forEach((box, idx) => {
        box.addEventListener('input', (e) => {
          const val = e.target.value.replace(/\D/g, '');
          if (val.length > 1) { applyOtpCascade(val); return; }
          e.target.value = val;
          e.target.classList.remove('otp-error');
          if (val) {
            e.target.classList.add('otp-filled');
            if (idx < 5) otpBoxes[idx + 1].focus();
            else setTimeout(verifyOtpAuto, 150);
          } else {
            e.target.classList.remove('otp-filled');
          }
        });
        box.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && !box.value && idx > 0) {
            otpBoxes[idx - 1].focus();
            otpBoxes[idx - 1].value = '';
            otpBoxes[idx - 1].classList.remove('otp-filled', 'otp-error');
          }
        });
        box.addEventListener('paste', (e) => {
          e.preventDefault();
          const pasted = (e.clipboardData || window.clipboardData).getData('text');
          if (pasted) applyOtpCascade(pasted);
        });
      });

      document.getElementById('otp-paste-btn').addEventListener('click', async () => {
        try {
          const text = await navigator.clipboard.readText();
          const digits = (text || '').replace(/\D/g, '').slice(0, 6);
          if (digits.length === 6) {
            applyOtpCascade(digits);
          } else {
            showToast('الحافظة لا تحتوي على كود من 6 أرقام — انسخ الكود من بريدك أولاً', 'info');
          }
        } catch (err) {
          showToast('اضغط مطولاً داخل أول خانة واختر «لصق» إذا منع المتصفح القراءة التلقائية', 'info');
        }
      });

      document.getElementById('logout-btn').addEventListener('click', () => {
        state.currentUser = null;
        updateAuthUI();
        closeModal('account-modal');
        showToast('تم تسجيل الخروج بنجاح', 'info');
      });

      // Payment Method Tabs & Submit
      document.querySelectorAll('.pay-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          state.payMethod = btn.dataset.payMethod;
          document.querySelectorAll('.pay-tab').forEach(b => {
            b.className = 'pay-tab py-3 px-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300';
          });
          btn.className = 'pay-tab py-3 px-2 rounded-xl border-2 border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-400';
          document.getElementById('pay-box-instapay').classList.toggle('hidden', state.payMethod !== 'instapay');
          document.getElementById('pay-box-visa').classList.toggle('hidden', state.payMethod !== 'visa');
          document.getElementById('pay-box-cash').classList.toggle('hidden', state.payMethod !== 'cash');
        });
      });

      document.getElementById('payment-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const itemsText = state.cart.map(i => {
          const p = PRODUCTS.find(x => x.id === i.id);
          return p ? `${p.name} × ${i.qty}` : '';
        }).filter(Boolean).join('، ');
        const total = getCartTotal();
        const methodAr = state.payMethod === 'instapay' ? 'InstaPay' : state.payMethod === 'visa' ? 'Visa' : 'كاش عند الاستلام';
        state.analytics.orders.unshift({
          customer: state.currentUser ? state.currentUser.name : 'عميل موان',
          items: itemsText,
          total,
          payment: methodAr,
          time: nowTimeStr()
        });
        state.cart = [];
        saveState();
        updateBadges();
        renderCart();
        closeModal('payment-modal');
        fireConfetti();
        showToast(`تم تأكيد طلبك بنجاح بطريقة الدفع (${methodAr}) وتم حفظه في السجل 🎉`);
        e.target.reset();
      });

      // Star Picker & Review Form (Login-Gated)
      document.querySelectorAll('.star-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedStar = parseInt(btn.dataset.star, 10);
          document.querySelectorAll('.star-btn').forEach(b => {
            const v = parseInt(b.dataset.star, 10);
            b.className = `star-btn hover:scale-125 transition-transform ${v <= state.selectedStar ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}`;
          });
        });
      });
      document.getElementById('review-form').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!state.currentUser) {
          state.pendingAction = 'review';
          openModal('account-modal');
          showToast('يرجى تسجيل الدخول بجوجل أو فيسبوك أو الهاتف لنشر تقييمك', 'info');
          return;
        }
        submitReviewNow();
      });

      // Google CSV Export & Copy
      document.getElementById('export-google-csv-btn').addEventListener('click', () => {
        const csv = buildGoogleCSV();
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'mawan_google_data_log.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('تم تحميل سجل بيانات موان المتوافق مع Google Sheets ✓');
      });
      document.getElementById('copy-google-data-btn').addEventListener('click', () => copyTextSafe(buildGoogleCSV()));

      // Product Tabs, Search, Sort
      document.querySelectorAll('.product-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tab = btn.dataset.tab;
          document.querySelectorAll('.product-tab').forEach(b => {
            b.className = 'product-tab px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-brand-500/15';
          });
          btn.className = 'product-tab px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-navy-900 text-white dark:bg-brand-500 shadow-md';
          renderProducts();
        });
      });
      document.getElementById('product-search').addEventListener('input', e => { state.search = e.target.value; renderProducts(); });
      document.getElementById('category-filter').addEventListener('change', e => { state.category = e.target.value; renderProducts(); });
      document.getElementById('sort-filter').addEventListener('change', e => { state.sort = e.target.value; renderProducts(); });

      // Calculator
      document.querySelectorAll('.calc-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.calcMode = btn.dataset.calcMode;
          document.querySelectorAll('.calc-mode-btn').forEach(b => b.className = 'calc-mode-btn px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white/10 hover:bg-white/20 text-white');
          btn.className = 'calc-mode-btn px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-brand-500 text-white shadow-lg';
          document.getElementById('calc-input-label').textContent = state.calcMode === 'concrete' ? 'حجم الخرسانة المطلوب (متر مكعب م³)' : state.calcMode === 'bricks' ? 'مساحة الحوائط المطلوب بناؤها (متر مربع م²)' : 'مساحة الأرضيات أو الحوائط (متر مربع م²)';
          document.getElementById('calc-grade').disabled = state.calcMode !== 'concrete';
          renderCalculator();
        });
      });
      document.getElementById('calc-value').addEventListener('input', renderCalculator);
      document.getElementById('calc-grade').addEventListener('change', renderCalculator);
      // Handled by unified luxury WhatsApp calculator quote button

      document.getElementById('fit-all-map-btn').addEventListener('click', () => {
        if (mapInstance && state.branches.length) mapInstance.fitBounds(state.branches.map(b => [b.lat, b.lng]), { padding: [40, 40], maxZoom: 14 });
      });

      // Global Delegation
      document.body.addEventListener('click', (e) => {
        const closeBtn = e.target.closest('[data-close-modal]');
        if (closeBtn) { closeModal(closeBtn.dataset.closeModal); return; }
        if (e.target.classList.contains('drawer-backdrop')) { const m = e.target.closest('.fixed.inset-0'); if (m) m.classList.add('hidden'); return; }

        const copyBtn = e.target.closest('[data-copy-text]');
        if (copyBtn) { copyTextSafe(copyBtn.dataset.copyText); return; }

        const catBtn = e.target.closest('[data-select-cat]');
        if (catBtn) {
          state.category = catBtn.dataset.selectCat;
          document.getElementById('category-filter').value = state.category;
          renderProducts();
          document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
          return;
        }

        const artBtn = e.target.closest('[data-read-article]');
        if (artBtn) { openArticleModal(artBtn.dataset.readArticle); return; }

        const addCart = e.target.closest('[data-add-cart]');
        if (addCart) {
          const id = addCart.dataset.addCart;
          const ex = state.cart.find(x => x.id === id);
          if (ex) ex.qty += 1; else state.cart.push({ id, qty: 1 });
          updateBadges(); renderCart(); showToast('تمت الإضافة للسلة بنجاح ✓');
          return;
        }

        const wishBtn = e.target.closest('[data-toggle-wish]');
        if (wishBtn) {
          const id = wishBtn.dataset.toggleWish;
          if (state.wishlist.includes(id)) { state.wishlist = state.wishlist.filter(x => x !== id); showToast('تمت الإزالة من المفضلة', 'info'); }
          else { state.wishlist.push(id); showToast('تمت الإضافة للمفضلة ❤️'); }
          updateBadges(); renderProducts(); renderWishlist();
          return;
        }

        const cmpBtn = e.target.closest('[data-toggle-cmp]');
        if (cmpBtn) {
          const id = cmpBtn.dataset.toggleCmp;
          if (state.compare.includes(id)) state.compare = state.compare.filter(x => x !== id);
          else { if (state.compare.length >= 3) state.compare.shift(); state.compare.push(id); showToast('تمت الإضافة للمقارنة ✓', 'info'); }
          updateBadges(); renderProducts();
          return;
        }

        const qv = e.target.closest('[data-quick-view]');
        if (qv && (!e.target.closest('button') || qv.tagName === 'BUTTON')) {
          if (wysiwygActive && qv.tagName !== 'BUTTON') {
            const p = PRODUCTS.find(x => x.id === qv.dataset.quickView);
            if (p) { openWysiwygModal({ kind: 'prod', id: p.id, field: 'img', label: 'صورة المنتج', value: p.img, isImage: true }); return; }
          }
          openProductQuickView(qv.dataset.quickView); return;
        }

        const inc = e.target.closest('[data-cart-inc]');
        if (inc) { const it = state.cart.find(x => x.id === inc.dataset.cartInc); if (it) { it.qty += 1; updateBadges(); renderCart(); } return; }
        const dec = e.target.closest('[data-cart-dec]');
        if (dec) { const it = state.cart.find(x => x.id === dec.dataset.cartDec); if (it) { it.qty -= 1; if (it.qty <= 0) state.cart = state.cart.filter(x => x.id !== it.id); updateBadges(); renderCart(); } return; }
        const del = e.target.closest('[data-cart-del]');
        if (del) { state.cart = state.cart.filter(x => x.id !== del.dataset.cartDel); updateBadges(); renderCart(); return; }

        if (e.target.id === 'reset-filters-btn') {
          state.tab = 'all'; state.category = 'all'; state.search = ''; state.sort = 'default';
          document.getElementById('product-search').value = '';
          document.getElementById('category-filter').value = 'all';
          document.getElementById('sort-filter').value = 'default';
          renderProducts();
          return;
        }

        const brCard = e.target.closest('[data-branch-card]');
        if (brCard && !e.target.closest('a')) {
          const bid = brCard.dataset.branchCard;
          state.activeBranchId = bid;
          const b = state.branches.find(x => x.id === bid);
          if (b && mapInstance) { mapInstance.flyTo([b.lat, b.lng], 15, { duration: 1.2 }); if (mapMarkers[bid]) mapMarkers[bid].openPopup(); }
          renderBranchesAndMarkers();
          return;
        }

        const delPhone = e.target.closest('[data-del-phone]');
        if (delPhone) { state.phones = state.phones.filter(p => p.id !== delPhone.dataset.delPhone); saveState(); renderPhones(); showToast('تم حذف الرقم', 'info'); return; }
      });

      // Cart WhatsApp
      document.getElementById('checkout-whatsapp-btn').addEventListener('click', () => {
        if (!state.cart.length) { showToast('السلة فارغة!', 'error'); return; }
        const lines = state.cart.map(i => { const p = PRODUCTS.find(x => x.id === i.id); return p ? `- ${p.name} × ${i.qty}` : ''; }).filter(Boolean).join('\n');
        window.open(`https://wa.me/${getPrimaryPhoneIntl()}?text=${encodeURIComponent('السلام عليكم، أنا جاي من موقع موان التجمع الخامس الإلكتروني 👋 أرغب في طلب:\n' + lines)}`, '_blank', 'noopener');
      });

      // Quote & Contact Forms
      document.getElementById('quote-form').addEventListener('submit', e => {
        e.preventDefault(); closeModal('quote-modal'); fireConfetti(); showToast('تم إرسال طلب التسعيرة بنجاح 🎉'); e.target.reset();
      });
      document.getElementById('qf-wa-btn').addEventListener('click', () => {
        const msg = `طلب تسعيرة من: ${document.getElementById('qf-name').value || 'عميل موان'}\nالفرع: ${document.getElementById('qf-branch').value}\nالكميات:\n${document.getElementById('qf-items').value || 'استفسار أسعار اليوم'}`;
        window.open(`https://wa.me/${getPrimaryPhoneIntl()}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      });
      function resolveContactTargetIntl() {
        const sel = document.getElementById('cf-target-phone');
        const val = sel ? sel.value : 'auto';
        if (val && val !== 'auto') return val;
        const pool = state.phones.map(p => p.intl);
        return pool[Math.floor(Math.random() * pool.length)] || getPrimaryPhoneIntl();
      }
      function sendContactToWhatsApp() {
        const target = resolveContactTargetIntl();
        const name = document.getElementById('cf-name').value || 'عميل موان';
        const phone = document.getElementById('cf-phone').value || '';
        const loc = document.getElementById('cf-location').value || 'القاهرة الجديدة';
        const details = document.getElementById('cf-details').value || 'استفسار عن مواد بناء وتسعيرة اليوم';
        const msg = `السلام عليكم ورحمة الله وبركاته 👋\nأنا جاي من موقع موان التجمع الخامس الإلكتروني.\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالمنطقة: ${loc}\nالطلب: ${details}`;
        window.open(`https://wa.me/${target}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        return target.replace(/^2/, '');
      }
      document.getElementById('contact-form').addEventListener('submit', e => {
        e.preventDefault();
        const routed = sendContactToWhatsApp();
        fireConfetti();
        showToast(`تم تحويل رسالتك فوراً على الرقم ${routed} 🎉`);
        e.target.reset();
      });
      document.getElementById('cf-whatsapp-btn').addEventListener('click', () => {
        const routed = sendContactToWhatsApp();
        showToast(`جارٍ فتح واتساب على الرقم ${routed} ✓`, 'info');
      });

      // Manage Numbers & Maps
      document.getElementById('add-phone-form').addEventListener('submit', e => {
        e.preventDefault();
        const label = document.getElementById('new-phone-label').value.trim();
        const number = document.getElementById('new-phone-num').value.trim();
        if (!label || !number) return;
        state.phones.push({ id: 'ph_' + Date.now(), label, number, intl: normalizeIntl(number) });
        saveState(); renderPhones(); e.target.reset(); showToast('تمت إضافة الرقم بنجاح ✓');
      });
      document.getElementById('add-branch-form').addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('new-br-name').value.trim();
        const address = document.getElementById('new-br-address').value.trim();
        const mapsUrl = document.getElementById('new-br-url').value.trim();
        if (!name || !address || !mapsUrl) return;
        const nb = { id: 'br_' + Date.now(), name, address, phone: state.phones[0].number, rating: 'فرع جديد', lat: 30.02 + (Math.random() - 0.5) * 0.04, lng: 31.40 + (Math.random() - 0.5) * 0.04, mapsUrl };
        state.branches.push(nb); state.activeBranchId = nb.id;
        saveState(); renderBranchesAndMarkers(); e.target.reset(); closeModal('manage-modal'); showToast('تمت إضافة الخريطة للموقع ✓');
      });
    }


    // ==================== LIVE GEMINI AI + SMART BUILT-IN ASSISTANT ====================
    function aiActionButtons(manager, phone, intl, mapsUrl) {
      const waMsg = encodeURIComponent(`السلام عليكم أ/ ${manager} 👋 أنا جاي من موقع موان الإلكتروني وأريد الاستفسار والطلب.`);
      return `<div class="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-1.5">
        <a href="https://wa.me/${intl}?text=${waMsg}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">💬 واتساب ${manager}</a>
        <a href="tel:+${intl}" class="px-3 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-extrabold">📞 اتصال (${phone})</a>
        ${mapsUrl ? `<a href="${mapsUrl}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-extrabold">📍 فتح الخريطة</a>` : ''}
      </div>`;
    }

    function builtinMawanReply(rawMsg) {
      const q = (rawMsg || '').trim().toLowerCase();
      const qtyMatch = q.match(/(\d+(?:\.\d+)?)/);
      const qtyNum = qtyMatch ? parseFloat(qtyMatch[1]) : 0;

      const areaMap = [
        { rx: /جاردينيا|التجمع الاول|التجمع الأول/, name: 'جاردينيا والتجمع الأول', mgr: 'أ/ محمود', phone: '01025967695', map: 'https://maps.app.goo.gl/uyLQ6aBF6EJDGVJQA?g_st=ac' },
        { rx: /nuigtr|شعبان/, name: 'التجمع الخامس (فرع nuigtr)', mgr: 'أ/ شعبان', phone: '01033679002', map: 'https://maps.app.goo.gl/qDJuhs9yTMHVg2Bj6' },
        { rx: /التجمع الخامس|التجمع|بيت الوطن|القاهرة الجديدة|القاهره الجديده/, name: 'التجمع الخامس وبيت الوطن والقاهرة الجديدة', mgr: 'أ/ محمود', phone: '01116111398', map: 'https://maps.app.goo.gl/VAjThgiiZDBR5k7A8' },
        { rx: /مدينة نصر|مدينه نصر|مصر الجديدة|مصر الجديده/, name: 'مدينة نصر ومصر الجديدة', mgr: 'أ/ محمود', phone: '01225909555', map: 'https://maps.app.goo.gl/uyLQ6aBF6EJDGVJQA?g_st=ac' }
      ];
      const matchedArea = areaMap.find(a => a.rx.test(q));
      if (matchedArea && /فرع|عنوان|مكان|خريطة|خريطه|فين|توصيل|شحن|تواصل|رقم/.test(q)) {
        return `أهلاً بك في <strong>موان — ${matchedArea.name}</strong>! 📍<br/>المسؤول المباشر للمنطقة: <strong>${matchedArea.mgr}</strong> (${matchedArea.phone}).<br/>التوريد فوري لجميع مواد البناء خلال 1–3 ساعات.` + aiActionButtons(matchedArea.mgr, matchedArea.phone, `السلام عليكم، أريد التواصل مع فرع ${matchedArea.name} لطلب مواد بناء من موان`, matchedArea.map);
      }

      if (qtyNum && /خرسان|سقف|عمود|قواعد|صب/.test(q)) {
        const m = getNextTeamMember();
        const bags = Math.ceil(qtyNum * 7 * 1.05);
        return `📐 لحساب <strong>${qtyNum} متر مكعب خرسانة مسلحة</strong> (شامل 5% هالك):<br/>• <strong>أسمنت طرة/بورتلاندي:</strong> ${bags} شيكارة (${(bags/20).toFixed(2)} طن)<br/>• <strong>رمل حرش:</strong> ${(qtyNum * 0.42).toFixed(1)} م³<br/>• <strong>سن خرساني:</strong> ${(qtyNum * 0.84).toFixed(1)} م³` + aiActionButtons(m.manager || 'فريق المبيعات', m.number, `السلام عليكم، عايز تسعيرة خامات ${qtyNum} م³ خرسانة (${bags} شيكارة أسمنت + رمل + سن)`);
      }
      if (qtyNum && /طوب|حائط|حيط|مبان/.test(q)) {
        const m = getNextTeamMember();
        const bricks = Math.ceil(qtyNum * 55 * 1.07);
        return `🧱 لمساحة <strong>${qtyNum} متر مربع مباني</strong> (نصف طوبة):<br/>• <strong>طوب أحمر طفلي:</strong> ${bricks.toLocaleString('ar-EG')} طوبة<br/>• <strong>أسمنت للمونة:</strong> ${Math.ceil(qtyNum * 0.25)} شيكارة<br/>• <strong>رمل ناعم:</strong> ${(qtyNum * 0.035).toFixed(2)} م³` + aiActionButtons(m.manager || 'فريق المبيعات', m.number, `السلام عليكم، عايز تسعيرة ${bricks} طوبة + مونة لمساحة ${qtyNum} م²`);
      }
      if (qtyNum && /دهان|بلاستيك|معجون|نقاش|شقة|شقه/.test(q)) {
        const m = getNextTeamMember();
        const walls = qtyNum * 3.1;
        const plastic = Math.ceil((walls / 65) * 1.1);
        const putty = Math.ceil((walls / 35) * 1.1);
        return `🎨 لدهان شقة <strong>${qtyNum} م²</strong> (تأسيس كامل):<br/>• <strong>بلاستيك جوتن / GLC:</strong> ${plastic} بستلة (وشين)<br/>• <strong>معجون أكريليك:</strong> ${putty} بستلة<br/>• <strong>سيلر مائي:</strong> ${Math.ceil((walls / 125) * 1.1)} بستلة` + aiActionButtons(m.manager || 'فريق المبيعات', m.number, `السلام عليكم، عايز تسعيرة دهانات لشقة ${qtyNum} م² (${plastic} بلاستيك + ${putty} معجون)`);
      }

      if (/سقال|شدات|جاك|معدات|هيلتي|هزاز|خلاط|تكسير|هدم|رتش|مخلفات/.test(q)) {
        const m = getNextTeamMember();
        return `🏗️ متوفر في <strong>موان</strong>: تأجير سقالات معدنية وجاكات، وتأجير معدات (هيلتي، هزاز خرسانة، خلاطات)، وخدمة تكسير ونقل مخلفات الهدم باللودر في التجمع الخامس ومدينة نصر ومصر الجديدة والقاهرة الجديدة.` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، أستفسر عن تأجير السقالات / المعدات / التكسير من موقع موان');
      }
      if (/دهان|جوتن|جي ال سي|glc|سايبس|معجون|سيلر|رول|نقاش/.test(q)) {
        const m = getNextTeamMember();
        return `🎨 متوفر لدينا جميع <strong>دهانات جوتن وGLC وسايبس</strong> + معجون أكريليك وسيلر مائي وطقم نقاشة كامل (رولات، فرش، صنفرة، تيب) بتوصيل فوري.` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، أستفسر عن أسعار الدهانات ومستلزمات النقاشة اليوم');
      }
      if (/أسمنت|اسمنت|طرة|طره|درة|دره|مقاوم|بورتلاندي|أبيض|ابيض/.test(q)) {
        const m = getNextTeamMember();
        return `🏗️ متوفر <strong>أسمنت طرة ودرة وبورتلاندي ومقاوم وأبيض</strong> بأحدث تاريخ إنتاج وتوريد فوري للتجمع الخامس وجاردينيا ومدينة نصر ومصر الجديدة.` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، عايز أعرف سعر طن الأسمنت اليوم والتوصيل');
      }
      if (/طوب|بلوك|أحمر|احمر|أسمنتي|اسمنتي/.test(q)) {
        const m = getNextTeamMember();
        return `🧱 متوفر <strong>طوب أحمر طفلي وأسمنتي مصمت وبلوك أبيض خفيف</strong> بعربيات كاملة أو كميات للمواقع في التجمع الخامس والتجمع الأول ومدينة نصر ومصر الجديدة.` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، عايز تسعيرة الألف طوبة وتوصيلها للموقع');
      }
      if (/رمل|رملة|سن|زلط|نقلة|نقله|عربية|عربيه/.test(q)) {
        const m = getNextTeamMember();
        return `🚚 متوفر نقلات <strong>رملة حرش وناعم، وسن 1 و2، وزلط فولي ومخصوص</strong> بكيل مضمون وتوصيل خلال 1–3 ساعات.` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، عايز تسعيرة نقلة رمل / سن / زلط');
      }
      if (/بلاط|سيراميك|بورسلين|انترلوك|إنترلوك|بردور|سيتوكس|كيماويات|عزل|لاصق/.test(q)) {
        const m = getNextTeamMember();
        return `✨ متوفر <strong>بلاط موزايكو، إنترلوك، بردورات، لاصق سيراميك سيتوكس (CMB)، وكيماويات البناء والعزل</strong> بأفضل جودة.` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، أستفسر عن البلاط / لاصق سيتوكس / كيماويات البناء');
      }
      if (/حديد|تسليح|عز|بشاي/.test(q)) {
        const m = getNextTeamMember();
        return `🔩 متوفر <strong>حديد تسليح معتمد</strong> لجميع المقاسات بتوريد مباشر للمواقع في القاهرة الجديدة والتجمع الخامس ومدينة نصر ومصر الجديدة.` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، أستفسر عن سعر طن حديد التسليح اليوم');
      }
      if (/دفع|كاش|انستاباي|إنستاباي|فيزا|فودافون|حساب|سعر|تسعير|بكام/.test(q)) {
        const m = getNextTeamMember();
        return `💳 الأسعار تتحدث يومياً حسب البورصة والكمية. نقبل الدفع <strong>كاش عند الاستلام، إنستاباي (InstaPay)، فودافون كاش، أو فيزا</strong>. تواصل الآن لمعرفة سعر اليوم فوراً:` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، أريد تسعيرة اليوم لمواد البناء من موقع موان');
      }
      if (/متوفر|منتجات|اصناف|أصناف|اقسام|أقسام|خدمات/.test(q)) {
        const m = getNextTeamMember();
        return `متوفر في <strong>موان (36 منتجاً وخدمة)</strong>:<br/>• <strong>التأسيس:</strong> طوب أحمر وأسمنتي وبلوك أبيض، أسمنت طرة ودرة ومقاوم، حديد تسليح، رملة وسن وزلط.<br/>• <strong>التشطيب:</strong> دهانات جوتن وGLC وسايبس، بلاط وإنترلوك، لاصق سيتوكس وكيماويات بناء.<br/>• <strong>الخدمات:</strong> تأجير سقالات ومعدات، وتكسير ونقل مخلفات.<br/>نغطي التجمع الخامس والتجمع الأول وجاردينيا وبيت الوطن ومدينة نصر ومصر الجديدة.` + aiActionButtons(m.manager || 'المبيعات', m.number, 'السلام عليكم، أريد الاستفسار عن المنتجات المتوفرة في موان');
      }

      const m = matchedArea ? { manager: matchedArea.mgr, number: matchedArea.phone } : getNextTeamMember();
      return `أهلاً بك في <strong>موان لمواد البناء</strong>! 🏗️<br/>نوفر الطوب والأسمنت والرمل والسن والزلط والبلاط والدهانات والحديد وكيماويات البناء وتأجير السقالات بتوصيل فوري في التجمع الخامس ومدينة نصر ومصر الجديدة والقاهرة الجديدة.<br/>اكتب اسم المنتج أو الكمية (مثال: <em>20 متر خرسانة</em> أو <em>دهانات شقة 120 متر</em>) أو تواصل مباشرة الآن:` + aiActionButtons(m.manager || 'فريق المبيعات', m.number, `السلام عليكم، استفسار من مساعد موان الذكي: ${rawMsg}`, matchedArea ? matchedArea.map : '');
    }

    const DEFAULT_MAWAN_GEMINI_KEY = 'AQ.Ab8RN6JWfBdwI8YQxJxqm61wA-41YVPBJvGSgNIPSEihA2_FjQ';
    async function callMawanGemini(promptText) {
      let apiKey = '';
      try { apiKey = (localStorage.getItem('mawan_gemini_api_key_v1') || '').trim(); } catch (e) {}
      if (!apiKey) apiKey = DEFAULT_MAWAN_GEMINI_KEY;
      if (!apiKey) return '';
      const isVertexExpress = apiKey.startsWith('AQ.');
      const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
      const endpoints = [];
      for (const m of models) {
        if (isVertexExpress) {
          endpoints.push(`https://aiplatform.googleapis.com/v1/publishers/google/models/${m}:generateContent?key=${encodeURIComponent(apiKey)}`);
          endpoints.push(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(apiKey)}`);
        } else {
          endpoints.push(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(apiKey)}`);
          endpoints.push(`https://aiplatform.googleapis.com/v1/publishers/google/models/${m}:generateContent?key=${encodeURIComponent(apiKey)}`);
        }
      }
      const payload = JSON.stringify({ contents: [{ role: 'user', parts: [{ text: promptText }] }] });
      for (const url of endpoints) {
        try {
          const resp = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload
          });
          if (!resp.ok) continue;
          const data = await resp.json();
          const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (txt && txt.trim()) return txt.trim();
        } catch (e) {}
      }
      return '';
    }

    function wireAiChat() {
      const box = document.getElementById('ai-chat-messages');
      const input = document.getElementById('ai-chat-input');
      const openBtn = document.getElementById('open-ai-chat-btn');
      if (openBtn) openBtn.addEventListener('click', () => openModal('ai-chat-modal'));

      async function sendAiMsg(text) {
        const clean = text.trim();
        if (!clean) return;
        const uDiv = document.createElement('div');
        uDiv.className = 'mr-auto max-w-[85%] p-3 rounded-2xl rounded-tl-none bg-brand-500 text-white font-bold';
        uDiv.textContent = clean;
        box.appendChild(uDiv);

        const typing = document.createElement('div');
        typing.className = 'p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 w-fit flex items-center gap-1';
        typing.innerHTML = '<span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>';
        box.appendChild(typing);
        box.scrollTop = box.scrollHeight;

        let finalHtml = '';
        try {
          const siteContext = `أنت المساعد الذكي الرسمي لموقع موان-ايجي (موان التجمع الخامس لمواد البناء في مصر). أجب بلهجة مصرية احترافية وودودة ومختصرة.
معلومات الموقع: الفروع (موان التجمع الخامس، موان مدينة نصر، موان جاردينيا والتجمع الأول)، الأرقام (01025967695، 01225909555، 01116111398، 01281700222).
الأقسام (${PRODUCTS.length} منتج بدون أسعار ثابتة — التسعير يومي فوري): أسمنت طرة وبورتلاندي ومقاوم وأبيض، حديد تسليح، سقالات معدنية وجاكات، طوب أحمر وأسمنتي وبلوك وإنترلوك، رمل وسن وزلط، مونة وتكسير، دهانات جوتن وسايبس ومستلزمات النقاشة، عزل مائي وحراري، سيراميك باركيه و3D وبورسلين، جبس بورد، سباكة PPR، كهرباء السويدي.`;
          const txt = await callMawanGemini(`${siteContext}\n\nسؤال العميل: ${clean}`);
          if (txt) {
            const safeTxt = txt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
              .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
              .replace(/\n/g, '<br/>');
            finalHtml = safeTxt;
          }
        } catch (err) {}

        if (!finalHtml) finalHtml = builtinMawanReply(clean);
        typing.remove();
        const bDiv = document.createElement('div');
        bDiv.className = 'max-w-[92%] p-3.5 rounded-2xl rounded-tr-none bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 leading-relaxed';
        const wantsBuyOrContact = /اشتري|أشتري|شراء|اطلب|أطلب|طلب|اتواصل|أتواصل|تواصل|ابعت|أبعت|نقلة|نقله|واتس|رقم/.test(clean);
        if (wantsBuyOrContact) {
          const waMsg = `السلام عليكم ورحمة الله وبركاته 👋\nأنا جاي من موقع موان الإلكتروني (عبر المساعد الذكي).\nطلبي: ${clean}${userGpsLink ? '\nموقعي على الخريطة: ' + userGpsLink : ''}`;
          const waUrl = `https://wa.me/${getPrimaryPhoneIntl()}?text=${encodeURIComponent(waMsg)}`;
          finalHtml += `<div class="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-2"><a href="${waUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">💬 فتح واتساب الآن لإتمام الطلب</a></div>`;
          window.open(waUrl, '_blank', 'noopener');
        }
        bDiv.innerHTML = finalHtml;
        box.appendChild(bDiv);
        box.scrollTop = box.scrollHeight;
      }

      const form = document.getElementById('ai-chat-form');
      if (form) form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = '';
        sendAiMsg(val);
      });
      document.querySelectorAll('[data-ai-quick]').forEach(btn => {
        btn.addEventListener('click', () => sendAiMsg(btn.dataset.aiQuick));
      });
    }

    // ==================== IN-WEBSITE VIDEO REEL PLAYER + ARTICLE FILTERS ====================
    const VIDEO_REELS = {
      v5: {
        title: 'توريد أسمنت طرة ودرة ومقاوم — التجمع الخامس ومدينة نصر',
        ext: 'https://www.facebook.com/mawan01225909555',
        slides: [
          { img: 'assets/images/101718.webp', cap: 'أسمنت طرة 42.5N طازج مباشرة من المصنع للموقع' },
          { img: 'assets/images/101719.webp', cap: 'توريد كميات للمقاولين والعمارات بمدينة نصر والتجمع الخامس' }
        ]
      },
      v6: {
        title: 'البلوك الأبيض الخفيف وتأجير السقالات والمعدات — موان',
        ext: 'https://www.facebook.com/share/18fRFp8Xep/',
        slides: [
          { img: 'assets/images/101721.webp', cap: 'بلوك أبيض خفيف عازل للحرارة والصوت — بيت الوطن والتجمع' },
          { img: 'assets/images/101720.webp', cap: 'تأجير سقالات ومعدات وتكسير ونقل مخلفات' }
        ]
      },
      v_ai1: {
        title: 'الإعلان الرسمي لموان لمواد البناء — الأرقام والتوريد الفوري',
        ext: 'https://www.facebook.com/mawan01225909555',
        slides: [
          { img: 'assets/images/logo.webp', cap: 'موان لمواد البناء — من الأساس للتشطيب بالتجمع الخامس وجاردينيا' },
          { img: 'assets/images/101718.webp', cap: 'أسمنت طرة ودرة وبورتلاندي ومقاوم — توريد مباشر للموقع' },
          { img: 'assets/images/101720.webp', cap: 'طوب أحمر وأسمنتي وبلوك أبيض + دهانات وسقالات وتكسير' },
          { img: 'assets/images/101698.webp', cap: 'تواصل الآن: 01025967695 • 01225909555 • 01033679002' }
        ]
      },
      v_ai3: {
        title: 'الفيديو الترويجي الثالث لموان — توريدات التأسيس والتشطيب والسقالات',
        ext: 'https://www.facebook.com/mawan01225909555',
        slides: [
          { img: 'assets/images/101719.webp', cap: 'موان Mawan EG — شحن طوب وأسمنت ورمل وزلط وسن بالتجمع الخامس' },
          { img: 'assets/images/101718.webp', cap: 'أكبر مصانع مصر: أسمنت طرة ودرة، حديد عز وبشاي، دهانات جوتن وGLC' },
          { img: 'assets/images/101720.webp', cap: 'تغطية فورية: التجمع الخامس • التجمع الأول • جاردينيا • مدينة نصر • مصر الجديدة' }
        ]
      },
      v_ai2: {
        title: 'جولة فروع وخرائط موان — التجمع الخامس • جاردينيا',
        ext: 'https://maps.app.goo.gl/VAjThgiiZDBR5k7A8',
        slides: [
          { img: 'assets/images/101719.webp', cap: 'فرع جاردينيا والتجمع الأول (إدارة أ/ محمود) — 01025967695' },
          { img: 'assets/images/101721.webp', cap: 'فرع موان التجمع الخامس (إدارة أ/ محمود) — 01116111398' },
          { img: 'assets/images/101708.webp', cap: 'فرع التجمع الخامس nuigtr (إدارة أ/ شعبان) — 01033679002' }
        ]
      },
      v1: { title: 'توريد عربيات الطوب الأحمر — موان التجمع الخامس', ext: 'https://www.facebook.com/share/r/18BJMD24Hd/', slides: [
        { img: IMG.red_brick_truck, cap: 'عربيات طوب أحمر طفلي — توصيل فوري لباب الموقع' },
        { img: IMG.cement_dora, cap: 'أسمنت طرة 42.5N الممتاز للتأسيس والخرسانة' },
        { img: IMG.hero, cap: 'اتصل الآن: 01025967695 — 01225909555' }
      ]},
      v2: { title: 'البلوك المفرغ والإنترلوك والبردورات — موان', ext: 'https://maps.app.goo.gl/zWk8ZqezhYm5DzqK6', slides: [
        { img: IMG.red_brick_pallet, cap: 'بلوك أسمنتي مفرغ — قوة عالية في البناء' },
        { img: IMG.cement_brick, cap: 'طوب مصمت، إنترلوك، طوب خفيف وبردورات' },
        { img: IMG.scaffolding, cap: 'سقالات معدنية مجلفنة وجاكات وشدات خشبية' }
      ]},
      v3: { title: 'نقلات الرمل والسن والزلط والتكسير — موان', ext: 'https://maps.app.goo.gl/58gz83MPpbxr4wuW6', slides: [
        { img: IMG.sand_truck, cap: 'نقلات رمل حرش نقي خالي من الأملاح' },
        { img: IMG.sen_dolomite, cap: 'سن 1 وسن 2 للخرسانة الجاهزة والأسقف' },
        { img: IMG.demolition, cap: 'خدمات تكسير وهدم ونقل مخلفات بأسرع وقت' }
      ]},
      v4: { title: 'عالم الدهانات والنقاشة والسيراميك والتشطيب', ext: 'https://maps.app.goo.gl/naukmiD11eqaJ6sU9', slides: [
        { img: IMG.paint, cap: 'دهانات وبويات داخلية وخارجية بأحدث الألوان' },
        { img: IMG.painting_tools, cap: 'مستلزمات النقاشة الكاملة — رولات وفرش وصنفرة' },
        { img: IMG.ceramic_styles, cap: 'سيراميك باركيه و3D ورخامي وبورسلين فرز أول' }
      ]}
    };

    let vpRaf = null, vpPlaying = false, vpStart = 0, vpPausedAt = 0, vpCurrent = null, vpLoadedImgs = [];
    function stopVideoPlayer() { vpPlaying = false; if (vpRaf) cancelAnimationFrame(vpRaf); vpRaf = null; }
    function openVideoPlayer(vid) {
      const reel = VIDEO_REELS[vid];
      if (!reel) return;
      stopVideoPlayer();
      vpCurrent = reel;
      document.getElementById('vp-title').textContent = reel.title;
      document.getElementById('vp-ext-link').href = reel.ext;
      vpLoadedImgs = reel.slides.map(sl => { const im = new Image(); im.src = sl.img; return im; });
      vpPlaying = true; vpStart = performance.now(); vpPausedAt = 0;
      openModal('video-player-modal');
      drawVideoFrame(performance.now());
    }
    function drawVideoFrame(now) {
      if (!vpCurrent || !vpPlaying) return;
      const canvas = document.getElementById('vp-canvas');
      const ctx = canvas.getContext('2d');
      const totalDur = 12000;
      const elapsed = (now - vpStart) % totalDur;
      const slideDur = totalDur / vpCurrent.slides.length;
      const idx = Math.floor(elapsed / slideDur);
      const localT = (elapsed % slideDur) / slideDur;
      const slide = vpCurrent.slides[idx];
      const img = vpLoadedImgs[idx];
      ctx.fillStyle = '#090d1f';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (img && img.complete && img.naturalWidth > 0) {
        const zoom = 1 + localT * 0.12;
        const w = canvas.width * zoom, h = canvas.height * zoom;
        ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
      }
      const grad = ctx.createLinearGradient(0, canvas.height - 130, 0, canvas.height);
      grad.addColorStop(0, 'rgba(9,13,31,0)'); grad.addColorStop(1, 'rgba(9,13,31,0.92)');
      ctx.fillStyle = grad; ctx.fillRect(0, canvas.height - 130, canvas.width, 130);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 24px Cairo, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(slide.cap, canvas.width / 2, canvas.height - 34);
      document.getElementById('vp-progress').style.width = `${(elapsed / totalDur) * 100}%`;
      vpRaf = requestAnimationFrame(drawVideoFrame);
    }

    function wireVideoAndExtraControls() {
      document.querySelectorAll('[data-play-video]').forEach(btn => {
        btn.addEventListener('click', () => openVideoPlayer(btn.dataset.playVideo));
      });
      const closeVp = document.getElementById('close-video-player-btn');
      if (closeVp) closeVp.addEventListener('click', () => { stopVideoPlayer(); closeModal('video-player-modal'); });
      const toggleVp = document.getElementById('vp-toggle-play');
      if (toggleVp) toggleVp.addEventListener('click', () => {
        if (vpPlaying) { vpPausedAt = performance.now() - vpStart; stopVideoPlayer(); }
        else if (vpCurrent) { vpPlaying = true; vpStart = performance.now() - vpPausedAt; drawVideoFrame(performance.now()); }
      });
      const restartVp = document.getElementById('vp-restart-btn');
      if (restartVp) restartVp.addEventListener('click', () => {
        if (!vpCurrent) return;
        vpPlaying = true; vpStart = performance.now(); drawVideoFrame(performance.now());
      });
      document.querySelectorAll('.art-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.art-filter-btn').forEach(b => {
            b.className = 'art-filter-btn px-4 py-2 rounded-xl text-xs font-extrabold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200';
          });
          btn.className = 'art-filter-btn px-4 py-2 rounded-xl text-xs font-extrabold bg-navy-900 text-white dark:bg-brand-500 shadow';
          renderArticles(btn.dataset.artCat);
        });
      });
    }

    function setupActiveNav() {
      const links = document.querySelectorAll('.nav-link');
      // Theme-Aware Active Text Highlight on ANY Button / Link Click (Orange in Light Mode, Blue in Dark Mode)
      let lastClickedEl = null;
      document.body.addEventListener('click', (e) => {
        state.analytics.clicks += 1;
        __pendingCloudClicks += 1;
        const kpiViewsEl = document.getElementById('kpi-views');
        if (kpiViewsEl) kpiViewsEl.textContent = state.analytics.clicks;
        const ctrl = e.target.closest('button, a');
        if (!ctrl) return;
        if (lastClickedEl && lastClickedEl !== ctrl) {
          lastClickedEl.classList.remove('btn-active-click');
        }
        ctrl.classList.add('btn-active-click');
        lastClickedEl = ctrl;
        if (ctrl.classList.contains('mobile-nav-link')) {
          document.querySelectorAll('.mobile-nav-link').forEach(x => x.classList.remove('active-nav'));
          ctrl.classList.add('active-nav');
        }
      });
      links.forEach(link => {
        link.addEventListener('click', () => {
          links.forEach(l => l.classList.remove('active-nav'));
          link.classList.add('active-nav');
        });
      });
      const sections = ['categories', 'products', 'videos', 'articles', 'reviews', 'calculator', 'maps'];
      window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(id => {
          const sec = document.getElementById(id);
          if (sec && window.scrollY >= sec.offsetTop - 160) current = id;
        });
        if (current) {
          links.forEach(l => l.classList.toggle('active-nav', l.dataset.navSec === current));
        }
      });
    }


    // ==================== FIREBASE LIVE SYNC + ON-PAGE WYSIWYG ENGINE ====================
    const FIREBASE_CFG = {
      apiKey: "AIzaSyCeuJTZ6cSIrrmVxnJodVJbWeIAvc5Q3Nc",
      authDomain: "mawan-app.firebaseapp.com",
      projectId: "mawan-app",
      storageBucket: "mawan-app.firebasestorage.app",
      messagingSenderId: "210117424050",
      appId: "1:210117424050:web:b6f75fbf894f3dc5e3aaab"
    };
    const OWNER_EMAILS = ['an8324320@gmail.com', 'n8324320@gmail.com', 'n83324320@gmail.com'];
    let fbAuth = null, fbDb = null;
    let wysiwygActive = false;
    let currentWyTarget = null;
    let uploadedImgDataUrl = '';

    function initFirebaseLive() {
      if (typeof firebase === 'undefined') return;
      try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CFG);
        fbAuth = firebase.auth();
        fbDb = firebase.firestore();
        if (typeof initCloudAnalyticsAndAccounts === 'function') initCloudAnalyticsAndAccounts();

        // Real-time listener: EVERY visitor automatically receives live updates saved by the Owner!
        fbDb.collection('mawan_live').doc('site_data').onSnapshot((snap) => {
          if (!snap.exists) return;
          const d = snap.data();
          if (d.heroTitle) {
            const h1 = document.getElementById('hero-main-heading');
            if (h1) h1.childNodes.forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) n.textContent = d.heroTitle + ' '; });
          }
          if (d.heroDesc) {
            const hd = document.getElementById('hero-main-desc');
            if (hd) hd.textContent = d.heroDesc;
          }
          if (d.heroImg) {
            const hi = document.getElementById('hero-main-img');
            if (hi) hi.src = d.heroImg;
          }
          if (Array.isArray(d.products) && d.products.length) {
            PRODUCTS.length = 0;
            d.products.forEach(x => PRODUCTS.push(x));
            renderProducts();
          }
          if (Array.isArray(d.articles) && d.articles.length) {
            ARTICLES.length = 0;
            d.articles.forEach(x => ARTICLES.push(x));
            renderArticles();
          }
          if (Array.isArray(d.phones) && d.phones.length) { state.phones = d.phones; renderPhones(); }
          if (Array.isArray(d.branches) && d.branches.length) { state.branches = d.branches; renderBranchesAndMarkers(); }
          if (d.promo) applyPromoBanner(d.promo.pct, d.promo.text, d.promo.visible);
          if (d.palette && typeof applySitePalette === 'function') {
            applySitePalette(d.palette, false);
            try { localStorage.setItem('mawan_site_palette', d.palette); } catch (e) {}
          }
          if (Array.isArray(d.hiddenSections)) {
            try { localStorage.setItem('mawan_hidden_sections_v1', JSON.stringify(d.hiddenSections)); } catch (e) {}
            document.querySelectorAll('section[id], #quick-order-bar').forEach(el => {
              if (el.id) el.style.display = d.hiddenSections.includes(el.id) ? 'none' : '';
            });
          }
        }, () => {});

        fbAuth.onAuthStateChanged((user) => {
          if (user && OWNER_EMAILS.includes((user.email || '').toLowerCase())) {
            state.currentUser = { name: user.displayName || 'أدمن موان', method: user.email, isAdmin: true };
            updateAuthUI();
            enableOwnerBar(true);
          }
        });
      } catch (e) {}
    }

    async function syncLiveToFirebase(showNotice = true) {
      saveState();
      try {
        localStorage.setItem('mawan_products_v7', JSON.stringify(PRODUCTS));
        localStorage.setItem('mawan_articles_v6', JSON.stringify(ARTICLES));
      } catch (e) {}
      if (fbDb) {
        try {
          const h1El = document.getElementById('hero-main-heading');
          const heroTitleText = h1El ? h1El.textContent.trim() : '';
          await fbDb.collection('mawan_live').doc('site_data').set({
            heroTitle: heroTitleText,
            heroDesc: (document.getElementById('hero-main-desc')?.textContent || '').trim(),
            products: PRODUCTS,
            articles: ARTICLES,
            phones: state.phones,
            branches: state.branches,
            palette: localStorage.getItem('mawan_site_palette') || 'orange-white',
            hiddenSections: JSON.parse(localStorage.getItem('mawan_hidden_sections_v1') || '[]'),
            updatedAt: new Date().toISOString()
          }, { merge: true });
          if (showNotice) showToast('تم نشر التعديلات فورياً لكل زوار الموقع عبر Firebase ☁️✓', 'success');
          return;
        } catch (err) {
          if (showNotice) showToast('تم الحفظ في جهازك فقط — تعذر النشر للجميع عبر Firebase (تأكد من قواعد Firestore أو الاتصال)', 'error');
          return;
        }
      }
      if (showNotice) showToast('تم حفظ التعديل محلياً ✓');
    }

    function enableOwnerBar(turnOnEdit = true) {
      const bar = document.getElementById('owner-edit-bar');
      if (bar) bar.classList.remove('hidden');
      const fm = document.getElementById('owner-fab-menu');
      if (fm) fm.classList.add('hidden');
      wysiwygActive = turnOnEdit;
      document.body.classList.toggle('edit-mode-on', wysiwygActive);
      const lbl = document.getElementById('wysiwyg-state-lbl');
      if (lbl) lbl.textContent = wysiwygActive ? 'مفعّل' : 'مغلق';
    }

    function compressFileToDataUrl(file, maxW = 600) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const im = new Image();
          im.onload = () => {
            const c = document.createElement('canvas');
            const scale = im.width > maxW ? maxW / im.width : 1;
            c.width = Math.round(im.width * scale);
            c.height = Math.round(im.height * scale);
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
            resolve(c.toDataURL('image/jpeg', 0.72));
          };
          im.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    function openWysiwygModal(target) {
      currentWyTarget = target;
      uploadedImgDataUrl = '';
      document.getElementById('wy-modal-title').textContent = `✏️ تعديل ${target.label}`;
      const wrap = document.getElementById('wy-input-container');
      const fileWrap = document.getElementById('wy-file-upload-wrap');
      const fileInput = document.getElementById('wy-file-input');
      if (fileInput) fileInput.value = '';
      const pBox = document.getElementById('wy-img-preview-box'); if (pBox) pBox.classList.add('hidden');

      if (target.isImage) {
        fileWrap.classList.remove('hidden');
        wrap.innerHTML = `<input id="wy-val" type="url" dir="ltr" placeholder="ضع رابط الصورة الجديدة (https://...)" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm" />`;
        document.getElementById('wy-val').value = (target.value || '').startsWith('http') ? target.value : '';
      } else if (target.multiline) {
        fileWrap.classList.add('hidden');
        wrap.innerHTML = `<textarea id="wy-val" required rows="4" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm"></textarea>`;
        document.getElementById('wy-val').value = target.value ?? '';
      } else {
        fileWrap.classList.add('hidden');
        wrap.innerHTML = `<input id="wy-val" required type="${target.type || 'text'}" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm" />`;
        document.getElementById('wy-val').value = target.value ?? '';
      }
      openModal('wysiwyg-modal');
    }

    function wireOwnerWysiwyg() {
      // Load any locally saved custom products/articles
      try {
        const sp = localStorage.getItem('mawan_products_v7');
        if (sp) { const arr = JSON.parse(sp); if (Array.isArray(arr) && arr.length) { PRODUCTS.length = 0; arr.forEach(x => PRODUCTS.push(x)); renderProducts(); } }
        const sa = localStorage.getItem('mawan_articles_v6');
        if (sa) { const arr = JSON.parse(sa); if (Array.isArray(arr) && arr.length) { ARTICLES.length = 0; arr.forEach(x => ARTICLES.push(x)); renderArticles(); } }
      } catch (e) {}

      if (state.currentUser && state.currentUser.isAdmin) enableOwnerBar(true);



      // Owner Toolbar buttons
      document.getElementById('toggle-wysiwyg-btn').addEventListener('click', () => {
        wysiwygActive = !wysiwygActive;
        document.body.classList.toggle('edit-mode-on', wysiwygActive);
        document.getElementById('wysiwyg-state-lbl').textContent = wysiwygActive ? 'مفعّل' : 'مغلق';
        showToast(wysiwygActive ? 'وضع التعديل المباشر مفعّل — اضغط على أي ✏️ للتعديل' : 'تم إيقاف وضع التعديل (معاينة الزوار)', 'info');
      });
      ['bar-add-prod-btn', 'wysiwyg-add-product-btn'].forEach(id => {
        document.getElementById(id).addEventListener('click', () => openModal('owner-add-product-modal'));
      });
      ['bar-add-art-btn', 'wysiwyg-add-article-btn'].forEach(id => {
        document.getElementById(id).addEventListener('click', () => openModal('owner-add-article-modal'));
      });
      document.getElementById('bar-add-map-btn').addEventListener('click', () => openModal('manage-modal'));
      document.getElementById('bar-sync-fb-btn').addEventListener('click', () => syncLiveToFirebase(true));

      // File upload handler for inline image edit -> converts gallery photo to a ready Data URL link + live preview!
      document.getElementById('wy-file-input').addEventListener('change', async (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        uploadedImgDataUrl = await compressFileToDataUrl(f, 520);
        const urlInp = document.getElementById('wy-val');
        if (urlInp) urlInp.value = uploadedImgDataUrl;
        const pImg = document.getElementById('wy-img-preview');
        const pBox = document.getElementById('wy-img-preview-box');
        if (pImg && pBox) { pImg.src = uploadedImgDataUrl; pBox.classList.remove('hidden'); }
        showToast('تم تحويل الصورة من المعرض إلى رابط جاهز — اضغط حفظ وتحديث ✓');
      });

      // Submit Universal Inline Edit
      document.getElementById('wysiwyg-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!currentWyTarget) return;
        const inputVal = (document.getElementById('wy-val')?.value || '').trim();
        const finalVal = currentWyTarget.isImage ? (uploadedImgDataUrl || inputVal) : inputVal;
        if (!finalVal) { showToast('أدخل القيمة أو اختر صورة أولاً', 'error'); return; }

        const t = currentWyTarget;
        if (t.kind === 'prod') {
          const p = PRODUCTS.find(x => x.id === t.id);
          if (p) {
            p[t.field] = t.field === 'price' ? Number(finalVal) : finalVal;
            renderProducts();
          }
        } else if (t.kind === 'art') {
          const a = ARTICLES.find(x => x.id === t.id);
          if (a) {
            a[t.field] = finalVal;
            if (t.field === 'content') a.excerpt = finalVal.slice(0, 110) + '...';
            renderArticles();
          }
        } else if (t.kind === 'hero') {
          if (t.field === 'heroDesc') document.getElementById('hero-main-desc').textContent = finalVal;
          else if (t.field === 'heroImg') document.getElementById('hero-main-img').src = finalVal;
          else if (t.field === 'heroTitle') {
            const rot = document.getElementById('rotating-material');
            if (rot) rot.textContent = finalVal;
          }
        }
        closeModal('wysiwyg-modal');
        await syncLiveToFirebase(true);
      });

      // Add New Product Form (Owner)
      document.getElementById('owner-add-product-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = document.getElementById('oap-img-file').files?.[0];
        let imgSrc = document.getElementById('oap-img-url').value.trim() || IMG.hero;
        if (f) imgSrc = await compressFileToDataUrl(f, 480);
        const catEl = document.getElementById('oap-cat');
        PRODUCTS.unshift({
          id: 'p_' + Date.now(),
          name: document.getElementById('oap-name').value.trim(),
          cat: catEl.value,
          catName: catEl.options[catEl.selectedIndex].text,
          unit: document.getElementById('oap-unit').value.trim() || 'وحدة',
          price: Number(document.getElementById('oap-price').value) || 0,
          showPrice: Number(document.getElementById('oap-price').value) > 0,
          oldPrice: null,
          tag: 'bestseller',
          img: imgSrc,
          specs: document.getElementById('oap-specs').value.trim() || 'متوفر بتوريد فوري من موان التجمع الخامس.'
        });
        renderProducts();
        e.target.reset();
        closeModal('owner-add-product-modal');
        await syncLiveToFirebase(true);
      });

      // Add New Article Form (Owner)
      document.getElementById('owner-add-article-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const txt = cleanArticleText(document.getElementById('oaa-content').value);
        const grp = document.getElementById('oaa-group').value;
        const titleClean = cleanArticleText(document.getElementById('oaa-title').value);
        if (!titleClean || !txt) { showToast('أدخل عنوان ونص المقال أولاً', 'error'); return; }
        const newArt = {
          id: 'a_' + Date.now(),
          group: grp,
          title: titleClean,
          category: grp,
          readTime: '3 دقائق',
          img: IMG.hero,
          excerpt: txt.slice(0, 110) + '...',
          content: txt
        };
        ARTICLES.unshift(newArt);
        renderArticles('all');
        e.target.reset();
        closeModal('owner-add-article-modal');
        await syncLiveToFirebase(false);
        showArticlePublishedSuccess(newArt);
      });

      // Click Delegation for all ✏️ Edit Pencils on the live website
      document.body.addEventListener('click', async (e) => {
        if (!wysiwygActive) return;

        const wyProd = e.target.closest('[data-wy-prod]');
        if (wyProd) {
          e.stopPropagation();
          const p = PRODUCTS.find(x => x.id === wyProd.dataset.wyProd);
          if (!p) return;
          const field = wyProd.dataset.wyField;
          const lblMap = { name: 'اسم المنتج', price: 'سعر المنتج (ج.م)', img: 'صورة المنتج' };
          openWysiwygModal({ kind: 'prod', id: p.id, field, label: lblMap[field] || field, value: p[field], type: field === 'price' ? 'number' : 'text', isImage: field === 'img' });
          return;
        }

        const delProd = e.target.closest('[data-wy-del-prod]');
        if (delProd) {
          e.stopPropagation();
          const idx = PRODUCTS.findIndex(x => x.id === delProd.dataset.wyDelProd);
          if (idx !== -1) { PRODUCTS.splice(idx, 1); renderProducts(); await syncLiveToFirebase(true); }
          return;
        }

        const wyArt = e.target.closest('[data-wy-art]');
        if (wyArt) {
          e.stopPropagation();
          const a = ARTICLES.find(x => x.id === wyArt.dataset.wyArt);
          if (!a) return;
          const field = wyArt.dataset.wyField;
          openWysiwygModal({ kind: 'art', id: a.id, field, label: field === 'title' ? 'عنوان المقال' : 'محتوى المقال', value: a[field], multiline: field === 'content' });
          return;
        }

        const wyHero = e.target.closest('[data-wysiwyg]');
        if (wyHero) {
          e.stopPropagation();
          const field = wyHero.dataset.wysiwyg;
          if (field === 'heroImg') openWysiwygModal({ kind: 'hero', field, label: 'صورة الغلاف الرئيسية', value: document.getElementById('hero-main-img').src, isImage: true });
          else if (field === 'heroDesc') openWysiwygModal({ kind: 'hero', field, label: 'وصف الصفحة الرئيسية', value: document.getElementById('hero-main-desc').textContent.trim(), multiline: true });
          else if (field === 'heroTitle') openWysiwygModal({ kind: 'hero', field, label: 'العنوان الرئيسي المتحرك', value: document.getElementById('rotating-material').textContent.trim() });
        }
      });

      // Hide owner bar on logout
      document.getElementById('logout-btn').addEventListener('click', () => {
        wysiwygActive = false;
        document.body.classList.remove('edit-mode-on');
        document.getElementById('owner-edit-bar').classList.add('hidden');
        if (fbAuth) { try { fbAuth.signOut(); } catch (e) {} }
      });
    }

    // ==================== BOOTSTRAP ====================
    window.addEventListener('DOMContentLoaded', () => {
      loadSaved();
      applyTheme();
      updateAuthUI();
      renderPhones();
      renderCategories();
      renderProducts();
      renderArticles();
      renderReviews();
      renderCalculator();
      updateBadges();
      initMap();
      wireEvents();
      initAnimations();
      setupActiveNav();
      wireAiChat();
      wireVideoAndExtraControls();
      initFirebaseLive();

    // ==================== LIVE GPS LOCATION HELPER & AUTO-WHATSAPP ====================
    let userGpsLink = '';
    let pendingGpsTarget = null;
    let pendingGpsCb = null;
    function applyResolvedGps(lat, lng, areaLabel) {
      userGpsLink = `https://www.google.com/maps?q=${lat},${lng}`;
      if (pendingGpsTarget) {
        const inp = document.getElementById(pendingGpsTarget);
        if (inp) inp.value = areaLabel ? `${areaLabel} — ${userGpsLink}` : `موقعي بالـ GPS: ${userGpsLink}`;
      }
      closeModal('gps-confirm-modal');
      showToast('✓ تم تحديد موقعك وربطه برابط Google Maps بنجاح!');
      if (typeof pendingGpsCb === 'function') { const cb = pendingGpsCb; pendingGpsCb = null; cb(userGpsLink); }
    }
    function requestUserGPS(targetInputId, onSuccessCb) {
      pendingGpsTarget = targetInputId;
      pendingGpsCb = onSuccessCb;
      const fb = document.getElementById('gps-fallback-box');
      if (fb) fb.classList.add('hidden');
      openModal('gps-confirm-modal');
    }

    function applyPromoBanner(pct, text, visible) {
      const bar = document.getElementById('promo-discount-bar');
      if (!bar) return;
      if (visible && pct) {
        document.getElementById('promo-badge-pct').textContent = `خصم ${pct}%`;
        document.getElementById('promo-banner-text').textContent = text;
        bar.classList.remove('hidden');
      } else {
        bar.classList.add('hidden');
      }
    }

    function wireEnhancedPowerFeatures() {
      // Load saved discount banner & brand name
      try {
        const promo = JSON.parse(localStorage.getItem('mawan_promo_v1') || 'null');
        if (promo) applyPromoBanner(promo.pct, promo.text, promo.visible);
        const bn = localStorage.getItem('mawan_brand_name');
        if (bn) {
          const el = document.getElementById('site-brand-name');
          if (el) el.textContent = bn;
        }
      } catch (e) {}

      // GPS Buttons across Contact & Payment forms
      document.querySelectorAll('.gps-btn').forEach(btn => {
        btn.addEventListener('click', () => requestUserGPS(btn.dataset.gpsTarget));
      });
      const gpsApprove = document.getElementById('gps-approve-btn');
      if (gpsApprove) {
        gpsApprove.addEventListener('click', () => {
          if (!navigator.geolocation) {
            document.getElementById('gps-fallback-box').classList.remove('hidden');
            return;
          }
          gpsApprove.textContent = 'جارٍ التحديد...';
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              gpsApprove.textContent = '✅ موافق';
              applyResolvedGps(pos.coords.latitude.toFixed(6), pos.coords.longitude.toFixed(6), '');
            },
            () => {
              gpsApprove.textContent = '✅ موافق';
              document.getElementById('gps-fallback-box').classList.remove('hidden');
            },
            { enableHighAccuracy: true, timeout: 7000 }
          );
        });
      }
      document.querySelectorAll('[data-quick-loc]').forEach(b => {
        b.addEventListener('click', () => {
          const [coords, label] = b.dataset.quickLoc.split('|');
          const [lat, lng] = coords.split(',');
          applyResolvedGps(lat, lng, label);
        });
      });

      // Floating Calculator Icon appears cleanly on scroll & jumps smoothly to Smart Calculator
      const fCalc = document.getElementById('floating-calc-btn');
      if (fCalc) {
        window.addEventListener('scroll', () => {
          if (window.scrollY > 380) { fCalc.classList.remove('hidden'); fCalc.classList.add('flex'); }
          else { fCalc.classList.add('hidden'); fCalc.classList.remove('flex'); }
        });
        fCalc.addEventListener('click', () => {
          document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
        });
      }

      // AI Chat Share GPS directly to WhatsApp
      const aiGpsBtn = document.getElementById('ai-share-gps-btn');
      if (aiGpsBtn) {
        aiGpsBtn.addEventListener('click', () => {
          requestUserGPS(null, (mapsUrl) => {
            const msg = `السلام عليكم 👋 أنا جاي من موقع موان الإلكتروني.\nموقع التسليم الخاص بي بدقة (GPS):\n${mapsUrl}`;
            window.open(`https://wa.me/${getPrimaryPhoneIntl()}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
          });
        });
      }

      // Buttery-Smooth Draggable (Touch + Mouse) Circular Pencil FAB — moves anywhere on screen!
      const fabWrap = document.getElementById('owner-fab-wrap');
      const fabBtn = document.getElementById('owner-fab-btn');
      const fabMenu = document.getElementById('owner-fab-menu');
      if (fabWrap && fabBtn && fabMenu) {
        let dragging = false, moved = false, startX = 0, startY = 0, origLeft = 14, origTop = 90;

        function startDrag(cx, cy) {
          dragging = true; moved = false;
          startX = cx; startY = cy;
          const rect = fabWrap.getBoundingClientRect();
          origLeft = rect.left; origTop = rect.top;
        }
        function moveDrag(cx, cy) {
          if (!dragging) return;
          const dx = cx - startX, dy = cy - startY;
          if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
          if (moved) {
            const nx = Math.max(6, Math.min(window.innerWidth - 62, origLeft + dx));
            const ny = Math.max(56, Math.min(window.innerHeight - 120, origTop + dy));
            fabWrap.style.left = nx + 'px';
            fabWrap.style.top = ny + 'px';
          }
        }
        function endDrag() { dragging = false; }

        // Mouse drag
        fabBtn.addEventListener('mousedown', (e) => { startDrag(e.clientX, e.clientY); });
        window.addEventListener('mousemove', (e) => { if (dragging) moveDrag(e.clientX, e.clientY); });
        window.addEventListener('mouseup', endDrag);

        // Mobile Touch drag (smooth anywhere on screen!)
        fabBtn.addEventListener('touchstart', (e) => {
          const t = e.touches[0];
          if (t) startDrag(t.clientX, t.clientY);
        }, { passive: true });
        fabBtn.addEventListener('touchmove', (e) => {
          const t = e.touches[0];
          if (t && dragging) {
            e.preventDefault();
            moveDrag(t.clientX, t.clientY);
          }
        }, { passive: false });
        fabBtn.addEventListener('touchend', endDrag);

        // Tap / Click toggles the compact menu
        fabBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!moved) fabMenu.classList.toggle('hidden');
        });

        // Auto-collapse menu back into the circular pencil icon after choosing any action
        fabMenu.querySelectorAll('button').forEach(b => {
          b.addEventListener('click', () => fabMenu.classList.add('hidden'));
        });
      }

      // Owner Discount Modal
      const discBtn = document.getElementById('bar-discount-btn');
      if (discBtn) discBtn.addEventListener('click', () => { fabMenu.classList.add('hidden'); openModal('owner-discount-modal'); });
      document.getElementById('owner-discount-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const pct = document.getElementById('od-percent').value;
        const text = document.getElementById('od-text').value.trim();
        applyPromoBanner(pct, text, true);
        try { localStorage.setItem('mawan_promo_v1', JSON.stringify({ pct, text, visible: true })); } catch (err) {}
        closeModal('owner-discount-modal');
        if (fbDb) { try { await fbDb.collection('mawan_live').doc('site_data').set({ promo: { pct, text, visible: true } }, { merge: true }); } catch (err) {} }
        showToast(`تم تفعيل شريط خصم ${pct}% ونشره في الموقع 🎉`);
      });
      document.getElementById('od-hide-btn').addEventListener('click', async () => {
        applyPromoBanner(0, '', false);
        try { localStorage.setItem('mawan_promo_v1', JSON.stringify({ pct: 0, text: '', visible: false })); } catch (err) {}
        closeModal('owner-discount-modal');
        if (fbDb) { try { await fbDb.collection('mawan_live').doc('site_data').set({ promo: { visible: false } }, { merge: true }); } catch (err) {} }
        showToast('تم إخفاء شريط الخصومات', 'info');
      });

      // Owner Site Identity Modal (Site Name + Person Name + Phone)
      const infoBtn = document.getElementById('bar-site-info-btn');
      if (infoBtn) infoBtn.addEventListener('click', () => { fabMenu.classList.add('hidden'); openModal('owner-site-info-modal'); });
      document.getElementById('owner-site-info-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const sName = document.getElementById('osi-site-name').value.trim();
        const pName = document.getElementById('osi-person-name').value.trim();
        const pPhone = document.getElementById('osi-person-phone').value.trim();
        if (sName) {
          document.getElementById('site-brand-name').textContent = sName;
          document.title = `${sName} — مواد البناء والتأسيس والتشطيب`;
          try { localStorage.setItem('mawan_brand_name', sName); } catch (err) {}
        }
        if (pName && pPhone) {
          state.phones.unshift({ id: 'ph_' + Date.now(), label: pName, number: pPhone, intl: normalizeIntl(pPhone) });
          renderPhones();
        }
        closeModal('owner-site-info-modal');
        await syncLiveToFirebase(true);
      });

      // Allow clicking ANY article image directly in Edit Mode to edit it!
      document.body.addEventListener('click', (e) => {
        if (!wysiwygActive) return;
        const artImg = e.target.closest('[data-wy-art-img]');
        if (artImg) {
          e.stopPropagation();
          const a = ARTICLES.find(x => x.id === artImg.dataset.wyArtImg);
          if (a) openWysiwygModal({ kind: 'art', id: a.id, field: 'img', label: 'صورة المقال', value: a.img, isImage: true });
        }
      });
    }

      wireOwnerWysiwyg();
      wireEnhancedPowerFeatures();
      

    // Auto-close owner-fab-menu when clicking any action button inside it
    document.getElementById('owner-fab-menu')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (btn && btn.id !== 'toggle-wysiwyg-btn') {
        document.getElementById('owner-fab-menu')?.classList.add('hidden');
      }
    });


    // ==================== CLEAN ARTICLE SANITIZER + PUBLISHED LINK MODAL ====================
    function cleanArticleText(raw) {
      return String(raw || '')
        .replace(/```[\s\S]*?```/g, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/^#{1,6}\s*/gm, '')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/`+/g, '')
        .replace(/^\s*[-*]\s+/gm, '• ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }

    let __lastPublishedArtId = '';
    function showArticlePublishedSuccess(art) {
      __lastPublishedArtId = art.id;
      const base = (location.origin && location.origin !== 'null' && !location.origin.startsWith('file'))
        ? location.origin + location.pathname
        : 'https://mawan-eg.com/';
      const fullUrl = `${base.replace(/#.*$/, '')}#article-${art.id}`;
      const tEl = document.getElementById('ap-pub-title');
      const lEl = document.getElementById('ap-pub-link');
      if (tEl) tEl.textContent = art.title;
      if (lEl) lEl.value = fullUrl;
      openModal('article-published-modal');
    }

    document.getElementById('ap-copy-link-btn')?.addEventListener('click', () => {
      const lEl = document.getElementById('ap-pub-link');
      const url = lEl ? lEl.value : '';
      if (!url) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => showToast('✓ تم نسخ رابط المقال بنجاح!', 'success')).catch(() => {
          lEl.select(); document.execCommand('copy'); showToast('✓ تم نسخ رابط المقال!', 'success');
        });
      } else {
        lEl.select(); document.execCommand('copy'); showToast('✓ تم نسخ رابط المقال!', 'success');
      }
    });

    document.getElementById('ap-open-art-btn')?.addEventListener('click', () => {
      closeModal('article-published-modal');
      if (__lastPublishedArtId && typeof openArticleModal === 'function') {
        document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => openArticleModal(__lastPublishedArtId), 250);
      }
    });

    // Deep-link support: open article directly if URL has #article-<id>
    function checkArticleHashLink() {
      if (location.hash && location.hash.startsWith('#article-')) {
        const aid = location.hash.replace('#article-', '').trim();
        if (aid && typeof openArticleModal === 'function' && ARTICLES.some(a => a.id === aid)) {
          document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => openArticleModal(aid), 350);
        }
      }
    }
    window.addEventListener('DOMContentLoaded', () => setTimeout(checkArticleHashLink, 500));
    window.addEventListener('hashchange', checkArticleHashLink);

    // ==================== CLOUD ACCOUNTS + LIVE ANALYTICS SYNC (FIREBASE) ====================
    let __pendingCloudClicks = 0;
    let __cloudAnalyticsCache = null;

    function syncAccountToCloud(email, accObj) {
      if (!fbDb || !email || !accObj) return;
      const safeKey = email.toLowerCase().replace(/[.$/#[\]]/g, '_');
      fbDb.collection('mawan_live').doc('accounts').set({
        [safeKey]: {
          email: email.toLowerCase(),
          fullName: accObj.fullName || email.split('@')[0],
          password: accObj.password || '',
          updatedAt: new Date().toISOString()
        }
      }, { merge: true }).catch(() => {});
    }

    function syncLoginToCloud(entry) {
      if (!fbDb || !entry) return;
      try {
        fbDb.collection('mawan_live').doc('analytics').set({
          totalLogins: firebase.firestore.FieldValue.increment(1),
          recentLogins: firebase.firestore.FieldValue.arrayUnion({
            name: entry.name,
            method: entry.method,
            time: entry.time,
            ts: Date.now()
          }),
          updatedAt: new Date().toISOString()
        }, { merge: true }).catch(() => {});
      } catch (e) {}
    }

    function flushCloudClicks() {
      if (!fbDb || __pendingCloudClicks <= 0) return;
      const delta = __pendingCloudClicks;
      __pendingCloudClicks = 0;
      try {
        fbDb.collection('mawan_live').doc('analytics').set({
          clicks: firebase.firestore.FieldValue.increment(delta),
          updatedAt: new Date().toISOString()
        }, { merge: true }).catch(() => {});
      } catch (e) {}
    }
    setInterval(flushCloudClicks, 6000);
    window.addEventListener('pagehide', flushCloudClicks);

    function initCloudAnalyticsAndAccounts() {
      if (!fbDb) return;
      // Increment live visitor count once per browser session
      try {
        if (!sessionStorage.getItem('mawan_visit_counted_v1')) {
          sessionStorage.setItem('mawan_visit_counted_v1', '1');
          fbDb.collection('mawan_live').doc('analytics').set({
            visitors: firebase.firestore.FieldValue.increment(1),
            updatedAt: new Date().toISOString()
          }, { merge: true }).catch(() => {});
        }
      } catch (e) {}

      // Pull cloud accounts so users/admin can log in from ANY browser!
      fbDb.collection('mawan_live').doc('accounts').onSnapshot((snap) => {
        if (!snap.exists) return;
        const cloudAccs = snap.data() || {};
        try {
          const local = JSON.parse(localStorage.getItem('mawan_registered_accounts_v1') || '{}');
          Object.values(cloudAccs).forEach(acc => {
            if (acc && acc.email && acc.password) {
              local[acc.email.toLowerCase()] = {
                fullName: acc.fullName || acc.email.split('@')[0],
                email: acc.email.toLowerCase(),
                password: acc.password,
                updatedAt: Date.now()
              };
            }
          });
          localStorage.setItem('mawan_registered_accounts_v1', JSON.stringify(local));
        } catch (e) {}
      }, () => {});

      // Pull live analytics for Admin Dashboard
      fbDb.collection('mawan_live').doc('analytics').onSnapshot((snap) => {
        if (!snap.exists) return;
        __cloudAnalyticsCache = snap.data() || {};
        if (typeof __cloudAnalyticsCache.visitors === 'number') {
          state.analytics.visitors = Math.max(state.analytics.visitors, __cloudAnalyticsCache.visitors);
        }
        if (typeof __cloudAnalyticsCache.clicks === 'number') {
          state.analytics.clicks = Math.max(state.analytics.clicks, __cloudAnalyticsCache.clicks);
        }
        if (Array.isArray(__cloudAnalyticsCache.recentLogins) && __cloudAnalyticsCache.recentLogins.length) {
          const sorted = [...__cloudAnalyticsCache.recentLogins].sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 50);
          state.analytics.logins = sorted;
        }
        const vEl = document.getElementById('kpi-visitors');
        const cEl = document.getElementById('kpi-views');
        const lEl = document.getElementById('kpi-logins');
        if (vEl) vEl.textContent = state.analytics.visitors;
        if (cEl) cEl.textContent = state.analytics.clicks;
        if (lEl) lEl.textContent = state.analytics.logins.length;
      }, () => {});
    }

    // ==================== PALETTE & THEME ENGINE (6 DESIGNS) ====================
    function applySitePalette(paletteId, persist = true) {
      const p = paletteId || localStorage.getItem('mawan_site_palette') || 'orange-white';
      document.documentElement.setAttribute('data-palette', p);
      if (p === 'black-blue' || p === 'black-gold') {
        state.theme = 'dark';
      } else if (persist) {
        state.theme = 'light';
      }
      applyTheme();
      if (persist) {
        try { localStorage.setItem('mawan_site_palette', p); } catch (e) {}
        if (fbDb) {
          fbDb.collection('mawan_live').doc('site_data').set({
            palette: p,
            updatedAt: new Date().toISOString()
          }, { merge: true }).then(() => {
            showToast('تم تغيير التصميم ونشره لكل الزوار والمتصفحات 🎨☁️', 'success');
          }).catch(() => {
            showToast('تم تغيير الألوان محلياً 🎨', 'success');
          });
        } else {
          showToast('تم تغيير ألوان وتصميم الموقع بنجاح 🎨', 'success');
        }
      }
    }
    try {
      const savedPal = localStorage.getItem('mawan_site_palette');
      if (savedPal) document.documentElement.setAttribute('data-palette', savedPal);
    } catch (e) {}

    // Per-button debounce handled cleanly without blocking native links

    // Wire Owner Theme Picker Button & Swatches
    const barThemeBtn = document.getElementById('bar-theme-btn');
    if (barThemeBtn) {
      barThemeBtn.addEventListener('click', () => {
        document.getElementById('owner-fab-menu')?.classList.add('hidden');
        openModal('owner-theme-modal');
      });
    }
    document.querySelectorAll('[data-set-palette]').forEach(btn => {
      btn.addEventListener('click', () => applySitePalette(btn.dataset.setPalette, true));
    });

    // Direct Luxury WhatsApp Message from Calculator
    const calcQuoteBtn = document.getElementById('calc-to-quote-btn');
    if (calcQuoteBtn) {
      calcQuoteBtn.addEventListener('click', () => {
        if (!acquireActionLock(3000)) return;
        const m = getNextTeamMember();
        const gpsLine = window.__userGpsLink ? `\n📍 موقع التسليم (GPS): ${window.__userGpsLink}` : '';
        const luxMsg = `السلام عليكم ورحمة الله وبركاته 🌟\n━━━━━━━━━━━━━━━\n🏗️ *طلب تسعيرة هندسية من موقع موان الرسمي*\n👤 المندوب المختص: أ/ ${m.manager || 'فريق المبيعات'}\n━━━━━━━━━━━━━━━\n📐 *نتائج الحاسبة الهندسية:*\n${window.__lastCalcSummary || 'طلب تسعيرة مواد بناء'}${gpsLine}\n━━━━━━━━━━━━━━━\nبرجاء إرسال أفضل عرض سعر وموعد التوريد المتاح 🙏`;
        showToast(`جارٍ تحويل المقايسة مباشرة لواتساب أ/ ${m.manager || 'موان'} 💬`, 'success');
        window.open(`https://wa.me/${m.intl || normalizeIntl(m.number)}?text=${encodeURIComponent(luxMsg)}`, '_blank', 'noopener');
      });
    }

    
    // ==================== V2 PRO: 30-SEC QUICK-ORDER BAR & OPTIONAL ADMIN PRICE ====================
    const qoBtn = document.getElementById('qo-submit-btn');
    if (qoBtn) {
      qoBtn.addEventListener('click', () => {
        if (!acquireActionLock(3000)) return;
        const prod = document.getElementById('qo-product')?.value || 'مواد بناء';
        const areaRaw = document.getElementById('qo-area')?.value || 'التجمع الخامس|201116111398|أ/ محمود';
        const [areaName, phoneIntl, mgrName] = areaRaw.split('|');
        const qty = (document.getElementById('qo-qty')?.value || '').trim() || 'حسب الاتفاق';
        const gpsLine = window.__userGpsLink ? `\n📍 موقع التسليم (GPS): ${window.__userGpsLink}` : '';
        const msg = `السلام عليكم ورحمة الله وبركاته 👋\n━━━━━━━━━━━━━━━\n⚡ *طلب تسعيرة سريع من موقع Mwan EG*\n👤 المسؤول المختص: ${mgrName}\n🧱 المنتج المطلوب: ${prod}\n📍 المنطقة: ${areaName}\n📦 الكمية التقريبية: ${qty}${gpsLine}\n━━━━━━━━━━━━━━━\nبرجاء إرسال سعر اليوم وموعد التوصيل المتاح 🙏`;
        showToast(`جارٍ التحويل السريع إلى واتساب ${mgrName} (${areaName}) 💬`, 'success');
        window.open(`https://wa.me/${phoneIntl}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      });
    }

    let __editingPriceProdId = null;
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wy-edit-price]');
      if (!btn) return;
      e.stopPropagation();
      const pid = btn.dataset.wyEditPrice;
      const prod = PRODUCTS.find(x => String(x.id) === String(pid));
      if (!prod) return;
      __editingPriceProdId = prod.id;
      const nameEl = document.getElementById('opm-prod-name');
      const inpEl = document.getElementById('opm-price-input');
      if (nameEl) nameEl.textContent = prod.name;
      if (inpEl) inpEl.value = (prod.showPrice && prod.price) ? String(prod.price) : '';
      openModal('owner-price-modal');
    });
    const opmSave = document.getElementById('opm-save-btn');
    if (opmSave) {
      opmSave.addEventListener('click', async () => {
        const prod = PRODUCTS.find(x => String(x.id) === String(__editingPriceProdId));
        if (!prod) return;
        const num = parseFloat((document.getElementById('opm-price-input')?.value || '').trim());
        if (!isNaN(num) && num > 0) {
          prod.price = num;
          prod.showPrice = true;
          showToast(`تم تفعيل عرض السعر (${num.toLocaleString('ar-EG')} ج.م) لهذا المنتج 🏷️`, 'success');
        } else {
          prod.price = 0;
          prod.showPrice = false;
          showToast('تم إخفاء السعر والعودة لـ "متوفر — اطلب تسعيرة اليوم" ✓', 'info');
        }
        renderProducts();
        closeModal('owner-price-modal');
        if (typeof syncLiveToFirebase === 'function') await syncLiveToFirebase(true);
      });
    }
    const opmClear = document.getElementById('opm-clear-btn');
    if (opmClear) {
      opmClear.addEventListener('click', async () => {
        const prod = PRODUCTS.find(x => String(x.id) === String(__editingPriceProdId));
        if (!prod) return;
        prod.price = 0;
        prod.showPrice = false;
        renderProducts();
        closeModal('owner-price-modal');
        showToast('تم إخفاء السعر والعودة لـ "متوفر — اطلب تسعيرة اليوم" ✓', 'info');
        if (typeof syncLiveToFirebase === 'function') await syncLiveToFirebase(true);
      });
    }

    
    // ==================== V2 PRO SILKY SCROLL PROGRESS & BACK-TO-TOP ====================
    (function initSmoothUX() {
      const bar = document.getElementById('v2-scroll-progress');
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const ratio = Math.min(1, Math.max(0, window.scrollY / docH));
          if (bar) bar.style.transform = `scaleX(${ratio})`;
          ticking = false;
        });
      }, { passive: true });
    })();

    
    // ==================== V3 ULTIMATE: PARTNER MANAGER, BACKUP/RESTORE, MARKET PULSE, BUNDLES & LIVE PROOF ====================
    (function initV3Ultimate() {
      // 1. Live Today Date in Market Pulse
      const tdEl = document.getElementById('market-today-date');
      if (tdEl) {
        try { tdEl.textContent = new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) {}
      }

      // 2. Render Saved Market Pulse Note & Optional Prices (empty = hidden)
      function renderMarketPulse() {
        let mp = null;
        try { mp = JSON.parse(localStorage.getItem('mawan_market_pulse_v1') || 'null'); } catch (e) {}
        const noteEl = document.getElementById('market-pulse-note');
        const boxEl = document.getElementById('market-optional-prices-box');
        if (mp && mp.note && noteEl) noteEl.textContent = mp.note;
        if (boxEl) {
          const rows = (mp && Array.isArray(mp.prices)) ? mp.prices : [];
          if (rows.length) {
            boxEl.classList.remove('hidden');
            boxEl.innerHTML = rows.map(r => `<div class="p-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between"><span class="font-extrabold text-navy-900 dark:text-white">${r.item}</span><span class="font-black text-brand-500">${r.price}</span></div>`).join('');
          } else {
            boxEl.classList.add('hidden');
            boxEl.innerHTML = '';
          }
        }
      }
      renderMarketPulse();

      function openMarketModal() {
        let mp = {};
        try { mp = JSON.parse(localStorage.getItem('mawan_market_pulse_v1') || '{}'); } catch (e) {}
        const ni = document.getElementById('om-note-input');
        const pi = document.getElementById('om-prices-input');
        if (ni) ni.value = mp.note || document.getElementById('market-pulse-note')?.textContent || '';
        if (pi) pi.value = (mp.prices || []).map(r => `${r.item} | ${r.price}`).join('\n');
        document.getElementById('owner-fab-menu')?.classList.add('hidden');
        openModal('owner-market-modal');
      }
      document.getElementById('owner-edit-market-btn')?.addEventListener('click', openMarketModal);
      document.getElementById('bar-market-btn')?.addEventListener('click', openMarketModal);
      document.getElementById('om-save-btn')?.addEventListener('click', () => {
        const note = (document.getElementById('om-note-input')?.value || '').trim();
        const rawP = (document.getElementById('om-prices-input')?.value || '').trim();
        const prices = rawP ? rawP.split('\n').map(l => l.split('|')).filter(a => a.length >= 2).map(a => ({ item: a[0].trim(), price: a[1].trim() })) : [];
        try { localStorage.setItem('mawan_market_pulse_v1', JSON.stringify({ note, prices })); } catch (e) {}
        renderMarketPulse();
        closeModal('owner-market-modal');
        showToast('✓ تم تحديث دليل السوق بنجاح', 'success');
      });
      document.getElementById('om-clear-prices-btn')?.addEventListener('click', () => {
        const note = (document.getElementById('om-note-input')?.value || '').trim();
        try { localStorage.setItem('mawan_market_pulse_v1', JSON.stringify({ note, prices: [] })); } catch (e) {}
        renderMarketPulse();
        closeModal('owner-market-modal');
        showToast('✓ تم إخفاء الأسعار من دليل السوق', 'info');
      });

      // 3. Partner Manager & Click Counters
      function getPartnerStats() {
        try { return JSON.parse(localStorage.getItem('mawan_partner_clicks_v1') || '{"محمود":0,"شعبان":0}'); } catch (e) { return { محمود: 0, شعبان: 0 }; }
      }
      function bumpPartnerClick(mgrName) {
        const st = getPartnerStats();
        const key = (mgrName || 'محمود').replace(/^أ\/\s*/, '').trim();
        st[key] = (st[key] || 0) + 1;
        try { localStorage.setItem('mawan_partner_clicks_v1', JSON.stringify(st)); } catch (e) {}
      }
      document.getElementById('float-wa-link')?.addEventListener('click', () => bumpPartnerClick(getNextTeamMember().manager || 'محمود'));
      document.getElementById('float-tel-link')?.addEventListener('click', () => bumpPartnerClick(getNextTeamMember().manager || 'محمود'));

      function renderPartnersModal() {
        const listEl = document.getElementById('owner-partners-list');
        if (!listEl) return;
        const paused = getPausedPartners();
        const st = getPartnerStats();
        const pool = state.phones.length ? state.phones : DEFAULT_PHONES;
        const byPartner = {};
        pool.forEach(p => {
          const k = (p.manager || p.label || 'المبيعات').replace(/^أ\/\s*/, '').trim();
          if (!byPartner[k]) byPartner[k] = [];
          byPartner[k].push(p.number);
        });
        const allNames = Object.keys(byPartner);
        const activeCount = allNames.filter(n => !paused[n]).length || 1;
        const pct = Math.round(100 / activeCount);
        listEl.innerHTML = allNames.map(name => {
          const isP = !!paused[name];
          return `<div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <div>
              <div class="font-black text-sm text-navy-900 dark:text-white">أ/ ${name} <span class="text-[11px] font-bold text-brand-500">(${isP ? '0%' : pct + '%'} • ${st[name] || 0} نقرة)</span></div>
              <div class="text-[11px] text-slate-500" dir="ltr">${byPartner[name].join(' • ')}</div>
            </div>
            <button type="button" data-toggle-partner="${name}" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${isP ? 'bg-rose-500/20 text-rose-500' : 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'}">${isP ? 'مخفي / موقوف' : 'نشط ✓'}</button>
          </div>`;
        }).join('');
      }
      document.getElementById('owner-add-partner-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pName = (document.getElementById('oap-partner-name')?.value || '').trim().replace(/^أ\/\s*/, '');
        const pNum = (document.getElementById('oap-partner-phone')?.value || '').trim();
        if (!pName || !pNum) return;
        const intl = normalizeIntl(pNum);
        state.phones.push({ label: `أ/ ${pName}`, manager: pName, number: pNum, intl });
        try { sessionStorage.removeItem('mawan_session_partner_slot'); } catch (ex) {}
        saveState();
        renderPhones();
        renderPartnersModal();
        e.target.reset();
        showToast(`✓ تمت إضافة أ/ ${pName} وتحديث النسب بالتساوي!`, 'success');
        if (typeof syncLiveToFirebase === 'function') await syncLiveToFirebase(true);
      });
      document.getElementById('bar-partners-btn')?.addEventListener('click', () => {
        document.getElementById('owner-fab-menu')?.classList.add('hidden');
        renderPartnersModal();
        openModal('owner-partners-modal');
      });
      document.getElementById('owner-partners-list')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-toggle-partner]');
        if (!btn) return;
        const name = btn.dataset.togglePartner;
        let paused = {};
        try { paused = JSON.parse(localStorage.getItem('mawan_paused_partners') || '{}'); } catch (e) {}
        paused[name] = !paused[name];
        try { localStorage.setItem('mawan_paused_partners', JSON.stringify(paused)); sessionStorage.removeItem('mawan_session_partner_slot'); } catch (e) {}
        renderPhones();
        renderPartnersModal();
        const _newRep = getNextTeamMember();
        const _fWa = document.getElementById('float-wa-link');
        const _fTel = document.getElementById('float-tel-link');
        if (_fWa && _newRep) _fWa.href = `https://wa.me/${_newRep.intl}?text=${encodeURIComponent('السلام عليكم، أريد التواصل مع أ/ ' + (_newRep.manager || 'موان'))}`;
        if (_fTel && _newRep) _fTel.href = `tel:+${_newRep.intl}`;
        showToast(paused[name] ? `تم إيقاف أ/ ${name} مؤقتاً من التوزيع` : `تم تفعيل أ/ ${name} في التوزيع العادل ✓`, 'info');
      });
      document.getElementById('owner-reset-clicks-btn')?.addEventListener('click', () => {
        try { localStorage.setItem('mawan_partner_clicks_v1', JSON.stringify({ محمود: 0, شعبان: 0 })); } catch (e) {}
        renderPartnersModal();
        showToast('تم تصفير عداد النقرات ✓', 'info');
      });

      // 4. JSON Backup & Restore (Owner)
      document.getElementById('bar-backup-btn')?.addEventListener('click', () => {
        const dump = {
          exportedAt: new Date().toISOString(),
          products: PRODUCTS,
          articles: ARTICLES,
          branches: state.branches,
          phones: state.phones,
          palette: localStorage.getItem('mawan_site_palette') || 'orange-white',
          marketPulse: JSON.parse(localStorage.getItem('mawan_market_pulse_v1') || 'null')
        };
        const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'mawan_backup.json';
        a.click();
        showToast('✓ تم تنزيل النسخة الاحتياطية (mawan_backup.json)', 'success');
      });
      document.getElementById('bar-restore-input')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(String(reader.result || '{}'));
            if (Array.isArray(data.products)) { PRODUCTS.length = 0; PRODUCTS.push(...data.products); renderProducts(); }
            if (Array.isArray(data.articles)) { ARTICLES.length = 0; ARTICLES.push(...data.articles); renderArticles(); }
            if (data.marketPulse) { localStorage.setItem('mawan_market_pulse_v1', JSON.stringify(data.marketPulse)); renderMarketPulse(); }
            if (data.palette && typeof applySitePalette === 'function') applySitePalette(data.palette, true);
            showToast('✓ تم استرجاع النسخة الاحتياطية بنجاح!', 'success');
          } catch (err) {
            showToast('ملف النسخة الاحتياطية غير صالح', 'error');
          }
        };
        reader.readAsText(file);
      });

      // 5. Ready-Made Bundle Order Buttons
      document.querySelectorAll('[data-bundle-order]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!acquireElDebounce(btn, 1800)) return;
          const m = getNextTeamMember();
          bumpPartnerClick(m.manager || 'محمود');
          const msg = `السلام عليكم ورحمة الله وبركاته 👋\nأريد طلب تسعيرة للباقة الجاهزة من موقع Mawan EG:\n📦 *${btn.dataset.bundleOrder}*\n👤 المسؤول المختص: أ/ ${m.manager || 'المبيعات'}`;
          window.open(`https://wa.me/${m.intl}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        });
      });

      
      // 7. 1-Click Local SEO Article Generator (Owner)
      document.getElementById('oaa-auto-gen-btn')?.addEventListener('click', () => {
        const templates = [
          { title: 'دليل اختيار أفضل طوب أحمر وأسمنتي للمباني في التجمع الخامس ومدينة نصر 2026', content: 'اختيار الطوب المناسب يضمن عزل حراري ومتانة عالية للمباني. يوفر موان (Mawan EG) طوب أحمر طفلي وطوب أسمنتي مصمت وبلوك أبيض خفيف بتوريد فوري لبيت الوطن والتجمع الخامس ومدينة نصر ومصر الجديدة مع ضمان المعاينة قبل الدفع.' },
          { title: 'الفرق بين أسمنت طرة ودرة والمقاوم للأساسات في القاهرة الجديدة وجاردينيا', content: 'للقواعد والأساسات المعرضة للأملاح يُنصح دائماً بالأسمنت المقاوم، بينما للأعمدة والأسقف يفضل أسمنت طرة أو درة 42.5N طازج الإنتاج. احصل على توريد مباشر من موان خلال 1–3 ساعات.' },
          { title: 'خطوات تأسيس الدهانات (سيلر + معجون + جوتن / GLC) بأعلى جودة في مصر الجديدة', content: 'للحصول على حوائط ناعمة تدوم سنوات: ابدأ بصنفرة المحارة ثم وجه سيلر مائي عازل ثم 3 سكاكين معجون أكريليك ممتاز وأخيراً وشين بلاستيك جوتن أو GLC المتوفرين فوراً لدى موان.' }
        ];
        const pick = templates[Math.floor(Math.random() * templates.length)];
        const tEl = document.getElementById('oaa-title');
        const cEl = document.getElementById('oaa-content');
        if (tEl) tEl.value = pick.title;
        if (cEl) cEl.value = pick.content;
        showToast('✨ تم توليد مقال SEO جاهز — اضغط حفظ لنشره فوراً!', 'success');
      });

      // 6. Subtle Live Social Proof Pill (Non-blocking, dismissible)
      const proofPill = document.getElementById('live-proof-pill');
      const proofTxt = document.getElementById('live-proof-text');
      const proofMsgs = [
        'تم شحن نقلة طوب وأسمنت لبيت الوطن — التجمع الخامس',
        'طلب جديد: دهانات جوتن ومستلزمات نقاشة — مدينة نصر',
        'توريد نقلة رملة حرش وسن 2 — مصر الجديدة',
        'تم تسليم أسمنت طرة وبلوك أبيض — جاردينيا والتجمع الأول',
        'تأجير سقالات ومعدات بناء — القاهرة الجديدة'
      ];
      let pIdx = 0, proofDismissed = false;
      document.getElementById('live-proof-close')?.addEventListener('click', () => {
        proofDismissed = true;
        proofPill?.classList.add('hidden');
      });
      setTimeout(() => {
        if (proofDismissed || !proofPill) return;
        proofPill.classList.remove('hidden');
        setInterval(() => {
          if (proofDismissed) return;
          pIdx = (pIdx + 1) % proofMsgs.length;
          if (proofTxt) proofTxt.textContent = proofMsgs[pIdx];
        }, 9000);
      }, 6000);
    })();

    
    // ==================== ENTERPRISE LEGAL & POLICIES MODAL HANDLER ====================
    (function initLegalPolicies() {
      const POLICIES = {
        return: {
          title: '🔄 سياسة الاسترجاع والاستبدال — Mawan EG',
          html: `<p><strong>1. حق المعاينة الكاملة قبل الاستلام:</strong> يحق للعميل معاينة جميع خامات البناء (الأسمنت، الطوب، الرمل، السن، الزلط، الدهانات، البلاط، والكيماويات) والتأكد من تاريخ الإنتاج والجودة والكمية قبل التفريغ والسداد.</p>
                 <p><strong>2. الاستبدال أو الاسترجاع الفوري:</strong> في حالة وجود أي اختلاف في المواصفة المتفق عليها أو تلف في العبوات أو الشكاير عند التسليم، تلتزم <strong>Mawan EG</strong> باستبدال الكمية أو استرجاعها فوراً بدون أي رسوم إضافية.</p>
                 <p><strong>3. المواد السائبة (رمل / سن / زلط):</strong> تُعاين على السيارة قبل التفريغ مباشرة؛ وبمجرد موافقة العميل وتفريغ النقلة في الموقع يصعب استرجاعها لطبيعتها.</p>
                 <p><strong>4. العبوات المغلقة (دهانات، كيماويات، لاصق سيتوكس، أسمنت):</strong> يمكن استبدال أو استرجاع العبوات السليمة والمغلقة بحالتها الأصلية خلال <strong>48 ساعة</strong> من تاريخ الفاتورة (تُخصم تكلفة النقل فقط في حالة عدول العميل عن الطلب).</p>
                 <p><strong>5. التواصل لطلبات الاسترجاع:</strong> عبر البريد <strong>info@mawan-eg.com</strong> أو الواتساب المباشر لفرعك.</p>`
        },
        privacy: {
          title: '🔒 سياسة الخصوصية وحماية البيانات — Mawan EG',
          html: `<p><strong>1. البيانات التي نجمعها:</strong> نجمع فقط البيانات الضرورية لتنفيذ طلباتك (الاسم، رقم الهاتف، البريد الإلكتروني عند التسجيل، وموقع التسليم GPS بموافقتك الصريحة فقط).</p>
                 <p><strong>2. استخدام البيانات:</strong> تُستخدم بياناتك حصرياً لتوجيه طلبك إلى أقرب فرع في التجمع الخامس أو جاردينيا أو مدينة نصر أو مصر الجديدة، وتأكيد مواعيد التوصيل، وإرسال كود التحقق (OTP).</p>
                 <p><strong>3. حماية البيانات:</strong> لا نقوم ببيع أو مشاركة أرقام هواتف أو بيانات عملائنا مع أي جهات تسويقية خارجية، وتتم حماية الحسابات عبر بروتوكولات Google Firebase الآمنة.</p>
                 <p><strong>4. حقوقك:</strong> يمكنك طلب تعديل أو حذف بيانات حسابك في أي وقت عبر مراسلتنا على <strong>info@mawan-eg.com</strong>.</p>`
        },
        terms: {
          title: '📜 الشروط والأحكام — Mawan EG',
          html: `<p><strong>1. التسعير اليومي:</strong> نظراً لتغير أسعار مواد البناء يومياً في السوق المصري، يتم تأكيد السعر النهائي عبر الهاتف أو الواتساب وقت الطلب ويظل ثابتاً طوال يوم التوريد المتفق عليه.</p>
                 <p><strong>2. طرق السداد:</strong> نقبل الدفع نقداً عند الاستلام (بعد المعاينة)، أو عبر التحويل الفوري <strong>إنستاباي (InstaPay)</strong>، أو فودافون كاش، أو بطاقات الفيزا والماستركارد.</p>
                 <p><strong>3. تأجير السقالات والمعدات:</strong> يخضع التأجير لاتفاق واضح على المدة وموقع التشغيل مع التزام المستأجر بالمحافظة على سلامة المعدات حتى موعد الاستلام.</p>
                 <p><strong>4. حقوق الملكية:</strong> جميع الحقوق والتصاميم والمحتوى محفوظة لموقع <strong>Mawan EG (mawan-eg.com) © 2026</strong>.</p>`
        },
        shipping: {
          title: '🚚 سياسة الشحن والتوصيل والمعاينة — Mawan EG',
          html: `<p><strong>1. مناطق التغطية الفورية:</strong> نغطي يومياً التجمع الخامس، التجمع الأول، التجمع الثالث، جاردينيا، بيت الوطن، اللوتس، الأندلس، النرجس، الياسمين، البنفسج، الرحاب، مدينتي، الشروق، مدينة نصر (الحي العاشر، السابع، الثامن، عباس العقاد، مكرم عبيد، زهراء مدينة نصر)، مصر الجديدة، شيراتون، النزهة، المقطم، والقاهرة الجديدة.</p>
                 <p><strong>2. مدة التوصيل:</strong> تصل معظم الطلبات خلال <strong>1 إلى 3 ساعات</strong> من تأكيد الطلب، أو في الموعد المحدد الذي يختاره العميل.</p>
                 <p><strong>3. التعتيق والتفريغ:</strong> يُرجى توضيح وجود ونش أو دور مرتفع عند الطلب لتوفير العمالة أو الونش المناسب مع النقلة.</p>`
        }
      };
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-open-policy]');
        if (!btn) return;
        const p = POLICIES[btn.dataset.openPolicy];
        if (!p) return;
        const t = document.getElementById('legal-policy-title');
        const b = document.getElementById('legal-policy-body');
        if (t) t.textContent = p.title;
        if (b) b.innerHTML = p.html;
        openModal('legal-policy-modal');
      });
    })();

    
    // ==================== V4 MEGA: INSTANT 80-BRAND DIRECTORY SEARCH ====================
    document.getElementById('brand-dir-search')?.addEventListener('input', (e) => {
      const q = (e.target.value || '').trim().toLowerCase();
      document.querySelectorAll('#brands-directory .brand-pill').forEach(pill => {
        pill.style.display = (!q || pill.textContent.toLowerCase().includes(q)) ? '' : 'none';
      });
    });

    
    // ==================== V5 MEGA: SECTION TOGGLES, AI ARTICLE GENERATOR + LIVE GEMINI API, QUICK COMPARE ====================
    (function initV5Mega() {
      // 1. Section Visibility Toggles
      const SEC_TOGGLE_KEY = 'mawan_hidden_sections_v1';
      const SECTIONS_META = [
        { id: 'quick-order-bar', name: '⚡ شريط الطلب السريع (30 ثانية)' },
        { id: 'categories', name: '📦 أقسام مواد البناء' },
        { id: 'products', name: '🛒 متجر المنتجات' },
        { id: 'videos', name: '🎬 فيديوهات وجولات الفروع' },
        { id: 'calculator', name: '📐 الحاسبة الهندسية الذكية' },
        { id: 'brands-strip', name: '🏷️ شريط الماركات' },
        { id: 'bundles-section', name: '🎁 دليل السوق والباقات الجاهزة' },
        { id: 'deliveries-showcase', name: '🚚 توريداتنا على أرض الواقع' },
        { id: 'brands-directory', name: '📚 دليل الشركات والماركات' },
        { id: 'quick-compare-section', name: '⚖️ مقارنة الخامات والماركات' },
        { id: 'maps', name: '📍 الخرائط والفروع' },
        { id: 'reviews', name: '⭐ تقييمات العملاء' },
        { id: 'articles', name: '📝 المقالات والنصائح' },
        { id: 'faq', name: '❓ الأسئلة الشائعة (FAQ)' },
        { id: 'live-proof-pill', name: '🔔 إشعارات الطلبات المباشرة' }
      ];
      function getHiddenSecs() {
        try { return JSON.parse(localStorage.getItem(SEC_TOGGLE_KEY) || '{}'); } catch (e) { return {}; }
      }
      function applyHiddenSecs() {
        const hid = getHiddenSecs();
        SECTIONS_META.forEach(s => {
          const el = document.getElementById(s.id);
          if (el) el.style.display = hid[s.id] ? 'none' : '';
        });
      }
      applyHiddenSecs();

      function renderSectionsModal() {
        const listEl = document.getElementById('owner-sections-list');
        if (!listEl) return;
        const hid = getHiddenSecs();
        listEl.innerHTML = SECTIONS_META.map(s => {
          const isOff = !!hid[s.id];
          return `<div class="p-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <span class="font-bold text-navy-900 dark:text-white">${s.name}</span>
            <button type="button" data-toggle-sec="${s.id}" class="px-3 py-1.5 rounded-lg text-[11px] font-black ${isOff ? 'bg-rose-500/20 text-rose-500' : 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'}">${isOff ? 'موقوف (مخفي)' : 'شغّال ✓'}</button>
          </div>`;
        }).join('');
      }
      document.getElementById('bar-sections-btn')?.addEventListener('click', () => {
        document.getElementById('owner-fab-menu')?.classList.add('hidden');
        renderSectionsModal();
        openModal('owner-sections-modal');
      });
      document.getElementById('owner-sections-list')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-toggle-sec]');
        if (!btn) return;
        const sid = btn.dataset.toggleSec;
        const hid = getHiddenSecs();
        hid[sid] = !hid[sid];
        try { localStorage.setItem(SEC_TOGGLE_KEY, JSON.stringify(hid)); } catch (ex) {}
        applyHiddenSecs();
        renderSectionsModal();
        showToast(hid[sid] ? 'تم إخفاء القسم مؤقتاً' : 'تم تشغيل القسم ✓', 'info');
      });
      document.getElementById('owner-sections-reset-btn')?.addEventListener('click', () => {
        try { localStorage.removeItem(SEC_TOGGLE_KEY); } catch (ex) {}
        applyHiddenSecs();
        renderSectionsModal();
        showToast('✓ تم تشغيل وإظهار جميع أقسام الموقع', 'success');
      });

      // 2. AI Article Generator + Live Gemini API Settings
      const API_KEY_STORE = 'mawan_gemini_api_key_v1';
      document.getElementById('bar-ai-gen-btn')?.addEventListener('click', () => {
        document.getElementById('owner-fab-menu')?.classList.add('hidden');
        const inp = document.getElementById('owner-gemini-api-key');
        if (inp) inp.value = localStorage.getItem(API_KEY_STORE) || '';
        openModal('owner-ai-gen-modal');
      });
      document.getElementById('owner-save-api-btn')?.addEventListener('click', () => {
        const k = (document.getElementById('owner-gemini-api-key')?.value || '').trim();
        if (k && (k.startsWith('ghp_') || k.startsWith('github_pat_'))) {
          showToast('⚠️ هذا توكن GitHub وليس مفتاح Gemini API — مفتاح الذكاء الاصطناعي يبدأ بـ AIza (أو اتركه فارغاً للوضع المدمج)', 'error');
          return;
        }
        try {
          if (k) localStorage.setItem(API_KEY_STORE, k);
          else localStorage.removeItem(API_KEY_STORE);
        } catch (e) {}
        showToast(k ? '✓ تم حفظ مفتاح Gemini API وتفعيله للذكاء الاصطناعي وتوليد المقالات' : 'تم التفعيل بالوضع المدمج تلقائياً ✓', 'success');
      });
      document.getElementById('ai-gen-run-btn')?.addEventListener('click', async () => {
        const topic = (document.getElementById('ai-gen-topic')?.value || '').trim() || 'مواد البناء والتشطيب';
        const area = document.getElementById('ai-gen-area')?.value || 'التجمع الخامس';
        const prev = document.getElementById('ai-gen-preview');
        const runBtn = document.getElementById('ai-gen-run-btn');
        if (runBtn) { runBtn.disabled = true; runBtn.textContent = 'جارٍ التوليد...'; }
        let generated = '';
        try {
          generated = await callMawanGemini(`اكتب مقال SEO عربي عملي ومختصر (150 كلمة) لمتجر موان لمواد البناء (Mawan EG) حول: "${topic}" في منطقة "${area}"، بدون ذكر أسعار ثابتة، مع نصيحة هندسية وتوصيل خلال 1-3 ساعات.`);
        } catch (err) { generated = ''; }
        if (!generated) {
          generated = `دليل موان الشامل حول ${topic} في ${area}:\n\nعند التجهيز لمشروع البناء أو التشطيب في ${area}، يُنصح دائماً باختيار خامات معتمدة وحديثة الإنتاج لضمان أعلى متانة وتقليل نسبة الهالك. يوفر متجر موان (Mawan EG) توريداً فورياً خلال 1 إلى 3 ساعات لحد باب الموقع في ${area} والمناطق المجاورة مع إمكانية المعاينة قبل الدفع، وخيارات سداد مرنة (كاش، إنستاباي، فودافون كاش، فيزا). استخدم حاسبة موان الهندسية لحساب كميتك بدقة ثم اطلب تسعيرة اليوم مباشرة عبر واتساب.`;
        }
        generated = String(generated || '')
          .replace(/^#{1,6}\s*/gm, '')
          .replace(/\*\*(.*?)\*\*/g, '$1')
          .replace(/\*(.*?)\*/g, '$1')
          .replace(/`+/g, '')
          .replace(/^\s*[-*]\s+/gm, '• ')
          .trim();
        if (prev) prev.value = generated;
        if (runBtn) { runBtn.disabled = false; runBtn.textContent = '✨ توليد مقال SEO الآن'; }
        showToast('✓ تم توليد المقال وجاهز للمراجعة والنشر!', 'success');
      });
      document.getElementById('ai-gen-publish-btn')?.addEventListener('click', async () => {
        const topic = cleanArticleText(document.getElementById('ai-gen-topic')?.value || '');
        const area = document.getElementById('ai-gen-area')?.value || 'التجمع الخامس';
        const body = cleanArticleText(document.getElementById('ai-gen-preview')?.value || '');
        if (!topic || !body) { showToast('اضغط توليد المقال أولاً قبل النشر', 'error'); return; }
        if (typeof ARTICLES !== 'undefined') {
          const newArt = {
            id: 'art_ai_' + Date.now(),
            title: `${topic} — ${area}`,
            group: 'تأسيس',
            category: `دليل البناء — ${area}`,
            readTime: '3 دقائق',
            img: 'assets/images/101720.webp',
            excerpt: body.slice(0, 120) + '...',
            content: body
          };
          ARTICLES.unshift(newArt);
          if (typeof renderArticles === 'function') renderArticles('all');
          try { localStorage.setItem('mawan_articles_v6', JSON.stringify(ARTICLES)); } catch (e) {}
          closeModal('owner-ai-gen-modal');
          if (typeof syncLiveToFirebase === 'function') await syncLiveToFirebase(false);
          showArticlePublishedSuccess(newArt);
        }
      });

      // 3. Interactive Quick Materials Comparison Table
      const QCMP_DATA = {
        bricks: {
          cols: ['الخامة', 'أفضل استخدام', 'العزل والمتانة', 'التوريد الفوري'],
          rows: [
            ['طوب أحمر طفلي', 'الحوائط الداخلية والخارجية', 'قوة تحمل ممتازة واقتصادي', 'عربيات كاملة — 1–3 ساعات'],
            ['طوب أسمنتي مصمت', 'الحمامات والمطابخ والأساسات', 'مقاوم للرطوبة والأحمال الثقيلة', 'متوفر يومياً بالتجمع ومدينة نصر'],
            ['بلوك أبيض خفيف', 'الأدوار العليا والفيلات', 'عزل حراري وصوتي فائق وخفيف الوزن', 'متوفر بمقاسات متعددة']
          ]
        },
        cement: {
          cols: ['النوع / الماركة', 'المواصفة', 'الاستخدام المثالي', 'التوفر'],
          rows: [
            ['أسمنت طرة / درة 42.5N', 'بورتلاندي عادي ممتاز', 'الخرسانة المسلحة والأعمدة والأسقف', 'إنتاج طازج يومياً'],
            ['أسمنت السويس / لافارج', 'قوة تماسك عالية', 'المباني والمحارة والتشطيب', 'توريد فوري بالطن والشيكارة'],
            ['أسمنت مقاوم للكبريتات', 'مقاوم للأملاح والرطوبة', 'الأساسات والقواعد والتربة الرطبة', 'متوفر فوراً للمواقع']
          ]
        },
        paint: {
          cols: ['الماركة', 'أبرز ميزة', 'مناسب لـ', 'مستلزمات متوفرة'],
          rows: [
            ['دهانات جوتن (Jotun)', 'ثبات ألوان وقابلية غسيل فائقة', 'الشقق الفاخرة والواجهات', 'سيلر + معجون + رولات'],
            ['دهانات GLC', 'تغطية ممتازة وسعر اقتصادي', 'تشطيب الشقق والمشاريع', 'بلاستيك مط وربع لامع'],
            ['دهانات سايبس (Sipes)', 'متانة عالية وسهولة فرد', 'الحوائط الداخلية والخارجية', 'طقم نقاشة متكامل']
          ]
        },
        steel: {
          cols: ['الشركة', 'المقاسات', 'المطابقة القياسية', 'الشحن'],
          rows: [
            ['حديد عز', '10 / 12 / 16 مم وأكثر', 'أعلى جودة معتمدة للخرسانة', 'توريد مباشر بالطن للموقع'],
            ['حديد بشاي', 'جميع المقاسات الإنشائية', 'صلابة عالية ومعتمد هندسياً', 'تغطية القاهرة الجديدة ومدينة نصر'],
            ['حديد المصريين', 'مقاسات الأساسات والأسقف', 'مطابق للكود المصري للبناء', 'شحن سريع مع تفريغ']
          ]
        }
      };
      function renderQcmp(key) {
        const wrap = document.getElementById('qcmp-table-wrap');
        const d = QCMP_DATA[key] || QCMP_DATA.bricks;
        if (!wrap) return;
        wrap.innerHTML = `<table class="w-full text-xs sm:text-sm text-right border-collapse">
          <thead><tr class="bg-navy-900 text-white">${d.cols.map(c => `<th class="p-3 font-black">${c}</th>`).join('')}</tr></thead>
          <tbody>${d.rows.map(r => `<tr class="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-navy-950/60">${r.map((cell, i) => `<td class="p-3 ${i === 0 ? 'font-black text-brand-600 dark:text-brand-400' : 'text-slate-700 dark:text-slate-300 font-semibold'}">${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>`;
      }
      renderQcmp('bricks');
      document.querySelectorAll('.qcmp-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.qcmp-tab').forEach(b => { b.classList.remove('bg-brand-500','text-white'); b.classList.add('bg-slate-100','dark:bg-slate-800','text-slate-700','dark:text-slate-200'); });
          btn.classList.add('bg-brand-500','text-white'); btn.classList.remove('bg-slate-100','dark:bg-slate-800','text-slate-700','dark:text-slate-200');
          renderQcmp(btn.dataset.qcmp);
        });
      });
    })();

    lucide.createIcons();
    });
