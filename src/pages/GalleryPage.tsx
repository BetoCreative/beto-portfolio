import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  formatCounter,
  getCategoryCounts,
  getItemsBySection,
  type ProjectCategoryKey,
  type ProjectSection,
} from '../data/projects';
import { PageMeta } from '../components/layout/PageMeta';
import { GalleryControls, type GalleryViewMode } from '../components/gallery/GalleryControls';
import { DiagonalCarousel3D } from '../components/gallery/DiagonalCarousel3D';
import { MobileCardStack } from '../components/gallery/MobileCardStack';
import { IndexTableView } from '../components/gallery/IndexTableView';

interface GalleryPageProps {
  section: ProjectSection;
}

export function GalleryPage({ section }: GalleryPageProps) {
  const { t } = useLanguage();
  // OVERVIEW is the default view (3D diagonal planes on desktop; vertical card stack on mobile/tablet)
  const [viewMode, setViewMode] = useState<GalleryViewMode>('overview');
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey | 'all'>('all');

  const allItems = useMemo(() => getItemsBySection(section), [section]);
  const categories = useMemo(() => getCategoryCounts(allItems), [allItems]);

  // Reset category filter cleanly when switching between /projects and /commissions
  const validCategory =
    activeCategory === 'all' || categories.some((c) => c.key === activeCategory)
      ? activeCategory
      : 'all';

  const filteredItems = useMemo(() => {
    if (validCategory === 'all') return allItems;
    return allItems.filter((item) => item.category === validCategory);
  }, [allItems, validCategory]);

  const basePath = section === 'projects' ? '/projects' : '/commissions';
  const eyebrow = section === 'projects' ? t.gallery.projectsEyebrow : t.gallery.commissionsEyebrow;
  const title = section === 'projects' ? t.gallery.projectsTitle : t.gallery.commissionsTitle;
  const subtitle = section === 'projects' ? t.gallery.projectsSubtitle : t.gallery.commissionsSubtitle;
  const metaDescription =
    section === 'projects' ? t.meta.projectsDescription : t.meta.commissionsDescription;

  return (
    <main
      className={`min-h-[calc(100vh-4rem)] bg-[#050505] ${
        viewMode === 'overview' ? 'pb-36 lg:pb-0' : 'pb-36 md:pb-28'
      }`}
    >
      <PageMeta title={`${title} — BETO`} description={metaDescription} />

      {viewMode === 'overview' ? (
        <>
          {/* Desktop (>= 1024px): Full-viewport 3D diagonally stacked planes carousel */}
          <DiagonalCarousel3D
            items={filteredItems}
            basePath={basePath}
            eyebrow={eyebrow}
            title={title}
            totalCount={allItems.length}
          />

          {/* Mobile / Tablet (< 1024px): Graceful vertical / 2-col card stack fallback */}
          <div className="mx-auto max-w-[1440px] px-5 pt-12 md:px-8 lg:hidden">
            <header className="mb-10 border-b border-white/[0.12] pb-8">
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
                {eyebrow} — {formatCounter(filteredItems.length)} / {formatCounter(allItems.length)}
              </div>
              <h1 className="mt-2.5 text-[2.4rem] leading-none font-semibold tracking-[0.06em] text-white">
                {title}
              </h1>
              <p className="mt-4 text-[14px] leading-relaxed text-[#8A8A8A]">{subtitle}</p>
            </header>

            <MobileCardStack items={filteredItems} basePath={basePath} />
          </div>
        </>
      ) : (
        <div className="mx-auto max-w-[1440px] px-5 pt-14 md:px-8 md:pt-20">
          {/* Editorial Section Header */}
          <header className="mb-14 flex flex-col gap-5 border-b border-white/[0.12] pb-10 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
                {eyebrow} — {formatCounter(filteredItems.length)} / {formatCounter(allItems.length)}
              </div>
              <h1 className="mt-3 text-[clamp(2.25rem,5vw,4rem)] leading-none font-semibold tracking-[0.06em] text-white">
                {title}
              </h1>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#8A8A8A]">{subtitle}</p>
          </header>

          <IndexTableView items={filteredItems} basePath={basePath} />
        </div>
      )}

      <GalleryControls
        viewMode={viewMode}
        onChangeView={setViewMode}
        totalCount={allItems.length}
        categories={categories}
        activeCategory={validCategory}
        onChangeCategory={setActiveCategory}
      />
    </main>
  );
}
