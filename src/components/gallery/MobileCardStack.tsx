import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatCounter, type ProjectItem } from '../../data/projects';
import { GeometricArtwork } from '../ui/GeometricArtwork';
import { DecodeText } from '../ui/DecodeText';

interface MobileCardStackProps {
  items: ProjectItem[];
  basePath: '/projects' | '/commissions';
}

export function MobileCardStack({ items, basePath }: MobileCardStackProps) {
  const { t, l } = useLanguage();

  if (items.length === 0) {
    return (
      <div className="border-y border-white/[0.12] py-16 text-center font-mono text-xs tracking-[0.14em] text-[#8A8A8A]">
        {t.gallery.emptyState}
      </div>
    );
  }

  return (
    <div id="mobile-card-stack" className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {items.map((item, idx) => (
        <Link
          key={item.id}
          to={`${basePath}/${item.slug}`}
          id={`mobile-card-${item.slug}`}
          className="group block border border-white/[0.12] bg-[#111111] transition-all duration-300 active:border-white/70 active:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#050505]">
            {item.coverImage ? (
              <img src={item.coverImage} alt={item.title} className="h-full w-full object-cover" />
            ) : (
              <GeometricArtwork preset={item.geometricPreset} className="h-full w-full" />
            )}
          </div>
          <div className="border-t border-white/[0.1] p-4">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
              <span>
                {formatCounter(idx + 1)} / {item.year}
              </span>
              <span>{t.gallery.categories[item.category]}</span>
            </div>
            <div className="mt-2 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[18px] font-medium tracking-[-0.015em] text-[#F5F5F5]">
                  <DecodeText text={item.title} />
                </h2>
                <p className="mt-1 font-mono text-[11px] text-[#8A8A8A]">
                  {l(item.categoryLabel)} · {l(item.location)}
                </p>
              </div>
              <ArrowUpRight size={16} strokeWidth={1.4} className="mt-1 shrink-0 text-[#8A8A8A]" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
