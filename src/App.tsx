import {useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Language, TRANSLATIONS} from './i18n/translations';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {CategoryMarquee} from './components/CategoryMarquee';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {SignatureStylesSection} from './components/SignatureStylesSection';
import {EventPlannerSection} from './components/EventPlannerSection';
import {PortfolioGallerySection} from './components/PortfolioGallerySection';
import {BeforeAfterSection} from './components/BeforeAfterSection';
import {WhyChooseUsSection} from './components/WhyChooseUsSection';
import {PackagesSection} from './components/PackagesSection';
import {ProcessSection} from './components/ProcessSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {FaqSection} from './components/FaqSection';
import {ContactSection} from './components/ContactSection';
import {FooterSection} from './components/FooterSection';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';

const LANG_STORAGE_KEY = 'royal_decor_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ur' ? 'ur' : 'en';
  });

  useEffect(() => {
    const dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang]);

  const t = TRANSLATIONS[lang];

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={lang === 'ur' ? 'rtl' : 'ltr'}
        className="min-h-screen bg-[#FFFDF8] text-[#30251C]"
      >
        <Navbar lang={lang} onToggleLang={handleToggleLang} t={t.nav} />

        <main>
          <HeroSection lang={lang} t={t.hero} />
          <CategoryMarquee categories={t.marquee} lang={lang} />
          <AboutSection lang={lang} t={t.about} />
          <ServicesSection lang={lang} t={t.services} />
          <SignatureStylesSection lang={lang} t={t.styles} />
          <EventPlannerSection lang={lang} t={t.planner} />
          <PortfolioGallerySection lang={lang} t={t.gallery} />
          <BeforeAfterSection lang={lang} t={t.beforeAfter} />
          <WhyChooseUsSection lang={lang} t={t.whyUs} />
          <PackagesSection lang={lang} t={t.packages} />
          <ProcessSection lang={lang} t={t.process} />
          <TestimonialsSection lang={lang} t={t.testimonials} />
          <FaqSection lang={lang} t={t.faq} />
          <ContactSection lang={lang} t={t.contact} />
        </main>

        <FooterSection lang={lang} t={t.footer} navT={t.nav} />
        <FloatingWhatsApp lang={lang} t={t.floatingWhatsapp} />
      </div>
    </MotionConfig>
  );
}
