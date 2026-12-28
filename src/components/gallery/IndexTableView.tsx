import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectItem } from '../../data/projects';
import { DecodeText } from '../ui/DecodeText';
import { GeometricArtwork } from '../ui/GeometricArtwork';

interface IndexTableViewProps {
  items: ProjectItem[];
  basePath: '/projects' | '/commissions';
}

export function IndexTableView({ items, basePath }: IndexTableViewProps) {
  const { t, l } = useLanguage();
  const [hoveredItem, setHoveredItem] = useState<ProjectItem | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  // Smooth RAF cursor tracking for floating preview thumbnail (zero React re-renders)
  useEffect(() => {
    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.16;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.16;

      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const cardWidth = 260;
    const cardHeight = 196;
    const offsetX = 28;
    const offsetY = -cardHeight / 2;

    let nextX = e.clientX + offsetX;
    let nextY = e.clientY + offsetY;

    // Keep preview inside viewport bounds
    if (nextX + cardWidth > window.innerWidth - 20) {
      nextX = e.clientX - cardWidth - 24;
    }
    if (nextY < 80) nextY = 80;
    if (nextY + cardHeight > window.innerHeight - 96) {
      nextY = window.innerHeight - cardHeight - 96;
    }

    targetPos.current.x = nextX;
    targetPos.current.y = nextY;
  };

  if (items.length === 0) {
    return (
      <div className="border-y border-white/[0.12] py-20 text-center font-mono text-xs tracking-[0.14em] text-[#8A8A8A]">
        {t.gallery.emptyState}
      </div>
    );
  }

  return (
    <div
      className="relative"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoveredItem(null)}
    >
      {/* Desktop Table Header */}
      <div className="hidden grid-cols-[120px_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,0.9fr)_36px] items-center border-b border-white/[0.18] pb-3 font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A] md:grid">
        <span>{t.gallery.tableHeaders.year}</span>
        <span>{t.gallery.tableHeaders.project}</span>
        <span>{t.gallery.tableHeaders.category}</span>
        <span>{t.gallery.tableHeaders.location}</span>
        <span aria-hidden="true" />
      </div>

      {/* Rows */}
      <ul className="divide-y divide-white/[0.1] border-b border-white/[0.12]">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              to={`${basePath}/${item.slug}`}
              id={`index-row-${item.slug}`}
              onMouseEnter={() => setHoveredItem(item)}
              onFocus={() => setHoveredItem(item)}
              onBlur={() => setHoveredItem(null)}
              className="group block py-5 transition-colors duration-250 hover:bg-white/[0.025] md:grid md:grid-cols-[120px_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,0.9fr)_36px] md:items-center md:py-5"
            >
              {/* Year */}
              <span className="font-mono text-[11px] tracking-[0.12em] text-[#8A8A8A] transition-colors group-hover:text-[#F5F5F5]">
                {item.year}
              </span>

              {/* Project Title */}
              <span className="mt-1.5 block text-[18px] font-medium tracking-[-0.015em] text-[#F5F5F5] transition-all duration-300 group-hover:translate-x-1 group-hover:text-white group-hover:[text-shadow:0_0_12px_rgba(255,255,255,0.28)] md:mt-0 md:pr-4 md:text-[20px]">
                <DecodeText text={item.title} />
              </span>

              {/* Category */}
              <span className="mt-1 block font-mono text-[11px] tracking-[0.04em] text-[#8A8A8A] md:mt-0 md:pr-4">
                {l(item.categoryLabel)}
              </span>

              {/* Location */}
              <span className="mt-0.5 block font-mono text-[11px] tracking-[0.04em] text-[#8A8A8A]/85 md:mt-0 md:pr-3">
                {l(item.location)}
              </span>

              {/* Arrow */}
              <span className="hidden justify-end text-[#8A8A8A] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white md:flex">
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Floating Cursor-Following Preview Thumbnail (Desktop only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-30 hidden w-[260px] border border-white/35 bg-[#050505] shadow-[0_0_24px_rgba(255,255,255,0.16)] transition-opacity duration-200 md:block ${
          hoveredItem ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
      >
        {hoveredItem && (
          <div>
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#050505]">
              {hoveredItem.coverImage ? (
                <img
                  src={hoveredItem.coverImage}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                <GeometricArtwork preset={hoveredItem.geometricPreset} className="h-full w-full" />
              )}
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.14] bg-[#080808] px-3 py-2 font-mono text-[9px] tracking-[0.16em] text-[#8A8A8A]">
              <span className="truncate pr-2 text-[#F5F5F5]">{hoveredItem.title}</span>
              <span className="shrink-0">{hoveredItem.year}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
