import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatCounter, type ProjectItem } from '../../data/projects';
import { GeometricArtwork } from '../ui/GeometricArtwork';
import { DecodeText } from '../ui/DecodeText';

interface DiagonalCarousel3DProps {
  items: ProjectItem[];
  basePath: '/projects' | '/commissions';
  eyebrow: string;
  title: string;
  totalCount: number;
}

export function DiagonalCarousel3D({
  items,
  basePath,
  eyebrow,
  title,
  totalCount,
}: DiagonalCarousel3DProps) {
  const { t, l } = useLanguage();
  const navigate = useNavigate();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const planeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const posRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const activeIdxRef = useRef(0);
  const wheelSnapTimerRef = useRef<number | null>(null);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startTarget: number;
    moved: number;
  }>({ active: false, startX: 0, startY: 0, startTarget: 0, moved: 0 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const itemsKey = items.map((it) => it.id).join(',');

  // Reset stack cleanly when category filter or section changes
  useEffect(() => {
    posRef.current = 0;
    targetRef.current = 0;
    activeIdxRef.current = 0;
    setActiveIndex(0);
    setHoveredIndex(null);
    planeRefs.current = planeRefs.current.slice(0, items.length);
  }, [itemsKey, items.length]);

  // GPU-accelerated RAF interpolation loop (zero React re-renders per scroll frame)
  useEffect(() => {
    if (items.length === 0) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lerp = prefersReduced ? 0.35 : 0.11;

    const tick = () => {
      const maxIndex = Math.max(0, items.length - 1);
      if (targetRef.current < 0) targetRef.current = 0;
      if (targetRef.current > maxIndex) targetRef.current = maxIndex;

      posRef.current += (targetRef.current - posRef.current) * lerp;
      if (Math.abs(targetRef.current - posRef.current) < 0.001) {
        posRef.current = targetRef.current;
      }

      const pos = posRef.current;
      const rounded = Math.max(0, Math.min(maxIndex, Math.round(pos)));
      if (rounded !== activeIdxRef.current) {
        activeIdxRef.current = rounded;
        setActiveIndex(rounded);
      }

      // Position each plane diagonally receding in Z-space
      for (let i = 0; i < items.length; i++) {
        const el = planeRefs.current[i];
        if (!el) continue;

        const d = i - pos;
        const tx = d * 138;
        const ty = d * -36;
        const tz = d * -205;

        let opacity = 1;
        if (d < -0.1) {
          opacity = Math.max(0, 1 + d * 1.45);
        } else if (d > 4.2) {
          opacity = Math.max(0, 1 - (d - 4.2) * 0.72);
        }

        const isVisible = d > -0.82 && d < 5.7 && opacity > 0.015;
        el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(2)}px), calc(-50% + ${ty.toFixed(2)}px), ${tz.toFixed(2)}px) rotateY(-23deg) rotateX(3deg)`;
        el.style.opacity = isVisible ? opacity.toFixed(3) : '0';
        el.style.zIndex = String(100 - Math.round(d * 10));
        el.style.pointerEvents = isVisible && d >= -0.35 && d <= 4.6 ? 'auto' : 'none';
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (wheelSnapTimerRef.current !== null) window.clearTimeout(wheelSnapTimerRef.current);
    };
  }, [itemsKey, items.length]);

  // Wheel navigation strictly scoped to the carousel stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || items.length <= 1) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const maxIndex = items.length - 1;
      const dominant = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const step = Math.max(-1.1, Math.min(1.1, dominant * 0.0024));
      targetRef.current = Math.max(0, Math.min(maxIndex, targetRef.current + step));

      // Softly settle to nearest plane after wheel stops
      if (wheelSnapTimerRef.current !== null) window.clearTimeout(wheelSnapTimerRef.current);
      wheelSnapTimerRef.current = window.setTimeout(() => {
        targetRef.current = Math.max(0, Math.min(maxIndex, Math.round(targetRef.current)));
      }, 150);
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
    };
  }, [items.length]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (items.length <= 1) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        targetRef.current = Math.min(items.length - 1, Math.round(targetRef.current) + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        targetRef.current = Math.max(0, Math.round(targetRef.current) - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [items.length]);

  const stepBy = (delta: number) => {
    const maxIndex = Math.max(0, items.length - 1);
    targetRef.current = Math.max(0, Math.min(maxIndex, Math.round(targetRef.current) + delta));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startTarget: targetRef.current,
      moved: 0,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    dragRef.current.moved = Math.hypot(dx, dy);
    const maxIndex = Math.max(0, items.length - 1);
    const delta = (-dx + dy * 0.45) / 260;
    targetRef.current = Math.max(0, Math.min(maxIndex, dragRef.current.startTarget + delta));
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    const maxIndex = Math.max(0, items.length - 1);
    dragRef.current.active = false;
    setIsDragging(false);
    targetRef.current = Math.max(0, Math.min(maxIndex, Math.round(targetRef.current)));
  };

  const handlePlaneClick = (index: number, item: ProjectItem) => {
    if (dragRef.current.moved > 6) return;
    if (index === activeIndex) {
      navigate(`${basePath}/${item.slug}`);
    } else {
      targetRef.current = index;
    }
  };

  if (items.length === 0) {
    return (
      <section className="hidden h-[calc(100vh-4rem)] w-full items-center justify-center bg-[#050505] lg:flex">
        <p className="font-mono text-xs tracking-[0.16em] text-[#8A8A8A]">
          {t.gallery.emptyState}
        </p>
      </section>
    );
  }

  const activeItem = items[Math.min(activeIndex, items.length - 1)];

  return (
    <section
      ref={stageRef}
      id="diagonal-carousel-stage"
      aria-label={`${title} ${t.gallery.carouselAriaSuffix}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative hidden h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#050505] select-none lg:flex lg:flex-col ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Subtle Radial Studio Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 54% 48%, rgba(255,255,255,0.055) 0%, rgba(5,5,5,0) 70%)',
        }}
      />

      {/* Top Editorial Bar */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] items-start justify-between px-8 pt-8">
        <div>
          <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
            {eyebrow} — {formatCounter(items.length)} / {formatCounter(totalCount)}
          </div>
          <h1 className="mt-2 text-[clamp(2rem,3.6vw,3.1rem)] leading-none font-semibold tracking-[0.06em] text-white">
            {title}
          </h1>
        </div>

        <div className="pointer-events-auto flex items-center gap-4 pt-1">
          <span className="font-mono text-[9.5px] tracking-[0.2em] text-[#8A8A8A]">
            {t.gallery.carouselHint}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              id="carousel-prev"
              onClick={() => stepBy(-1)}
              disabled={activeIndex <= 0}
              aria-label={t.gallery.prevLabel}
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/[0.16] bg-[#080808]/85 text-[#F5F5F5] backdrop-blur-sm transition-all duration-250 hover:border-white hover:shadow-[0_0_12px_rgba(255,255,255,0.3)] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/[0.16] disabled:hover:shadow-none"
            >
              <ArrowLeft size={14} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              id="carousel-next"
              onClick={() => stepBy(1)}
              disabled={activeIndex >= items.length - 1}
              aria-label={t.gallery.nextLabel}
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/[0.16] bg-[#080808]/85 text-[#F5F5F5] backdrop-blur-sm transition-all duration-250 hover:border-white hover:shadow-[0_0_12px_rgba(255,255,255,0.3)] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/[0.16] disabled:hover:shadow-none"
            >
              <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Perspective Planes Stack */}
      <div
        className="relative flex-1"
        style={{
          perspective: '1320px',
          perspectiveOrigin: '46% 52%',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isHovered = idx === hoveredIndex;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  planeRefs.current[idx] = el;
                }}
                id={`carousel-plane-${item.slug}`}
                data-active={isActive ? 'true' : 'false'}
                style={{
                  position: 'absolute',
                  left: '40%',
                  top: '56%',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className="w-[min(42vw,520px)] transition-[opacity] duration-150"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
                onClick={() => handlePlaneClick(idx, item)}
                role="button"
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePlaneClick(idx, item);
                  }
                }}
                aria-label={`${item.title} — ${item.year}`}
              >
                {/* Inner Plane Wrapper handles smooth hover lift & luminous border */}
                <div
                  className={`group flex aspect-[4/3] w-full cursor-pointer flex-col overflow-hidden bg-[#080808] transition-all duration-350 ease-out ${
                    isHovered
                      ? '-translate-y-5 translate-z-6 border border-white shadow-[0_0_28px_rgba(255,255,255,0.34)]'
                      : isActive
                        ? 'border border-white/40 shadow-[0_0_22px_rgba(255,255,255,0.14)]'
                        : 'border border-white/[0.16] shadow-[0_24px_54px_rgba(0,0,0,0.72)]'
                  }`}
                >
                  {/* Top Spec Bar */}
                  <div className="flex items-center justify-between border-b border-white/[0.1] bg-[#080808]/95 px-4 py-2 font-mono text-[9.5px] tracking-[0.18em] text-[#8A8A8A]">
                    <span className={isActive || isHovered ? 'text-white' : ''}>
                      {formatCounter(idx + 1)} / {item.year}
                    </span>
                    <span className="truncate pl-3">{t.gallery.categories[item.category]}</span>
                  </div>

                  {/* Artwork Visual */}
                  <div className="relative flex-1 overflow-hidden bg-[#050505]">
                    {item.coverImage ? (
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        draggable={false}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <GeometricArtwork
                        preset={item.geometricPreset}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  {/* Bottom Title Strip (Always legible on active & hovered planes) */}
                  <div
                    className={`flex items-center justify-between border-t border-white/[0.1] bg-[#080808]/95 px-4 py-2.5 transition-opacity duration-300 ${
                      isActive || isHovered ? 'opacity-100' : 'opacity-70'
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <h2 className="truncate text-[14px] font-medium tracking-[-0.01em] text-[#F5F5F5] group-hover:text-white">
                        <DecodeText text={item.title} />
                      </h2>
                      <p className="truncate font-mono text-[9.5px] text-[#8A8A8A]">
                        {l(item.location)}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.4}
                      className={`shrink-0 transition-all duration-300 ${
                        isHovered
                          ? 'translate-x-0.5 -translate-y-0.5 text-white'
                          : 'text-[#8A8A8A]'
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lower-Left Focused Item Readout (positioned cleanly above fixed GalleryControls) */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-[1440px] px-8 pb-24">
        <div className="pointer-events-auto flex max-w-md flex-col items-start gap-1.5 border-l border-white/30 pl-4">
          <div
            id="carousel-counter"
            className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]"
          >
            {formatCounter(activeIndex + 1)} / {formatCounter(items.length)} — {activeItem.year}
          </div>
          <h2 className="text-[22px] leading-tight font-medium tracking-[-0.015em] text-white">
            {activeItem.title}
          </h2>
          <p className="font-mono text-[11px] text-[#8A8A8A]">
            {l(activeItem.categoryLabel)} · {l(activeItem.location)}
          </p>
          <Link
            to={`${basePath}/${activeItem.slug}`}
            id="carousel-open-active"
            className="group mt-2 inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.18em] text-[#F5F5F5] transition-all duration-300 hover:text-white hover:[text-shadow:0_0_10px_rgba(255,255,255,0.4)]"
          >
            <span>{t.gallery.openEntry}</span>
            <ArrowRight
              size={13}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
