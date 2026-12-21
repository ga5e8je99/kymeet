/**
 * KYMEET Perfumes — Authentic Egyptian Luxury Fragrance Storefront Data
 * Real brands, collections, EGP pricing, olfactory pyramids, articles, and governorates.
 */

window.KYMEET_DATA = {
  FREE_SHIPPING_THRESHOLD: 2500,
  PROMO_CODE: 'KYMEET10',
  PROMO_RATE: 0.10,

  brands: [
    { id: 'GISSAH', name: 'GISSAH', ar: 'قصة', origin: 'الكويت • الخليج', originEn: 'Kuwait • Gulf Niche', count: 6 },
    { id: 'IBRAQ', name: 'IBRAQ', ar: 'إبراق', origin: 'السعودية • إبراهيم القرشي', originEn: 'Saudi Arabia • Ibraheem AlQurashi', count: 4 },
    { id: 'RAYHAAN', name: 'RAYHAAN', ar: 'ريحان', origin: 'الإمارات', originEn: 'United Arab Emirates', count: 3 },
    { id: 'LATTAFA', name: 'LATTAFA', ar: 'لطافة', origin: 'الإمارات', originEn: 'United Arab Emirates', count: 1 },
    { id: 'PARIS CORNER', name: 'PARIS CORNER', ar: 'باريس كورنر', origin: 'الإمارات', originEn: 'United Arab Emirates', count: 1 },
    { id: 'ARABIYAT', name: 'ARABIYAT', ar: 'عربيات برستيج', origin: 'الإمارات', originEn: 'United Arab Emirates', count: 1 },
    { id: 'OUD ELITE', name: 'OUD ELITE', ar: 'نخبة العود', origin: 'السعودية', originEn: 'Saudi Arabia', count: 1 },
  ],

  products: [
    {
      id: 'gissah-sky',
      brand: 'GISSAH',
      brandAr: 'قصة',
      name: 'Gissah Sky',
      nameAr: 'قصة سكاي',
      price: 5300,
      oldPrice: 5800,
      volume: '200ml',
      concentration: 'Extrait de Parfum',
      gender: 'unisex',
      occasion: 'oriental',
      tags: ['bestseller', 'new'],
      badge: 'حصري',
      badgeEn: 'Exclusive',
      rating: 4.9,
      reviews: 64,
      longevity: 96,
      sillage: 92,
      image: 'assets/images/perfume-oriental.jpg',
      descriptionAr: 'تحفة فاخرة من دار قصة بحجم 200 مل، تمزج بين فخامة الزعفران الذهبي وعمق العود الكمبودي ولمسات العنبر الدافئ لحضور ملكي لا يُنسى.',
      descriptionEn: 'An opulent 200ml masterpiece from Gissah blending golden saffron, deep Cambodian oud, and warm amber for an unforgettable regal trail.',
      notes: {
        top: ['الزعفران', 'البرغموت', 'الفلفل الوردي'],
        heart: ['العود الكمبودي', 'الورد الدمشقي', 'الجلد الفاخر'],
        base: ['العنبر الدافئ', 'خشب الصندل', 'المسك الأبيض']
      },
      notesEn: {
        top: ['Saffron', 'Bergamot', 'Pink Pepper'],
        heart: ['Cambodian Oud', 'Damask Rose', 'Fine Leather'],
        base: ['Warm Amber', 'Sandalwood', 'White Musk']
      }
    },
    {
      id: 'gissah-rogue',
      brand: 'GISSAH',
      brandAr: 'قصة',
      name: 'Gissah Rogue',
      nameAr: 'قصة روج',
      price: 1999,
      oldPrice: 2250,
      volume: '200ml',
      concentration: 'Eau de Parfum',
      gender: 'men',
      occasion: 'night',
      tags: ['bestseller', 'new'],
      badge: 'الأكثر مبيعاً',
      badgeEn: 'Bestseller',
      rating: 4.9,
      reviews: 112,
      longevity: 91,
      sillage: 88,
      image: 'assets/images/perfume-night.jpg',
      descriptionAr: 'عطر جريء وغامض للمساء والمناسبات الخاصة، يجمع بين التوابل الدافئة والباتشولي الداكن مع قاعدة خشبية ساحرة تدوم طويلاً.',
      descriptionEn: 'A bold, magnetic evening fragrance uniting warm spices and dark patchouli with an alluring long-lasting woody base.',
      notes: {
        top: ['الهيل', 'الفلفل الأسود', 'الجريب فروت'],
        heart: ['الباتشولي', 'الخزامى', 'أوراق البنفسج'],
        base: ['خشب الأرز', 'التونكا', 'العنبر الأسود']
      },
      notesEn: {
        top: ['Cardamom', 'Black Pepper', 'Grapefruit'],
        heart: ['Patchouli', 'Lavender', 'Violet Leaf'],
        base: ['Cedarwood', 'Tonka Bean', 'Black Amber']
      }
    },
    {
      id: 'gissah-one-only',
      brand: 'GISSAH',
      brandAr: 'قصة',
      name: 'Gissah One & Only',
      nameAr: 'قصة ون آند أونلي',
      price: 1999,
      oldPrice: null,
      volume: '200ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'fresh',
      tags: ['new'],
      badge: 'وصل حديثاً',
      badgeEn: 'New Arrival',
      rating: 4.8,
      reviews: 47,
      longevity: 85,
      sillage: 82,
      image: 'assets/images/perfume-signature.jpg',
      descriptionAr: 'توقيع عطري عصري يوازن بين الانتعاش الفاكهي المشرق ودفء الأخشاب البيضاء، مناسب للاستخدام اليومي والعمل طوال العام.',
      descriptionEn: 'A modern signature balancing luminous fruity freshness with smooth white woods, crafted for effortless all-season wear.',
      notes: {
        top: ['الكمثرى', 'الماندرين الإيطالي', 'البرغموت'],
        heart: ['الياسمين', 'زهر البرتقال', 'خشب الكشمير'],
        base: ['المسك النظيف', 'الأمبروكسان', 'خشب الأرز']
      },
      notesEn: {
        top: ['Pear', 'Italian Mandarin', 'Bergamot'],
        heart: ['Jasmine', 'Orange Blossom', 'Cashmere Wood'],
        base: ['Clean Musk', 'Ambroxan', 'Cedarwood']
      }
    },
    {
      id: 'gissah-la-luna',
      brand: 'GISSAH',
      brandAr: 'قصة',
      name: 'Gissah La Luna',
      nameAr: 'قصة لا لونا',
      price: 1999,
      oldPrice: 2150,
      volume: '200ml',
      concentration: 'Eau de Parfum',
      gender: 'women',
      occasion: 'night',
      tags: ['bestseller', 'new'],
      badge: 'أنوثة فاخرة',
      badgeEn: 'Signature',
      rating: 4.9,
      reviews: 89,
      longevity: 90,
      sillage: 86,
      image: 'assets/images/perfume-musk.jpg',
      descriptionAr: 'عطر نسائي حالم مستوحى من سحر القمر، يفيض بالياسمين الأبيض والفانيليا الكريمية وخشب الصندل الناعم.',
      descriptionEn: 'A dreamy feminine fragrance inspired by moonlight, blooming with white jasmine, creamy vanilla, and velvety sandalwood.',
      notes: {
        top: ['التوت الأحمر', 'الكمثرى', 'زهر اللوز'],
        heart: ['الياسمين السامباك', 'الفاوانيا', 'مسك الروم'],
        base: ['فانيليا مدغشقر', 'البرالين', 'خشب الصندل']
      },
      notesEn: {
        top: ['Red Berries', 'Pear', 'Almond Blossom'],
        heart: ['Jasmine Sambac', 'Peony', 'Tuberose'],
        base: ['Madagascar Vanilla', 'Praline', 'Sandalwood']
      }
    },
    {
      id: 'gissah-hudson',
      brand: 'GISSAH',
      brandAr: 'قصة',
      name: 'Gissah Hudson',
      nameAr: 'قصة هدسون',
      price: 1999,
      oldPrice: null,
      volume: '200ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'oriental',
      tags: ['bestseller'],
      badge: 'الأكثر طلباً',
      badgeEn: 'Popular',
      rating: 4.8,
      reviews: 73,
      longevity: 93,
      sillage: 89,
      image: 'assets/images/perfume-oriental.jpg',
      descriptionAr: 'إصدار شهير بطابع شرقي عصري متوازن، يبدأ بانتعاش التوت الأسود والزعفران ويستقر على طبقة غنية من العنبر والجلد.',
      descriptionEn: 'An iconic modern oriental opening with blackcurrant and saffron before settling into rich amber and supple leather.',
      notes: {
        top: ['الكشمش الأسود', 'الزعفران', 'الليمون'],
        heart: ['الورد التركي', 'البخور الناعم', 'إبرة الراعي'],
        base: ['العنبر', 'الجلد', 'نجيل الهند']
      },
      notesEn: {
        top: ['Blackcurrant', 'Saffron', 'Lemon'],
        heart: ['Turkish Rose', 'Soft Incense', 'Geranium'],
        base: ['Amber', 'Leather', 'Vetiver']
      }
    },
    {
      id: 'gissah-oryx',
      brand: 'GISSAH',
      brandAr: 'قصة',
      name: 'Gissah Oryx',
      nameAr: 'قصة أوريكس',
      price: 1900,
      oldPrice: null,
      volume: '200ml',
      concentration: 'Eau de Parfum',
      gender: 'men',
      occasion: 'oriental',
      tags: ['new'],
      badge: 'إصدار مميز',
      badgeEn: 'Distinctive',
      rating: 4.7,
      reviews: 34,
      longevity: 88,
      sillage: 85,
      image: 'assets/images/perfume-night.jpg',
      descriptionAr: 'عطر رجالي مستوحى من أصالة الصحراء العربية، يجمع بين اللبان الفاخر وخشب الغاياك ولمسة جلدية راقية.',
      descriptionEn: 'A masculine scent inspired by Arabian heritage, pairing noble frankincense and guaiac wood with refined leather.',
      notes: {
        top: ['اللبان', 'البرغموت', 'جوزة الطيب'],
        heart: ['خشب الغاياك', 'المريمية', 'الزعفران'],
        base: ['الجلد الداكن', 'العنبر', 'الطحلب']
      },
      notesEn: {
        top: ['Frankincense', 'Bergamot', 'Nutmeg'],
        heart: ['Guaiac Wood', 'Sage', 'Saffron'],
        base: ['Dark Leather', 'Amber', 'Oakmoss']
      }
    },
    {
      id: 'ibraq-c2a',
      brand: 'IBRAQ',
      brandAr: 'إبراق',
      name: 'Ibraq C2A',
      nameAr: 'إبراق C2A',
      price: 1500,
      oldPrice: 1650,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'night',
      tags: ['bestseller'],
      badge: 'الأكثر مبيعاً',
      badgeEn: 'Bestseller',
      rating: 4.9,
      reviews: 95,
      longevity: 92,
      sillage: 88,
      image: 'assets/images/perfume-night.jpg',
      descriptionAr: 'أحد أنجح إصدارات إبراق (إبراهيم القرشي)، تركيبة نيش عصرية آسرة تمنحك فوحاناً متألقاً وثباتاً استثنائياً في السهرات.',
      descriptionEn: 'One of Ibraq’s most coveted creations — a captivating niche composition delivering radiant projection and impressive evening longevity.',
      notes: {
        top: ['البرغموت', 'الفلفل الوردي', 'التفاح الأخضر'],
        heart: ['العنبر الأبيض', 'خشب الأرز', 'الياسمين'],
        base: ['المسك الفاخر', 'الفانيليا المدخنة', 'الباتشولي']
      },
      notesEn: {
        top: ['Bergamot', 'Pink Pepper', 'Green Apple'],
        heart: ['White Amber', 'Cedarwood', 'Jasmine'],
        base: ['Fine Musk', 'Smoky Vanilla', 'Patchouli']
      }
    },
    {
      id: 'ibraq-arabian-tobacco',
      brand: 'IBRAQ',
      brandAr: 'إبراق',
      name: 'Arabian Tobacco',
      nameAr: 'أرابيان توباكو — إبراق',
      price: 1400,
      oldPrice: 1550,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'oriental',
      tags: ['bestseller'],
      badge: 'ملك الشتاء',
      badgeEn: 'Winter Icon',
      rating: 4.9,
      reviews: 128,
      longevity: 95,
      sillage: 91,
      image: 'assets/images/perfume-oriental.jpg',
      descriptionAr: 'أيقونة العطور الشتوية في مصر: أوراق التبغ العربي العسلية ممزوجة بالقرفة الدافئة والفانيليا والعود الناعم لإحساس فخم لا يقاوم.',
      descriptionEn: 'Egypt’s favorite winter icon: honeyed Arabian tobacco leaves swirled with warm cinnamon, rich vanilla, and smooth oud.',
      notes: {
        top: ['القرفة السيلانية', 'الزنجبيل', 'الفلفل الوردي'],
        heart: ['أوراق التبغ العربي', 'العسل الذهبي', 'الكاكاو'],
        base: ['فانيليا بوربون', 'حبوب التونكا', 'العود الناعم']
      },
      notesEn: {
        top: ['Ceylon Cinnamon', 'Ginger', 'Pink Pepper'],
        heart: ['Arabian Tobacco', 'Golden Honey', 'Cacao'],
        base: ['Bourbon Vanilla', 'Tonka Bean', 'Smooth Oud']
      }
    },
    {
      id: 'ibraq-emerald-soul',
      brand: 'IBRAQ',
      brandAr: 'إبراق',
      name: 'Emerald Soul Diamond',
      nameAr: 'إيميرالد سول دايموند',
      price: 1350,
      oldPrice: null,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'fresh',
      tags: ['new'],
      badge: 'فخم ومنعش',
      badgeEn: 'Fresh Luxury',
      rating: 4.8,
      reviews: 52,
      longevity: 87,
      sillage: 84,
      image: 'assets/images/perfume-signature.jpg',
      descriptionAr: 'توليفة زمردية متألقة تجمع بين نضارة الحمضيات والأعشاب العطرية مع لمسة خشبية مخملية تناسب الصباح والمساء.',
      descriptionEn: 'A luminous emerald blend marrying crisp citrus and aromatic herbs with velvety woods for day-to-night versatility.',
      notes: {
        top: ['البرغموت الصقلي', 'الليمون الأخضر', 'النعناع'],
        heart: ['إكليل الجبل', 'الشاي الأخضر', 'السوسن'],
        base: ['الأمبروكسان', 'خشب الصندل', 'المسك الأبيض']
      },
      notesEn: {
        top: ['Sicilian Bergamot', 'Lime', 'Mint'],
        heart: ['Rosemary', 'Green Tea', 'Iris'],
        base: ['Ambroxan', 'Sandalwood', 'White Musk']
      }
    },
    {
      id: 'ibraq-musk-powder',
      brand: 'IBRAQ',
      brandAr: 'إبراق',
      name: 'Musk Powder',
      nameAr: 'مسك باودر — إبراق',
      price: 1000,
      oldPrice: 1150,
      volume: '75ml',
      concentration: 'Eau de Parfum',
      gender: 'women',
      occasion: 'musk',
      tags: ['bestseller'],
      badge: 'نعومة فائقة',
      badgeEn: 'Soft Musk',
      rating: 4.9,
      reviews: 104,
      longevity: 88,
      sillage: 80,
      image: 'assets/images/perfume-musk.jpg',
      descriptionAr: 'رائحة النظافة الملكية في أبهى صورها؛ مسك أبيض بودري ناعم مع زهور القطن والسوسن لمنحك هالة هادئة وجذابة طوال اليوم.',
      descriptionEn: 'Regal cleanliness bottled: delicate powdery white musk wrapped in cotton flower and soft iris for a serene daily aura.',
      notes: {
        top: ['زهور القطن', 'الألدهيدات الناعمة', 'البرغموت'],
        heart: ['البودرة المخملية', 'السوسن الأبيض', 'الياسمين'],
        base: ['المسك الأبيض النقي', 'الفانيليا الخفيفة', 'خشب الكشمير']
      },
      notesEn: {
        top: ['Cotton Flower', 'Soft Aldehydes', 'Bergamot'],
        heart: ['Velvet Powder', 'White Iris', 'Jasmine'],
        base: ['Pure White Musk', 'Light Vanilla', 'Cashmere Wood']
      }
    },
    {
      id: 'ibraq-mini-musk',
      brand: 'IBRAQ',
      brandAr: 'إبراق',
      name: 'Mini Musk Collection',
      nameAr: 'ميني مسك — إبراق',
      price: 800,
      oldPrice: null,
      volume: '35ml',
      concentration: 'Extrait de Parfum',
      gender: 'women',
      occasion: 'musk',
      tags: ['new'],
      badge: 'مثالي للهدايا',
      badgeEn: 'Gift Choice',
      rating: 4.8,
      reviews: 61,
      longevity: 89,
      sillage: 78,
      image: 'assets/images/perfume-musk.jpg',
      descriptionAr: 'حجم عملي أنيق لحقيبة اليد بتركيز إكستريت غني من المسك الفاخر والزهور البيضاء، خيار رائع للتجربة أو الإهداء.',
      descriptionEn: 'An elegant travel-ready extrait concentration of velvety musk and white blossoms — ideal for handbags or gifting.',
      notes: {
        top: ['زهر اللوز', 'الخوخ الأبيض'],
        heart: ['الورد الأبيض', 'المسك الكريمي'],
        base: ['العنبر الخفيف', 'المسك الحريري']
      },
      notesEn: {
        top: ['Almond Blossom', 'White Peach'],
        heart: ['White Rose', 'Creamy Musk'],
        base: ['Soft Amber', 'Silky Musk']
      }
    },
    {
      id: 'rayhaan-vantage',
      brand: 'RAYHAAN',
      brandAr: 'ريحان',
      name: 'Rayhaan Vantage',
      nameAr: 'ريحان فانتاج',
      price: 1650,
      oldPrice: 1800,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'men',
      occasion: 'night',
      tags: ['bestseller', 'new'],
      badge: 'فوحان قوي',
      badgeEn: 'High Sillage',
      rating: 4.8,
      reviews: 58,
      longevity: 90,
      sillage: 89,
      image: 'assets/images/perfume-night.jpg',
      descriptionAr: 'عطر رجالي واثق من دار ريحان يجمع بين الحمضيات الداكنة والتوابل الأروماتية مع قاعدة عنبرية خشبية شديدة الثبات.',
      descriptionEn: 'A confident masculine statement from Rayhaan combining crisp aromatics and warm spices over a tenacious woody-amber drydown.',
      notes: {
        top: ['البرغموت', 'الأناناس', 'الفلفل الأسود'],
        heart: ['الخزامى', 'إبرة الراعي', 'خشب البتولا'],
        base: ['الأمبروكسان', 'الطحلب', 'العنبر الرمادي']
      },
      notesEn: {
        top: ['Bergamot', 'Pineapple', 'Black Pepper'],
        heart: ['Lavender', 'Geranium', 'Birch Wood'],
        base: ['Ambroxan', 'Oakmoss', 'Ambergris']
      }
    },
    {
      id: 'rayhaan-italia',
      brand: 'RAYHAAN',
      brandAr: 'ريحان',
      name: 'Rayhaan Italia',
      nameAr: 'ريحان إيطاليا',
      price: 1500,
      oldPrice: null,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'fresh',
      tags: ['new'],
      badge: 'منعش عصري',
      badgeEn: 'Fresh Icon',
      rating: 4.7,
      reviews: 41,
      longevity: 84,
      sillage: 82,
      image: 'assets/images/perfume-signature.jpg',
      descriptionAr: 'انتعاش ساحل أمالفي الإيطالي بلمسة فاخرة: ليمون صقلي، خزامى وعسل أبيض مع دفء التبغ الناعم والفانيليا.',
      descriptionEn: 'Amalfi coast radiance with a refined twist: Sicilian citrus, lavender, and white honey warmed by subtle vanilla.',
      notes: {
        top: ['ليمون صقلية', 'البرغموت', 'الخزامى'],
        heart: ['العسل الأبيض', 'الياسمين', 'القرفة الناعمة'],
        base: ['التونكا', 'الفانيليا', 'أوراق التبغ']
      },
      notesEn: {
        top: ['Sicilian Lemon', 'Bergamot', 'Lavender'],
        heart: ['White Honey', 'Jasmine', 'Soft Cinnamon'],
        base: ['Tonka Bean', 'Vanilla', 'Tobacco Leaf']
      }
    },
    {
      id: 'rayhaan-aura',
      brand: 'RAYHAAN',
      brandAr: 'ريحان',
      name: 'Rayhaan Aura',
      nameAr: 'ريحان أورا',
      price: 1500,
      oldPrice: null,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'women',
      occasion: 'musk',
      tags: ['new'],
      badge: 'أنثوي ناعم',
      badgeEn: 'Radiant',
      rating: 4.8,
      reviews: 36,
      longevity: 86,
      sillage: 81,
      image: 'assets/images/perfume-musk.jpg',
      descriptionAr: 'هالة زهرية مضيئة من الفواكه البيضاء والورد والمسك المخملي، تمنحك حضوراً أنيقاً في النهار والمناسبات الراقية.',
      descriptionEn: 'A luminous floral aura of white fruits, rose petals, and cashmere musk designed for refined daytime elegance.',
      notes: {
        top: ['الليتشي', 'الكمثرى', 'البرغموت'],
        heart: ['الورد التركي', 'الفاوانيا', 'المسك'],
        base: ['خشب الكشمير', 'الفانيليا', 'البخور الناعم']
      },
      notesEn: {
        top: ['Lychee', 'Pear', 'Bergamot'],
        heart: ['Turkish Rose', 'Peony', 'Musk'],
        base: ['Cashmere Wood', 'Vanilla', 'Soft Incense']
      }
    },
    {
      id: 'lattafa-khamrah',
      brand: 'LATTAFA',
      brandAr: 'لطافة',
      name: 'Lattafa Khamrah',
      nameAr: 'لطافة خمرة',
      price: 1650,
      oldPrice: 1850,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'oriental',
      tags: ['bestseller'],
      badge: 'أيقونة عالمية',
      badgeEn: 'Global Hit',
      rating: 4.9,
      reviews: 146,
      longevity: 95,
      sillage: 93,
      image: 'assets/images/perfume-oriental.jpg',
      descriptionAr: 'العطر الغورماند الشرقي الأشهر عالمياً؛ دفء القرفة والتمر والبرالين مع فانيليا فاخرة وعنبر خشبي مثالي لأجواء الشتاء والسهرات.',
      descriptionEn: 'The world-renowned oriental gourmand: spiced cinnamon, dates, and praline over sumptuous vanilla and amberwood.',
      notes: {
        top: ['القرفة', 'جوزة الطيب', 'البرغموت'],
        heart: ['التمر الفاخر', 'البرالين', 'مسك الروم'],
        base: ['الفانيليا', 'حبوب التونكا', 'خشب العنبر']
      },
      notesEn: {
        top: ['Cinnamon', 'Nutmeg', 'Bergamot'],
        heart: ['Sweet Dates', 'Praline', 'Tuberose'],
        base: ['Vanilla', 'Tonka Bean', 'Amberwood']
      }
    },
    {
      id: 'paris-corner-rifaaqat',
      brand: 'PARIS CORNER',
      brandAr: 'باريس كورنر',
      name: 'Paris Corner Rifaaqat',
      nameAr: 'باريس كورنر رفاقات',
      price: 1550,
      oldPrice: 1700,
      volume: '85ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'oriental',
      tags: ['new'],
      badge: 'فانيليا مدخنة',
      badgeEn: 'Smoky Vanilla',
      rating: 4.8,
      reviews: 53,
      longevity: 91,
      sillage: 87,
      image: 'assets/images/perfume-oriental.jpg',
      descriptionAr: 'توازن مذهل بين الفانيليا البوربونية الدافئة والفلفل الأسود وجلد السويد الناعم، عطر نيش فاخر بسعر استثنائي.',
      descriptionEn: 'A mesmerizing interplay of warm bourbon vanilla, black pepper, and supple suede delivering niche elegance.',
      notes: {
        top: ['الفلفل الأسود', 'الفلفل الوردي', 'إليمي'],
        heart: ['الزعفران', 'اللبان'],
        base: ['فانيليا بوربون', 'جلد السويد', 'خشب الأرز']
      },
      notesEn: {
        top: ['Black Pepper', 'Pink Pepper', 'Elemi'],
        heart: ['Saffron', 'Olibanum'],
        base: ['Bourbon Vanilla', 'Suede', 'Cedarwood']
      }
    },
    {
      id: 'arabiyat-marwa',
      brand: 'ARABIYAT',
      brandAr: 'عربيات برستيج',
      name: 'Arabiyat Prestige Marwa',
      nameAr: 'عربيات برستيج مروة',
      price: 1590,
      oldPrice: null,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'fresh',
      tags: ['new'],
      badge: 'نقي ومنعش',
      badgeEn: 'Crisp Niche',
      rating: 4.8,
      reviews: 39,
      longevity: 88,
      sillage: 84,
      image: 'assets/images/perfume-signature.jpg',
      descriptionAr: 'عطر عصري منعش بنوتات الشاي الأسود والزنجبيل والحمضيات الفاخرة، اختيار أنيق للمكتب والأيام المشمسة في مصر.',
      descriptionEn: 'A crisp, refined blend of black tea, zesty ginger, and sparkling citrus — effortlessly chic for sunny Cairo days.',
      notes: {
        top: ['البرغموت', 'الليمون', 'الزنجبيل'],
        heart: ['الشاي الأسود', 'النيرولي', 'القرفة الخفيفة'],
        base: ['الأمبروكسان', 'اللبان', 'خشب الغاياك']
      },
      notesEn: {
        top: ['Bergamot', 'Citron', 'Ginger'],
        heart: ['Black Tea', 'Neroli', 'Subtle Cinnamon'],
        base: ['Ambroxan', 'Olibanum', 'Guaiac Wood']
      }
    },
    {
      id: 'oud-elite-mashaeer',
      brand: 'OUD ELITE',
      brandAr: 'نخبة العود',
      name: 'Oud Elite Mashaeer',
      nameAr: 'مشاعر — نخبة العود',
      price: 1850,
      oldPrice: 2050,
      volume: '100ml',
      concentration: 'Eau de Parfum',
      gender: 'unisex',
      occasion: 'night',
      tags: ['bestseller'],
      badge: 'فخامة خليجية',
      badgeEn: 'Gulf Luxury',
      rating: 4.9,
      reviews: 67,
      longevity: 94,
      sillage: 90,
      image: 'assets/images/perfume-night.jpg',
      descriptionAr: 'توقيع شرقي أنيق من نخبة العود يجمع بين الورد الطائفي والزعفران وقلب دافئ من العود والعنبر للمناسبات الراقية.',
      descriptionEn: 'An opulent Arabian signature from Oud Elite weaving Taif rose and saffron into a warm heart of oud and amber.',
      notes: {
        top: ['الورد الطائفي', 'الزعفران', 'البرغموت'],
        heart: ['العود الفاخر', 'الياسمين', 'الباتشولي'],
        base: ['العنبر الذهبي', 'المسك', 'خشب الصندل']
      },
      notesEn: {
        top: ['Taif Rose', 'Saffron', 'Bergamot'],
        heart: ['Fine Oud', 'Jasmine', 'Patchouli'],
        base: ['Golden Amber', 'Musk', 'Sandalwood']
      }
    }
  ],

  articles: [
    {
      id: 'first-perfume',
      categoryAr: 'دليل المبتدئين',
      categoryEn: 'Beginner Guide',
      readTimeAr: '3 دقائق قراءة',
      readTimeEn: '3 min read',
      titleAr: 'كيف تختار عطرك الأصلي الأول بثقة؟',
      titleEn: 'How to Choose Your First Original Fragrance with Confidence',
      excerptAr: 'خطوات عملية لفهم شخصيتك العطرية، التفرقة بين النوتات اليومية والمسائية، وتجربة العطر بالطريقة الصحيحة قبل القرار.',
      excerptEn: 'Practical steps to understand your scent profile, distinguish daytime vs evening notes, and test fragrances properly.',
      image: 'assets/images/perfume-signature.jpg',
      contentAr: `
        <p>اختيار العطر الأول لا يعتمد فقط على انطباع الثواني الأولى بعد الرش، بل على تطور الهرم العطري بالكامل على بشرتك.</p>
        <h4>1. حدّد استخدامك الأساسي</h4>
        <p>للدوام والجامعة والجو الحار، اختر عطوراً منعشة بالحمضيات أو الشاي والمسك مثل <strong>Gissah One & Only</strong> أو <strong>Rayhaan Italia</strong>. أما للسهرات والشتاء، فالعطور الشرقية والتبغ والفانيليا مثل <strong>Arabian Tobacco</strong> تمنحك حضوراً لا يُنسى.</p>
        <h4>2. امنح العطر 15 دقيقة على الأقل</h4>
        <p>المكونات العليا (Top Notes) تتبخر سريعاً، بينما يبقى القلب والقاعدة لساعات طويلة. انتظر حتى تهدأ الافتتاحية لتكتشف هوية العطر الحقيقية.</p>
        <h4>3. ركّز على الثبات على نقاط النبض</h4>
        <p>رشّ العطر على المعصمين وخلف الأذنين بدون فرك، لأن الفرك يكسّر جزيئات النوتات العليا ويقلل من عمر العطر.</p>
      `,
      contentEn: `
        <p>Choosing your first signature scent isn’t about the first five seconds after spraying — it’s about how the full olfactory pyramid evolves on your skin.</p>
        <h4>1. Match Your Primary Occasion</h4>
        <p>For work, campus, and warm Cairo days, reach for crisp citrus, tea, and musk scents like <strong>Gissah One & Only</strong> or <strong>Rayhaan Italia</strong>. For winter and nights out, warm tobacco, amber, and vanilla creations like <strong>Arabian Tobacco</strong> leave an unforgettable impression.</p>
        <h4>2. Wait at Least 15 Minutes</h4>
        <p>Top notes evaporate rapidly while the heart and base linger for hours. Let the opening settle so you experience the fragrance’s true drydown.</p>
        <h4>3. Apply to Pulse Points — Never Rub</h4>
        <p>Mist onto wrists and behind the ears without rubbing them together; friction crushes top-note molecules and shortens longevity.</p>
      `
    },
    {
      id: 'concentrations',
      categoryAr: 'ثقافة عطرية',
      categoryEn: 'Fragrance Knowledge',
      readTimeAr: '4 دقائق قراءة',
      readTimeEn: '4 min read',
      titleAr: 'الفرق الحقيقي بين EDT و EDP و Extrait de Parfum',
      titleEn: 'The Real Difference Between EDT, EDP, and Extrait de Parfum',
      excerptAr: 'لماذا تختلف مدة الثبات والفوحان بين زجاجتين من نفس البراند؟ دليل مبسّط لتركيزات الزيوت العطرية.',
      excerptEn: 'Why do longevity and projection differ between two bottles? A concise guide to fragrance oil concentrations.',
      image: 'assets/images/perfume-night.jpg',
      contentAr: `
        <p>يحدّد تركيز الزيت العطري النقي في الزجاجة طبيعة فوحان العطر ومدة بقائه على البشرة والملابس:</p>
        <h4>Eau de Toilette (EDT) — تركيز 5% إلى 15%</h4>
        <p>ينطلق بفوحان سريع ومنعش، مثالي لأيام الصيف الحارة والرياضة والاستخدام الصباحي السريع.</p>
        <h4>Eau de Parfum (EDP) — تركيز 15% إلى 20%</h4>
        <p>الفئة الأكثر انتشاراً وتوازناً في متجر كيميت، مثل سلسلة <strong>GISSAH</strong> و <strong>IBRAQ</strong>، حيث تجمع بين الفوحان الملحوظ والثبات الممتاز من 6 إلى 10 ساعات.</p>
        <h4>Extrait de Parfum — تركيز 20% إلى 35%</h4>
        <p>أرقى وأغنى تركيز عطري مثل <strong>Gissah Sky</strong> و <strong>Mini Musk</strong>؛ يمنحك عمقاً مخملياً وثباتاً يتجاوز 12 ساعة برشتين فقط.</p>
      `,
      contentEn: `
        <p>Pure perfume oil concentration determines both how loudly a fragrance projects and how long it endures on skin and fabric:</p>
        <h4>Eau de Toilette (EDT) — 5% to 15% Oil</h4>
        <p>Bright, airy, and immediate — ideal for hot summer mornings and casual daytime refreshes (3–5 hours).</p>
        <h4>Eau de Parfum (EDP) — 15% to 20% Oil</h4>
        <p>Our most popular balanced tier across <strong>GISSAH</strong> and <strong>IBRAQ</strong>, delivering confident projection and 6–10 hours of longevity.</p>
        <h4>Extrait de Parfum — 20% to 35% Oil</h4>
        <p>The richest, deepest luxury tier — featured in <strong>Gissah Sky</strong> and <strong>Mini Musk</strong> — lingering for 12+ hours with just two sprays.</p>
      `
    },
    {
      id: 'winter-oriental',
      categoryAr: 'مختارات الموسم',
      categoryEn: 'Seasonal Edit',
      readTimeAr: '3 دقائق قراءة',
      readTimeEn: '3 min read',
      titleAr: 'أفضل العطور الشرقية الدافئة لفصل الشتاء في مصر',
      titleEn: 'Best Warm Oriental Fragrances for Winter in Egypt',
      excerptAr: 'مع انخفاض درجات الحرارة، تتألق نوتات التبغ والعنبر والقرفة والعود لتصنع هالة دافئة وفخمة تدوم حتى الصباح.',
      excerptEn: 'As temperatures drop, tobacco, amber, cinnamon, and oud bloom into a rich, captivating warm aura.',
      image: 'assets/images/perfume-oriental.jpg',
      contentAr: `
        <p>أجواء الشتاء المصرية تمنح العطور الشرقية والغورماند المساحة المثالية لتتألق بكامل ثرائها دون أن تصبح ثقيلة.</p>
        <h4>ترشيحات خبراء KYMEET للشتاء:</h4>
        <ul>
          <li><strong>Arabian Tobacco — IBRAQ:</strong> مزيج العسل والتبغ العربي والقرفة بسعر 1,400 ج.م، الأعلى طلباً كل شتاء.</li>
          <li><strong>Lattafa Khamrah:</strong> دفء التمر والبرالين والفانيليا بثبات مذهل للسهرات الباردة.</li>
          <li><strong>Gissah Sky:</strong> للمناسبات الاستثنائية والهدايا الفاخرة بعبق الزعفران والعود الكمبودي.</li>
          <li><strong>Paris Corner Rifaaqat:</strong> فانيليا مدخنة مع جلد السويد لمحبي طابع النيش الدافئ.</li>
        </ul>
      `,
      contentEn: `
        <p>Cool Egyptian winter evenings give oriental and gourmand compositions the perfect canvas to shine without feeling heavy.</p>
        <h4>KYMEET Specialists’ Top Winter Picks:</h4>
        <ul>
          <li><strong>Arabian Tobacco — IBRAQ:</strong> Honeyed Arabian tobacco and cinnamon at 1,400 EGP — our #1 winter bestseller.</li>
          <li><strong>Lattafa Khamrah:</strong> Spiced dates, praline, and vanilla with remarkable cold-weather sillage.</li>
          <li><strong>Gissah Sky:</strong> An opulent saffron & Cambodian oud Extrait crafted for grand occasions and gifting.</li>
          <li><strong>Paris Corner Rifaaqat:</strong> Smoky bourbon vanilla layered over supple suede for niche-perfumery fans.</li>
        </ul>
      `
    }
  ],

  governorates: [
    { nameAr: 'القاهرة', nameEn: 'Cairo', fee: 65 },
    { nameAr: 'الجيزة', nameEn: 'Giza', fee: 65 },
    { nameAr: 'الإسكندرية', nameEn: 'Alexandria', fee: 80 },
    { nameAr: 'القليوبية والشرقية والمنوفية', nameEn: 'Delta Governorates', fee: 85 },
    { nameAr: 'الدقهلية والغربية والبحيرة', nameEn: 'Mid-Delta', fee: 85 },
    { nameAr: 'بورسعيد والإسماعيلية والسويس', nameEn: 'Canal Cities', fee: 90 },
    { nameAr: 'محافظات الصعيد', nameEn: 'Upper Egypt', fee: 110 },
    { nameAr: 'البحر الأحمر وشرم الشيخ ومطروح', nameEn: 'Red Sea & Sinai', fee: 120 },
  ],

  policies: {
    shipping: {
      titleAr: 'سياسة الشحن والتوصيل لجميع المحافظات',
      titleEn: 'Egypt Shipping & Delivery Policy',
      bodyAr: `
        <p>يوفر متجر <strong>KYMEET Perfumes</strong> خدمة شحن مؤمّنة وسريعة لجميع محافظات جمهورية مصر العربية من مقرنا في مدينة نصر، القاهرة.</p>
        <ul>
          <li><strong>القاهرة والجيزة:</strong> التوصيل خلال 24 إلى 48 ساعة (65 ج.م).</li>
          <li><strong>الإسكندرية والدلتا ومدن القناة:</strong> التوصيل خلال 2 إلى 3 أيام عمل (80 – 90 ج.م).</li>
          <li><strong>محافظات الصعيد والبحر الأحمر:</strong> التوصيل خلال 3 إلى 4 أيام عمل (110 – 120 ج.م).</li>
          <li><strong>الشحن المجاني:</strong> يُفعّل تلقائياً لأي طلب بقيمة <strong>2,500 ج.م</strong> فأكثر.</li>
        </ul>
      `,
      bodyEn: `
        <p><strong>KYMEET Perfumes</strong> provides insured, fast nationwide delivery across all Egyptian governorates from our Nasr City, Cairo headquarters.</p>
        <ul>
          <li><strong>Cairo & Giza:</strong> Delivery within 24–48 hours (65 EGP).</li>
          <li><strong>Alexandria, Delta & Canal Cities:</strong> Delivery within 2–3 business days (80–90 EGP).</li>
          <li><strong>Upper Egypt & Red Sea:</strong> Delivery within 3–4 business days (110–120 EGP).</li>
          <li><strong>Free Shipping:</strong> Automatically unlocked on all orders of <strong>2,500 EGP</strong> or more.</li>
        </ul>
      `
    },
    returns: {
      titleAr: 'سياسة الاستبدال والاسترجاع',
      titleEn: 'Returns & Exchange Policy',
      bodyAr: `
        <p>راحتك وثقتك أولويتنا في كيميت للعطور:</p>
        <ul>
          <li>يمكنك طلب الاستبدال أو الاسترجاع خلال <strong>14 يوماً</strong> من تاريخ الاستلام بشرط أن تكون الزجاجة في حالتها الأصلية مغلقة بالسلوفان ولم تُفتح أو تُستخدم.</li>
          <li>في حال وجود أي تلف أثناء الشحن أو خطأ في المنتج، نتحمل مصاريف الشحن والاستبدال بالكامل فوراً.</li>
          <li>للتواصل السريع بشأن الطلبات: <strong>admin@kymeet-perfumes.com</strong>.</li>
        </ul>
      `,
      bodyEn: `
        <p>Your peace of mind is our priority at KYMEET Perfumes:</p>
        <ul>
          <li>Exchanges or returns are accepted within <strong>14 days</strong> of delivery provided the bottle remains factory-sealed in its original cellophane wrap and unused.</li>
          <li>If an item arrives damaged or incorrect, we cover all shipping and replacement costs immediately.</li>
          <li>Client support email: <strong>admin@kymeet-perfumes.com</strong>.</li>
        </ul>
      `
    },
    authenticity: {
      titleAr: 'ضمان الأصالة 100% من كيميت',
      titleEn: 'KYMEET 100% Authenticity Guarantee',
      bodyAr: `
        <p>جميع العطور المعروضة على <strong>KYMEET Perfumes</strong> أصلية 100% ومستوردة مباشرة من الموزعين المعتمدين لدور العطور (قصة، إبراق، ريحان، لطافة، باريس كورنر، عربيات، نخبة العود).</p>
        <p>تأتي كل زجاجة مغلفة بختم المصنع والباتش كود الأصلي (Batch Code) القابل للتحقق، ونضمن لك استرداد كامل المبلغ في أي وقت حال ثبوت خلاف ذلك.</p>
      `,
      bodyEn: `
        <p>Every fragrance on <strong>KYMEET Perfumes</strong> is 100% authentic and sourced directly from authorized distributors for Gissah, Ibraq, Rayhaan, Lattafa, Paris Corner, Arabiyat, and Oud Elite.</p>
        <p>Each bottle arrives factory-sealed with a verifiable original Batch Code, backed by our full money-back authenticity guarantee.</p>
      `
    },
    faq: {
      titleAr: 'الأسئلة الشائعة',
      titleEn: 'Frequently Asked Questions',
      bodyAr: `
        <h4>ما هي وسائل الدفع المتاحة؟</h4>
        <p>نوفر <strong>الدفع عند الاستلام (COD)</strong> لجميع المحافظات، بالإضافة إلى الدفع الإلكتروني السريع عبر <strong>InstaPay</strong>، <strong>فودافون كاش</strong>، <strong>أورنج كاش</strong>، و<strong>اتصالات كاش</strong>.</p>
        <h4>هل يمكن معاينة الشحنة قبل الدفع؟</h4>
        <p>نعم، يمكنك التأكد من سلامة العبوة الخارجية ومطابقة اسم العطر والبراند قبل الاستلام.</p>
        <h4>أين يقع مقر KYMEET Perfumes؟</h4>
        <p>مكتب G2، 3 شارع مكرم عبيد، مدينة نصر، القاهرة.</p>
      `,
      bodyEn: `
        <h4>Which payment methods do you accept?</h4>
        <p>We support <strong>Cash on Delivery (COD)</strong> nationwide, as well as instant digital payments via <strong>InstaPay</strong>, <strong>Vodafone Cash</strong>, <strong>Orange Cash</strong>, and <strong>Etisalat Cash</strong>.</p>
        <h4>Can I inspect the package upon delivery?</h4>
        <p>Yes — you may inspect the outer seal and confirm the brand and bottle name before paying.</p>
        <h4>Where is KYMEET Perfumes located?</h4>
        <p>Office G2, 3 Makram Ebeid St., Nasr City, Cairo, Egypt.</p>
      `
    }
  },

  i18n: {
    ar: {
      announce_1: '✦ شحن مجاني للطلبات فوق 2,500 ج.م لجميع محافظات مصر',
      announce_2: 'الدفع عند الاستلام أو عبر InstaPay وفودافون كاش',
      announce_3: 'استخدم كود <strong>KYMEET10</strong> لخصم 10% على طلبك الأول',
      brand_sub: 'PERFUMES • كيميت',
      nav_collections: 'المجموعات',
      nav_shop: 'تسوق العطور',
      nav_brands: 'البراندات',
      nav_finder: 'مكتشف عطرك',
      nav_journal: 'دليل العطور',
      nav_contact: 'تواصل معنا',
      cart_label: 'السلة',
      search_placeholder: 'ابحث عن عطر، براند (قصة، إبراق، ريحان...) أو نوتة عطرية (عود، فانيليا، مسك)...',
      trending_searches: 'الأكثر بحثاً:',
      hero_eyebrow: 'دار العطور الأصلية في مصر • أصلية 100%',
      hero_title: 'فخامة الشرق وعبق <span class="gold-italic">العالمية</span> في زجاجة واحدة',
      hero_subtitle: 'نختار لك بعناية أرقى الإصدارات الأصلية من دور العطور الخليجية والعالمية مثل قصة وإبراق وريحان ولطافة — مع تجربة تسوق استثنائية وتوصيل سريع لكل محافظات مصر.',
      hero_cta_shop: 'استكشف التشكيلة',
      hero_cta_quiz: '<span>✦</span> اكتشف عطرك المثالي',
      metric_authentic: 'عطور أصلية مضمونة',
      metric_brands: 'دار عطور عالمية وخليجية',
      metric_gov: 'محافظة شحن ودفع عند الاستلام',
      spotlight_tag: 'إصدار حصري • الأكثر طلباً',
      spotlight_notes: 'زعفران • عود كمبودي • عنبر دافئ',
      currency: 'ج.م',
      view_details: 'التفاصيل',
      trust_1_t: 'أصالة مضمونة 100%',
      trust_1_d: 'جميع العطور مستوردة بأختام المصنع الأصلية',
      trust_2_t: 'شحن لجميع المحافظات',
      trust_2_d: 'تغليف فاخر آمن وتوصيل سريع خلال 24-72 ساعة',
      trust_3_t: 'دفع عند الاستلام وإلكتروني',
      trust_3_d: 'COD، InstaPay، فودافون، أورنج واتصالات كاش',
      trust_4_t: 'استشارة عطرية مجانية',
      trust_4_d: 'نساعدك تختار العطر الأنسب لشخصيتك ومناسباتك',
      col_eyebrow: 'مختارات كيميت',
      col_title: 'تسوّق حسب الأجواء والمناسبة',
      col_desc: 'سواء كنت تبحث عن عطر شرقي دافئ للشتاء، حضور آسر للسهرات، أو نعومة المسك اليومي — ابدأ من هنا.',
      perfumes_word: 'عطور',
      col_oriental: 'عطور شرقية وشتوية',
      col_oriental_d: 'نفحات العود، التبغ العربي، الزعفران والعنبر الدافئ',
      col_night: 'عطور السهرات الليلية',
      col_night_d: 'ثبات فائق وفوحان يلفت الأنظار في كل مناسبة',
      col_musk: 'المسك والنعومة اليومية',
      col_musk_d: 'مسك باودر وميني مسك بلمسة نظافة راقية',
      col_fresh: 'إصدارات يومية ومنعشة',
      col_fresh_d: 'توازن متقن بين الحمضيات الإيطالية والأخشاب العصرية للعمل والنهار',
      explore_now: 'تصفح المجموعة ←',
      brands_eyebrow: 'تسوق حسب البراند',
      brands_title: 'أشهر دور العطور العربية والعالمية',
      cat_eyebrow: 'المتجر',
      cat_title: 'تشكيلة العطور الأصلية',
      tab_all: 'الكل',
      tab_bestsellers: 'الأكثر مبيعاً',
      tab_new: 'وصل حديثاً',
      tab_men: 'رجالي',
      tab_women: 'نسائي',
      tab_unisex: 'للجنسين',
      filter_brand: 'البراند:',
      all_brands: 'جميع البراندات',
      filter_occasion: 'الأجواء:',
      all_occasions: 'كل المناسبات',
      occ_oriental: 'شرقي وشتوي',
      occ_night: 'سهرات وليل',
      occ_fresh: 'منعش ويومي',
      occ_musk: 'مسك وباودر',
      filter_sort: 'الترتيب:',
      sort_featured: 'المختار لك',
      sort_price_asc: 'السعر: من الأقل للأعلى',
      sort_price_desc: 'السعر: من الأعلى للأقل',
      sort_rating: 'الأعلى تقييماً',
      reset_filters: 'إعادة ضبط الفلاتر',
      empty_title: 'لم نجد عطوراً تطابق بحثك حالياً',
      empty_desc: 'جرّب إزالة بعض الفلاتر أو استكشف كل التشكيلة الأصلية المتوفرة.',
      show_all: 'عرض جميع العطور',
      finder_eyebrow: 'تجربة كيميت التفاعلية',
      finder_title: 'محتار في اختيار عطرك القادم؟',
      finder_desc: 'أجب على 3 أسئلة سريعة عن ذوقك والمناسبة المفضلة، وسيرشّح لك خبير كيميت الذكي أنسب 3 عطور أصلية من تشكيلتنا بدقة عالية.',
      finder_cta: 'ابدأ اختبار العطر الآن ✦',
      note_oud: 'عود',
      note_amber: 'عنبر',
      note_musk: 'مسك',
      note_vanilla: 'فانيليا',
      journal_eyebrow: 'مدونة ودليل كيميت',
      journal_title: 'فن اختيار العطور والتركيزات',
      journal_desc: 'مقالات مختصرة من خبراء كيميت لمساعدتك في فهم الفروق بين التركيزات واختيار العطر الأنسب لكل موسم.',
      conc_edt: 'خفيف ومنعش، مثالي للاستخدام النهاري والطقس الصيفي (ثبات 3-5 ساعات).',
      conc_edp: 'التوازن المثالي بين الفوحان والثبات، مناسب للعمل والسهرات (ثبات 6-10 ساعات).',
      conc_extrait: 'أعلى تركيز عطري فاخر، عميق وثابت طوال اليوم على البشرة والملابس (+12 ساعة).',
      reviews_eyebrow: 'آراء عملائنا في مصر',
      reviews_title: 'ثقة آلاف عشّاق العطور الأصلية',
      club_eyebrow: 'نادي كيميت الخاص',
      club_title: 'احصل على خصم 10% وإشعارات الإصدارات النادرة',
      club_desc: 'اشترك ليصلك كل جديد من عطور قصة وإبراق وريحان قبل نفاد الكمية، مع عروض حصرية لأعضاء القائمة البريدية.',
      email_placeholder: 'أدخل بريدك الإلكتروني...',
      subscribe_btn: 'اشترك الآن',
      footer_about: 'وجهتك الموثوقة في مصر لاقتناء أرقى العطور الأصلية والمستوردة من أشهر دور العطور الخليجية والعالمية مع ضمان الأصالة وخدمة التوصيل لجميع المحافظات.',
      footer_shop: 'تسوّق سريع',
      footer_policies: 'خدمة العملاء والسياسات',
      pol_shipping: 'الشحن والتوصيل للمحافظات',
      pol_returns: 'سياسة الاستبدال والاسترجاع',
      pol_auth: 'ضمان الأصالة 100%',
      pol_faq: 'الأسئلة الشائعة',
      footer_contact: 'مقرنا والتواصل',
      office_address: 'مكتب G2، 3 شارع مكرم عبيد، مدينة نصر، القاهرة',
      working_hours: 'يومياً من 10 صباحاً حتى 10 مساءً',
      rights: 'جميع الحقوق محفوظة.',
      cart_title: 'سلة التسوق',
      wishlist_title: 'قائمة المفضلة',
      promo_placeholder: 'كود الخصم (جرب KYMEET10)',
      apply_promo: 'تطبيق',
      subtotal: 'المجموع الفرعي',
      discount: 'الخصم (10%)',
      total: 'الإجمالي التقديري',
      checkout_btn: 'إتمام الطلب الآن',
      quiz_title: 'مكتشف العطر المثالي',
      checkout_eyebrow: 'تأكيد الطلب',
      checkout_title: 'إتمام الشراء — KYMEET Perfumes',
      page_title: 'KYMEET Perfumes | كيميت للعطور الأصلية في مصر',
      language_label: 'اللغة:',
      spotlight_brand: 'GISSAH • قصة',
      qtag_gissah: 'Gissah قصة',
      qtag_ibraq: 'Ibraq إبراق',
      qtag_rayhaan: 'Rayhaan ريحان',
      qtag_musk: 'مسك باودر',
      opt_gissah: 'GISSAH — قصة',
      opt_ibraq: 'IBRAQ — إبراق',
      opt_rayhaan: 'RAYHAAN — ريحان',
      opt_lattafa: 'LATTAFA — لطافة',
      opt_oud_elite: 'OUD ELITE — نخبة العود',
      rev_1_text: '"طلبت Gissah Rogue و Ibraq Arabian Tobacco، التغليف كان في منتهى الفخامة والعطور أصلية 100% بالباتش كود، ووصلني الأوردر القاهرة في أقل من 24 ساعة."',
      rev_1_init: 'أ',
      rev_1_name: 'أحمد المنشاوي',
      rev_1_loc: 'مدينة نصر، القاهرة • عميل موثق',
      rev_2_text: '"مسك باودر من إبراق و Gissah La Luna تحفة بجد! أفضل حاجة في كيميت إن الدفع بإنستاباي سهل جداً وخدمة العملاء ساعدوني أختار العطر المناسب للشتاء."',
      rev_2_init: 'س',
      rev_2_name: 'سلمى عبد الرحمن',
      rev_2_loc: 'سموحة، الإسكندرية • عميلة موثقة',
      rev_3_text: '"ثاني تعامل مع KYMEET، جربت Rayhaan Vantage و Gissah One&Only والثبات فوق الممتاز. الأسعار ممتازة مقارنة بجودة العطور الأصلية والدفع عند الاستلام مريح."',
      rev_3_init: 'ك',
      rev_3_name: 'كريم طارق',
      rev_3_loc: 'الشيخ زايد، الجيزة • عميل موثق',
      pay_cod: 'الدفع عند الاستلام',
      foot_gissah: 'عطور قصة (GISSAH)',
      foot_ibraq: 'عطور إبراق (IBRAQ)',
      foot_rayhaan: 'عطور ريحان (RAYHAAN)',
      foot_lattafa: 'عطور لطافة (LATTAFA)',
      foot_paris: 'عطور Paris Corner',
      promo_active: '✦ كود <strong>KYMEET10</strong> مفعّل (-10%)',
      remove_btn: 'إزالة'
    },
    en: {
      announce_1: '✦ Free shipping across Egypt on orders over 2,500 EGP',
      announce_2: 'Cash on Delivery, InstaPay, Vodafone, Orange & Etisalat Cash',
      announce_3: 'Use code <strong>KYMEET10</strong> for 10% off your first order',
      brand_sub: 'ORIGINAL FRAGRANCES • EGYPT',
      nav_collections: 'Collections',
      nav_shop: 'Shop Perfumes',
      nav_brands: 'Brands',
      nav_finder: 'Scent Finder',
      nav_journal: 'Fragrance Guide',
      nav_contact: 'Contact',
      cart_label: 'Bag',
      search_placeholder: 'Search perfumes, brands (Gissah, Ibraq, Rayhaan...) or notes (Oud, Vanilla, Musk)...',
      trending_searches: 'Trending:',
      hero_eyebrow: 'EGYPT’S ORIGINAL PERFUME HOUSE • 100% AUTHENTIC',
      hero_title: 'Arabian Opulence Meets <span class="gold-italic">Modern</span> Perfumery',
      hero_subtitle: 'Curated original editions from the finest Gulf and international fragrance houses — Gissah, Ibraq, Rayhaan, Lattafa & more — delivered swiftly across all 27 Egyptian governorates.',
      hero_cta_shop: 'Explore Collection',
      hero_cta_quiz: '<span>✦</span> Find Your Signature Scent',
      metric_authentic: 'Guaranteed Authentic',
      metric_brands: 'Iconic Fragrance Houses',
      metric_gov: 'Governorates COD Delivery',
      spotlight_tag: 'SIGNATURE EDITION • MOST COVETED',
      spotlight_notes: 'Saffron • Cambodian Oud • Warm Amber',
      currency: 'EGP',
      view_details: 'Inspect',
      trust_1_t: '100% Authentic Seal',
      trust_1_d: 'Factory-sealed originals with verifiable batch codes',
      trust_2_t: 'Nationwide Egypt Delivery',
      trust_2_d: 'Luxury protective packaging in 24–72 hours',
      trust_3_t: 'COD & Instant E-Payments',
      trust_3_d: 'Cash on Delivery, InstaPay & Egyptian mobile wallets',
      trust_4_t: 'Personal Scent Advisory',
      trust_4_d: 'Tailored guidance to match your season and mood',
      col_eyebrow: 'CURATED BY KYMEET',
      col_title: 'Shop by Mood & Occasion',
      col_desc: 'Whether you seek warm winter oud, magnetic evening trails, or clean everyday musk — begin your journey here.',
      perfumes_word: 'Scents',
      col_oriental: 'Oriental & Winter',
      col_oriental_d: 'Rich oud, Arabian tobacco, saffron, and warm amber',
      col_night: 'Evening & Night',
      col_night_d: 'Commanding longevity and sillage after dark',
      col_musk: 'Musk & Daily Softness',
      col_musk_d: 'Powdery white musk and travel-ready extrait minis',
      col_fresh: 'Fresh & Everyday',
      col_fresh_d: 'Italian citrus, black tea, and modern woods for work & day',
      explore_now: 'Explore Edit →',
      brands_eyebrow: 'SHOP BY HOUSE',
      brands_title: 'Renowned Arabian & International Houses',
      cat_eyebrow: 'THE BOUTIQUE',
      cat_title: 'Original Fragrance Collection',
      tab_all: 'All',
      tab_bestsellers: 'Best Sellers',
      tab_new: 'New Arrivals',
      tab_men: 'Men',
      tab_women: 'Women',
      tab_unisex: 'Unisex',
      filter_brand: 'Brand:',
      all_brands: 'All Houses',
      filter_occasion: 'Mood:',
      all_occasions: 'All Occasions',
      occ_oriental: 'Oriental & Winter',
      occ_night: 'Evening & Night',
      occ_fresh: 'Fresh & Daily',
      occ_musk: 'Musk & Powder',
      filter_sort: 'Sort:',
      sort_featured: 'Curated',
      sort_price_asc: 'Price: Low to High',
      sort_price_desc: 'Price: High to Low',
      sort_rating: 'Top Rated',
      reset_filters: 'Reset Filters',
      empty_title: 'No fragrances match your current filters',
      empty_desc: 'Try clearing a filter or explore our full curated original collection.',
      show_all: 'Show All Fragrances',
      finder_eyebrow: 'INTERACTIVE EXPERIENCE',
      finder_title: 'Unsure Which Scent Fits You Best?',
      finder_desc: 'Answer 3 quick questions about your occasion and favorite notes, and our scent concierge will match your top 3 original bottles.',
      finder_cta: 'Start Scent Finder ✦',
      note_oud: 'Oud',
      note_amber: 'Amber',
      note_musk: 'Musk',
      note_vanilla: 'Vanilla',
      journal_eyebrow: 'THE KYMEET JOURNAL',
      journal_title: 'The Art of Fragrance & Concentrations',
      journal_desc: 'Concise guides from our fragrance specialists to master concentrations and seasonal scent styling.',
      conc_edt: 'Light & breezy, ideal for sunny days and summer wear (3–5 hrs longevity).',
      conc_edp: 'The ideal balance of projection and depth for work & evenings (6–10 hrs).',
      conc_extrait: 'Highest luxury oil concentration with velvet depth all day (12+ hrs).',
      reviews_eyebrow: 'CLIENT IMPRESSIONS',
      reviews_title: 'Trusted by Fragrance Lovers Across Egypt',
      club_eyebrow: 'KYMEET PRIVÉ CLUB',
      club_title: 'Enjoy 10% Off & Rare Drop Alerts',
      club_desc: 'Subscribe for early access to Gissah, Ibraq & Rayhaan restocks plus members-only offers.',
      email_placeholder: 'Enter your email address...',
      subscribe_btn: 'Join Club',
      footer_about: 'Your trusted Cairo destination for 100% authentic Gulf and international fragrances with nationwide delivery across Egypt.',
      footer_shop: 'Quick Shop',
      footer_policies: 'Client Care & Policies',
      pol_shipping: 'Egypt Shipping & Delivery',
      pol_returns: 'Returns & Exchange Policy',
      pol_auth: '100% Authenticity Guarantee',
      pol_faq: 'Frequently Asked Questions',
      footer_contact: 'Boutique & Contact',
      office_address: 'Office G2, 3 Makram Ebeid St., Nasr City, Cairo',
      working_hours: 'Daily from 10:00 AM to 10:00 PM',
      rights: 'All rights reserved.',
      cart_title: 'Shopping Bag',
      wishlist_title: 'Saved Fragrances',
      promo_placeholder: 'Promo code (try KYMEET10)',
      apply_promo: 'Apply',
      subtotal: 'Subtotal',
      discount: 'Discount (10%)',
      total: 'Estimated Total',
      checkout_btn: 'Proceed to Checkout',
      quiz_title: 'Signature Scent Finder',
      checkout_eyebrow: 'ORDER CONFIRMATION',
      checkout_title: 'Checkout — KYMEET Perfumes',
      page_title: 'KYMEET Perfumes | Original Luxury Fragrances in Egypt',
      language_label: 'Language:',
      spotlight_brand: 'GISSAH • KUWAIT',
      qtag_gissah: 'Gissah',
      qtag_ibraq: 'Ibraq',
      qtag_rayhaan: 'Rayhaan',
      qtag_musk: 'Musk Powder',
      opt_gissah: 'GISSAH',
      opt_ibraq: 'IBRAQ',
      opt_rayhaan: 'RAYHAAN',
      opt_lattafa: 'LATTAFA',
      opt_oud_elite: 'OUD ELITE',
      rev_1_text: '"Ordered Gissah Rogue and Ibraq Arabian Tobacco — ultra-luxury packaging, 100% authentic with batch codes, and delivered to Cairo in under 24 hours."',
      rev_1_init: 'A',
      rev_1_name: 'Ahmed El-Menshawy',
      rev_1_loc: 'Nasr City, Cairo • Verified Client',
      rev_2_text: '"Ibraq Musk Powder and Gissah La Luna are stunning! Paying via InstaPay was effortless and their team helped me pick the ideal winter signature."',
      rev_2_init: 'S',
      rev_2_name: 'Salma Abdelrahman',
      rev_2_loc: 'Smouha, Alexandria • Verified Client',
      rev_3_text: '"My second order with KYMEET — Rayhaan Vantage and Gissah One&Only have remarkable longevity. Fair pricing for originals and smooth COD delivery."',
      rev_3_init: 'K',
      rev_3_name: 'Karim Tarek',
      rev_3_loc: 'Sheikh Zayed, Giza • Verified Client',
      pay_cod: 'Cash on Delivery',
      foot_gissah: 'GISSAH Fragrances',
      foot_ibraq: 'IBRAQ Fragrances',
      foot_rayhaan: 'RAYHAAN Fragrances',
      foot_lattafa: 'LATTAFA Fragrances',
      foot_paris: 'Paris Corner Fragrances',
      promo_active: '✦ Code <strong>KYMEET10</strong> applied (-10%)',
      remove_btn: 'Remove'
    }
  }
};
