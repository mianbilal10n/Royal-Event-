export type Language = 'en' | 'ur';

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    gallery: string;
    planner: string;
    contact: string;
    bookWhatsapp: string;
    langSwitch: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    heading: string;
    supporting: string;
    urduAccent: string;
    planCta: string;
    whatsappCta: string;
    scrollHint: string;
  };
  marquee: string[];
  about: {
    kicker: string;
    heading: string;
    lead: string;
    bodyOne: string;
    bodyTwo: string;
    pillars: Array<{title: string; detail: string}>;
    cta: string;
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    inquireCta: string;
  };
  styles: {
    kicker: string;
    heading: string;
    subheading: string;
    elementsLabel: string;
    inquireStyle: string;
  };
  planner: {
    kicker: string;
    heading: string;
    subheading: string;
    stepOf: string;
    steps: [string, string, string, string, string];
    eventTypes: string[];
    guestRanges: string[];
    moods: Array<{id: string; label: string; note: string}>;
    dateLabel: string;
    dateHelper: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    prev: string;
    next: string;
    generateSummary: string;
    summaryTitle: string;
    sendWhatsapp: string;
    saveDate: string;
    editDetails: string;
    validationDate: string;
    validationName: string;
    validationPhone: string;
    icsSuccess: string;
  };
  gallery: {
    kicker: string;
    heading: string;
    subheading: string;
    allFilter: string;
    categories: Record<'Weddings' | 'Mehndi' | 'Mayoun' | 'Nikkah' | 'Walima' | 'Birthdays', string>;
    inquirePhoto: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
  };
  beforeAfter: {
    kicker: string;
    heading: string;
    subheading: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
  };
  whyUs: {
    kicker: string;
    heading: string;
    subheading: string;
    items: Array<{index: string; title: string; description: string}>;
  };
  packages: {
    kicker: string;
    heading: string;
    subheading: string;
    recommended: string;
    requestQuote: string;
  };
  process: {
    kicker: string;
    heading: string;
    subheading: string;
    steps: Array<{step: string; title: string; description: string}>;
  };
  testimonials: {
    kicker: string;
    heading: string;
    emptyNotice: string;
    shareCta: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subheading: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    phoneLabel: string;
    whatsappLabel: string;
    addressLabel: string;
    addressPending: string;
    chatWhatsapp: string;
    callNow: string;
    copyNumber: string;
    copiedToast: string;
    qrTitle: string;
    qrSubtitle: string;
  };
  footer: {
    tagline: string;
    quickNav: string;
    servicesTitle: string;
    contactTitle: string;
    socialTitle: string;
    closingUrdu: string;
    copyright: string;
  };
  floatingWhatsapp: {
    greeting: string;
    ariaLabel: string;
    dismissLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      gallery: 'Gallery',
      planner: 'Planner',
      contact: 'Contact',
      bookWhatsapp: 'Book on WhatsApp',
      langSwitch: 'اردو',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Luxury Pakistani Wedding Planning & Decor',
      heading: 'Where Royal Celebrations Come to Life',
      supporting:
        'Transforming your special occasions into extraordinary celebrations with elegant designs, beautiful details and unforgettable experiences.',
      urduAccent: 'آپ کی خوشیوں کو شاہانہ انداز میں سجائیں',
      planCta: 'Plan Your Event',
      whatsappCta: 'Chat on WhatsApp',
      scrollHint: 'Explore Our Craft',
    },
    marquee: [
      'Weddings',
      'Mehndi',
      'Mayoun',
      'Nikkah',
      'Walima',
      'Engagements',
      'Birthdays',
      'Corporate Events',
    ],
    about: {
      kicker: 'Our Philosophy',
      heading: 'Creating Extraordinary Celebrations',
      lead: 'Every family gathering carries emotion, heritage, and anticipation. We translate those cherished moments into serene, dignified spaces.',
      bodyOne:
        'At Royal Decor Events, we approach Pakistani wedding and event styling as architectural storytelling. From carved champagne-gold arches and shimmering crystal chandeliers to fragrant jasmine garlands and warm candlelight, every proportion is composed for timeless beauty.',
      bodyTwo:
        'Whether designing an intimate home Nikkah or orchestrating a grand multi-day wedding celebration, our team focuses on thoughtful planning, cohesive floral artistry, and calm execution so you can be fully present with your loved ones.',
      pillars: [
        {
          title: 'Bespoke Visual Direction',
          detail: 'Color palettes, stage architecture, and floral compositions tailored to your venue.',
        },
        {
          title: 'Heritage Meets Modern Grace',
          detail: 'Traditional Pakistani warmth balanced with refined luxury restraint.',
        },
      ],
      cta: 'Discuss Your Celebration',
    },
    services: {
      kicker: 'Curated Offerings',
      heading: 'Our Services',
      subheading:
        'Tailored planning and bespoke decoration designed for every chapter of your celebration.',
      inquireCta: 'Inquire on WhatsApp',
    },
    styles: {
      kicker: 'Design Directions',
      heading: 'Signature Decoration Styles',
      subheading:
        'Explore our four foundational aesthetic worlds, each customizable to your venue and family traditions.',
      elementsLabel: 'Signature Elements',
      inquireStyle: 'Request This Style on WhatsApp',
    },
    planner: {
      kicker: 'Bespoke Inquiry Builder',
      heading: 'Interactive Event Planner',
      subheading:
        'Compose your celebration profile in five simple steps and send a complete brief straight to our WhatsApp desk.',
      stepOf: 'Step',
      steps: ['Event Type', 'Event Date', 'Guest Count', 'Decoration Mood', 'Your Details'],
      eventTypes: [
        'Full Wedding (Multi-Day)',
        'Baraat',
        'Walima',
        'Mehndi / Mayoun',
        'Nikkah / Engagement',
        'Birthday Celebration',
        'Corporate Event',
      ],
      guestRanges: [
        'Intimate (Up to 100 guests)',
        'Classic Gathering (100 – 250 guests)',
        'Grand Celebration (250 – 500 guests)',
        'Royal Banquet (500+ guests)',
      ],
      moods: [
        {
          id: 'Royal Gold',
          label: 'Royal Gold',
          note: 'Carved champagne arches, chandeliers & rich candlelight',
        },
        {
          id: 'Elegant Ivory',
          label: 'Elegant Ivory',
          note: 'Pearl cream draping, white orchids & gold jaali accents',
        },
        {
          id: 'Traditional Pakistani',
          label: 'Traditional Pakistani',
          note: 'Marigold garlands, brass lanterns & carved takht lounges',
        },
        {
          id: 'Modern Luxury',
          label: 'Modern Luxury',
          note: 'Brushed gold frames, mirrored aisles & floral clouds',
        },
      ],
      dateLabel: 'Select Your Preferred Event Date',
      dateHelper: 'Choose your tentative or confirmed celebration date.',
      nameLabel: 'Your Full Name',
      namePlaceholder: 'e.g. Ayesha & Hamza Khan',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g. 0300 1234567',
      notesLabel: 'Venue & Special Requirements (Optional)',
      notesPlaceholder: 'Share your venue name, city, stage ideas, or floral preferences...',
      prev: 'Back',
      next: 'Continue',
      generateSummary: 'Review Celebration Brief',
      summaryTitle: 'Your Celebration Brief Is Ready',
      sendWhatsapp: 'Send Brief on WhatsApp',
      saveDate: 'Save the Date (.ics)',
      editDetails: 'Modify Selections',
      validationDate: 'Please select an event date to continue.',
      validationName: 'Please enter your name.',
      validationPhone: 'Please enter a valid contact number.',
      icsSuccess: 'Calendar reminder downloaded.',
    },
    gallery: {
      kicker: 'Visual Showcase',
      heading: 'Portfolio Gallery',
      subheading:
        'Browse curated setups across Weddings, Mehndi, Mayoun, Nikkah, Walima, and milestone gatherings.',
      allFilter: 'All',
      categories: {
        Weddings: 'Weddings',
        Mehndi: 'Mehndi',
        Mayoun: 'Mayoun',
        Nikkah: 'Nikkah',
        Walima: 'Walima',
        Birthdays: 'Birthdays',
      },
      inquirePhoto: 'Inquire About Similar Setup',
      closeLightbox: 'Close gallery preview',
      prevImage: 'Previous setup',
      nextImage: 'Next setup',
    },
    beforeAfter: {
      kicker: 'Venue Transformation',
      heading: 'From Ordinary Spaces to Royal Celebrations',
      subheading:
        'Drag the gilded divider across the hall to see how architectural framing, lighting, and floral styling transform an empty venue.',
      beforeLabel: 'Before Setup',
      afterLabel: 'Royal Transformation',
      dragHint: 'Drag slider to compare',
    },
    whyUs: {
      kicker: 'Our Standard',
      heading: 'Why Choose Royal Decor Events',
      subheading:
        'A calm, detail-driven approach built around trust, artistry, and seamless celebration flow.',
      items: [
        {
          index: '01',
          title: 'Personalized Event Planning',
          description:
            'Dedicated consultation that adapts timelines, layouts, and styling concepts around your family traditions and venue.',
        },
        {
          index: '02',
          title: 'Creative Decoration Concepts',
          description:
            'Thoughtfully composed arches, entrance corridors, and stage backdrops crafted to photograph gracefully from every angle.',
        },
        {
          index: '03',
          title: 'Beautiful Floral Styling',
          description:
            'Balanced combinations of fresh blooms, foliage, and textural accents arranged to bring life and fragrance to every table.',
        },
        {
          index: '04',
          title: 'Attention to Detail',
          description:
            'Disciplined finishing across drapery folds, candle placement, lighting warmth, and guest seating comfort.',
        },
      ],
    },
    packages: {
      kicker: 'Tailored Collections',
      heading: 'Curated Event Packages',
      subheading:
        'Select a starting tier and request a personalized quotation directly on WhatsApp based on your guest count and venue.',
      recommended: 'Most Requested',
      requestQuote: 'Get Quote on WhatsApp',
    },
    process: {
      kicker: 'How We Work',
      heading: 'Our Four-Step Process',
      subheading:
        'Clear communication from your very first WhatsApp message to the final candle lit before your guests arrive.',
      steps: [
        {
          step: '01',
          title: 'Contact Us',
          description:
            'Message us on WhatsApp or complete our Event Planner with your celebration date, venue, and inspiration.',
        },
        {
          step: '02',
          title: 'Concept & Planning',
          description:
            'We align on your color palette, stage architecture, floral direction, and spatial layout.',
        },
        {
          step: '03',
          title: 'Decoration & Setup',
          description:
            'Our production and floral specialists craft and install every structure, drape, and light fixture on site.',
        },
        {
          step: '04',
          title: 'Celebrate & Enjoy',
          description:
            'Step into a timeless royal setting and cherish every moment with your family and guests.',
        },
      ],
    },
    testimonials: {
      kicker: 'Client Words',
      heading: 'Celebrating With Grateful Families',
      emptyNotice:
        'Genuine client reviews will appear here as verified families share their celebration stories. Have you celebrated with Royal Decor Events?',
      shareCta: 'Share Your Experience on WhatsApp',
    },
    faq: {
      kicker: 'Questions & Clarity',
      heading: 'Frequently Asked Questions',
      subheading:
        'Helpful answers as you prepare to plan your wedding or milestone celebration with us.',
    },
    contact: {
      kicker: 'Direct Concierge',
      heading: 'Begin Your Royal Celebration',
      subheading:
        'Reach our planning desk directly on WhatsApp or by phone to check date availability and request a custom concept.',
      phoneLabel: 'Direct Telephone',
      whatsappLabel: 'WhatsApp Desk',
      addressLabel: 'Studio & Coverage',
      addressPending: 'Reach us directly via WhatsApp or phone for venue consultations and bookings.',
      chatWhatsapp: 'Chat on WhatsApp',
      callNow: 'Call Now',
      copyNumber: 'Copy Number',
      copiedToast: 'Phone number 0308 7361579 copied to clipboard.',
      qrTitle: 'Scan for Instant WhatsApp',
      qrSubtitle: 'Open a direct conversation with Royal Decor Events on your phone.',
    },
    footer: {
      tagline: 'Luxury Pakistani wedding planning, bespoke event design, and royal celebration decor.',
      quickNav: 'Navigation',
      servicesTitle: 'Services',
      contactTitle: 'Connect',
      socialTitle: 'Social',
      closingUrdu: 'ہر خوشی کو یادگار بنائیں',
      copyright: 'All rights reserved.',
    },
    floatingWhatsapp: {
      greeting: "Assalam-o-Alaikum! Planning a special celebration? Let's make it extraordinary.",
      ariaLabel: 'Chat with Royal Decor Events on WhatsApp',
      dismissLabel: 'Dismiss greeting',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      about: 'تعارف',
      services: 'سروسز',
      gallery: 'گیلری',
      planner: 'پلانر',
      contact: 'رابطہ',
      bookWhatsapp: 'واٹس ایپ بکنگ',
      langSwitch: 'EN',
      openMenu: 'مینو کھولیں',
      closeMenu: 'مینو بند کریں',
    },
    hero: {
      kicker: 'لگژری پاکستانی ویڈنگ پلاننگ اور ڈیکور',
      heading: 'جہاں شاہی تقریبات حقیقت کا روپ دھارتی ہیں',
      supporting:
        'اپنی خاص تقریبات کو دلکش ڈیزائن، نفیس تفصیلات اور یادگار لمحات کے ساتھ غیر معمولی جشن میں تبدیل کریں۔',
      urduAccent: 'آپ کی خوشیوں کو شاہانہ انداز میں سجائیں',
      planCta: 'ایونٹ پلان کریں',
      whatsappCta: 'واٹس ایپ پر بات کریں',
      scrollHint: 'مزید دیکھیں',
    },
    marquee: [
      'شادیاں',
      'مہندی',
      'مایوں',
      'نکاح',
      'ولیمہ',
      'منگنی',
      'سالگرہ',
      'کارپوریٹ ایونٹس',
    ],
    about: {
      kicker: 'ہمارا اندازِ فکر',
      heading: 'غیر معمولی اور شاہانہ تقریبات کی تخلیق',
      lead: 'ہر خاندانی خوشی محبت، روایت اور خوبصورت احساسات سے جڑی ہوتی ہے۔ ہم ان لمحات کو پُروقار اور دلکش ماحول میں ڈھالتے ہیں۔',
      bodyOne:
        'رائل ڈیکور ایونٹس میں ہم پاکستانی شادیوں اور تقریبات کی سجاوٹ کو فنکارانہ کہانی کے طور پر ترتیب دیتے ہیں۔ سنہری محرابوں اور کرسٹل فانوس سے لے کر تازہ پھولوں اور مدھم شمعوں تک، ہر پہلو نفاست سے سنوارا جاتا ہے۔',
      bodyTwo:
        'چاہے گھر میں سادہ اور پُرسکون نکاح کی تقریب ہو یا کئی دنوں پر مشتمل شاہانہ شادی، ہماری ٹیم مکمل توجہ اور سلیقے کے ساتھ ہر انتظام سنبھالتی ہے تاکہ آپ اپنے پیاروں کے ساتھ ہر لمحہ خوشی سے گزار سکیں۔',
      pillars: [
        {
          title: 'منفرد بصری ڈیزائن',
          detail: 'آپ کے وینیو کے مطابق رنگوں کا انتخاب، اسٹیج کی ساخت اور پھولوں کی ترتیب۔',
        },
        {
          title: 'روایت اور جدید نفاست کا حسین امتزاج',
          detail: 'پاکستانی ثقافت کی گرمجوشی اور لگژری انداز کا متوازن حسین سنگم۔',
        },
      ],
      cta: 'اپنی تقریب پر مشورہ کریں',
    },
    services: {
      kicker: 'ہماری خصوصی خدمات',
      heading: 'سروسز',
      subheading: 'آپ کی ہر تقریب کے لیے معیاری منصوبہ بندی اور شاہانہ سجاوٹ۔',
      inquireCta: 'واٹس ایپ پر پوچھیں',
    },
    styles: {
      kicker: 'ڈیزائن کے انداز',
      heading: 'نمایاں ڈیکوریشن اسٹائلز',
      subheading:
        'ہمارے چار بنیادی شاہانہ انداز ملاحظہ کریں جنہیں آپ اپنی تقریب اور پسند کے مطابق ڈھال سکتے ہیں۔',
      elementsLabel: 'نمایاں خصوصیات',
      inquireStyle: 'واٹس ایپ پر اس اسٹائل کی معلومات لیں',
    },
    planner: {
      kicker: 'ایونٹ پلانر',
      heading: 'انٹرایکٹو ایونٹ پلانر',
      subheading:
        'پانچ آسان مراحل میں اپنی تقریب کی تفصیلات منتخب کریں اور مکمل پیغام براہِ راست واٹس ایپ پر بھیجیں۔',
      stepOf: 'مرحلہ',
      steps: ['تقریب کی قسم', 'تقریب کی تاریخ', 'مہمانوں کی تعداد', 'ڈیکوریشن تھیم', 'آپ کی تفصیلات'],
      eventTypes: [
        'مکمل شادی (ملٹی ڈے)',
        'بارات',
        'ولیمہ',
        'مہندی / مایوں',
        'نکاح / منگنی',
        'سالگرہ کی تقریب',
        'کارپوریٹ ایونٹ',
      ],
      guestRanges: [
        'مختصر محفل (100 مہمانوں تک)',
        'درمیانی تقریب (100 سے 250 مہمان)',
        'بڑی تقریب (250 سے 500 مہمان)',
        'شاہانہ ضیافت (500+ مہمان)',
      ],
      moods: [
        {
          id: 'Royal Gold',
          label: 'رائل گولڈ',
          note: 'سنہری محرابیں، کرسٹل فانوس اور شمعوں کی روشنی',
        },
        {
          id: 'Elegant Ivory',
          label: 'ایلیگنٹ آئیوری',
          note: 'آئیوری ریشم، سفید پھول اور سنہری جالی',
        },
        {
          id: 'Traditional Pakistani',
          label: 'روایتی پاکستانی',
          note: 'گیندے کے ہار، پیتل کے فانوس اور لکڑی کا تخت',
        },
        {
          id: 'Modern Luxury',
          label: 'ماڈرن لگژری',
          note: 'جدید سنہری فریم، آئینہ دار واک وے اور معلق پھول',
        },
      ],
      dateLabel: 'تقریب کی متوقع تاریخ منتخب کریں',
      dateHelper: 'اپنی طے شدہ یا متوقع تاریخ کا انتخاب کریں۔',
      nameLabel: 'آپ کا پورا نام',
      namePlaceholder: 'مثلاً عائشہ اور حمزہ خان',
      phoneLabel: 'فون / واٹس ایپ نمبر',
      phonePlaceholder: 'مثلاً 0300 1234567',
      notesLabel: 'وینیو اور خصوصی ہدایات (اختیاری)',
      notesPlaceholder: 'ہال کا نام، شہر یا سجاوٹ کے بارے میں اپنی پسند تحریر کریں...',
      prev: 'واپس',
      next: 'آگے بڑھیں',
      generateSummary: 'خلاصہ دیکھیں',
      summaryTitle: 'آپ کی تقریب کا مکمل خلاصہ تیار ہے',
      sendWhatsapp: 'واٹس ایپ پر بھیجیں',
      saveDate: 'تاریخ محفوظ کریں (.ics)',
      editDetails: 'تفصیلات تبدیل کریں',
      validationDate: 'آگے بڑھنے کے لیے براہ کرم تاریخ منتخب کریں۔',
      validationName: 'براہ کرم اپنا نام درج کریں۔',
      validationPhone: 'براہ کرم درست فون نمبر درج کریں۔',
      icsSuccess: 'کیلنڈر یاددہانی ڈاؤن لوڈ ہو گئی۔',
    },
    gallery: {
      kicker: 'بصری گیلری',
      heading: 'پورٹ فولیو گیلری',
      subheading: 'شادی، مہندی، مایوں، نکاح، ولیمہ اور دیگر تقریبات کی خوبصورت جھلکیاں دیکھیں۔',
      allFilter: 'تمام',
      categories: {
        Weddings: 'شادیاں',
        Mehndi: 'مہندی',
        Mayoun: 'مایوں',
        Nikkah: 'نکاح',
        Walima: 'ولیمہ',
        Birthdays: 'سالگرہ',
      },
      inquirePhoto: 'اس طرح کے سیٹ اپ کے لیے رابطہ کریں',
      closeLightbox: 'تصویر بند کریں',
      prevImage: 'پچھلی تصویر',
      nextImage: 'اگلی تصویر',
    },
    beforeAfter: {
      kicker: 'وینیو کی تبدیلی',
      heading: 'سادہ ہال سے شاہی جشن تک',
      subheading:
        'سلائیڈر کو گھما کر دیکھیں کہ کس طرح خالی وینیو شاہانہ روشنیوں، پھولوں اور محرابوں سے سجایا جاتا ہے۔',
      beforeLabel: 'سجاوٹ سے پہلے',
      afterLabel: 'شاہی تبدیلی',
      dragHint: 'موازنہ کرنے کے لیے سلائیڈر حرکت دیں',
    },
    whyUs: {
      kicker: 'ہمارا معیار',
      heading: 'رائل ڈیکور ایونٹس کیوں منتخب کریں',
      subheading: 'اعتماد، فنکارانہ نفاست اور پُرسکون انتظامات پر مبنی خدمات۔',
      items: [
        {
          index: '01',
          title: 'انفرادی اور ذاتی منصوبہ بندی',
          description:
            'آپ کے خاندان کی روایات اور وینیو کے مطابق ہر تقریب کے اوقات اور ڈیزائن کی خصوصی تیاری۔',
        },
        {
          index: '02',
          title: 'تخلیقی اور منفرد ڈیکور تصورات',
          description:
            'خوبصورت محرابیں، داخلی راستے اور اسٹیج بیک ڈراپس جو ہر زاویے سے دلکش دکھائی دیں۔',
        },
        {
          index: '03',
          title: 'دلکش فلورل اسٹائلنگ',
          description:
            'تازہ پھولوں اور پتیوں کا حسین امتزاج جو پوری تقریب میں تازگی اور نکھار پیدا کرے۔',
        },
        {
          index: '04',
          title: 'ہر باریک تفصیل پر توجہ',
          description:
            'پردوں کی تہوں، شمعوں کی ترتیب، روشنی کے توازن اور مہمانوں کی راحت کا مکمل خیال۔',
        },
      ],
    },
    packages: {
      kicker: 'خصوصی پیکیجز',
      heading: 'منتخب ایونٹ پیکیجز',
      subheading:
        'اپنی تقریب کے مطابق پیکیج منتخب کریں اور مہمانوں کی تعداد کے حساب سے واٹس ایپ پر کوٹیشن حاصل کریں۔',
      recommended: 'سب سے مقبول',
      requestQuote: 'واٹس ایپ پر کوٹیشن لیں',
    },
    process: {
      kicker: 'ہمارا طریقہ کار',
      heading: 'چار آسان مراحل',
      subheading: 'آپ کے پہلے واٹس ایپ پیغام سے لے کر تقریب کے اختتام تک واضح اور منظم سفر۔',
      steps: [
        {
          step: '01',
          title: 'رابطہ کریں',
          description: 'واٹس ایپ پر پیغام بھیجیں یا ایونٹ پلانر میں اپنی تاریخ اور پسند درج کریں۔',
        },
        {
          step: '02',
          title: 'تصور اور منصوبہ بندی',
          description: 'ہم مل کر رنگوں، اسٹیج ڈیزائن، پھولوں اور ہال کی ترتیب کو حتمی شکل دیتے ہیں۔',
        },
        {
          step: '03',
          title: 'سجاوٹ اور سیٹ اپ',
          description: 'ہماری ماہر ٹیم تقریب کے مقام پر ہر اسٹرکچر، پھول اور لائٹنگ نصب کرتی ہے۔',
        },
        {
          step: '04',
          title: 'جشن منائیں',
          description: 'شاہانہ ماحول میں اپنے خاندان اور مہمانوں کے ساتھ خوشیوں کے لمحات سے لطف اٹھائیں۔',
        },
      ],
    },
    testimonials: {
      kicker: 'کلائنٹس کے تاثرات',
      heading: 'خوشحال خاندانوں کی یادیں',
      emptyNotice:
        'جب معزز کلائنٹس اپنے تصدیق شدہ تاثرات شیئر کریں گے تو وہ یہاں شامل کیے جائیں گے۔ کیا آپ نے رائل ڈیکور ایونٹس کے ساتھ تقریب منائی ہے؟',
      shareCta: 'واٹس ایپ پر اپنا تجربہ شیئر کریں',
    },
    faq: {
      kicker: 'اہم سوالات',
      heading: 'اکثر پوچھے جانے والے سوالات',
      subheading: 'اپنی شادی یا تقریب کی منصوبہ بندی سے پہلے عام سوالات کے جوابات ملاحظہ کریں۔',
    },
    contact: {
      kicker: 'براہِ راست رابطہ',
      heading: 'اپنی شاہی تقریب کا آغاز کریں',
      subheading:
        'تاریخ کی دستیابی معلوم کرنے اور کسٹم ڈیزائن پر بات کرنے کے لیے واٹس ایپ یا فون پر رابطہ کریں۔',
      phoneLabel: 'فون نمبر',
      whatsappLabel: 'واٹس ایپ ڈیسک',
      addressLabel: 'رابطہ و مشاورت',
      addressPending: 'وینیو وزٹ اور بکنگ کے لیے براہِ راست واٹس ایپ یا فون پر رابطہ کریں۔',
      chatWhatsapp: 'واٹس ایپ پر بات کریں',
      callNow: 'ابھی کال کریں',
      copyNumber: 'نمبر کاپی کریں',
      copiedToast: 'فون نمبر 0308 7361579 کاپی ہو گیا ہے۔',
      qrTitle: 'فوری واٹس ایپ کے لیے اسکین کریں',
      qrSubtitle: 'رائل ڈیکور ایونٹس سے براہِ راست گفتگو شروع کرنے کے لیے کیو آر کوڈ اسکین کریں۔',
    },
    footer: {
      tagline: 'لگژری پاکستانی ویڈنگ پلاننگ، ایونٹ مینجمنٹ اور شاہانہ سجاوٹ۔',
      quickNav: 'فہرست',
      servicesTitle: 'سروسز',
      contactTitle: 'رابطہ',
      socialTitle: 'سوشل لنکس',
      closingUrdu: 'ہر خوشی کو یادگار بنائیں',
      copyright: 'جملہ حقوق محفوظ ہیں۔',
    },
    floatingWhatsapp: {
      greeting: 'السلام علیکم! کیا آپ کوئی خاص تقریب پلان کر رہے ہیں؟ آئیے اسے یادگار بنائیں۔',
      ariaLabel: 'رائل ڈیکور ایونٹس سے واٹس ایپ پر رابطہ کریں',
      dismissLabel: 'پیغام بند کریں',
    },
  },
};
