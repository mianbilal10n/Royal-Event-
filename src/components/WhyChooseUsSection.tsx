import {motion, useReducedMotion} from 'motion/react';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface WhyChooseUsSectionProps {
  lang: Language;
  t: Translations['whyUs'];
}

export function WhyChooseUsSection({lang, t}: WhyChooseUsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#FFFDF8] py-20 sm:py-28">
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

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.5, delay: idx * 0.08}}
              className="flex flex-col border border-[#C9A45C]/35 bg-[#F8F1E5]/55 p-7"
            >
              <span className="font-display text-3xl font-semibold tabular-nums text-[#C9A45C]">
                {item.index}
              </span>
              <div aria-hidden="true" className="my-4 h-px w-12 bg-[#C9A45C]/60" />
              <h3
                className={`font-display text-2xl font-semibold text-[#30251C] ${
                  lang === 'ur' ? 'font-urdu leading-[1.8]' : ''
                }`}
              >
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#30251C]/80">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
