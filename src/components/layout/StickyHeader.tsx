import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface StickyHeaderProps {
  isHidden?: boolean;
  overlayOnHome?: boolean;
}

export function StickyHeader({ isHidden = false, overlayOnHome = false }: StickyHeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { to: '/projects', label: t.nav.projects },
    { to: '/commissions', label: t.nav.commissions },
    { to: '/services', label: t.nav.services },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const positionClasses = overlayOnHome
    ? 'fixed top-0 right-0 left-0 z-50 bg-[#050505]/35 backdrop-blur-sm border-b border-white/[0.06]'
    : 'sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.09]';

  const visibilityClasses = isHidden
    ? 'pointer-events-none opacity-0 -translate-y-2'
    : 'pointer-events-auto opacity-100 translate-y-0';

  return (
    <header
      data-header-visible={isHidden ? 'false' : 'true'}
      aria-hidden={isHidden}
      className={`${positionClasses} ${visibilityClasses} transition-all duration-700 ease-out`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-8">
        {/* Left: Quiet BETO Brand Wordmark */}
        <Link
          to="/"
          id="nav-home"
          tabIndex={isHidden ? -1 : 0}
          className="group flex items-center gap-2.5 text-white/80 transition-colors duration-300 hover:text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.4)] transition-all duration-300 group-hover:scale-125 group-hover:bg-white" />
          <span className="font-sans text-[14px] font-medium tracking-[0.28em]">BETO</span>
        </Link>

        {/* Center/Right: Desktop Navigation + Quiet EN/RO Toggle */}
        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label={t.nav.primaryNavAria} className="flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                id={`nav-${item.to.slice(1)}`}
                tabIndex={isHidden ? -1 : 0}
                className={({ isActive }) =>
                  `relative font-mono text-[10.5px] tracking-[0.2em] transition-all duration-300 ${
                    isActive
                      ? 'text-white/90 [text-shadow:0_0_10px_rgba(255,255,255,0.32)]'
                      : 'text-white/45 hover:text-white/90'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span className="absolute right-0 -bottom-1.5 left-0 h-px bg-white/75 shadow-[0_0_6px_rgba(255,255,255,0.4)]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Subtle Minimalist EN / RO Toggle */}
          <div
            role="group"
            aria-label={t.nav.languageSwitcherAria}
            className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em]"
          >
            <button
              type="button"
              id="lang-en"
              tabIndex={isHidden ? -1 : 0}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer px-1 py-0.5 transition-all duration-250 ${
                lang === 'en'
                  ? 'text-white/85 [text-shadow:0_0_8px_rgba(255,255,255,0.3)]'
                  : 'text-white/32 hover:text-white/70'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <button
              type="button"
              id="lang-ro"
              tabIndex={isHidden ? -1 : 0}
              onClick={() => setLang('ro')}
              aria-pressed={lang === 'ro'}
              className={`cursor-pointer px-1 py-0.5 transition-all duration-250 ${
                lang === 'ro'
                  ? 'text-white/85 [text-shadow:0_0_8px_rgba(255,255,255,0.3)]'
                  : 'text-white/32 hover:text-white/70'
              }`}
            >
              RO
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <div
            role="group"
            aria-label={t.nav.languageSwitcherAria}
            className="flex items-center gap-1 font-mono text-[10px] tracking-[0.16em]"
          >
            <button
              type="button"
              tabIndex={isHidden ? -1 : 0}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer px-1 py-0.5 ${
                lang === 'en' ? 'text-white/85' : 'text-white/32'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <button
              type="button"
              tabIndex={isHidden ? -1 : 0}
              onClick={() => setLang('ro')}
              aria-pressed={lang === 'ro'}
              className={`cursor-pointer px-1 py-0.5 ${
                lang === 'ro' ? 'text-white/85' : 'text-white/32'
              }`}
            >
              RO
            </button>
          </div>

          <button
            type="button"
            id="mobile-menu-toggle"
            tabIndex={isHidden ? -1 : 0}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/[0.1] text-white/65 transition-colors hover:border-white/35 hover:text-white"
          >
            {menuOpen ? <X size={15} strokeWidth={1.35} /> : <Menu size={15} strokeWidth={1.35} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label={t.nav.mobileNavAria}
          className="border-t border-white/[0.08] bg-[#080808]/95 px-5 py-6 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `block border-b border-white/[0.06] py-3.5 font-mono text-[11px] tracking-[0.22em] transition-colors ${
                      isActive ? 'text-white/95' : 'text-white/50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
