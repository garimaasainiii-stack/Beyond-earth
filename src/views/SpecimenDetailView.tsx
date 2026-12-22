import { ArrowLeft } from 'lucide-react';
import { SPECIMENS } from '../data/spaceData';
import { EnquiryTrack } from '../types/space';
import { ResilientImage } from '../components/ResilientImage';

interface SpecimenDetailViewProps {
  specimenId: string;
  onBackToCatalogue: () => void;
  onSelectSpecimen: (specimenId: string) => void;
  onOpenMonograph: (monographIndex: number) => void;
  onOpenEnquiry: (track: EnquiryTrack, contextBrief?: string) => void;
}

export function SpecimenDetailView({
  specimenId,
  onBackToCatalogue,
  onSelectSpecimen,
  onOpenMonograph,
  onOpenEnquiry,
}: SpecimenDetailViewProps) {
  const specimen = SPECIMENS.find((s) => s.id === specimenId) || SPECIMENS[0];

  return (
    <div>
      {/* Contextual Breadcrumb & Specimen Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-6 pb-8 border-b border-outline-variant">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={onBackToCatalogue}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant hover:text-primary uppercase cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Catalogue</span>
            </button>
            <span className="font-mono text-[12px] text-on-surface-variant">/</span>
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase tabular-nums">
              {specimen.code}
            </span>
          </div>

          {/* Quick Dossier Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {SPECIMENS.map((item) => {
              const active = item.id === specimen.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSpecimen(item.id)}
                  className={`px-2.5 py-1 rounded-[6px] font-mono text-[11px] uppercase whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-surface-container text-primary border-primary'
                      : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-outline hover:text-on-surface'
                  }`}
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-secondary uppercase">
              {specimen.classification}
            </span>
            <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
              {specimen.title}
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-on-surface-variant text-pretty">
              {specimen.summary}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry('Educational Partnerships', specimen.enquiryPromptContext)
                }
                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold whitespace-nowrap hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Enquire on Dataset &amp; Curriculum
              </button>
              <button
                type="button"
                onClick={() => onOpenMonograph(specimen.relatedMonographIndex)}
                className="inline-flex items-center justify-center px-4 py-2.5 bg-surface-container-lowest text-on-surface rounded-[6px] border border-outline font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold whitespace-nowrap hover:bg-surface-container transition-colors duration-150 cursor-pointer"
              >
                {specimen.monographButtonLabel}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-[12px] overflow-hidden">
            <ResilientImage
              src={specimen.image}
              alt={specimen.imageAlt}
              fallbackTitle={specimen.title}
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Telemetry Readout */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-outline-variant">
        <div className="flex flex-col gap-1 mb-6">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
            VERIFIED TELEMETRY
          </span>
          <h2 className="font-headline text-[28px] lg:text-[34px] leading-[40px] tracking-[-0.015em] font-bold text-on-surface">
            Planetary &amp; Atmospheric Parameters
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specimen.telemetry.map((param) => {
            const valueColor =
              param.accent === 'primary'
                ? 'text-primary'
                : param.accent === 'secondary'
                  ? 'text-secondary'
                  : 'text-on-surface';

            return (
              <div
                key={param.label}
                className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-6 flex flex-col gap-1.5"
              >
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase">
                  {param.label}
                </span>
                <span
                  className={`font-headline text-[24px] leading-[30px] tracking-[-0.01em] font-semibold tabular-nums ${valueColor}`}
                >
                  {param.value}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Logs & Curatorial Enquiry */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-secondary uppercase">
            MISSION LOGS
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.01em] font-semibold text-on-surface">
            Active Exploration Milestones
          </h2>

          {specimen.missionLogs.map((log) => (
            <div
              key={log.title}
              className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-6 flex flex-col gap-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                  {log.title}
                </span>
                <span
                  className={`font-mono text-[12px] leading-[16px] tracking-[0.06em] uppercase tabular-nums ${
                    log.accent === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {log.statusTag}
                </span>
              </div>
              <p className="font-body text-[14px] leading-[21px] text-on-surface-variant text-pretty">
                {log.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-[12px] p-8 flex flex-col gap-4">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
            CURATORIAL ENQUIRY
          </span>
          <h3 className="font-headline text-[24px] leading-[30px] tracking-[-0.01em] font-semibold text-on-surface text-balance">
            {specimen.enquiryHeading}
          </h3>
          <p className="font-body text-[14px] leading-[21px] text-on-surface-variant text-pretty">
            Connect directly with our curatorial desk for classroom packs, 3D terrain references, or speaker webinars.
          </p>
          <button
            type="button"
            onClick={() =>
              onOpenEnquiry('Research Collaborations', specimen.enquiryPromptContext)
            }
            className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold whitespace-nowrap hover:bg-primary-container transition-colors duration-150 cursor-pointer"
          >
            Go to Partner &amp; Enquiry Hub →
          </button>
        </div>
      </section>
    </div>
  );
}
