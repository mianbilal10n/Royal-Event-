import {Check, Crown, MessageCircle} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {PACKAGES_CONFIG, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface PackagesSectionProps {
  lang: Language;
  t: Translations['packages'];
}

export function PackagesSection({lang, t}: PackagesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="packages" className="silk-texture py-20 sm:py-28">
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

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {PACKAGES_CONFIG.map((pkg, idx) => {
            const name = lang === 'ur' ? pkg.nameUr : pkg.nameEn;
            const subtitle = lang === 'ur' ? pkg.subtitleUr : pkg.subtitleEn;
            const features = lang === 'ur' ? pkg.featuresUr : pkg.featuresEn;
            const msg = lang === 'ur' ? pkg.whatsappMessageUr : pkg.whatsappMessageEn;
            const isHighlighted = Boolean(pkg.highlighted);

            return (
              <motion.article
                key={pkg.id}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{duration: 0.5, delay: idx * 0.1}}
                className={`flex flex-col justify-between p-8 transition-transform duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'border-2 border-[#C9A45C] bg-[#30251C] text-[#FFFDF8] shadow-[0_24px_50px_-24px_rgba(48,37,28,0.65)]'
                    : 'border border-[#C9A45C]/40 bg-[#FFFDF8] text-[#30251C]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold tracking-[0.2em] uppercase ${
                        isHighlighted ? 'text-[#D9BD83]' : 'text-[#A77B36]'
                      }`}
                    >
                      {isHighlighted ? t.recommended : `0${idx + 1}`}
                    </span>
                    {isHighlighted && (
                      <Crown className="h-5 w-5 text-[#C9A45C]" aria-hidden="true" />
                    )}
                  </div>

                  <h3
                    className={`font-display mt-3 text-3xl font-semibold ${
                      lang === 'ur' ? 'font-urdu leading-[1.8]' : ''
                    } ${isHighlighted ? 'text-[#FFFDF8]' : 'text-[#30251C]'}`}
                  >
                    {name}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isHighlighted ? 'text-[#F8F1E5]/85' : 'text-[#30251C]/75'
                    }`}
                  >
                    {subtitle}
                  </p>

                  <div
                    aria-hidden="true"
                    className={`my-6 h-px w-full ${
                      isHighlighted ? 'bg-[#C9A45C]/35' : 'bg-[#E8DCC8]'
                    }`}
                  />

                  <ul className="space-y-3.5">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm leading-relaxed">
                        <Check
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            isHighlighted ? 'text-[#C9A45C]' : 'text-[#A77B36]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isHighlighted ? 'text-[#F8F1E5]/90' : 'text-[#30251C]/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href={buildWhatsAppLink(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`package_${pkg.id}`, msg)}
                    className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold transition-colors ${
                      isHighlighted
                        ? 'bg-[#C9A45C] text-[#30251C] hover:bg-[#D9BD83]'
                        : 'bg-[#30251C] text-[#FFFDF8] hover:bg-[#A77B36]'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.requestQuote}</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
