import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCounter, getItemBySlug, getNextItem, type ProjectSection } from '../data/projects';
import { PageMeta } from '../components/layout/PageMeta';
import { GeometricArtwork } from '../components/ui/GeometricArtwork';
import { LuminousButton } from '../components/ui/LuminousButton';
import { DecodeText } from '../components/ui/DecodeText';
import { MediaRenderer } from '../components/gallery/MediaRenderer';

interface ProjectDetailPageProps {
  section: ProjectSection;
}

export function ProjectDetailPage({ section }: ProjectDetailPageProps) {
  const { slug = '' } = useParams();
  const { lang, t, l } = useLanguage();

  const item = getItemBySlug(section, slug);
  const basePath = section === 'projects' ? '/projects' : '/commissions';
  const backLabel = section === 'projects' ? t.detail.backToProjects : t.detail.backToCommissions;
  const nextLabel = section === 'projects' ? t.detail.nextProject : t.detail.nextCommission;

  if (!item) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1440px] flex-col items-start justify-center px-5 py-24 md:px-8">
        <PageMeta title={`${t.detail.notFoundTitle} — BETO`} />
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">404</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">{t.detail.notFoundTitle}</h1>
        <p className="mt-3 text-[#8A8A8A]">{t.detail.notFoundBody}</p>
        <LuminousButton to={basePath} className="mt-8">
          <ArrowLeft size={14} strokeWidth={1.5} />
          {backLabel}
        </LuminousButton>
      </main>
    );
  }

  const nextItem = getNextItem(section, item.slug);
  const conceptParagraphs = item.concept[lang];
  const [primaryMedia, ...secondaryMedia] = item.media;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#050505] pb-24">
      <PageMeta title={`${item.title} — BETO`} description={l(item.summary)} />

      <article className="mx-auto max-w-[1280px] px-5 pt-12 md:px-8 md:pt-16">
        {/* Back Link */}
        <Link
          to={basePath}
          id="detail-back-link"
          className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#8A8A8A] transition-colors hover:text-white"
        >
          <ArrowLeft
            size={14}
            strokeWidth={1.5}
            className="transition-transform group-hover:-translate-x-1"
          />
          <span>{backLabel}</span>
        </Link>

        {/* Title & Metadata Header */}
        <header className="mt-10 border-b border-white/[0.12] pb-10">
          <div className="font-mono text-[11px] tracking-[0.18em] text-[#8A8A8A]">
            {l(item.categoryLabel)}
          </div>
          <h1 className="mt-3 break-words text-[clamp(2.2rem,5.2vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.02em] text-white">
            {item.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed font-light text-[#F5F5F5]/85">
            {l(item.summary)}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.1] pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                {t.detail.year}
              </dt>
              <dd className="mt-1.5 font-mono text-[13px] text-[#F5F5F5]">{item.year}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                {t.detail.role}
              </dt>
              <dd className="mt-1.5 text-[14px] text-[#F5F5F5]">{l(item.role)}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                {t.detail.location}
              </dt>
              <dd className="mt-1.5 text-[14px] text-[#F5F5F5]">{l(item.location)}</dd>
            </div>
            {item.context && (
              <div>
                <dt className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                  {t.detail.context}
                </dt>
                <dd className="mt-1.5 text-[14px] text-[#F5F5F5]">{l(item.context)}</dd>
              </div>
            )}
          </dl>
        </header>

        {/* Hero Visual Plate */}
        <section className="mt-12">
          <div className="aspect-[16/9] w-full overflow-hidden border border-white/[0.12] bg-[#050505]">
            {item.coverImage ? (
              <img src={item.coverImage} alt={item.title} className="h-full w-full object-cover" />
            ) : (
              <GeometricArtwork
                preset={item.geometricPreset}
                className="h-full w-full"
                label={`${item.title} — ${t.detail.primaryPlateLabel}`}
              />
            )}
          </div>
        </section>

        {/* Concept Editorial Prose */}
        <section className="mt-14 grid grid-cols-1 gap-8 border-b border-white/[0.12] pb-16 md:grid-cols-[200px_minmax(0,1fr)]">
          <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
            {t.detail.concept}
          </div>
          <div className="max-w-2xl space-y-5 text-[16px] leading-[1.75] text-[#F5F5F5]/90">
            {conceptParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Modular Media Archive Gallery */}
        {item.media.length > 0 && (
          <section
            id="detail-media-gallery"
            className="mt-16 border-b border-white/[0.12] pb-16"
          >
            <div className="mb-10 flex items-center justify-between border-b border-white/[0.1] pb-4 font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              <span>{t.detail.mediaGalleryLabel}</span>
              <span>{formatCounter(item.media.length)}</span>
            </div>

            <div className="space-y-10">
              {/* Lead full-width modular media plate */}
              {primaryMedia && (
                <MediaRenderer item={primaryMedia} index={0} projectTitle={item.title} />
              )}

              {/* Remaining media plates in balanced responsive grid */}
              {secondaryMedia.length > 0 && (
                <div
                  className={`grid grid-cols-1 gap-8 ${
                    secondaryMedia.length > 1 ? 'md:grid-cols-2 md:items-start' : ''
                  }`}
                >
                  {secondaryMedia.map((mediaItem, idx) => (
                    <MediaRenderer
                      key={idx + 1}
                      item={mediaItem}
                      index={idx + 1}
                      projectTitle={item.title}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Next Project Navigation w/ Miniature Preview */}
        <nav aria-label={nextLabel} className="pt-14">
          <Link
            to={`${basePath}/${nextItem.slug}`}
            id="detail-next-link"
            className="group flex flex-col justify-between gap-6 border border-white/[0.12] bg-[#080808] p-7 transition-all duration-300 hover:border-white/55 hover:bg-[#111111] hover:shadow-[0_0_24px_rgba(255,255,255,0.16)] sm:flex-row sm:items-center md:p-9"
          >
            <div className="min-w-0">
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
                {nextLabel}
              </span>
              <h2 className="mt-2.5 text-[clamp(1.6rem,3.4vw,2.5rem)] font-medium tracking-[-0.02em] text-[#F5F5F5] transition-colors group-hover:text-white group-hover:[text-shadow:0_0_16px_rgba(255,255,255,0.28)]">
                <DecodeText text={nextItem.title} />
              </h2>
              <p className="mt-1.5 font-mono text-[11px] text-[#8A8A8A]">
                {nextItem.year} — {l(nextItem.categoryLabel)}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-6">
              <div className="hidden aspect-[4/3] w-36 overflow-hidden border border-white/[0.12] bg-[#050505] transition-colors group-hover:border-white/40 sm:block">
                {nextItem.coverImage ? (
                  <img
                    src={nextItem.coverImage}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <GeometricArtwork preset={nextItem.geometricPreset} className="h-full w-full" />
                )}
              </div>
              <ArrowRight
                size={22}
                strokeWidth={1.3}
                className="shrink-0 text-[#8A8A8A] transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-white"
              />
            </div>
          </Link>
        </nav>
      </article>
    </main>
  );
}
