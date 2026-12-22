import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { MONOGRAPHS, SPECIMENS } from '../data/spaceData';
import { AppRoute, SpaceSpecimen, SpecimenCategory } from '../types/space';
import { ResilientImage } from '../components/ResilientImage';

interface CatalogueViewProps {
  onSelectSpecimen: (specimenId: string) => void;
  onSelectMonograph: (index: number) => void;
  onNavigate: (route: AppRoute) => void;
}

const CATEGORIES: SpecimenCategory[] = [
  'All Specimens',
  'Planetary Science',
  'Astrophysics',
  'Missions & Hardware',
];

export function CatalogueView({
  onSelectSpecimen,
  onSelectMonograph,
  onNavigate,
}: CatalogueViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<SpecimenCategory>('All Specimens');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredSpecimen: SpaceSpecimen = SPECIMENS[0];

  const filteredSpecimens = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPECIMENS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Specimens' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.classification.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Observatory Hero Split */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-10 border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
                ARCHIVE &amp; DISCOVERY HUB · VERIFIED TELEMETRY
              </span>
              <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
                Explore the Universe, Discover the Unknown
              </h1>
              <p className="font-body text-[17px] leading-[26px] text-on-surface-variant max-w-2xl text-pretty">
                Inspect curated planetary specimens, relativistic black hole surveys, peer-reviewed space monographs, and educator briefing archives built for researchers and science institutions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectSpecimen(featuredSpecimen.id)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-primary-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Inspect Featured Dossier: Mars</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-surface-container-lowest text-on-surface rounded-[6px] border border-outline font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-surface-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Read Research Monographs
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-[12px] overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => onSelectSpecimen(featuredSpecimen.id)}
              className="group relative flex-1 min-h-[240px] w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ResilientImage
                src={featuredSpecimen.image}
                alt={featuredSpecimen.imageAlt}
                fallbackTitle={featuredSpecimen.title}
                className="w-full h-full min-h-[240px] max-h-[320px] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/35 to-transparent flex flex-col justify-end p-5">
                <span className="font-mono text-[12px] tracking-[0.06em] text-primary uppercase tabular-nums">
                  {featuredSpecimen.code}
                </span>
                <span className="font-headline text-[20px] font-semibold text-on-surface mt-1">
                  {featuredSpecimen.title}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Archive Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-5 flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] text-on-surface-variant uppercase">
              CATALOGUED SPECIMENS
            </span>
            <span className="font-headline text-[24px] leading-[30px] font-semibold text-primary tabular-nums">
              {SPECIMENS.length} Dossiers
            </span>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-5 flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] text-on-surface-variant uppercase">
              RESEARCH DISPATCHES
            </span>
            <span className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface tabular-nums">
              {MONOGRAPHS.length} Monographs
            </span>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-5 flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] text-on-surface-variant uppercase">
              PRIMARY REFERENCE
            </span>
            <span className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface tabular-nums">
              1.52 AU
            </span>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-5 flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] text-on-surface-variant uppercase">
              PARTNERSHIP DESK SLA
            </span>
            <span className="font-headline text-[24px] leading-[30px] font-semibold text-secondary tabular-nums">
              2 Business Days
            </span>
          </div>
        </div>
      </section>

      {/* Specimen Catalogue Grid */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-outline-variant">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-secondary uppercase">
              COSMIC SPECIMEN DIRECTORY
            </span>
            <h2 className="font-headline text-[28px] lg:text-[34px] leading-[40px] tracking-[-0.015em] font-bold text-on-surface">
              Planetary, Astrophysical &amp; Mission Dossiers
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by target or mission..."
                aria-label="Filter specimens"
                className="w-full sm:w-64 pl-9 pr-3 py-2 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-[6px] font-body text-[14px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter specimens by category"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-[6px] border font-label text-[13px] leading-[18px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:text-on-surface hover:border-outline'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredSpecimens.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-10 text-center flex flex-col items-center gap-3">
            <p className="font-headline text-[18px] font-semibold text-on-surface">
              No specimen dossiers match “{searchQuery}”
            </p>
            <p className="font-body text-[14px] text-on-surface-variant">
              Clear your search filter or select All Specimens to view the full observatory archive.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All Specimens');
              }}
              className="mt-2 px-4 py-2 bg-primary text-on-primary rounded-[6px] font-label text-[13px] font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredSpecimens.map((specimen) => (
              <article
                key={specimen.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-[12px] overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-primary/70"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectSpecimen(specimen.id)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ResilientImage
                      src={specimen.image}
                      alt={specimen.imageAlt}
                      fallbackTitle={specimen.title}
                      className="w-full h-48 object-cover border-b border-outline-variant"
                    />
                  </button>
                  <div className="p-6 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 font-mono text-[12px] leading-[16px] tracking-[0.06em] uppercase">
                      <span className="text-primary tabular-nums truncate">{specimen.code}</span>
                      <span className="text-on-surface-variant shrink-0">
                        {specimen.keyMetricValue}
                      </span>
                    </div>
                    <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                      {specimen.title}
                    </h3>
                    <p className="font-body text-[14px] leading-[21px] text-on-surface-variant text-pretty">
                      {specimen.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-outline-variant/50 mt-auto">
                  <span className="font-mono text-[12px] text-on-surface-variant">
                    {specimen.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSpecimen(specimen.id)}
                    className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <span>Inspect Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Editorial Research & Media Gateway */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-mono text-[12px] tracking-[0.06em] text-secondary uppercase">
            FEATURED MONOGRAPHS
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface">
            Peer-Reviewed Research Dispatches
          </h2>

          <div className="flex flex-col gap-4">
            {MONOGRAPHS.map((mono, idx) => (
              <button
                key={mono.id}
                type="button"
                onClick={() => onSelectMonograph(idx)}
                className="text-left bg-surface-container-lowest border border-outline-variant rounded-[12px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[12px] tracking-[0.06em] text-primary uppercase tabular-nums">
                    {mono.indexLabel} · {mono.readTime}
                  </span>
                  <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                    {mono.shortTitle}
                  </h3>
                  <p className="font-body text-[14px] text-on-surface-variant">
                    {mono.shortTeaser}
                  </p>
                </div>
                <span className="font-label text-[13px] font-semibold text-primary whitespace-nowrap shrink-0">
                  Read Dispatch →
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-[12px] p-8 flex flex-col gap-5">
          <span className="font-mono text-[12px] tracking-[0.06em] text-primary uppercase">
            MULTIMEDIA &amp; CURATORIAL DESK
          </span>
          <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface text-balance">
            Screen Documentaries or Partner With Our Archive
          </h3>
          <p className="font-body text-[14px] leading-[21px] text-on-surface-variant text-pretty">
            Stream 4K observatory films, listen to mission scientist interviews, challenge your cosmic intuition in our quiz lab, or connect directly with our educational and research partnership desk.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('media')}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-surface-container-lowest text-on-surface rounded-[6px] border border-outline font-label text-[13px] font-semibold whitespace-nowrap hover:bg-surface-container transition-colors cursor-pointer"
            >
              Watch &amp; Listen
            </button>
            <button
              type="button"
              onClick={() => onNavigate('enquiry')}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] font-semibold whitespace-nowrap hover:bg-primary-container transition-colors cursor-pointer"
            >
              Open Enquiry Hub →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
