import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { PageMeta } from '../components/layout/PageMeta';
import { OrganicTreeCanvas } from '../components/home/OrganicTreeCanvas';

export const HOME_INTRO_SESSION_KEY = 'beto_home_intro_seen';

interface HomePageProps {
  onIntroComplete?: () => void;
}

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return window.sessionStorage.getItem(HOME_INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function HomePage({ onIntroComplete }: HomePageProps) {
  const { t } = useLanguage();

  // Captured once on mount so language toggles never replay the 2.5s pulse intro
  const skipIntro = useMemo(() => shouldSkipIntro(), []);
  const [uiRevealed, setUiRevealed] = useState<boolean>(skipIntro);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(HOME_INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore restricted storage modes
    }
    setUiRevealed(true);
    onIntroComplete?.();
  }, [onIntroComplete]);

  const navLinks = [
    { key: 'projects', to: '/projects', label: t.home.nodes.projects.label },
    { key: 'commissions', to: '/commissions', label: t.home.nodes.commissions.label },
    { key: 'services', to: '/services', label: t.home.nodes.services.label },
    { key: 'about', to: '/about', label: t.home.nodes.about.label },
    { key: 'contact', to: '/contact', label: t.home.nodes.contact.label },
  ];

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-transparent">
      <PageMeta title={t.meta.siteTitle} description={t.meta.homeDescription} />
      <h1 className="sr-only">
        BETO {t.home.roleBracket} — {t.home.tagline}
      </h1>

      {/* Full-Viewport Organic Pulse-to-Tree Canvas */}
      <OrganicTreeCanvas skipIntro={skipIntro} onIntroComplete={handleIntroComplete} />

      {/* Ultra-Minimalist Foreground Navigation (Bottom Borderless Links Only) */}
      <div
        id="home-ui-layer"
        data-ui-revealed={uiRevealed ? 'true' : 'false'}
        className={`relative z-10 flex min-h-screen w-full flex-col justify-end px-6 pb-[max(2rem,env(safe-area-inset-bottom))] md:px-10 md:pb-11 ${
          uiRevealed ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <nav aria-label={t.home.sectionsNavAria} aria-hidden={!uiRevealed} className="mx-auto w-full max-w-4xl">
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 sm:gap-x-10 md:gap-x-14">
            {navLinks.map((link, idx) => (
              <li
                key={link.key}
                style={{
                  transitionDelay: uiRevealed && !skipIntro ? `${100 + idx * 65}ms` : '0ms',
                }}
                className={`transition-all duration-700 ease-out ${
                  uiRevealed ? 'translate-y-0 opacity-100' : 'translate-y-2.5 opacity-0'
                }`}
              >
                <Link
                  to={link.to}
                  id={`home-menu-${link.key}`}
                  tabIndex={uiRevealed ? 0 : -1}
                  className="group relative inline-block py-1.5 font-mono text-[11px] tracking-[0.22em] text-white/55 transition-all duration-300 hover:text-white hover:[text-shadow:0_0_10px_rgba(255,255,255,0.4)] focus-visible:text-white focus-visible:outline-none"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-white/75 shadow-[0_0_6px_rgba(255,255,255,0.45)] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
