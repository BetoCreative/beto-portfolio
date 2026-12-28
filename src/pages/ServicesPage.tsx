import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROCESS_STEPS, SERVICE_PILLARS, type ServiceDiagramKey } from '../data/services';
import { PageMeta } from '../components/layout/PageMeta';
import { LuminousButton } from '../components/ui/LuminousButton';

function ServiceMicroDiagram({ type }: { type: ServiceDiagramKey }) {
  switch (type) {
    case 'mapping':
      return (
        <svg viewBox="0 0 120 72" className="h-14 w-24 text-white" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="0.9">
            <rect x="22" y="16" width="76" height="44" strokeOpacity="0.32" />
            <polygon points="22,16 60,6 98,16 60,26" strokeOpacity="0.85" />
            <line x1="60" y1="26" x2="60" y2="60" strokeOpacity="0.55" />
            <line x1="22" y1="38" x2="98" y2="38" strokeOpacity="0.28" strokeDasharray="2 3" />
            <rect x="34" y="28" width="12" height="16" strokeOpacity="0.55" />
            <rect x="74" y="28" width="12" height="16" strokeOpacity="0.55" />
            <circle cx="60" cy="6" r="2" fill="currentColor" />
          </g>
        </svg>
      );
    case 'stage':
      return (
        <svg viewBox="0 0 120 72" className="h-14 w-24 text-white" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="0.9">
            <polygon points="18,12 102,12 88,52 32,52" strokeOpacity="0.8" />
            <line x1="12" y1="60" x2="108" y2="60" strokeOpacity="0.3" />
            <line x1="60" y1="12" x2="36" y2="60" strokeOpacity="0.32" />
            <line x1="60" y1="12" x2="84" y2="60" strokeOpacity="0.32" />
            <ellipse cx="60" cy="60" rx="24" ry="5" strokeOpacity="0.65" />
            <circle cx="60" cy="12" r="2" fill="currentColor" />
          </g>
        </svg>
      );
    case 'interactive':
      return (
        <svg viewBox="0 0 120 72" className="h-14 w-24 text-white" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="0.9">
            <circle cx="60" cy="36" r="26" strokeOpacity="0.25" />
            <circle cx="60" cy="36" r="16" strokeOpacity="0.5" />
            <circle cx="60" cy="36" r="6" strokeOpacity="0.9" />
            <line x1="18" y1="36" x2="102" y2="36" strokeOpacity="0.2" />
            <line x1="60" y1="6" x2="60" y2="66" strokeOpacity="0.2" />
            <circle cx="60" cy="36" r="2" fill="currentColor" />
            <circle cx="86" cy="24" r="1.8" fill="currentColor" fillOpacity="0.8" />
            <line x1="60" y1="36" x2="86" y2="24" strokeOpacity="0.6" />
          </g>
        </svg>
      );
    case 'identity':
      return (
        <svg viewBox="0 0 120 72" className="h-14 w-24 text-white" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="0.9">
            <polygon points="60,8 84,22 84,50 60,64 36,50 36,22" strokeOpacity="0.85" />
            <polygon points="60,20 74,28 74,44 60,52 46,44 46,28" strokeOpacity="0.4" />
            <line x1="36" y1="22" x2="84" y2="50" strokeOpacity="0.25" />
            <line x1="84" y1="22" x2="36" y2="50" strokeOpacity="0.25" />
            <circle cx="60" cy="36" r="2.2" fill="currentColor" />
          </g>
        </svg>
      );
  }
}

export function ServicesPage() {
  const { t, l } = useLanguage();

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#050505] pb-24">
      <PageMeta title={`${t.services.title} — BETO`} description={t.meta.servicesDescription} />

      <div className="mx-auto max-w-[1440px] px-5 pt-14 md:px-8 md:pt-20">
        {/* Header & AMF Intro */}
        <header className="grid grid-cols-1 gap-8 border-b border-white/[0.12] pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:items-end">
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              {t.services.eyebrow}
            </div>
            <h1 className="mt-3 text-[clamp(2.25rem,5vw,4rem)] leading-none font-semibold tracking-[0.06em] text-white">
              {t.services.title}
            </h1>
          </div>
          <p className="text-[16px] leading-[1.7] text-[#F5F5F5]/85">
            {t.services.introPrefix}
            <span className="font-medium text-white [text-shadow:0_0_12px_rgba(255,255,255,0.28)]">
              {t.services.introHighlight}
            </span>
            {t.services.introSuffix}
          </p>
        </header>

        {/* 4 Pillars Modular Grid */}
        <section className="mt-14 grid grid-cols-1 gap-px border border-white/[0.12] bg-white/[0.12] md:grid-cols-2">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="group flex flex-col justify-between bg-[#080808] p-7 transition-colors duration-300 hover:bg-[#111111] md:p-10"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#8A8A8A]">
                    {pillar.index}
                  </span>
                  <div className="opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                    <ServiceMicroDiagram type={pillar.diagram} />
                  </div>
                </div>

                <h2 className="mt-8 text-[22px] font-medium tracking-[-0.015em] text-[#F5F5F5] transition-colors group-hover:text-white md:text-[26px]">
                  {l(pillar.title)}
                </h2>
                <p className="mt-3.5 max-w-lg text-[15px] leading-[1.7] text-[#8A8A8A] transition-colors group-hover:text-[#F5F5F5]/80">
                  {l(pillar.description)}
                </p>
              </div>

              <div className="mt-10 border-t border-white/[0.1] pt-5">
                <div className="mb-3 font-mono text-[9px] tracking-[0.2em] text-[#8A8A8A]">
                  {t.services.deliverablesLabel}
                </div>
                <ul className="flex flex-wrap gap-2">
                  {pillar.deliverables.map((deliv, i) => (
                    <li
                      key={i}
                      className="border border-white/[0.12] bg-[#050505] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F5F5F5]/80"
                    >
                      {l(deliv)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        {/* 3-Step Process */}
        <section className="mt-20">
          <div className="border-b border-white/[0.12] pb-5">
            <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              {t.services.processEyebrow}
            </div>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[0.04em] text-white md:text-[34px]">
              {t.services.processTitle}
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {PROCESS_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="relative flex flex-col border-t border-white/[0.16] pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] tracking-[0.2em] text-white [text-shadow:0_0_10px_rgba(255,255,255,0.4)]">
                    {item.step}.
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      size={14}
                      strokeWidth={1.25}
                      className="hidden text-[#8A8A8A]/70 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-4 text-[19px] font-medium text-[#F5F5F5]">{l(item.title)}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#8A8A8A]">
                  {l(item.description)}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA Banner */}
        <section className="mt-20 flex flex-col items-start justify-between gap-8 border border-white/[0.16] bg-[#111111]/70 p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <h2 className="text-[22px] font-medium tracking-[-0.015em] text-white md:text-[26px]">
              {t.services.ctaTitle}
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#8A8A8A]">{t.services.ctaBody}</p>
          </div>
          <LuminousButton to="/contact?type=commission" className="shrink-0">
            {t.services.ctaButton}
            <ArrowRight size={14} strokeWidth={1.5} />
          </LuminousButton>
        </section>
      </div>
    </main>
  );
}
