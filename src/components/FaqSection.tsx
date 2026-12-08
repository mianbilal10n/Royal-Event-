import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {FAQ_CONFIG} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface FaqSectionProps {
  lang: Language;
  t: Translations['faq'];
}

export function FaqSection({lang, t}: FaqSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQ_CONFIG[0].id);

  return (
    <section id="faq" className="bg-[#FFFDF8] py-20 sm:py-28">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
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

        <div className="mt-12 divide-y divide-[#C9A45C]/30 border-y border-[#C9A45C]/30">
          {FAQ_CONFIG.map((item) => {
            const isOpen = openId === item.id;
            const question = lang === 'ur' ? item.questionUr : item.questionEn;
            const answer = lang === 'ur' ? item.answerUr : item.answerEn;

            return (
              <div key={item.id} className="bg-[#FFFDF8]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-start transition-colors hover:text-[#A77B36]"
                >
                  <span
                    className={`font-display text-xl font-semibold text-[#30251C] sm:text-2xl ${
                      lang === 'ur' ? 'font-urdu leading-[1.8]' : ''
                    }`}
                  >
                    {question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#A77B36] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? false : {opacity: 0, height: 0}}
                      animate={{opacity: 1, height: 'auto'}}
                      exit={prefersReducedMotion ? undefined : {opacity: 0, height: 0}}
                      transition={{duration: 0.25}}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-base leading-relaxed text-[#30251C]/80">
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
