import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {SIGNATURE_STYLES_CONFIG, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {LuxuryImage} from './LuxuryImage';
import {OrnamentalDivider} from './OrnamentalDivider';

interface SignatureStylesSectionProps {
  lang: Language;
  t: Translations['styles'];
}

export function SignatureStylesSection({lang, t}: SignatureStylesSectionProps) {
  const [selectedId, setSelectedId] = useState(SIGNATURE_STYLES_CONFIG[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeStyle =
    SIGNATURE_STYLES_CONFIG.find((s) => s.id === selectedId) || SIGNATURE_STYLES_CONFIG[0];

  const activeName = lang === 'ur' ? activeStyle.nameUr : activeStyle.nameEn;
  const activeTagline = lang === 'ur' ? activeStyle.taglineUr : activeStyle.taglineEn;
  const activeDesc = lang === 'ur' ? activeStyle.descriptionUr : activeStyle.descriptionEn;
  const activeElements = lang === 'ur' ? activeStyle.elementsUr : activeStyle.elementsEn;

  const whatsappMessage =
    lang === 'ur'
      ? `السلام علیکم رائل ڈیکور ایونٹس! مجھے "${activeStyle.nameUr}" ڈیکوریشن اسٹائل کے بارے میں معلومات اور کوٹیشن درکار ہے۔`
      : `Assalam-o-Alaikum Royal Decor Events! I am interested in the "${activeStyle.nameEn}" signature decoration style for my event.`;

  return (
    <section id="styles" className="bg-[#FFFDF8] py-20 sm:py-28">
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

        {/* Premium Tab Selector */}
        <div
          role="tablist"
          aria-label={t.heading}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 border-b border-[#E8DCC8] pb-4"
        >
          {SIGNATURE_STYLES_CONFIG.map((style) => {
            const isSelected = style.id === activeStyle.id;
            return (
              <button
                key={style.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(style.id)}
                className={`min-h-[44px] px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#30251C] text-[#D9BD83] border border-[#30251C]'
                    : 'border border-[#C9A45C]/35 bg-[#F8F1E5]/70 text-[#30251C] hover:border-[#A77B36] hover:bg-[#F8F1E5]'
                }`}
              >
                {lang === 'ur' ? style.nameUr : style.nameEn}
              </button>
            );
          })}
        </div>

        {/* Active Style Editorial Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStyle.id}
            initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: -12}}
            transition={{duration: 0.35}}
            className="mt-10 grid grid-cols-1 items-stretch gap-10 border border-[#C9A45C]/30 bg-[#F8F1E5]/55 p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="h-full border border-[#C9A45C]/45 bg-[#FFFDF8] p-2">
                <LuxuryImage
                  src={activeStyle.image}
                  alt={activeName}
                  className="aspect-[16/10] w-full lg:h-full"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-editorial text-sm italic text-[#A77B36]">{activeTagline}</p>
                <h3
                  className={`font-display mt-2 text-3xl font-semibold text-[#30251C] sm:text-4xl ${
                    lang === 'ur' ? 'font-urdu leading-[1.8]' : ''
                  }`}
                >
                  {activeName}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#30251C]/80">{activeDesc}</p>

                {/* Color Palette Swatches */}
                <div className="mt-6 flex items-center gap-3">
                  {activeStyle.palette.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      style={{backgroundColor: hex}}
                      className="h-7 w-7 border border-[#30251C]/20"
                    />
                  ))}
                </div>

                <div className="mt-7 border-t border-[#C9A45C]/25 pt-5">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#A77B36] uppercase">
                    {t.elementsLabel}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#30251C]/85">
                    {activeElements.map((el, i) => (
                      <span key={el} className="inline-flex items-center gap-3">
                        <span>{el}</span>
                        {i < activeElements.length - 1 && (
                          <span aria-hidden="true" className="text-[#C9A45C]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={buildWhatsAppLink(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`style_${activeStyle.id}`, whatsappMessage)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#C9A45C] px-6 py-3 text-sm font-semibold tracking-wide text-[#30251C] transition-colors duration-200 hover:bg-[#D9BD83] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.inquireStyle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
