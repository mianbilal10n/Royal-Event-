import {useCallback, useEffect, useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, Maximize2, MessageCircle, X} from 'lucide-react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {
  PORTFOLIO_GALLERY_CONFIG,
  PortfolioItem,
  buildWhatsAppLink,
  trackWhatsAppClick,
} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {LuxuryImage} from './LuxuryImage';
import {OrnamentalDivider} from './OrnamentalDivider';

interface PortfolioGallerySectionProps {
  lang: Language;
  t: Translations['gallery'];
}

type FilterKey = 'All' | PortfolioItem['category'];

const FILTER_ORDER: FilterKey[] = [
  'All',
  'Weddings',
  'Mehndi',
  'Mayoun',
  'Nikkah',
  'Walima',
  'Birthdays',
];

export function PortfolioGallerySection({lang, t}: PortfolioGallerySectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_GALLERY_CONFIG;
    return PORTFOLIO_GALLERY_CONFIG.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const getCategoryLabel = (cat: FilterKey) => {
    if (cat === 'All') return t.allFilter;
    return t.categories[cat];
  };

  return (
    <section id="gallery" className="bg-[#FFFDF8] py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#A77B36] uppercase">
            {t.kicker}
          </p>
          <h2
            style={{textWrap: 'balance'}}
            className={`font-display mt-3 text-3xl font-semibold text-[#30251C] sm:text-4xl lg:text-5xl ${
              lang === 'ur' ? 'font-urdu leading-[1.8]' : 'leading-tight'
            }`}
          >
            {t.heading}
          </h2>
          <OrnamentalDivider className="my-5" />
          <p className="text-base leading-relaxed text-[#30251C]/80">{t.subheading}</p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Gallery category filters"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTER_ORDER.map((filterKey) => {
            const active = activeFilter === filterKey;
            return (
              <button
                key={filterKey}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(filterKey);
                  setLightboxIndex(null);
                }}
                className={`min-h-[42px] px-5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border border-[#30251C] bg-[#30251C] text-[#D9BD83]'
                    : 'border border-[#C9A45C]/35 bg-[#F8F1E5]/65 text-[#30251C] hover:border-[#A77B36]'
                }`}
              >
                {getCategoryLabel(filterKey)}
              </button>
            );
          })}
        </div>

        {/* Masonry Gallery Columns on Desktop / Vertical Stack on Mobile */}
        <div className="mt-12 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const title = lang === 'ur' ? item.titleUr : item.titleEn;
            const subtitle = lang === 'ur' ? item.subtitleUr : item.subtitleEn;
            const catLabel = t.categories[item.category];
            const inquiryMessage =
              lang === 'ur'
                ? `السلام علیکم رائل ڈیکور ایونٹس! مجھے آپ کی گیلری میں "${item.titleUr}" (${catLabel}) سیٹ اپ بہت پسند آیا، براہ کرم تفصیلات شیئر کریں۔`
                : `Assalam-o-Alaikum Royal Decor Events! I loved the "${item.titleEn}" (${item.category}) setup in your portfolio and would like to inquire about something similar.`;

            return (
              <motion.article
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.1}}
                transition={{duration: 0.45}}
                className="group break-inside-avoid overflow-hidden border border-[#C9A45C]/35 bg-[#F8F1E5]/55"
              >
                <div className="relative overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${title} — ${catLabel}`}
                    className="block w-full text-start focus-visible:outline-2 focus-visible:outline-[#A77B36]"
                  >
                    <LuxuryImage
                      src={item.image}
                      alt={title}
                      className={`w-full ${item.aspectClass}`}
                      imgClassName={`group-hover:scale-[1.04] ${item.focalClass || ''}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#30251C]/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <span className="text-xs font-medium tracking-widest text-[#D9BD83] uppercase">
                        {catLabel}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center bg-[#30251C]/80 text-[#FFFDF8]">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </div>

                <div className="p-5">
                  <p className="text-xs font-medium tracking-wider text-[#A77B36] uppercase">
                    {catLabel}
                  </p>
                  <h3
                    className={`font-display mt-1 text-2xl font-semibold text-[#30251C] ${
                      lang === 'ur' ? 'font-urdu leading-[1.75]' : ''
                    }`}
                  >
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#30251C]/75">{subtitle}</p>
                  <div className="mt-4 border-t border-[#C9A45C]/25 pt-3">
                    <a
                      href={buildWhatsAppLink(inquiryMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(`gallery_${item.id}`, inquiryMessage)}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#30251C] transition-colors hover:text-[#A77B36]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#A77B36]" aria-hidden="true" />
                      <span>{t.inquirePhoto}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Keyboard Navigation */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ur' ? activeItem.titleUr : activeItem.titleEn}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#30251C]/95 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label={t.closeLightbox}
              className="absolute top-5 end-5 inline-flex h-11 w-11 items-center justify-center border border-[#D9BD83]/45 bg-[#30251C] text-[#FFFDF8] transition-colors hover:border-[#C9A45C] hover:text-[#D9BD83]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.prevImage}
              className="absolute start-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#D9BD83]/45 bg-[#30251C]/80 text-[#FFFDF8] transition-colors hover:border-[#C9A45C] hover:text-[#D9BD83] sm:start-6"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={t.nextImage}
              className="absolute end-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#D9BD83]/45 bg-[#30251C]/80 text-[#FFFDF8] transition-colors hover:border-[#C9A45C] hover:text-[#D9BD83] sm:end-6"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>

            <div className="mx-auto flex max-w-4xl flex-col items-center">
              <div className="max-h-[70vh] w-full overflow-hidden border border-[#C9A45C]/45 bg-[#30251C]">
                <img
                  src={activeItem.image}
                  alt={lang === 'ur' ? activeItem.titleUr : activeItem.titleEn}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="mt-5 flex w-full flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-start">
                <div>
                  <p className="text-xs font-medium tracking-widest text-[#D9BD83] uppercase">
                    {t.categories[activeItem.category]} · {lightboxIndex + 1} / {filteredItems.length}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-[#FFFDF8]">
                    {lang === 'ur' ? activeItem.titleUr : activeItem.titleEn}
                  </h3>
                </div>

                <a
                  href={buildWhatsAppLink(
                    lang === 'ur'
                      ? `السلام علیکم! مجھے "${activeItem.titleUr}" سیٹ اپ کے لیے کوٹیشن چاہیے۔`
                      : `Assalam-o-Alaikum! I would like a quote for a setup similar to "${activeItem.titleEn}".`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(
                      `lightbox_${activeItem.id}`,
                      `Lightbox inquiry for ${activeItem.titleEn}`
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#C9A45C] px-6 py-2.5 text-sm font-semibold text-[#30251C] transition-colors hover:bg-[#D9BD83] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.inquirePhoto}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
