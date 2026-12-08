import {MessageCircle, ArrowUpRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {SERVICES_CONFIG, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {LuxuryImage} from './LuxuryImage';
import {OrnamentalDivider} from './OrnamentalDivider';

interface ServicesSectionProps {
  lang: Language;
  t: Translations['services'];
}

export function ServicesSection({lang, t}: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="bg-[#F8F1E5] py-20 sm:py-28">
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

        {/* Asymmetrical Image-Based Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {SERVICES_CONFIG.map((service, idx) => {
            const title = lang === 'ur' ? service.titleUr : service.titleEn;
            const description = lang === 'ur' ? service.descriptionUr : service.descriptionEn;
            const message = lang === 'ur' ? service.whatsappMessageUr : service.whatsappMessageEn;
            const whatsappHref = buildWhatsAppLink(message);

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{duration: 0.55, delay: Math.min(idx * 0.06, 0.3)}}
                className={`group flex flex-col overflow-hidden border border-[#C9A45C]/30 bg-[#FFFDF8] transition-transform duration-300 hover:-translate-y-1 ${service.spanClass}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <LuxuryImage
                    src={service.image}
                    alt={title}
                    className="h-full w-full"
                    imgClassName={`group-hover:scale-[1.04] ${service.focalClass || ''}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#30251C]/55 via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-sm font-semibold tabular-nums text-[#A77B36]">
                        {service.index}.
                      </span>
                      <h3
                        className={`font-display text-2xl font-semibold text-[#30251C] ${
                          lang === 'ur' ? 'font-urdu leading-[1.8]' : ''
                        }`}
                      >
                        {title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#30251C]/78 sm:text-[15px]">
                      {description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E8DCC8] pt-4">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(`service_${service.id}`, message)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#30251C] transition-colors hover:text-[#A77B36]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#A77B36]" aria-hidden="true" />
                      <span>{t.inquireCta}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
