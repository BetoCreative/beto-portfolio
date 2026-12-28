import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  BIO_PARAGRAPHS,
  GRANTS_AND_AWARDS,
  TIMELINE_ENTRIES,
  TIMELINE_YEARS,
} from '../data/about';
import { PageMeta } from '../components/layout/PageMeta';
import { LuminousButton } from '../components/ui/LuminousButton';

export function AboutPage() {
  const { lang, t, l } = useLanguage();
  const [activeYear, setActiveYear] = useState<'2026' | '2025' | '2024' | '2023'>('2026');
  const [showCvNotice, setShowCvNotice] = useState(false);

  const visibleEntries = useMemo(
    () => TIMELINE_ENTRIES.filter((entry) => entry.year === activeYear),
    [activeYear],
  );

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#050505] pb-24">
      <PageMeta title={`${t.about.title} — BETO`} description={t.meta.aboutDescription} />

      <div className="mx-auto max-w-[1440px] px-5 pt-14 md:px-8 md:pt-20">
        {/* Header */}
        <header className="border-b border-white/[0.12] pb-12">
          <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
            {t.about.eyebrow}
          </div>
          <h1 className="mt-3 text-[clamp(2.25rem,5vw,4rem)] leading-none font-semibold tracking-[0.06em] text-white">
            {t.about.title}
          </h1>
          <p className="mt-4 max-w-2xl font-mono text-[12px] tracking-[0.08em] text-[#8A8A8A]">
            {t.about.subtitle}
          </p>
        </header>

        {/* Bio */}
        <section className="mt-14 grid grid-cols-1 gap-8 border-b border-white/[0.12] pb-16 md:grid-cols-[220px_minmax(0,1fr)]">
          <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
            {t.about.bioLabel}
          </div>
          <div className="max-w-3xl space-y-6 text-[17px] leading-[1.75] font-light text-[#F5F5F5]/92">
            {BIO_PARAGRAPHS[lang].map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Grants & Awards Grid */}
        <section className="mt-16 border-b border-white/[0.12] pb-16">
          <div className="mb-10">
            <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              {t.about.awardsEyebrow}
            </div>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[0.04em] text-white md:text-[34px]">
              {t.about.awardsTitle}
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-px border border-white/[0.12] bg-white/[0.12] sm:grid-cols-2 lg:grid-cols-3">
            {GRANTS_AND_AWARDS.map((award) => (
              <li
                key={award.id}
                className="flex flex-col justify-between bg-[#080808] p-6 transition-colors duration-300 hover:bg-[#111111] md:p-7"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                    <span className="text-white">{award.year}</span>
                    <span>{l(award.location)}</span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-medium leading-snug text-[#F5F5F5]">
                    {l(award.title)}
                  </h3>
                </div>
                <p className="mt-4 text-[13px] leading-relaxed text-[#8A8A8A]">
                  {l(award.detail)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Filterable Timeline + CV Placeholder */}
        <section className="mt-16">
          <div className="flex flex-col gap-6 border-b border-white/[0.12] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
                {t.about.timelineEyebrow}
              </div>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[0.04em] text-white md:text-[34px]">
                {t.about.timelineTitle}
              </h2>
            </div>

            {/* Year Tabs */}
            <div
              role="tablist"
              aria-label={t.about.timelineTabsAria}
              className="flex flex-wrap items-center gap-1.5"
            >
              {TIMELINE_YEARS.map((year) => {
                const isActive = activeYear === year;
                return (
                  <button
                    key={year}
                    type="button"
                    role="tab"
                    id={`timeline-tab-${year}`}
                    aria-selected={isActive}
                    onClick={() => setActiveYear(year)}
                    className={`cursor-pointer border px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] transition-all duration-250 ${
                      isActive
                        ? 'border-white bg-white text-[#050505] shadow-[0_0_12px_rgba(255,255,255,0.35)]'
                        : 'border-white/[0.14] bg-[#080808] text-[#8A8A8A] hover:border-white/45 hover:text-white'
                    }`}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="divide-y divide-white/[0.1] border-b border-white/[0.12]">
            {visibleEntries.map((entry) => (
              <li
                key={entry.id}
                className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[220px_minmax(0,1fr)_260px] md:items-baseline md:gap-6"
              >
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
                  {l(entry.category)}
                </span>
                <div>
                  <h3 className="text-[18px] font-medium text-[#F5F5F5]">{entry.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#8A8A8A]">
                    {l(entry.note)}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#8A8A8A] md:text-right">
                  {l(entry.location)}
                </span>
              </li>
            ))}
          </ul>

          {/* Download CV Placeholder */}
          <div className="mt-12 flex flex-col items-start gap-3">
            <LuminousButton
              id="download-cv-btn"
              onClick={() => setShowCvNotice((prev) => !prev)}
            >
              <Download size={14} strokeWidth={1.5} />
              {t.about.downloadCv}
            </LuminousButton>
            {showCvNotice && (
              <p className="font-mono text-[11px] tracking-[0.06em] text-[#8A8A8A]">
                {t.about.cvNotice}
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
