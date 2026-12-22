import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';
import { ENQUIRY_TRACKS } from '../data/spaceData';
import { EnquiryTrack, LoggedEnquiry } from '../types/space';

interface EnquiryViewProps {
  initialTrack: EnquiryTrack;
  initialBrief?: string;
}

const STORAGE_KEY = 'beyond_earth_enquiries_v1';

export function EnquiryView({ initialTrack, initialBrief = '' }: EnquiryViewProps) {
  const [selectedTrack, setSelectedTrack] = useState<EnquiryTrack>(initialTrack);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState(initialBrief);
  const [submittedTicket, setSubmittedTicket] = useState<LoggedEnquiry | null>(null);
  const [history, setHistory] = useState<LoggedEnquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as LoggedEnquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setSelectedTrack(initialTrack);
  }, [initialTrack]);

  useEffect(() => {
    if (initialBrief) {
      setBrief(initialBrief);
    }
  }, [initialBrief]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ticket: LoggedEnquiry = {
      id: `BE-${Math.floor(1000 + Math.random() * 9000)}`,
      track: selectedTrack,
      name: name.trim(),
      organization: organization.trim(),
      email: email.trim(),
      brief: brief.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const nextHistory = [ticket, ...history].slice(0, 8);
    setHistory(nextHistory);
    setSubmittedTicket(ticket);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage quota issues
    }
    setName('');
    setOrganization('');
    setEmail('');
    setBrief('');
  };

  const handleClearHistory = () => {
    setHistory([]);
    setSubmittedTicket(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div>
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 5 Columns: Direct Conversion Desk */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
              DIRECT CONVERSION DESK
            </span>
            <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
              Partner &amp; Enquiry Hub
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-on-surface-variant text-pretty">
              Instead of checkout or paywalls, every discovery journey on BEYOND EARTH leads here—connecting educators, researchers, broadcasters, and sponsors directly with our team.
            </p>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-6 flex flex-col gap-1.5">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-secondary uppercase">
              RESPONSE SLA
            </span>
            <p className="font-body text-[15px] leading-[22px] text-on-surface text-pretty">
              Academic, institutional, and media partnership desks respond within 2 business days.
            </p>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-6 flex flex-col gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
              ACTIVE TRACKS
            </span>
            <ul className="flex flex-col gap-1.5 font-body text-[13px] leading-[19px] text-on-surface-variant">
              <li>• Educational Partnerships &amp; Curriculum Kits</li>
              <li>• Research Collaborations &amp; Telemetry Datasets</li>
              <li>• Media, Documentary &amp; Podcast Syndication</li>
              <li>• Advertising, Sponsorships &amp; Events</li>
            </ul>
          </div>
        </div>

        {/* Right 7 Columns: Enquiry Form */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <form
            id="enquiry-form"
            onSubmit={handleSubmit}
            className="bg-surface-container-lowest border border-outline rounded-[12px] p-6 sm:p-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-on-surface">
                Select enquiry track
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ENQUIRY_TRACKS.map((track) => {
                  const active = selectedTrack === track.value;
                  return (
                    <button
                      key={track.value}
                      type="button"
                      onClick={() => setSelectedTrack(track.value)}
                      className={`text-left px-4 py-2.5 border rounded-[6px] font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-outline'
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-on-surface">
                  Your name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Elena Vance"
                  className="w-full px-4 py-2.5 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline rounded-[6px] font-body text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-on-surface">
                  Institution or organization
                </span>
                <input
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Royal Observatory Greenwich"
                  className="w-full px-4 py-2.5 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline rounded-[6px] font-body text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-on-surface">
                Work email
              </span>
              <input
                type="email"
                required
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="curatorial@observatory.org"
                className="w-full px-4 py-2.5 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline rounded-[6px] font-body text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-on-surface">
                Project or enquiry brief
              </span>
              <textarea
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share your curriculum scope, research dataset request, screening date, or sponsorship goals..."
                className="w-full px-4 py-2.5 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline rounded-[6px] font-body text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-secondary uppercase">
                ROUTING TO: {selectedTrack.toUpperCase()}
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold whitespace-nowrap hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Send Partnership Enquiry
              </button>
            </div>

            {submittedTicket && (
              <div
                role="status"
                className="bg-secondary-container text-on-secondary-container border border-secondary rounded-[6px] p-4 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[12px] uppercase tabular-nums">
                    DISPATCH LOGGED · {submittedTicket.id}
                  </span>
                  <span className="font-body text-[14px]">
                    Enquiry routed to {submittedTicket.track}. Our curatorial desk will follow up within 2 business days.
                  </span>
                </div>
              </div>
            )}
          </form>

          {/* Local Logged Enquiries List */}
          {history.length > 0 && (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[12px] tracking-[0.06em] text-primary uppercase">
                  RECENT SUBMITTED ENQUIRIES ({history.length})
                </span>
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-on-surface-variant hover:text-error uppercase cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear Log</span>
                </button>
              </div>
              <div className="flex flex-col gap-3">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="bg-surface-container-low border border-outline-variant rounded-[6px] p-4 flex flex-col gap-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tabular-nums">
                      <span className="text-primary">
                        {item.id} · {item.track}
                      </span>
                      <span className="text-on-surface-variant">{item.submittedAt}</span>
                    </div>
                    <p className="font-headline text-[14px] font-semibold text-on-surface">
                      {item.name} — {item.organization}
                    </p>
                    <p className="font-body text-[13px] text-on-surface-variant">{item.brief}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
