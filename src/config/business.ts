/**
 * Editable Business Configuration for Royal Decor Events
 * Update location, address, Google Maps embed URL, social links, imagery,
 * packages, testimonials, and FAQs below without touching component logic.
 */

export const BUSINESS_CONFIG = {
  businessName: 'Royal Decor Events',
  displayPhone: '0308 7361579',
  whatsappDisplay: '+92 308 7361579',
  whatsappNumber: '923087361579',
  whatsappUrl: 'https://wa.me/923087361579',
  callUrl: 'tel:+923087361579',
  // Editable fields — leave empty until verified business details are provided
  location: '',
  address: '',
  googleMapsEmbedUrl: '',
  instagram: '',
  facebook: '',
} as const;

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${BUSINESS_CONFIG.whatsappUrl}?text=${encoded}`;
}

export function trackWhatsAppClick(source: string, message: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('royal_decor_whatsapp_click', {
      detail: {
        source,
        message,
        whatsappNumber: BUSINESS_CONFIG.whatsappNumber,
        timestamp: new Date().toISOString(),
      },
    })
  );
  const w = window as unknown as {dataLayer?: Array<Record<string, unknown>>};
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({
      event: 'whatsapp_inquiry_click',
      inquiry_source: source,
    });
  }
}

export const GENERATED_IMAGES = {
  royalGoldStage: '/src/assets/images/hero_royal_gold_stage_1796750455931.jpg',
  mehndiMayounCourtyard: '/src/assets/images/mehndi_mayoun_courtyard_1796750455269.jpg',
  nikkahIvorySanctuary: '/src/assets/images/nikkah_ivory_sanctuary_1796750455639.jpg',
  walimaGrandBanquet: '/src/assets/images/walima_grand_banquet_1796750456457.jpg',
  modernLuxuryAisle: '/src/assets/images/modern_luxury_floral_aisle_1796750455822.jpg',
  emptyBanquetHall: '/src/assets/images/empty_banquet_hall_1796750456560.jpg',
} as const;

export const HERO_SLIDES = [
  {
    id: 'royal-stage',
    image: GENERATED_IMAGES.royalGoldStage,
    altEn: 'Grand Royal Gold Pakistani wedding stage with carved arches and crystal chandeliers',
    altUr: 'شاہی گولڈ پاکستانی شادی کا اسٹیج اور کرسٹل فانوس',
  },
  {
    id: 'modern-aisle',
    image: GENERATED_IMAGES.modernLuxuryAisle,
    altEn: 'Modern luxury Pakistani wedding mirrored floral aisle and champagne gold arches',
    altUr: 'جدید لگژری شادی کی آئینہ دار پھولوں والی گزرگاہ',
  },
  {
    id: 'walima-banquet',
    image: GENERATED_IMAGES.walimaGrandBanquet,
    altEn: 'Opulent Walima reception banquet with golden candelabras and white floral runners',
    altUr: 'شاندار ولیمہ استقبالیہ ہال اور سنہری شمع دان',
  },
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  image: string;
  focalClass?: string;
  spanClass: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  whatsappMessageEn: string;
  whatsappMessageUr: string;
}

export const SERVICES_CONFIG: ServiceItem[] = [
  {
    id: 'wedding-planning',
    index: '01',
    image: GENERATED_IMAGES.royalGoldStage,
    spanClass: 'lg:col-span-7',
    titleEn: 'Wedding Planning',
    titleUr: 'مکمل ویڈنگ پلاننگ',
    descriptionEn:
      'End-to-end coordination across Baraat, Walima, and multi-day family celebrations—managing concepts, timelines, venue styling, and vendor choreography.',
    descriptionUr:
      'بارات، ولیمہ اور تمام تقریبات کی مکمل منصوبہ بندی، تھیم ڈیزائن اور خوبصورت انتظامات۔',
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! I would like to inquire about full Wedding Planning services.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! مجھے مکمل ویڈنگ پلاننگ سروسز کے بارے میں معلومات درکار ہیں۔',
  },
  {
    id: 'mehndi-mayoun',
    index: '02',
    image: GENERATED_IMAGES.mehndiMayounCourtyard,
    spanClass: 'lg:col-span-5',
    titleEn: 'Mehndi & Mayoun Decoration',
    titleUr: 'مہندی اور مایوں کی سجاوٹ',
    descriptionEn:
      'Warm marigold and jasmine canopies, brass lanterns, carved wooden takht lounges, and festive courtyard lighting crafted for joyful evenings.',
    descriptionUr:
      'گیندے اور چمیلی کے پھول، پیتل کے فانوس، روایتی تخت اور روشن شاموں کی دلکش سجاوٹ۔',
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! I am interested in Mehndi & Mayoun Decoration.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! مجھے مہندی اور مایوں کی سجاوٹ کے لیے رابطہ کرنا ہے۔',
  },
  {
    id: 'nikkah-engagement',
    index: '03',
    image: GENERATED_IMAGES.nikkahIvorySanctuary,
    spanClass: 'lg:col-span-5',
    titleEn: 'Nikkah & Engagement Setups',
    titleUr: 'نکاح اور منگنی سیٹ اپس',
    descriptionEn:
      'Serene pearl-cream draping, sculpted white floral arches, jaali partition screens, and graceful seating designed for sacred moments.',
    descriptionUr:
      'نفیس سفید پھولوں کی محرابیں، ریشمی پردے اور جالی دار اسکرین کے ساتھ پُرسکون نکاح سیٹ اپ۔',
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! I would like to inquire about a Nikkah & Engagement setup.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! مجھے نکاح اور منگنی کے سیٹ اپ کی تفصیلات چاہئیں۔',
  },
  {
    id: 'walima-decor',
    index: '04',
    image: GENERATED_IMAGES.walimaGrandBanquet,
    spanClass: 'lg:col-span-7',
    titleEn: 'Walima Decorations',
    titleUr: 'ولیمہ کی شاہانہ سجاوٹ',
    descriptionEn:
      'Refined reception stages, crystal chandeliers, long champagne-silk banquet tables, and tall golden candelabras under warm candlelight.',
    descriptionUr:
      'شاہانہ ولیمہ اسٹیج، کرسٹل فانوس، شمع دان اور نفیس دسترخوان کی آرائش۔',
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! I would like to discuss Walima Decoration concepts.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! مجھے ولیمہ کی سجاوٹ کے ڈیزائن کے بارے میں بات کرنی ہے۔',
  },
  {
    id: 'stage-floral',
    index: '05',
    image: GENERATED_IMAGES.modernLuxuryAisle,
    spanClass: 'lg:col-span-4',
    titleEn: 'Stage & Floral Decoration',
    titleUr: 'اسٹیج اور فلورل ڈیزائن',
    descriptionEn:
      'Architectural champagne-gold backdrops, mirrored aisles, and lush fresh floral installations tailored to your hall dimensions.',
    descriptionUr:
      'تازہ پھولوں کی دلکش آرائش، آئینہ دار واک وے اور خوبصورت اسٹیج بیک ڈراپس۔',
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! I want to inquire about custom Stage & Floral Decoration.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! مجھے کسٹم اسٹیج اور فلورل ڈیکوریشن کے بارے میں پوچھنا ہے۔',
  },
  {
    id: 'birthday-celebrations',
    index: '06',
    image: GENERATED_IMAGES.nikkahIvorySanctuary,
    focalClass: 'object-top',
    spanClass: 'lg:col-span-4',
    titleEn: 'Birthday Celebrations',
    titleUr: 'سالگرہ کی خصوصی تقریبات',
    descriptionEn:
      'Milestone birthday lounges, bespoke dessert backdrops, floral table styling, and warm candlelit dining for intimate or grand gatherings.',
    descriptionUr:
      'سالگرہ کی یادگار محفلیں، خوبصورت بیک ڈراپس اور مہمانوں کے لیے خاص میزوں کی سجاوٹ۔',
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! I am planning a Birthday Celebration and need decor.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! مجھے سالگرہ کی تقریب کی سجاوٹ کے لیے کوٹیشن چاہیے۔',
  },
  {
    id: 'corporate-events',
    index: '07',
    image: GENERATED_IMAGES.walimaGrandBanquet,
    focalClass: 'object-right',
    spanClass: 'lg:col-span-4',
    titleEn: 'Corporate Events',
    titleUr: 'کارپوریٹ ایونٹس',
    descriptionEn:
      'Executive galas, award dinners, and formal brand evenings styled with disciplined symmetry, refined lighting, and welcoming hospitality.',
    descriptionUr:
      'کارپوریٹ عشائیے، ایوارڈ نائٹس اور رسمی تقریبات کے لیے باوقار اور معیاری انتظامات۔',
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! We would like to discuss decor and setup for a Corporate Event.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! ہمیں کارپوریٹ ایونٹ کی سجاوٹ اور انتظامات درکار ہیں۔',
  },
];

export interface SignatureStyleItem {
  id: 'royal-gold' | 'elegant-ivory' | 'traditional-pakistani' | 'modern-luxury';
  nameEn: string;
  nameUr: string;
  taglineEn: string;
  taglineUr: string;
  descriptionEn: string;
  descriptionUr: string;
  elementsEn: string[];
  elementsUr: string[];
  palette: string[];
  image: string;
}

export const SIGNATURE_STYLES_CONFIG: SignatureStyleItem[] = [
  {
    id: 'royal-gold',
    nameEn: 'Royal Gold',
    nameUr: 'رائل گولڈ',
    taglineEn: 'Palatial Mughal grandeur with carved champagne arches',
    taglineUr: 'مغلیہ طرز کی شاہانہ محرابیں اور سنہری فانوس',
    descriptionEn:
      'Commanding architectural arches finished in antique champagne gold, illuminated by crystal chandeliers, cascading cream roses, and warm golden lanterns along a reflective aisle.',
    descriptionUr:
      'نقش و نگار والی سنہری محرابیں، کرسٹل فانوس، کریم گلاب اور شمعوں کی مدھم روشنی سے سجا شاہی ماحول۔',
    elementsEn: ['Carved Gold Arches', 'Crystal Chandeliers', 'Mirrored Walkway', 'Warm Candlelight'],
    elementsUr: ['سنہری محرابیں', 'کرسٹل فانوس', 'آئینہ دار گزرگاہ', 'شمعوں کی روشنی'],
    palette: ['#C9A45C', '#A77B36', '#30251C', '#F8F1E5'],
    image: GENERATED_IMAGES.royalGoldStage,
  },
  {
    id: 'elegant-ivory',
    nameEn: 'Elegant Ivory',
    nameUr: 'ایلیگنٹ آئیوری',
    taglineEn: 'Timeless pearl cream silk, orchids, and golden filigree',
    taglineUr: 'ریشمی پردے، سفید آرکڈ اور نفیس سنہری جالی',
    descriptionEn:
      'Designed for daytime Nikkah ceremonies and refined Walima receptions—combining flowing ivory drapery, sculptural white floral arches, and subtle gold jaali screens.',
    descriptionUr:
      'دن کے وقت نکاح اور پُروقار ولیمہ کے لیے ریشمی آئیوری پردے، سفید پھول اور خوبصورت سنہری نقش۔',
    elementsEn: ['Ivory Silk Draping', 'White Orchids & Roses', 'Gold Jaali Screens', 'Crystal Candelabras'],
    elementsUr: ['آئیوری ریشم', 'سفید آرکڈ اور گلاب', 'سنہری جالی', 'کرسٹل شمع دان'],
    palette: ['#FFFDF8', '#F8F1E5', '#E8DCC8', '#C9A45C'],
    image: GENERATED_IMAGES.nikkahIvorySanctuary,
  },
  {
    id: 'traditional-pakistani',
    nameEn: 'Traditional Pakistani',
    nameUr: 'روایتی پاکستانی',
    taglineEn: 'Heritage marigolds, brass lanterns, and courtyard warmth',
    taglineUr: 'گیندے کے پھول، پیتل کے فانوس اور روایتی تخت',
    descriptionEn:
      'Celebrates cultural richness with lush marigold and motia garlands, carved wooden takht seating, hand-embroidered silk cushions, and canopies of twilight fairy lights.',
    descriptionUr:
      'گیندے اور موتیے کی لڑیاں، لکڑی کا روایتی تخت، کشیدہ کاری والے تکیے اور جھلملاتی روشنیاں۔',
    elementsEn: ['Marigold & Jasmine', 'Carved Wooden Takht', 'Hammered Brass Lanterns', 'Canopy Fairy Lights'],
    elementsUr: ['گیندہ اور موتیا', 'لکڑی کا تخت', 'پیتل کے فانوس', 'روشن چھتریاں'],
    palette: ['#A77B36', '#C9A45C', '#30251C', '#E8DCC8'],
    image: GENERATED_IMAGES.mehndiMayounCourtyard,
  },
  {
    id: 'modern-luxury',
    nameEn: 'Modern Luxury',
    nameUr: 'ماڈرن لگژری',
    taglineEn: 'Clean architectural gold geometry & suspended floral clouds',
    taglineUr: 'جدید سنہری فریم اور معلق پھولوں کی چھت',
    descriptionEn:
      'Contemporary elegance with brushed champagne-gold linear frames, recessed warm architectural lighting, plush velvet lounge seating, and overhead floral installations.',
    descriptionUr:
      'جدید برشڈ گولڈ آرکیٹیکچر، مدھم لائٹنگ، مخملی نشستیں اور چھت سے لٹکتے تازہ پھول۔',
    elementsEn: ['Brushed Gold Frames', 'Suspended Floral Cloud', 'Velvet Lounge Seating', 'Architectural Lighting'],
    elementsUr: ['جدید سنہری فریم', 'معلق پھول', 'مخملی لاؤنج', 'آرکیٹیکچرل لائٹنگ'],
    palette: ['#D9BD83', '#E8DCC8', '#30251C', '#FFFDF8'],
    image: GENERATED_IMAGES.modernLuxuryAisle,
  },
];

export interface PortfolioItem {
  id: string;
  category: 'Weddings' | 'Mehndi' | 'Mayoun' | 'Nikkah' | 'Walima' | 'Birthdays';
  image: string;
  aspectClass: string;
  focalClass?: string;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
}

// Single editable configuration array for all portfolio gallery images
export const PORTFOLIO_GALLERY_CONFIG: PortfolioItem[] = [
  {
    id: 'gal-royal-baraat',
    category: 'Weddings',
    image: GENERATED_IMAGES.royalGoldStage,
    aspectClass: 'aspect-[4/3]',
    titleEn: 'Royal Champagne Arch Stage',
    titleUr: 'شاہی شیمپین آرچ اسٹیج',
    subtitleEn: 'Carved gold Mughal backdrop with crystal chandeliers & candlelight',
    subtitleUr: 'سنہری محرابیں، کرسٹل فانوس اور شمعوں کی روشنی',
  },
  {
    id: 'gal-nikkah-sanctuary',
    category: 'Nikkah',
    image: GENERATED_IMAGES.nikkahIvorySanctuary,
    aspectClass: 'aspect-[3/4]',
    titleEn: 'Ivory Silk Nikkah Sanctuary',
    titleUr: 'آئیوری ریشمی نکاح سیٹ اپ',
    subtitleEn: 'Pearl-cream drapery, white orchids & gold jaali dividers',
    subtitleUr: 'سفید آرکڈ پھول اور سنہری جالی اسکرین',
  },
  {
    id: 'gal-mehndi-courtyard',
    category: 'Mehndi',
    image: GENERATED_IMAGES.mehndiMayounCourtyard,
    aspectClass: 'aspect-[4/3]',
    titleEn: 'Twilight Courtyard Mehndi',
    titleUr: 'شامِ مہندی کی روشنیوں بھری محفل',
    subtitleEn: 'Marigold garlands, fairy-light canopy & carved takht seating',
    subtitleUr: 'گیندے کے ہار اور روایتی تخت نشست',
  },
  {
    id: 'gal-walima-banquet',
    category: 'Walima',
    image: GENERATED_IMAGES.walimaGrandBanquet,
    aspectClass: 'aspect-[4/3]',
    titleEn: 'Candlelit Walima Reception',
    titleUr: 'ولیمہ استقبالیہ و شمع دان',
    subtitleEn: 'Champagne silk dining tables with golden candelabras',
    subtitleUr: 'سنہری شمع دان اور پھولوں کی قطاریں',
  },
  {
    id: 'gal-modern-walkway',
    category: 'Weddings',
    image: GENERATED_IMAGES.modernLuxuryAisle,
    aspectClass: 'aspect-[3/4]',
    titleEn: 'Mirrored Floral Walkway',
    titleUr: 'آئینہ دار پھولوں کی گزرگاہ',
    subtitleEn: 'Brushed gold geometric arches & suspended ivory florals',
    subtitleUr: 'معلق پھول اور سنہری فریم',
  },
  {
    id: 'gal-mayoun-takht',
    category: 'Mayoun',
    image: GENERATED_IMAGES.mehndiMayounCourtyard,
    aspectClass: 'aspect-[3/4]',
    focalClass: 'object-bottom',
    titleEn: 'Saffron & Brass Mayoun Lounge',
    titleUr: 'مایوں کی روایتی نشست',
    subtitleEn: 'Warm brass lanterns, jasmine florals & embroidered bolsters',
    subtitleUr: 'پیتل کے فانوس اور کشیدہ کاری تکیے',
  },
  {
    id: 'gal-birthday-lounge',
    category: 'Birthdays',
    image: GENERATED_IMAGES.modernLuxuryAisle,
    aspectClass: 'aspect-[4/3]',
    focalClass: 'object-right',
    titleEn: 'Evening Milestone Lounge',
    titleUr: 'سالگرہ کی خصوصی محفل',
    subtitleEn: 'Velvet seating vignettes, warm lanterns & bespoke florals',
    subtitleUr: 'مخملی صوفے اور پھولوں کی سجاوٹ',
  },
  {
    id: 'gal-nikkah-detail',
    category: 'Nikkah',
    image: GENERATED_IMAGES.walimaGrandBanquet,
    aspectClass: 'aspect-[3/4]',
    focalClass: 'object-left',
    titleEn: 'Golden Candelabra Table Styling',
    titleUr: 'سنہری شمع دان ٹیبل سیٹنگ',
    subtitleEn: 'Ivory roses, fine tableware & amber candlelight ambiance',
    subtitleUr: 'سفید گلاب اور نفیس میز آرائش',
  },
];

export interface PackageTier {
  id: 'essential' | 'signature' | 'royal';
  nameEn: string;
  nameUr: string;
  subtitleEn: string;
  subtitleUr: string;
  highlighted?: boolean;
  featuresEn: string[];
  featuresUr: string[];
  whatsappMessageEn: string;
  whatsappMessageUr: string;
}

export const PACKAGES_CONFIG: PackageTier[] = [
  {
    id: 'essential',
    nameEn: 'Essential',
    nameUr: 'ایسنشل پیکیج',
    subtitleEn: 'Graceful styling for intimate home ceremonies & focused setups',
    subtitleUr: 'گھریلو اور مختصر تقریبات کے لیے نفیس سجاوٹ',
    featuresEn: [
      'Custom themed stage or seating backdrop',
      'Curated fresh & silk floral accents',
      'Warm ambient lighting & lantern styling',
      'Coordinated couple seating arrangement',
      'Dedicated on-site setup and dismantle team',
    ],
    featuresUr: [
      'تھیم کے مطابق خوبصورت اسٹیج یا بیک ڈراپ',
      'تازہ اور منتخب پھولوں کی سجاوٹ',
      'مدھم اور خوشگوار لائٹنگ و فانوس',
      'دولہا دلہن کے لیے ہم آہنگ نشست',
      'مکمل سیٹ اپ اور سمیٹنے کی ٹیم',
    ],
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! Please share a quotation for the Essential package.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! براہ کرم ایسنشل پیکیج کی تفصیلات اور کوٹیشن شیئر کریں۔',
  },
  {
    id: 'signature',
    nameEn: 'Signature',
    nameUr: 'سگنیچر پیکیج',
    subtitleEn: 'Complete stage, aisle, and guest hall artistry for grand celebrations',
    subtitleUr: 'شاندار شادیوں کے لیے اسٹیج، واک وے اور ہال کی مکمل آرائش',
    highlighted: true,
    featuresEn: [
      'Bespoke architectural stage design & custom color palette',
      'Grand floral entrance & mirrored or carpeted walkway',
      'Guest table centerpieces, runners & candlelight accents',
      'Coordinated chandelier & warm architectural uplighting',
      'Personalized moodboard consultation & venue walkthrough',
      'Full event-day styling supervision',
    ],
    featuresUr: [
      'منفرد آرکیٹیکچرل اسٹیج اور کسٹم کلر تھیم',
      'شاندار داخلی راستہ اور پھولوں بھرا واک وے',
      'مہمانوں کی میزوں پر پھول اور شمع دان',
      'فانوس اور مکمل ہال کی دلکش لائٹنگ',
      'ایونٹ سے قبل وینیو وزٹ اور ڈیزائن مشاورت',
      'تقریب کے دن مکمل نگرانی',
    ],
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! I would like to request a quote for the Signature package.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! مجھے سگنیچر پیکیج کی کوٹیشن درکار ہے۔',
  },
  {
    id: 'royal',
    nameEn: 'Royal',
    nameUr: 'رائل پیکیج',
    subtitleEn: 'Multi-event couture planning and full palatial venue transformation',
    subtitleUr: 'ملٹی ایونٹ ویڈنگ پلاننگ اور محل نما مکمل سجاوٹ',
    featuresEn: [
      'Full-venue architectural transformation from entrance to ceiling',
      'Multi-day creative direction (Mehndi, Nikkah, Baraat & Walima)',
      'Abundant fresh imported & seasonal floral installations',
      'Custom-built lounges, photo backdrops & hospitality zones',
      'Dedicated lead planner & production crew throughout',
    ],
    featuresUr: [
      'داخلی دروازے سے چھت تک پورے ہال کی شاہانہ تبدیلی',
      'مہندی، نکاح، بارات اور ولیمہ کے لیے مکمل تھیم ڈیزائن',
      'تازہ پھولوں کی بھرپور اور شاندار تنصیبات',
      'مہمانوں کے لیے خصوصی لاؤنج اور فوٹو کارنر',
      'مکمل تقریب کے دوران لیڈ ایونٹ پلانر کی موجودگی',
    ],
    whatsappMessageEn:
      'Assalam-o-Alaikum Royal Decor Events! We are interested in the bespoke Royal package for our celebration.',
    whatsappMessageUr:
      'السلام علیکم رائل ڈیکور ایونٹس! ہمیں اپنی تقریب کے لیے رائل پیکیج کے بارے میں بات کرنی ہے۔',
  },
];

export interface TestimonialItem {
  id: string;
  clientName: string;
  eventTypeEn: string;
  eventTypeUr: string;
  quoteEn: string;
  quoteUr: string;
  published: boolean;
}

/**
 * Editable Testimonials Array:
 * Keep `published: false` and empty text for placeholders so empty testimonials
 * remain hidden until genuine verified client reviews are added.
 */
export const TESTIMONIALS_CONFIG: TestimonialItem[] = [
  {
    id: 'testimonial-slot-1',
    clientName: '',
    eventTypeEn: '',
    eventTypeUr: '',
    quoteEn: '',
    quoteUr: '',
    published: false,
  },
  {
    id: 'testimonial-slot-2',
    clientName: '',
    eventTypeEn: '',
    eventTypeUr: '',
    quoteEn: '',
    quoteUr: '',
    published: false,
  },
];

export interface FaqItem {
  id: string;
  questionEn: string;
  questionUr: string;
  answerEn: string;
  answerUr: string;
}

export const FAQ_CONFIG: FaqItem[] = [
  {
    id: 'faq-early',
    questionEn: 'How early should I book?',
    questionUr: 'ہمیں ایونٹ کی بکنگ کتنی جلدی کروانی چاہیے؟',
    answerEn:
      'We recommend contacting us on WhatsApp as soon as your event date and venue are confirmed so we can check availability and begin tailoring your decor concept comfortably ahead of time.',
    answerUr:
      'تقریب کی تاریخ اور وینیو طے ہوتے ہی واٹس ایپ پر رابطہ کرنا بہتر رہتا ہے تاکہ آپ کی تاریخ محفوظ کی جا سکے اور ڈیزائن کی تیاری اطمینان سے ہو سکے۔',
  },
  {
    id: 'faq-custom',
    questionEn: 'Do you offer customized decoration?',
    questionUr: 'کیا آپ کسٹمائزڈ ڈیکوریشن فراہم کرتے ہیں؟',
    answerEn:
      'Yes. Every celebration is custom-planned around your venue layout, preferred color palette, floral selections, and seating requirements rather than fixed one-size-fits-all templates.',
    answerUr:
      'جی ہاں! ہر تقریب کی سجاوٹ آپ کے وینیو، پسندیدہ رنگوں، پھولوں اور مہمانوں کی گنجائش کے مطابق خاص طور پر ڈیزائن کی جاتی ہے۔',
  },
  {
    id: 'faq-theme',
    questionEn: 'Can I request a specific wedding theme?',
    questionUr: 'کیا ہم اپنی پسند کی شادی کی تھیم منتخب کر سکتے ہیں؟',
    answerEn:
      'Of course. You may choose from our signature Royal Gold, Elegant Ivory, Traditional Pakistani, or Modern Luxury directions, or send reference photos directly to our team on WhatsApp.',
    answerUr:
      'بالکل! آپ ہمارے رائل گولڈ، ایلیگنٹ آئیوری، روایتی پاکستانی یا ماڈرن لگژری اسٹائل میں سے انتخاب کر سکتے ہیں یا اپنی پسند کی تصاویر واٹس ایپ پر شیئر کر سکتے ہیں۔',
  },
  {
    id: 'faq-home',
    questionEn: 'Do you decorate home events?',
    questionUr: 'کیا آپ گھریلو تقریبات کی سجاوٹ بھی کرتے ہیں؟',
    answerEn:
      'Yes. Alongside grand banquet halls and marquees, we thoughtfully style home Mayoun, Dholki, Nikkah, Mehndi, and intimate family milestone gatherings.',
    answerUr:
      'جی ہاں! بڑے ہالز اور مارکیز کے علاوہ ہم گھروں میں ہونے والی مایوں، ڈھولکی، نکاح، مہندی اور سالگرہ کی تقریبات بھی سجاتے ہیں۔',
  },
  {
    id: 'faq-quote',
    questionEn: 'How can I get a quotation?',
    questionUr: 'کوٹیشن حاصل کرنے کا طریقہ کیا ہے؟',
    answerEn:
      'Complete the 5-step Event Planner on this page or message us directly on WhatsApp with your event type, date, approximate guest count, and preferred style to receive a personalized quotation.',
    answerUr:
      'اس صفحے پر موجود 5 مراحل پر مشتمل ایونٹ پلانر مکمل کریں یا براہِ راست واٹس ایپ پر تقریب کی تاریخ، مہمانوں کی تعداد اور پسندیدہ اسٹائل بتا کر کوٹیشن حاصل کریں۔',
  },
];
