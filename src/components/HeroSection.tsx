import {useEffect, useState} from 'react';
import {ArrowDown, MessageCircle, CalendarHeart} from 'lucide-react';
import {motion, AnimatePresence, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {HERO_SLIDES, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {FloatingGoldParticles, OrnamentalDivider} from './OrnamentalDivider';

interface HeroSectionProps {
  lang: Language;
  t: Translations['hero'];
}

export function HeroSection({lang, t}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const {scrollY} = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 90]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const whatsappHref = buildWhatsAppLink(
    lang === 'ur'
      ? 'السلام علیکم رائل ڈیکور ایونٹس! میں اپنی آنے والی تقریب کے لیے سجاوٹ اور پلاننگ پر بات کرنا چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Royal Decor Events! I would love to plan a royal celebration with your team.'
  );

  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] w-full items-center justify-center overflow-hidden bg-[#30251C] pt-20 text-[#FFFDF8] lg:min-h-screen"
    >
      {/* Rotating Full-Bleed Luxury Photography with Subtle Parallax */}
      <motion.div
        style={{y: parallaxY}}
        className="pointer-events-none absolute inset-0"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={lang === 'ur' ? currentSlide.altUr : currentSlide.altEn}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            initial={{opacity: 0, scale: prefersReducedMotion ? 1 : 1.04}}
            animate={{opacity: 1, scale: 1}}
            exit={{opacity: 0}}
            transition={{duration: 1.2, ease: [0.16, 1, 0.3, 1]}}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Measured Contrast Scrim for >= 4.5:1 Text Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#30251C]/75 via-[#30251C]/58 to-[#30251C]/90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-radial from-transparent via-[#30251C]/35 to-[#30251C]/80"
        />
      </motion.div>

      <FloatingGoldParticles />

      {/* Subtle Mughal Arch Hairline Framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-20 bottom-6 mx-auto max-w-[1340px] border border-[#D9BD83]/25 sm:inset-x-8"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-16 text-center sm:px-10">
        <motion.p
          initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.5}}
          className="text-xs font-medium tracking-[0.22em] text-[#D9BD83] uppercase sm:text-sm"
        >
          {t.kicker}
        </motion.p>

        <OrnamentalDivider light className="my-5" />

        <motion.h1
          initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.7, delay: 0.1}}
          style={{textWrap: 'balance'}}
          className={`font-display text-4xl font-semibold tracking-tight text-[#FFFDF8] sm:text-5xl lg:text-[4rem] ${
            lang === 'ur' ? 'font-urdu leading-[1.75] lg:text-[3.25rem]' : 'leading-[1.08]'
          }`}
        >
          {t.heading}
        </motion.h1>

        {/* Signature Urdu Calligraphy Accent */}
        <motion.p
          initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.7, delay: 0.2}}
          lang="ur"
          dir="rtl"
          className="font-urdu mt-4 text-xl text-[#D9BD83] sm:text-2xl"
        >
          {t.urduAccent}
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.7, delay: 0.3}}
          className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F1E5]/90 sm:text-lg"
        >
          {t.supporting}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.7, delay: 0.4}}
          className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <a
            href="#planner"
            className="group relative inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 overflow-hidden border border-[#C9A45C] bg-[#C9A45C] px-7 py-3 text-sm font-semibold tracking-wide text-[#30251C] transition-colors duration-200 hover:bg-[#D9BD83] whitespace-nowrap sm:w-auto"
          >
            <CalendarHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.planCta}</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('hero_whatsapp_cta', 'Hero Chat on WhatsApp')}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[#D9BD83]/70 bg-[#30251C]/65 px-7 py-3 text-sm font-medium tracking-wide text-[#FFFDF8] backdrop-blur-sm transition-colors duration-200 hover:border-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#30251C] whitespace-nowrap sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.whatsappCta}</span>
          </a>
        </motion.div>

        {/* Slide Indicators + Scroll Anchor */}
        <div className="mt-12 flex flex-col items-center gap-5">
          <div className="flex items-center gap-3" role="tablist" aria-label="Hero showcase slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Showcase slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 transition-all duration-300 ${
                  activeIndex === idx ? 'w-9 bg-[#C9A45C]' : 'w-4 bg-[#F8F1E5]/35 hover:bg-[#D9BD83]/70'
                }`}
              />
            ))}
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#D9BD83]/85 uppercase transition-colors hover:text-[#FFFDF8]"
          >
            <span>{t.scrollHint}</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
