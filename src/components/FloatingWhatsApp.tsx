import {useEffect, useState} from 'react';
import {X} from 'lucide-react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';

interface FloatingWhatsAppProps {
  lang: Language;
  t: Translations['floatingWhatsapp'];
}

export function FloatingWhatsApp({lang, t}: FloatingWhatsAppProps) {
  const prefersReducedMotion = useReducedMotion();
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const greetingMessage =
    lang === 'ur'
      ? 'السلام علیکم رائل ڈیکور ایونٹس! میں اپنی تقریب کی سجاوٹ کے بارے میں بات کرنا چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Royal Decor Events! I am planning a celebration and would love to discuss decor options.';

  const whatsappHref = buildWhatsAppLink(greetingMessage);

  return (
    <div
      dir="ltr"
      className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] pr-[env(safe-area-inset-right)] sm:right-6 sm:bottom-6"
    >
      {/* Dismissible Greeting Bubble after 3s */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 12, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 8, scale: 0.96}}
            transition={{duration: 0.25}}
            dir={lang === 'ur' ? 'rtl' : 'ltr'}
            className="relative max-w-[270px] border border-[#C9A45C]/50 bg-[#FFFDF8] p-4 pe-9 text-xs leading-relaxed text-[#30251C] shadow-[0_16px_40px_-14px_rgba(48,37,28,0.4)] sm:max-w-[300px] sm:text-sm"
          >
            <button
              type="button"
              onClick={() => {
                setDismissed(true);
                setShowBubble(false);
              }}
              aria-label={t.dismissLabel}
              className="absolute top-2 end-2 inline-flex h-6 w-6 items-center justify-center text-[#30251C]/60 transition-colors hover:text-[#30251C]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_bubble', greetingMessage)}
              className={`block text-[#30251C] hover:text-[#A77B36] ${
                lang === 'ur' ? 'font-urdu leading-[1.9]' : ''
              }`}
            >
              {t.greeting}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official Green Floating WhatsApp Circle */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.ariaLabel}
        onClick={() => trackWhatsAppClick('floating_button', greetingMessage)}
        whileHover={prefersReducedMotion ? undefined : {scale: 1.06}}
        whileTap={prefersReducedMotion ? undefined : {scale: 0.96}}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30251C]"
      >
        {/* Subtle Pulsing Ring */}
        <span
          aria-hidden="true"
          className="animate-whatsapp-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />

        {/* Official White WhatsApp Glyph */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative z-10 h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.258.59 4.462 1.71 6.404L3.1 28.9l6.65-1.744a12.74 12.74 0 0 0 6.254 1.644h.006c7.056 0 12.8-5.742 12.8-12.8s-5.748-12.8-12.806-12.8Zm7.448 18.21c-.312.88-1.82 1.682-2.518 1.784-.642.094-1.454.134-2.346-.148-.542-.172-1.236-.402-2.126-.786-3.74-1.616-6.182-5.382-6.37-5.632-.186-.25-1.522-2.026-1.522-3.864 0-1.838.962-2.74 1.304-3.116.342-.374.746-.468.994-.468.248 0 .496.002.714.014.23.012.538-.088.842.642.312.748 1.06 2.586 1.154 2.774.094.188.156.406.03.656-.124.25-.186.406-.374.624-.186.218-.392.488-.56.654-.186.186-.38.388-.164.762.218.374.968 1.596 2.08 2.586 1.428 1.274 2.632 1.668 3.006 1.856.374.188.592.156.81-.094.218-.25.934-1.092 1.182-1.466.25-.374.498-.312.84-.188.342.124 2.176 1.026 2.55 1.214.374.186.622.28.716.436.092.156.092.904-.22 1.784Z" />
        </svg>
      </motion.a>
    </div>
  );
}
