import { AppRoute } from '../types/space';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="font-body text-[13px] leading-[19px] text-on-surface-variant">
          BEYOND EARTH — Explore the Universe, Discover the Unknown
        </span>
        <div className="flex items-center flex-wrap gap-2 font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase">
          <button
            type="button"
            onClick={() => onNavigate('catalogue')}
            className="hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            CATALOGUE
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('research')}
            className="hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            RESEARCH
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('media')}
            className="hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            MEDIA
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('enquiry')}
            className="hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            ENQUIRY
          </button>
        </div>
      </div>
    </footer>
  );
}
