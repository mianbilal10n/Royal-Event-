import {useRef, useState} from 'react';
import {MoveHorizontal} from 'lucide-react';
import {GENERATED_IMAGES} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface BeforeAfterSectionProps {
  lang: Language;
  t: Translations['beforeAfter'];
}

export function BeforeAfterSection({lang, t}: BeforeAfterSectionProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setPosition(clamped);
  };

  return (
    <section className="bg-[#F8F1E5] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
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

        <div className="mt-12 border border-[#C9A45C]/45 bg-[#FFFDF8] p-2.5 sm:p-4">
          <div
            ref={containerRef}
            dir="ltr"
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden bg-[#30251C] touch-none"
          >
            {/* After Image (Full Royal Decorated Hall) */}
            <img
              src={GENERATED_IMAGES.royalGoldStage}
              alt={t.afterLabel}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            {/* Before Image Clipped by Slider Position */}
            <div
              style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}
              className="pointer-events-none absolute inset-0"
            >
              <img
                src={GENERATED_IMAGES.emptyBanquetHall}
                alt={t.beforeLabel}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Measured Corner Labels */}
            <span className="pointer-events-none absolute top-4 left-4 bg-[#30251C]/85 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#F8F1E5] uppercase backdrop-blur-sm">
              {t.beforeLabel}
            </span>
            <span className="pointer-events-none absolute top-4 right-4 bg-[#C9A45C]/95 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#30251C] uppercase">
              {t.afterLabel}
            </span>

            {/* Vertical Divider & Drag Handle */}
            <div
              style={{left: `${position}%`}}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
            >
              <div className="h-full w-[2px] bg-[#D9BD83] shadow-[0_0_12px_rgba(0,0,0,0.6)]" />
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFFDF8] bg-[#30251C] text-[#D9BD83] shadow-lg">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Accessible Keyboard Range Control */}
          <div className="mt-4 flex flex-col items-center justify-between gap-3 px-2 sm:flex-row">
            <label
              htmlFor="before-after-range"
              className="text-xs font-medium tracking-wider text-[#A77B36] uppercase"
            >
              {t.dragHint}
            </label>
            <input
              id="before-after-range"
              type="range"
              min={4}
              max={96}
              value={Math.round(position)}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label={t.dragHint}
              className="w-full max-w-xs accent-[#A77B36]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
