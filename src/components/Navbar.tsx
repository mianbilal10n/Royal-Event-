import {useEffect, useState} from 'react';
import {Menu, X, MessageCircle} from 'lucide-react';
import {motion, AnimatePresence, useScroll, useSpring} from 'motion/react';
import {BUSINESS_CONFIG, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  t: Translations['nav'];
}

export function Navbar({lang, onToggleLang, t}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    {href: '#home', label: t.home},
    {href: '#about', label: t.about},
    {href: '#services', label: t.services},
    {href: '#gallery', label: t.gallery},
    {href: '#planner', label: t.planner},
    {href: '#contact', label: t.contact},
  ];

  const whatsappBookingHref = buildWhatsAppLink(
    lang === 'ur'
      ? 'السلام علیکم رائل ڈیکور ایونٹس! مجھے اپنی تقریب کی بکنگ اور سجاوٹ کے بارے میں بات کرنی ہے۔'
      : 'Assalam-o-Alaikum Royal Decor Events! I would like to inquire about booking my upcoming event.'
  );

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#C9A45C]/30 bg-[#FFFDF8]/95 backdrop-blur-md shadow-[0_6px_24px_-16px_rgba(48,37,28,0.22)]'
          : 'border-b border-[#D9BD83]/20 bg-[#30251C]/55 backdrop-blur-sm'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{scaleX}}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#A77B36] via-[#C9A45C] to-[#D9BD83]"
      />

      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className={`font-display text-xl font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors sm:text-2xl ${
            scrolled ? 'text-[#30251C]' : 'text-[#FFFDF8]'
          }`}
        >
          {BUSINESS_CONFIG.businessName}
        </a>

        {/* Zone 2: Clean Single-line Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                scrolled
                  ? 'text-[#30251C]/85 hover:text-[#A77B36]'
                  : 'text-[#F8F1E5]/90 hover:text-[#D9BD83]'
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-[#C9A45C] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Primary WhatsApp CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language between English and Urdu"
            className={`px-2.5 py-1.5 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 border ${
              lang === 'en' ? 'font-urdu leading-normal' : ''
            } ${
              scrolled
                ? 'border-[#C9A45C]/45 text-[#30251C] hover:border-[#A77B36] hover:text-[#A77B36]'
                : 'border-[#D9BD83]/45 text-[#FFFDF8] hover:border-[#D9BD83] hover:text-[#D9BD83]'
            }`}
          >
            {t.langSwitch}
          </button>

          <a
            href={whatsappBookingHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('navbar_book', 'Book on WhatsApp')}
            className="hidden items-center gap-2 bg-[#C9A45C] px-4 py-2 text-xs font-semibold tracking-wide text-[#30251C] transition-colors duration-200 hover:bg-[#D9BD83] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.bookWhatsapp}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden ${
              scrolled
                ? 'border-[#C9A45C]/40 text-[#30251C]'
                : 'border-[#D9BD83]/40 text-[#FFFDF8]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.2}}
            className="border-t border-[#C9A45C]/25 bg-[#FFFDF8] px-6 py-6 text-[#30251C] shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="border-b border-[#E8DCC8]/70 py-2.5 text-base font-medium text-[#30251C] transition-colors hover:text-[#A77B36]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappBookingHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWhatsAppClick('mobile_drawer_book', 'Book on WhatsApp');
                  setMobileOpen(false);
                }}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#30251C] px-5 py-3 text-sm font-medium text-[#FFFDF8] transition-colors hover:bg-[#A77B36]"
              >
                <MessageCircle className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                <span>{t.bookWhatsapp}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
