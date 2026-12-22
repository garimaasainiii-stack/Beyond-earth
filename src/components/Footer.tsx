import { MouseEvent } from 'react';
import { AppRoute } from '../types/space';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const FOOTER_LINKS: { route: AppRoute; label: string; href: string }[] = [
  { route: 'catalogue', label: 'CATALOGUE', href: '/' },
  { route: 'research', label: 'RESEARCH', href: '/research' },
  { route: 'media', label: 'MEDIA', href: '/media' },
  { route: 'enquiry', label: 'ENQUIRY', href: '/enquiry' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="font-body text-[13px] leading-[19px] text-on-surface-variant">
          BEYOND EARTH — Explore the Universe, Discover the Unknown
        </span>
        <div className="flex items-center flex-wrap gap-2 font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase">
          {FOOTER_LINKS.map((item, idx) => (
            <span key={item.route} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.route)}
                className="hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
