import {Language} from '../i18n/translations';

interface CategoryMarqueeProps {
  categories: string[];
  lang: Language;
}

export function CategoryMarquee({categories, lang}: CategoryMarqueeProps) {
  const repeated = [...categories, ...categories, ...categories, ...categories];

  return (
    <div
      aria-label="Event Categories"
      className="marquee-paused relative overflow-hidden border-y border-[#C9A45C]/30 bg-[#30251C] py-4 text-[#F8F1E5]"
    >
      <div
        className={`flex w-max items-center ${
          lang === 'ur' ? 'animate-marquee-rtl' : 'animate-marquee-ltr'
        }`}
      >
        {repeated.map((cat, idx) => (
          <div key={`${cat}-${idx}`} className="flex items-center">
            <span
              className={`px-6 text-sm tracking-[0.18em] text-[#F8F1E5] whitespace-nowrap sm:px-8 sm:text-base ${
                lang === 'ur' ? 'font-urdu leading-relaxed' : 'font-display font-medium uppercase'
              }`}
            >
              {cat}
            </span>
            <span aria-hidden="true" className="text-[#C9A45C]">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
