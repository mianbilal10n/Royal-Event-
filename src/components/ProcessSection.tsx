import {motion, useReducedMotion} from 'motion/react';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface ProcessSectionProps {
  lang: Language;
  t: Translations['process'];
}

export function ProcessSection({lang, t}: ProcessSectionProps) {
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

        <div className="relative mt-16">
          {/* Animated Gold Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="absolute top-7 right-12 left-12 hidden h-px overflow-hidden bg-[#E8DCC8] lg:block"
          >
            <motion.div
              initial={prefersReducedMotion ? {scaleX: 1} : {scaleX: 0}}
              whileInView={{scaleX: 1}}
              viewport={{once: true, amount: 0.4}}
              transition={{duration: 1.1, ease: [0.16, 1, 0.3, 1]}}
              className="h-full w-full origin-left bg-gradient-to-r from-[#A77B36] via-[#C9A45C] to-[#D9BD83] rtl:origin-right"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.5, delay: idx * 0.1}}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center border border-[#C9A45C] bg-[#FFFDF8] font-display text-xl font-semibold tabular-nums text-[#30251C] shadow-sm">
                  {item.step}
                </div>
                <h3
                  className={`font-display mt-6 text-2xl font-semibold text-[#30251C] ${
                    lang === 'ur' ? 'font-urdu leading-[1.8]' : ''
                  }`}
                >
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#30251C]/78">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
