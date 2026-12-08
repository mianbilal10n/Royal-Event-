import {useState} from 'react';
import {ChevronLeft, ChevronRight, MessageCircle, Quote} from 'lucide-react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {TESTIMONIALS_CONFIG, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface TestimonialsSectionProps {
  lang: Language;
  t: Translations['testimonials'];
}

export function TestimonialsSection({lang, t}: TestimonialsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  // Only render genuine, published testimonials with real content
  const publishedReviews = TESTIMONIALS_CONFIG.filter((item) => {
    const quote = lang === 'ur' ? item.quoteUr : item.quoteEn;
    return item.published && item.clientName.trim().length > 0 && quote.trim().length > 0;
  });

  const shareMessage =
    lang === 'ur'
      ? 'السلام علیکم رائل ڈیکور ایونٹس! میں اپنی تقریب کے حوالے سے اپنے تاثرات شیئر کرنا چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Royal Decor Events! I would love to share a review of our celebration.';

  // Hide empty testimonials cleanly until genuine client reviews are supplied
  if (publishedReviews.length === 0) {
    return (
      <section aria-label={t.heading} className="bg-[#F8F1E5] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#A77B36] uppercase">
            {t.kicker}
          </p>
          <h2
            style={{textWrap: 'balance'}}
            className={`font-display mt-3 text-3xl font-semibold text-[#30251C] sm:text-4xl ${
              lang === 'ur' ? 'font-urdu leading-[1.8]' : ''
            }`}
          >
            {t.heading}
          </h2>
          <OrnamentalDivider className="my-5" />
          <p className="text-sm leading-relaxed text-[#30251C]/75 sm:text-base">{t.emptyNotice}</p>
          <div className="mt-6">
            <a
              href={buildWhatsAppLink(shareMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('testimonial_share', shareMessage)}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#C9A45C] bg-[#FFFDF8] px-6 py-2.5 text-sm font-medium text-[#30251C] transition-colors hover:bg-[#30251C] hover:text-[#FFFDF8]"
            >
              <MessageCircle className="h-4 w-4 text-[#A77B36]" aria-hidden="true" />
              <span>{t.shareCta}</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  const current = publishedReviews[activeIndex % publishedReviews.length];
  const currentQuote = lang === 'ur' ? current.quoteUr : current.quoteEn;
  const currentEventType = lang === 'ur' ? current.eventTypeUr : current.eventTypeEn;

  return (
    <section className="bg-[#F8F1E5] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#A77B36] uppercase">
          {t.kicker}
        </p>
        <h2
          style={{textWrap: 'balance'}}
          className={`font-display mt-3 text-3xl font-semibold text-[#30251C] sm:text-4xl lg:text-5xl ${
            lang === 'ur' ? 'font-urdu leading-[1.8]' : ''
          }`}
        >
          {t.heading}
        </h2>
        <OrnamentalDivider className="my-6" />

        <div className="relative border border-[#C9A45C]/40 bg-[#FFFDF8] p-8 sm:p-12">
          <Quote className="mx-auto h-8 w-8 text-[#C9A45C]" strokeWidth={1.3} aria-hidden="true" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              exit={prefersReducedMotion ? undefined : {opacity: 0, y: -8}}
              transition={{duration: 0.25}}
              className="mt-6"
            >
              <blockquote className="font-editorial text-lg italic leading-relaxed text-[#30251C] sm:text-xl">
                “{currentQuote}”
              </blockquote>
              <div className="mt-6">
                <p className="font-display text-xl font-semibold text-[#30251C]">
                  {current.clientName}
                </p>
                {currentEventType && (
                  <p className="mt-1 text-xs font-medium tracking-widest text-[#A77B36] uppercase">
                    {currentEventType}
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {publishedReviews.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + publishedReviews.length) % publishedReviews.length
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A45C]/45 text-[#30251C] transition-colors hover:bg-[#30251C] hover:text-[#FFFDF8]"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % publishedReviews.length)
                }
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A45C]/45 text-[#30251C] transition-colors hover:bg-[#30251C] hover:text-[#FFFDF8]"
              >
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
