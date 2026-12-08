import {MessageCircle} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {GENERATED_IMAGES, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {LuxuryImage} from './LuxuryImage';
import {OrnamentalDivider} from './OrnamentalDivider';

interface AboutSectionProps {
  lang: Language;
  t: Translations['about'];
}

export function AboutSection({lang, t}: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const whatsappHref = buildWhatsAppLink(
    lang === 'ur'
      ? 'السلام علیکم رائل ڈیکور ایونٹس! میں اپنی تقریب کے تصور اور ڈیزائن کے بارے میں گفتگو کرنا چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Royal Decor Events! I would like to discuss our celebration concept with your team.'
  );

  return (
    <section id="about" className="silk-texture relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Overlapping Arch & Editorial Photography */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.7}}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-[540px] pb-12 sm:pb-16">
            {/* Primary Arch Photograph */}
            <div className="relative border border-[#C9A45C]/45 p-2.5 bg-[#FFFDF8] arch-frame">
              <LuxuryImage
                src={GENERATED_IMAGES.nikkahIvorySanctuary}
                alt={
                  lang === 'ur'
                    ? 'آئیوری اور سنہری نکاح تقریب کا منظر'
                    : 'Serene ivory silk and orchid Nikkah arch crafted by Royal Decor Events'
                }
                className="aspect-[4/5] w-full arch-frame"
              />
            </div>

            {/* Overlapping Secondary Photograph */}
            <div className="absolute -bottom-2 end-0 w-[52%] border border-[#C9A45C]/60 bg-[#FFFDF8] p-2 shadow-[0_18px_40px_-20px_rgba(48,37,28,0.35)] sm:-end-4 sm:w-[48%]">
              <LuxuryImage
                src={GENERATED_IMAGES.royalGoldStage}
                alt={
                  lang === 'ur'
                    ? 'شاہی گولڈ شادی کا اسٹیج اور کرسٹل فانوس'
                    : 'Royal gold wedding stage illuminated by crystal chandeliers'
                }
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>
        </motion.div>

        {/* Editorial Storytelling Copy */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.7, delay: 0.1}}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#A77B36] uppercase">
            {t.kicker}
          </p>

          <h2
            style={{textWrap: 'balance'}}
            className={`font-display mt-3 text-3xl font-semibold text-[#30251C] sm:text-4xl lg:text-[2.85rem] ${
              lang === 'ur' ? 'font-urdu leading-[1.8]' : 'leading-[1.15]'
            }`}
          >
            {t.heading}
          </h2>

          <OrnamentalDivider className="my-6 !justify-start" />

          <p className="font-editorial text-lg italic leading-relaxed text-[#30251C]/90 sm:text-xl">
            {t.lead}
          </p>

          <p className="mt-5 text-base leading-relaxed text-[#30251C]/80">{t.bodyOne}</p>
          <p className="mt-4 text-base leading-relaxed text-[#30251C]/80">{t.bodyTwo}</p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#C9A45C]/30 pt-7 sm:grid-cols-2">
            {t.pillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="font-display text-xl font-semibold text-[#30251C]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#30251C]/75">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('about_cta', t.cta)}
              className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#30251C] px-7 py-3 text-sm font-medium tracking-wide text-[#FFFDF8] transition-colors duration-200 hover:bg-[#A77B36] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
              <span>{t.cta}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
