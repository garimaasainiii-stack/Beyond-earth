import { MouseEvent, useState } from 'react';
import { ArrowDown, Menu, Orbit, X } from 'lucide-react';
import { AppRoute } from '../types/space';

interface HeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const ROUTE_PATHS: Record<AppRoute, string> = {
  catalogue: '/',
  specimen: '/specimen/mars-jezero',
  research: '/research',
  media: '/media',
  enquiry: '/enquiry',
};

const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: 'catalogue', label: 'Catalogue' },
  { route: 'research', label: 'Research' },
  { route: 'media', label: 'Watch & Listen' },
  { route: 'enquiry', label: 'Enquiry' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavActive = (route: AppRoute) => {
    if (route === 'catalogue' && activeRoute === 'specimen') return true;
    return activeRoute === route;
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'catalogue')}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
        >
          <Orbit className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
          <span className="font-headline text-[18px] leading-none font-semibold text-on-surface tracking-tight whitespace-nowrap shrink-0">
            BEYOND EARTH
          </span>
        </a>

        {/* Zone 2: 4 Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.route);
            return (
              <a
                key={item.route}
                href={ROUTE_PATHS[item.route]}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-on-surface-variant hover:text-on-surface border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/enquiry"
            onClick={(e) => handleLinkClick(e, 'enquiry')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Partner &amp; Enquire</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-outline-variant text-on-surface hover:border-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant bg-surface-container-lowest px-6 py-4 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.route);
            return (
              <a
                key={item.route}
                href={ROUTE_PATHS[item.route]}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`text-left px-3 py-2.5 rounded-[6px] font-label text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-surface-container text-primary'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/enquiry"
            onClick={(e) => handleLinkClick(e, 'enquiry')}
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-on-primary rounded-[6px] font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer"
          >
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
            <span>Partner &amp; Enquire</span>
          </a>
        </div>
      )}
    </header>
  );
}
