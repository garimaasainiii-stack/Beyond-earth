import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { MONOGRAPHS } from '../data/spaceData';
import { EnquiryTrack } from '../types/space';
import { ResilientImage } from '../components/ResilientImage';

interface ResearchViewProps {
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onInspectSpecimen: (specimenId: string) => void;
  onOpenEnquiry: (track: EnquiryTrack, contextBrief?: string) => void;
}

export function ResearchView({
  selectedIndex,
  onSelectIndex,
  onInspectSpecimen,
  onOpenEnquiry,
}: ResearchViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeMonograph = MONOGRAPHS[selectedIndex] || MONOGRAPHS[0];

  const handleCopyCitation = async () => {
    const text = `${activeMonograph.citationText} DOI: ${activeMonograph.doi}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still confirm visual state
    }
    setCopiedId(activeMonograph.id);
    window.setTimeout(() => setCopiedId(null), 2200);
  };

  const getIndexAccentClass = (accent: 'primary' | 'secondary' | 'tertiary') => {
    if (accent === 'secondary') return 'text-secondary';
    if (accent === 'tertiary') return 'text-tertiary';
    return 'text-primary';
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-6 border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-secondary uppercase tabular-nums">
              ORIGINAL EDITORIAL MONOGRAPHS · PEER-REVIEWED
            </span>
            <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
              Research &amp; Space Dispatches
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-on-surface-variant max-w-prose text-pretty">
              Three flagship long-form research articles exploring black hole physics, extraterrestrial life, and the future of Mars exploration—paired with citation kits and curriculum licensing.
            </p>
          </div>

          <div className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-[12px] p-5 flex flex-col gap-1.5">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
              ACADEMIC ACCESS
            </span>
            <p className="font-body text-[13px] leading-[19px] text-on-surface-variant text-pretty">
              Universities and science centers can request full datasets and speaker briefings.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry(
                  'Research Collaborations',
                  'Requesting academic access to observatory telemetry datasets and speaker briefings.'
                )
              }
              className="text-left font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-primary hover:underline mt-1 cursor-pointer"
            >
              Open Research Desk →
            </button>
          </div>
        </div>
      </section>

      {/* Monograph Selector & Long-Form Reader */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Rail: 3 Flagship Monographs */}
        <aside className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-24">
          {MONOGRAPHS.map((mono, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={mono.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-current={isSelected ? 'true' : undefined}
                className={`text-left rounded-[12px] p-6 flex flex-col gap-1.5 border transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-surface-container-low border-primary'
                    : 'bg-surface-container-lowest border-outline-variant hover:border-outline'
                }`}
              >
                <span
                  className={`font-mono text-[12px] leading-[16px] tracking-[0.06em] uppercase tabular-nums ${getIndexAccentClass(
                    mono.accentColor
                  )}`}
                >
                  {mono.indexLabel} · {mono.readTime}
                </span>
                <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                  {mono.shortTitle}
                </span>
                <span className="font-body text-[13px] leading-[19px] text-on-surface-variant">
                  {mono.shortTeaser}
                </span>
              </button>
            );
          })}

          <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-6 flex flex-col gap-3">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase">
              BRIEFING &amp; CITATION
            </span>
            <p className="font-body text-[13px] leading-[19px] text-on-surface-variant text-pretty">
              Need high-resolution figures or classroom PDF packs for your department?
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry(
                  'Educational Partnerships',
                  `Requesting classroom PDF pack and high-resolution figures for "${activeMonograph.title}".`
                )
              }
              className="inline-flex items-center justify-center px-4 py-2 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold hover:bg-primary-container transition-colors duration-150 cursor-pointer"
            >
              Request Research Kit
            </button>
          </div>
        </aside>

        {/* Right Column: Active Article Reader */}
        <article className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-[12px] overflow-hidden">
          <ResilientImage
            src={activeMonograph.image}
            alt={activeMonograph.imageAlt}
            fallbackTitle={activeMonograph.title}
            className="w-full h-80 object-cover border-b border-outline-variant"
          />

          <div className="p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
                {activeMonograph.kicker}
              </span>
              <time
                dateTime={
                  activeMonograph.id === 'black-holes'
                    ? '2026-12-01'
                    : activeMonograph.id === 'extraterrestrial-life'
                      ? '2026-11-01'
                      : '2026-10-01'
                }
                className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase tabular-nums"
              >
                {activeMonograph.publishedDate}
              </time>
            </div>

            <h2 className="font-headline text-[26px] sm:text-[34px] leading-[1.18] tracking-[-0.015em] font-bold text-on-surface text-balance">
              {activeMonograph.title}
            </h2>

            <p className="font-body text-[17px] leading-[26px] text-on-surface text-pretty">
              {activeMonograph.lead}
            </p>

            {/* Key Telemetry Strip */}
            <div className="bg-surface-container-low border border-outline-variant rounded-[6px] p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase">
                  PRIMARY TARGET
                </span>
                <span className="font-mono text-[13px] leading-[18px] tracking-[0.02em] text-primary tabular-nums">
                  {activeMonograph.primaryTarget}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase">
                  KEY INSTRUMENT
                </span>
                <span className="font-mono text-[13px] leading-[18px] tracking-[0.02em] text-on-surface">
                  {activeMonograph.keyInstrument}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase">
                  REFERENCE SCALE
                </span>
                <span className="font-mono text-[13px] leading-[18px] tracking-[0.02em] text-on-surface tabular-nums">
                  {activeMonograph.referenceScale}
                </span>
              </div>
            </div>

            {/* Body Paragraphs */}
            <div className="flex flex-col gap-4 font-body text-[15px] leading-[24px] text-on-surface-variant">
              {activeMonograph.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Citation Block */}
            <div className="bg-surface-container-low border border-outline-variant rounded-[6px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] tracking-[0.06em] text-secondary uppercase">
                  CITATION &amp; DOI · {activeMonograph.doi}
                </span>
                <p className="font-body text-[13px] text-on-surface-variant">
                  {activeMonograph.citationText}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-outline-variant bg-surface-container-lowest font-mono text-[12px] text-on-surface hover:border-primary whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {copiedId === activeMonograph.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span className="text-primary">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Citation</span>
                  </>
                )}
              </button>
            </div>

            {/* Footer Action Row */}
            <div className="pt-4 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onInspectSpecimen(activeMonograph.relatedSpecimenId)}
                className="text-left font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-secondary hover:underline cursor-pointer"
              >
                Inspect Related Specimen Dossier →
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry(
                    'Research Collaborations',
                    `Academic licensing enquiry for "${activeMonograph.title}" (${activeMonograph.doi}).`
                  )
                }
                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold whitespace-nowrap hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Enquire on Academic Licensing
              </button>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
