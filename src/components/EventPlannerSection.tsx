import {useMemo, useState} from 'react';
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Users,
} from 'lucide-react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {BUSINESS_CONFIG, buildWhatsAppLink, trackWhatsAppClick} from '../config/business';
import {Language, Translations} from '../i18n/translations';
import {OrnamentalDivider} from './OrnamentalDivider';

interface EventPlannerSectionProps {
  lang: Language;
  t: Translations['planner'];
}

function downloadICS(params: {
  eventType: string;
  eventDate: string;
  guestCount: string;
  mood: string;
  clientName: string;
}) {
  const cleanDate = params.eventDate.replace(/-/g, '');
  const dtStart = cleanDate || '20261220';
  const year = Number(dtStart.slice(0, 4));
  const month = Number(dtStart.slice(4, 6)) - 1;
  const day = Number(dtStart.slice(6, 8));
  const nextDay = new Date(year, month, day + 1);
  const dtEnd = `${nextDay.getFullYear()}${String(nextDay.getMonth() + 1).padStart(2, '0')}${String(
    nextDay.getDate()
  ).padStart(2, '0')}`;

  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  const description = [
    `Celebration: ${params.eventType}`,
    `Decoration Mood: ${params.mood}`,
    `Approximate Guests: ${params.guestCount}`,
    `Planner: ${BUSINESS_CONFIG.businessName} (${BUSINESS_CONFIG.displayPhone})`,
  ].join('\\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Decor Events//Event Planner//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:royal-decor-${Date.now()}@royaldecor.pk`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${params.eventType} — ${BUSINESS_CONFIG.businessName}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `royal-decor-save-the-date-${cleanDate || 'event'}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function EventPlannerSection({lang, t}: EventPlannerSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);

  const [eventTypeIdx, setEventTypeIdx] = useState(0);
  const [eventDate, setEventDate] = useState('');
  const [guestRangeIdx, setGuestRangeIdx] = useState(1);
  const [mood, setMood] = useState(t.moods[0].id);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [requirements, setRequirements] = useState('');

  const eventType = t.eventTypes[eventTypeIdx] || t.eventTypes[0];
  const guestCount = t.guestRanges[guestRangeIdx] || t.guestRanges[0];

  const [errorMsg, setErrorMsg] = useState('');
  const [icsFeedback, setIcsFeedback] = useState('');

  const todayISO = useMemo(() => new Date().toISOString().split('T')[0], []);

  const selectedMoodLabel =
    t.moods.find((m) => m.id === mood)?.label || mood;

  const formattedMessage = useMemo(() => {
    if (lang === 'ur') {
      return [
        `السلام علیکم ${BUSINESS_CONFIG.businessName}!`,
        'میں نے ویب سائٹ ایونٹ پلانر کے ذریعے اپنی تقریب کی تفصیلات ترتیب دی ہیں:',
        '',
        `• تقریب کی قسم: ${eventType}`,
        `• متوقع تاریخ: ${eventDate || 'ابھی طے ہونی ہے'}`,
        `• مہمانوں کی تعداد: ${guestCount}`,
        `• ڈیکوریشن تھیم: ${selectedMoodLabel}`,
        `• نام: ${clientName.trim()}`,
        `• رابطہ نمبر: ${clientPhone.trim()}`,
        requirements.trim() ? `• خصوصی ہدایات: ${requirements.trim()}` : '',
        '',
        'براہ کرم دستیابی اور ڈیزائن کے حوالے سے رہنمائی فرمائیں۔ شکریہ!',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `Assalam-o-Alaikum ${BUSINESS_CONFIG.businessName}!`,
      'I have prepared my celebration brief using your website Event Planner:',
      '',
      `• Event Type: ${eventType}`,
      `• Event Date: ${eventDate || 'To be finalized'}`,
      `• Approximate Guests: ${guestCount}`,
      `• Decoration Mood: ${selectedMoodLabel}`,
      `• Name: ${clientName.trim()}`,
      `• Phone: ${clientPhone.trim()}`,
      requirements.trim() ? `• Requirements: ${requirements.trim()}` : '',
      '',
      'Kindly share availability and a tailored concept quotation.',
    ]
      .filter(Boolean)
      .join('\n');
  }, [lang, eventType, eventDate, guestCount, selectedMoodLabel, clientName, clientPhone, requirements]);

  const progressPercent = completed ? 100 : (step / 5) * 100;

  const handleNext = () => {
    setErrorMsg('');
    if (step === 2 && !eventDate) {
      setErrorMsg(t.validationDate);
      return;
    }
    if (step < 5) {
      setStep((s) => s + 1);
    } else {
      if (!clientName.trim()) {
        setErrorMsg(t.validationName);
        return;
      }
      const digitsOnly = clientPhone.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        setErrorMsg(t.validationPhone);
        return;
      }
      setCompleted(true);
    }
  };

  const handlePrev = () => {
    setErrorMsg('');
    if (completed) {
      setCompleted(false);
    } else if (step > 1) {
      setStep((s) => s - 1);
    }
  };

  const handleSaveDate = () => {
    downloadICS({
      eventType,
      eventDate,
      guestCount,
      mood: selectedMoodLabel,
      clientName,
    });
    setIcsFeedback(t.icsSuccess);
    window.setTimeout(() => setIcsFeedback(''), 3500);
  };

  return (
    <section
      id="planner"
      className="jaali-pattern relative bg-[#30251C] py-20 text-[#FFFDF8] sm:py-28"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#D9BD83] uppercase">
            {t.kicker}
          </p>
          <h2
            style={{textWrap: 'balance'}}
            className={`font-display mt-3 text-3xl font-semibold text-[#FFFDF8] sm:text-4xl lg:text-5xl ${
              lang === 'ur' ? 'font-urdu leading-[1.8]' : 'leading-tight'
            }`}
          >
            {t.heading}
          </h2>
          <OrnamentalDivider light className="my-5" />
          <p className="text-base leading-relaxed text-[#F8F1E5]/85">{t.subheading}</p>
        </div>

        {/* Interactive Planner Frame */}
        <div className="mt-12 border border-[#C9A45C]/40 bg-[#FFFDF8] p-6 text-[#30251C] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] sm:p-10">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tracking-wider text-[#A77B36] uppercase">
              <span className="tabular-nums">
                {t.stepOf} {completed ? 5 : step} / 5
              </span>
              <span>{completed ? t.summaryTitle : t.steps[step - 1]}</span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden bg-[#E8DCC8]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#A77B36] via-[#C9A45C] to-[#D9BD83]"
                initial={false}
                animate={{width: `${progressPercent}%`}}
                transition={{duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1]}}
              />
            </div>

            {/* Step Indicator Tabs */}
            <div className="mt-4 hidden grid-cols-5 gap-2 sm:grid">
              {t.steps.map((label, idx) => {
                const sNum = idx + 1;
                const isDone = completed || sNum < step;
                const isCurrent = !completed && sNum === step;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={sNum > step && !completed}
                    onClick={() => {
                      if (sNum <= step || completed) {
                        setCompleted(false);
                        setStep(sNum);
                      }
                    }}
                    className={`flex items-center gap-2 border px-3 py-2 text-start text-xs font-medium transition-colors ${
                      isCurrent
                        ? 'border-[#30251C] bg-[#30251C] text-[#D9BD83]'
                        : isDone
                        ? 'border-[#C9A45C]/45 bg-[#F8F1E5] text-[#30251C]'
                        : 'border-[#E8DCC8] bg-transparent text-[#30251C]/45 cursor-not-allowed'
                    }`}
                  >
                    <span className="tabular-nums font-semibold">0{sNum}</span>
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!completed ? (
              <motion.div
                key={`step-${step}`}
                initial={prefersReducedMotion ? false : {opacity: 0, x: 12}}
                animate={{opacity: 1, x: 0}}
                exit={prefersReducedMotion ? undefined : {opacity: 0, x: -12}}
                transition={{duration: 0.25}}
                className="min-h-[260px]"
              >
                {step === 1 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#30251C]">
                      {t.steps[0]}
                    </h3>
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {t.eventTypes.map((typeOption, idx) => {
                        const active = eventTypeIdx === idx;
                        return (
                          <button
                            key={typeOption}
                            type="button"
                            onClick={() => setEventTypeIdx(idx)}
                            className={`flex min-h-[52px] items-center justify-between border px-4 py-3 text-start text-sm font-medium transition-colors ${
                              active
                                ? 'border-[#30251C] bg-[#30251C] text-[#D9BD83]'
                                : 'border-[#C9A45C]/35 bg-[#F8F1E5]/60 text-[#30251C] hover:border-[#A77B36]'
                            }`}
                          >
                            <span>{typeOption}</span>
                            {active && <Check className="h-4 w-4 shrink-0 text-[#C9A45C]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="max-w-md">
                    <h3 className="font-display text-2xl font-semibold text-[#30251C]">
                      {t.dateLabel}
                    </h3>
                    <p className="mt-2 text-sm text-[#30251C]/75">{t.dateHelper}</p>
                    <div className="mt-6">
                      <label htmlFor="planner-event-date" className="sr-only">
                        {t.dateLabel}
                      </label>
                      <div className="relative flex items-center border border-[#C9A45C]/60 bg-[#F8F1E5]/60 px-4 py-3 focus-within:border-[#30251C]">
                        <Calendar className="me-3 h-5 w-5 text-[#A77B36]" aria-hidden="true" />
                        <input
                          id="planner-event-date"
                          type="date"
                          min={todayISO}
                          value={eventDate}
                          onChange={(e) => {
                            setEventDate(e.target.value);
                            setErrorMsg('');
                          }}
                          className="w-full bg-transparent text-base font-medium text-[#30251C] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#30251C]">
                      {t.steps[2]}
                    </h3>
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {t.guestRanges.map((range, idx) => {
                        const active = guestRangeIdx === idx;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setGuestRangeIdx(idx)}
                            className={`flex min-h-[58px] items-center justify-between border px-5 py-4 text-start text-sm font-medium transition-colors ${
                              active
                                ? 'border-[#30251C] bg-[#30251C] text-[#D9BD83]'
                                : 'border-[#C9A45C]/35 bg-[#F8F1E5]/60 text-[#30251C] hover:border-[#A77B36]'
                            }`}
                          >
                            <span className="inline-flex items-center gap-3">
                              <Users className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                              <span>{range}</span>
                            </span>
                            {active && <Check className="h-4 w-4 shrink-0 text-[#C9A45C]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#30251C]">
                      {t.steps[3]}
                    </h3>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {t.moods.map((m) => {
                        const active = mood === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setMood(m.id)}
                            className={`flex flex-col items-start border p-5 text-start transition-colors ${
                              active
                                ? 'border-[#30251C] bg-[#30251C] text-[#FFFDF8]'
                                : 'border-[#C9A45C]/35 bg-[#F8F1E5]/60 text-[#30251C] hover:border-[#A77B36]'
                            }`}
                          >
                            <div className="flex w-full items-center justify-between">
                              <span className="font-display text-xl font-semibold">
                                {m.label}
                              </span>
                              {active && <Check className="h-4 w-4 text-[#C9A45C]" />}
                            </div>
                            <p
                              className={`mt-1.5 text-sm ${
                                active ? 'text-[#F8F1E5]/85' : 'text-[#30251C]/75'
                              }`}
                            >
                              {m.note}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="planner-name"
                        className="block text-xs font-semibold tracking-wider text-[#A77B36] uppercase"
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="planner-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => {
                          setClientName(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder={t.namePlaceholder}
                        className="mt-2 w-full border border-[#C9A45C]/50 bg-[#F8F1E5]/50 px-4 py-3 text-sm text-[#30251C] placeholder:text-[#30251C]/45 focus:border-[#30251C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-phone"
                        className="block text-xs font-semibold tracking-wider text-[#A77B36] uppercase"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="planner-phone"
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => {
                          setClientPhone(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder={t.phonePlaceholder}
                        className="mt-2 w-full border border-[#C9A45C]/50 bg-[#F8F1E5]/50 px-4 py-3 text-sm text-[#30251C] placeholder:text-[#30251C]/45 focus:border-[#30251C] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="planner-notes"
                        className="block text-xs font-semibold tracking-wider text-[#A77B36] uppercase"
                      >
                        {t.notesLabel}
                      </label>
                      <textarea
                        id="planner-notes"
                        rows={3}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder={t.notesPlaceholder}
                        className="mt-2 w-full border border-[#C9A45C]/50 bg-[#F8F1E5]/50 px-4 py-3 text-sm text-[#30251C] placeholder:text-[#30251C]/45 focus:border-[#30251C] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <p role="alert" className="mt-4 text-sm font-medium text-[#991B1B]">
                    {errorMsg}
                  </p>
                )}

                {/* Navigation Controls */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DCC8] pt-6">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={step === 1}
                    className={`inline-flex min-h-[44px] items-center gap-2 border px-5 py-2.5 text-sm font-medium transition-colors ${
                      step === 1
                        ? 'border-[#E8DCC8] text-[#30251C]/35 cursor-not-allowed'
                        : 'border-[#C9A45C]/50 text-[#30251C] hover:border-[#30251C]'
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    <span>{t.prev}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#30251C] px-7 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#A77B36]"
                  >
                    <span>{step === 5 ? t.generateSummary : t.next}</span>
                    <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="planner-summary"
                initial={prefersReducedMotion ? false : {opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.3}}
              >
                <div className="border border-[#C9A45C]/40 bg-[#F8F1E5]/70 p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#30251C]">
                    {t.summaryTitle}
                  </h3>
                  <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#30251C]/90">
                    {formattedMessage}
                  </pre>
                </div>

                {icsFeedback && (
                  <p role="status" className="mt-3 text-sm font-medium text-[#166534]">
                    {icsFeedback}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppLink(formattedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick('event_planner_submit', formattedMessage)}
                      className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#C9A45C] px-7 py-3 text-sm font-semibold text-[#30251C] transition-colors hover:bg-[#D9BD83]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.sendWhatsapp}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleSaveDate}
                      className="inline-flex min-h-[48px] items-center gap-2 border border-[#30251C] bg-transparent px-5 py-3 text-sm font-medium text-[#30251C] transition-colors hover:bg-[#30251C] hover:text-[#FFFDF8]"
                    >
                      <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.saveDate}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handlePrev}
                    className="text-sm font-medium text-[#A77B36] underline-offset-4 hover:underline"
                  >
                    {t.editDetails}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
