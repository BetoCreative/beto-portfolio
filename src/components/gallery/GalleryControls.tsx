import { useLanguage } from '../../context/LanguageContext';
import { formatCounter, type ProjectCategoryKey } from '../../data/projects';

export type GalleryViewMode = 'overview' | 'index';

interface CategoryCountItem {
  key: ProjectCategoryKey;
  count: number;
}

interface GalleryControlsProps {
  viewMode: GalleryViewMode;
  onChangeView: (mode: GalleryViewMode) => void;
  totalCount: number;
  categories: CategoryCountItem[];
  activeCategory: ProjectCategoryKey | 'all';
  onChangeCategory: (category: ProjectCategoryKey | 'all') => void;
}

export function GalleryControls({
  viewMode,
  onChangeView,
  totalCount,
  categories,
  activeCategory,
  onChangeCategory,
}: GalleryControlsProps) {
  const { t } = useLanguage();

  return (
    <div className="pointer-events-none fixed right-0 bottom-0 left-0 z-40 bg-gradient-to-t from-[#050505] via-[#050505]/88 to-transparent px-4 pt-10 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-8 md:pb-6">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
        {/* Bottom-left: OVERVIEW / INDEX Pill Toggle */}
        <div
          role="group"
          aria-label={t.gallery.viewModeAria}
          className="pointer-events-auto inline-flex w-fit items-center border border-white/[0.16] bg-[#080808]/92 p-1 font-mono text-[10px] tracking-[0.16em] backdrop-blur-md"
        >
          <button
            type="button"
            id="view-toggle-overview"
            onClick={() => onChangeView('overview')}
            aria-pressed={viewMode === 'overview'}
            className={`cursor-pointer px-3.5 py-1.5 transition-all duration-250 ${
              viewMode === 'overview'
                ? 'bg-white text-[#050505] shadow-[0_0_12px_rgba(255,255,255,0.35)]'
                : 'text-[#8A8A8A] hover:text-white'
            }`}
          >
            {t.gallery.overview}
          </button>
          <button
            type="button"
            id="view-toggle-index"
            onClick={() => onChangeView('index')}
            aria-pressed={viewMode === 'index'}
            className={`cursor-pointer px-3.5 py-1.5 transition-all duration-250 ${
              viewMode === 'index'
                ? 'bg-white text-[#050505] shadow-[0_0_12px_rgba(255,255,255,0.35)]'
                : 'text-[#8A8A8A] hover:text-white'
            }`}
          >
            {t.gallery.index}
          </button>
        </div>

        {/* Bottom-right: Category Filter Pills with Live Counters (compact horizontal scroll on mobile) */}
        <div
          role="group"
          aria-label={t.gallery.categoryFiltersAria}
          className="no-scrollbar pointer-events-auto flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:justify-end sm:overflow-visible sm:pb-0"
        >
          <button
            type="button"
            id="filter-all"
            onClick={() => onChangeCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 border px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] whitespace-nowrap backdrop-blur-md transition-all duration-250 ${
              activeCategory === 'all'
                ? 'border-white bg-white/[0.12] text-white shadow-[0_0_12px_rgba(255,255,255,0.3)]'
                : 'border-white/[0.14] bg-[#080808]/90 text-[#8A8A8A] hover:border-white/40 hover:text-white'
            }`}
          >
            <span>{t.gallery.all}</span>
            <span className={activeCategory === 'all' ? 'text-white' : 'text-[#8A8A8A]/80'}>
              {formatCounter(totalCount)}
            </span>
          </button>

          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                id={`filter-${cat.key}`}
                onClick={() => onChangeCategory(cat.key)}
                aria-pressed={isActive}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 border px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] whitespace-nowrap backdrop-blur-md transition-all duration-250 ${
                  isActive
                    ? 'border-white bg-white/[0.12] text-white shadow-[0_0_12px_rgba(255,255,255,0.3)]'
                    : 'border-white/[0.14] bg-[#080808]/90 text-[#8A8A8A] hover:border-white/40 hover:text-white'
                }`}
              >
                <span>{t.gallery.categories[cat.key]}</span>
                <span className={isActive ? 'text-white' : 'text-[#8A8A8A]/80'}>
                  {formatCounter(cat.count)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
