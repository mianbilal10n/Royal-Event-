import {Instagram, Facebook, MessageCircle, Phone} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  SERVICES_CONFIG,
  buildWhatsAppLink,
  trackWhatsAppClick,
} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface FooterSectionProps {
  lang: Language;
  t: Translations['footer'];
  navT: Translations['nav'];
}

export function FooterSection({lang, t, navT}: FooterSectionProps) {
  const year = new Date().getFullYear();

  const whatsappHref = buildWhatsAppLink(
    lang === 'ur'
      ? 'السلام علیکم رائل ڈیکور ایونٹس! مجھے اپنی تقریب کی بکنگ کے لیے رابطہ کرنا ہے۔'
      : 'Assalam-o-Alaikum Royal Decor Events! I would like to connect regarding an upcoming celebration.'
  );

  const hasSocials =
    BUSINESS_CONFIG.instagram.trim().length > 0 || BUSINESS_CONFIG.facebook.trim().length > 0;

  return (
    <footer className="border-t border-[#C9A45C]/35 bg-[#30251C] text-[#F8F1E5]">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Wordmark & Urdu Closing Accent */}
          <div className="lg:col-span-4">
            <a href="#home" className="font-display text-3xl font-semibold text-[#FFFDF8]">
              {BUSINESS_CONFIG.businessName}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F1E5]/78">
              {t.tagline}
            </p>
            <p lang="ur" dir="rtl" className="font-urdu mt-6 text-2xl text-[#D9BD83]">
              {t.closingUrdu}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
              {t.quickNav}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                {href: '#home', label: navT.home},
                {href: '#about', label: navT.about},
                {href: '#services', label: navT.services},
                {href: '#gallery', label: navT.gallery},
                {href: '#planner', label: navT.planner},
                {href: '#contact', label: navT.contact},
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F1E5]/80 transition-colors hover:text-[#D9BD83]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
              {t.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_CONFIG.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className="text-[#F8F1E5]/80 transition-colors hover:text-[#D9BD83]"
                  >
                    {lang === 'ur' ? srv.titleUr : srv.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Configured Socials */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
              {t.contactTitle}
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={BUSINESS_CONFIG.callUrl}
                dir="ltr"
                className="flex items-center gap-2.5 text-[#F8F1E5]/85 transition-colors hover:text-[#D9BD83]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_CONFIG.displayPhone}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                onClick={() => trackWhatsAppClick('footer_whatsapp', 'Footer WhatsApp link')}
                className="flex items-center gap-2.5 text-[#F8F1E5]/85 transition-colors hover:text-[#D9BD83]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_CONFIG.whatsappDisplay}</span>
              </a>
            </div>

            {hasSocials && (
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
                  {t.socialTitle}
                </h4>
                <div className="mt-3 flex items-center gap-3">
                  {BUSINESS_CONFIG.instagram.trim() && (
                    <a
                      href={BUSINESS_CONFIG.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A45C]/45 text-[#F8F1E5] transition-colors hover:border-[#D9BD83] hover:text-[#D9BD83]"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {BUSINESS_CONFIG.facebook.trim() && (
                    <a
                      href={BUSINESS_CONFIG.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A45C]/45 text-[#F8F1E5] transition-colors hover:border-[#D9BD83] hover:text-[#D9BD83]"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <OrnamentalDivider light className="my-10" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-[#F8F1E5]/60 sm:flex-row sm:text-start">
          <p>
            © {year} {BUSINESS_CONFIG.businessName}. {t.copyright}
          </p>
          <p dir="ltr" className="tabular-nums">
            {BUSINESS_CONFIG.whatsappDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
