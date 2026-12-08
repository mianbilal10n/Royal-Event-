import {useState} from 'react';
import {Check, Copy, MapPin, MessageCircle, Phone} from 'lucide-react';
import {QRCodeSVG} from 'qrcode.react';
import {BUSINESS_CONFIG, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface ContactSectionProps {
  lang: Language;
  t: Translations['contact'];
}

export function ContactSection({lang, t}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const whatsappMessage =
    lang === 'ur'
      ? 'السلام علیکم رائل ڈیکور ایونٹس! مجھے اپنی تقریب کی بکنگ اور سجاوٹ کے بارے میں بات کرنی ہے۔'
      : 'Assalam-o-Alaikum Royal Decor Events! I would like to discuss my upcoming event and request a consultation.';

  const hasVerifiedAddress =
    BUSINESS_CONFIG.address.trim().length > 0 || BUSINESS_CONFIG.location.trim().length > 0;
  const hasMapsEmbed =
    BUSINESS_CONFIG.address.trim().length > 0 &&
    BUSINESS_CONFIG.googleMapsEmbedUrl.trim().length > 0;

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.displayPhone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback copy method if clipboard API is restricted
      const input = document.createElement('input');
      input.value = BUSINESS_CONFIG.displayPhone;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section id="contact" className="bg-[#F8F1E5] py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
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

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Direct Contact Details & Action Controls */}
          <div className="flex flex-col justify-between border border-[#C9A45C]/45 bg-[#FFFDF8] p-7 sm:p-10 lg:col-span-7">
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#30251C]">
                {BUSINESS_CONFIG.businessName}
              </h3>

              <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E8DCC8] pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#A77B36] uppercase">
                    {t.phoneLabel}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.callUrl}
                    dir="ltr"
                    className="mt-1.5 inline-block font-display text-2xl font-semibold tabular-nums text-[#30251C] transition-colors hover:text-[#A77B36]"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#A77B36] uppercase">
                    {t.whatsappLabel}
                  </p>
                  <a
                    href={buildWhatsAppLink(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    onClick={() => trackWhatsAppClick('contact_number_link', whatsappMessage)}
                    className="mt-1.5 inline-block font-display text-2xl font-semibold tabular-nums text-[#30251C] transition-colors hover:text-[#A77B36]"
                  >
                    {BUSINESS_CONFIG.whatsappDisplay}
                  </a>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold tracking-widest text-[#A77B36] uppercase">
                    {t.addressLabel}
                  </p>
                  <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-[#30251C]/80">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A77B36]" aria-hidden="true" />
                    <span>
                      {hasVerifiedAddress
                        ? [BUSINESS_CONFIG.address, BUSINESS_CONFIG.location]
                            .filter(Boolean)
                            .join(' — ')
                        : t.addressPending}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E8DCC8] pt-7">
              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('contact_chat_cta', whatsappMessage)}
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#30251C] transition-colors hover:bg-[#D9BD83] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.chatWhatsapp}</span>
              </a>

              <a
                href={BUSINESS_CONFIG.callUrl}
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#30251C] bg-[#30251C] px-6 py-3 text-sm font-medium text-[#FFFDF8] transition-colors hover:bg-[#A77B36] hover:border-[#A77B36] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <span>{t.callNow}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyNumber}
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#C9A45C]/60 bg-transparent px-5 py-3 text-sm font-medium text-[#30251C] transition-colors hover:border-[#30251C] whitespace-nowrap"
              >
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-[#A77B36]" aria-hidden="true" />
                )}
                <span>{t.copyNumber}</span>
              </button>
            </div>
          </div>

          {/* WhatsApp QR Code Card */}
          <div className="flex flex-col items-center justify-center border border-[#C9A45C]/45 bg-[#30251C] p-8 text-center text-[#FFFDF8] lg:col-span-5">
            <div className="border-2 border-[#C9A45C] bg-[#FFFDF8] p-4 shadow-md">
              <QRCodeSVG
                value={BUSINESS_CONFIG.whatsappUrl}
                size={168}
                bgColor="#FFFDF8"
                fgColor="#30251C"
                level="M"
                title={`${BUSINESS_CONFIG.businessName} WhatsApp QR Code`}
              />
            </div>

            <h3 className="font-display mt-6 text-2xl font-semibold text-[#D9BD83]">
              {t.qrTitle}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#F8F1E5]/80">
              {t.qrSubtitle}
            </p>
            <p dir="ltr" className="mt-3 font-sans text-xs tracking-widest text-[#C9A45C]">
              {BUSINESS_CONFIG.whatsappUrl}
            </p>
          </div>
        </div>

        {/* Conditional Google Maps Embed — renders ONLY when verified address + embed URL are provided */}
        {hasMapsEmbed && (
          <div className="mt-8 overflow-hidden border border-[#C9A45C]/45 bg-[#FFFDF8] p-2">
            <iframe
              title={`${BUSINESS_CONFIG.businessName} Location Map`}
              src={BUSINESS_CONFIG.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0"
            />
          </div>
        )}
      </div>

      {/* Copy Toast Notification */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 start-6 z-[60] border border-[#C9A45C] bg-[#30251C] px-5 py-3 text-sm font-medium text-[#FFFDF8] shadow-xl"
        >
          {t.copiedToast}
        </div>
      )}
    </section>
  );
}
