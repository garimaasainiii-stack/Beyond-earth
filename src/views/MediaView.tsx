import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, PlayCircle, Volume2, X } from 'lucide-react';
import { DOCUMENTARIES, PODCASTS, QUIZ_QUESTIONS } from '../data/spaceData';
import { DocumentaryItem, EnquiryTrack } from '../types/space';
import { ResilientImage } from '../components/ResilientImage';

interface MediaViewProps {
  onOpenEnquiry: (track: EnquiryTrack, contextBrief?: string) => void;
}

export function MediaView({ onOpenEnquiry }: MediaViewProps) {
  const [activeDoc, setActiveDoc] = useState<DocumentaryItem | null>(null);

  // Podcast audio synthesizer preview state
  const [playingPodcastId, setPlayingPodcastId] = useState<string | null>(null);
  const [podcastProgress, setPodcastProgress] = useState<Record<string, number>>({
    'ep-42': 18,
    'ep-41': 12,
  });
  const [expandedTranscriptId, setExpandedTranscriptId] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [scoreMap, setScoreMap] = useState<Record<string, boolean>>({});

  const currentQuestion = QUIZ_QUESTIONS[quizIndex];
  const answeredCorrectCount = Object.values(scoreMap).filter(Boolean).length;

  const stopAudio = () => {
    if (oscRef.current) {
      try {
        oscRef.current.stop();
        oscRef.current.disconnect();
      } catch {
        // Ignore already stopped
      }
      oscRef.current = null;
    }
    if (gainRef.current) {
      try {
        gainRef.current.disconnect();
      } catch {
        // Ignore
      }
      gainRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (!playingPodcastId) return;
    const interval = window.setInterval(() => {
      setPodcastProgress((prev) => {
        const current = prev[playingPodcastId] || 0;
        const next = current >= 100 ? 0 : current + 1;
        return { ...prev, [playingPodcastId]: next };
      });
    }, 600);
    return () => window.clearInterval(interval);
  }, [playingPodcastId]);

  const togglePodcastPlayback = (epId: string, freqHz: number) => {
    if (playingPodcastId === epId) {
      stopAudio();
      setPlayingPodcastId(null);
      return;
    }

    stopAudio();
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current && AudioContextClass) {
        audioCtxRef.current = new AudioContextClass();
      }
      if (audioCtxRef.current) {
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume().catch(() => {});
        }
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqHz, audioCtxRef.current.currentTime);
        gain.gain.setValueAtTime(0.015, audioCtxRef.current.currentTime);
        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
      }
    } catch {
      // Proceed silently with timer progress if audio blocked
    }
    setPlayingPodcastId(epId);
  };

  const handleAnswerQuiz = (optIndex: number, isCorrect: boolean) => {
    setSelectedOptionIdx(optIndex);
    setScoreMap((prev) => ({ ...prev, [currentQuestion.id]: isCorrect }));
  };

  const goToQuestion = (nextIndex: number) => {
    setQuizIndex(nextIndex);
    setSelectedOptionIdx(null);
  };

  const getAccentClass = (accent: 'primary' | 'secondary' | 'tertiary') => {
    if (accent === 'secondary') return 'text-secondary';
    if (accent === 'tertiary') return 'text-tertiary';
    return 'text-primary';
  };

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-6 border-b border-outline-variant">
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
            DOCUMENTARIES · PODCASTS · QUIZZES · FUN FACTS
          </span>
          <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
            Watch, Listen &amp; Explore
          </h1>
          <p className="font-body text-[17px] leading-[26px] text-on-surface-variant text-pretty">
            Stream astronomical documentaries, listen to mission scientist interviews, and test your cosmic knowledge with interactive quizzes.
          </p>
        </div>
      </section>

      {/* Documentaries & Short Films */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-outline-variant">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-secondary uppercase">
              VIDEO ARCHIVE
            </span>
            <h2 className="font-headline text-[28px] lg:text-[34px] leading-[40px] tracking-[-0.015em] font-bold text-on-surface">
              Original Documentaries &amp; Briefings
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenEnquiry(
                'Media & Content Partnerships',
                'Institutional screening licensing enquiry for BEYOND EARTH original documentaries.'
              )
            }
            className="text-left font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
          >
            License for Screening →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {DOCUMENTARIES.map((doc) => (
            <article
              key={doc.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-[12px] overflow-hidden flex flex-col justify-between transition-colors hover:border-primary/60"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveDoc(doc)}
                  className="group relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ResilientImage
                    src={doc.image}
                    alt={doc.imageAlt}
                    fallbackTitle={doc.title}
                    className="w-full h-48 object-cover border-b border-outline-variant"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-surface/90 border border-outline-variant font-mono text-[11px] text-primary">
                    <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Preview Briefing</span>
                  </span>
                </button>
                <div className="p-6 flex flex-col gap-1.5">
                  <span
                    className={`font-mono text-[12px] leading-[16px] tracking-[0.06em] uppercase tabular-nums ${getAccentClass(
                      doc.accentColor
                    )}`}
                  >
                    {doc.formatLabel} · {doc.duration}
                  </span>
                  <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                    {doc.title}
                  </h3>
                  <p className="font-body text-[13px] leading-[19px] text-on-surface-variant text-pretty">
                    {doc.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry(
                      doc.enquiryTrack,
                      `Enquiry regarding "${doc.title}" (${doc.formatLabel}, ${doc.duration}).`
                    )
                  }
                  className="inline-flex items-center gap-1.5 font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-primary hover:underline cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{doc.actionLabel}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Podcasts & Interactive Quiz */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 6 cols: Podcasts & Interviews */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-secondary uppercase">
            PODCASTS &amp; INTERVIEWS
          </span>
          <h2 className="font-headline text-[28px] lg:text-[34px] leading-[40px] tracking-[-0.015em] font-bold text-on-surface">
            BEYOND EARTH Audio Feed
          </h2>

          {PODCASTS.map((ep) => {
            const isPlaying = playingPodcastId === ep.id;
            const progress = podcastProgress[ep.id] || 0;
            const showTranscript = expandedTranscriptId === ep.id;

            return (
              <div
                key={ep.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[12px] leading-[16px] tracking-[0.06em] uppercase tabular-nums ${
                      ep.accentColor === 'primary' ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    {ep.episodeNumber} · {ep.duration}
                  </span>
                  <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase">
                    {ep.topic}
                  </span>
                </div>

                <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                  {ep.title}
                </h3>
                <p className="font-body text-[13px] leading-[19px] text-on-surface-variant text-pretty">
                  {ep.description}
                </p>

                {/* Interactive Audio Scrubber & Harmonic Preview */}
                <div className="bg-surface-container-low border border-outline-variant rounded-[6px] p-3 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={isPlaying ? `Pause ${ep.title}` : `Play ${ep.title}`}
                    onClick={() => togglePodcastPlayback(ep.id, ep.frequencyHz)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-primary text-on-primary hover:bg-primary-container transition-colors shrink-0 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                  <div className="flex-1 flex flex-col gap-1">
                    <div className="flex items-center justify-between font-mono text-[11px] text-on-surface-variant tabular-nums">
                      <span className="truncate">{ep.guest}</span>
                      <span>{progress}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={progress}
                      aria-label={`Seek ${ep.title}`}
                      onChange={(e) =>
                        setPodcastProgress((prev) => ({
                          ...prev,
                          [ep.id]: Number(e.target.value),
                        }))
                      }
                      className="w-full h-1.5 accent-primary bg-surface-container rounded-lg cursor-pointer"
                    />
                  </div>
                  <Volume2 className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
                </div>

                {showTranscript && (
                  <p className="font-body text-[13px] leading-[20px] text-on-surface bg-surface-container-low border border-outline-variant rounded-[6px] p-3 italic">
                    {ep.transcriptExcerpt}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(
                        ep.enquiryTrack,
                        `Podcast enquiry for ${ep.episodeNumber}: "${ep.title}".`
                      )
                    }
                    className="font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-primary hover:underline cursor-pointer"
                  >
                    {ep.actionLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedTranscriptId((prev) => (prev === ep.id ? null : ep.id))
                    }
                    className="font-mono text-[11px] text-on-surface-variant hover:text-on-surface uppercase cursor-pointer"
                  >
                    {showTranscript ? 'Hide Excerpt' : 'Read Excerpt'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 6 cols: Interactive Quiz & Fun Fact */}
        <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-[12px] p-6 sm:p-8 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-primary uppercase">
              INTERACTIVE QUIZ LAB
            </span>
            <span className="font-mono text-[12px] text-on-surface-variant uppercase tabular-nums">
              QUESTION {quizIndex + 1}/{QUIZ_QUESTIONS.length} · SCORE {answeredCorrectCount}/
              {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.01em] font-semibold text-on-surface">
            Cosmic Knowledge Check
          </h2>

          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant text-pretty">
            {currentQuestion.question}
          </p>

          <div className="flex flex-col gap-2">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOptionIdx === idx;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleAnswerQuiz(idx, opt.isCorrect)}
                  className={`text-left px-4 py-2.5 border rounded-[6px] font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {selectedOptionIdx !== null && (
            <div
              role="status"
              className={`border rounded-[6px] p-4 font-body text-[13px] leading-[19px] text-on-surface ${
                currentQuestion.options[selectedOptionIdx].isCorrect
                  ? 'bg-surface-container-low border-primary'
                  : 'bg-surface-container-low border-secondary'
              }`}
            >
              {currentQuestion.options[selectedOptionIdx].isCorrect
                ? currentQuestion.correctFeedback
                : currentQuestion.incorrectFeedback}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={quizIndex === 0}
              onClick={() => goToQuestion(quizIndex - 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[6px] border border-outline-variant font-mono text-[12px] text-on-surface-variant hover:text-on-surface disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              disabled={quizIndex === QUIZ_QUESTIONS.length - 1}
              onClick={() => goToQuestion(quizIndex + 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[6px] border border-outline-variant font-mono text-[12px] text-on-surface-variant hover:text-on-surface disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next Question</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="pt-4 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.06em] text-on-surface-variant uppercase tabular-nums">
              {currentQuestion.funFact}
            </span>
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry(
                  'Educational Partnerships',
                  'Requesting the BEYOND EARTH Classroom Quiz Pack and educator answer key.'
                )
              }
              className="text-left font-label text-[13px] leading-[18px] tracking-[0.04em] font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              Get Classroom Quiz Pack →
            </button>
          </div>
        </div>
      </section>

      {/* Documentary Screening Preview Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
          className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-surface-container-lowest border border-outline rounded-[12px] max-w-2xl w-full overflow-hidden">
            <div className="relative">
              <ResilientImage
                src={activeDoc.image}
                alt={activeDoc.imageAlt}
                fallbackTitle={activeDoc.title}
                className="w-full h-56 object-cover border-b border-outline-variant"
              />
              <button
                type="button"
                aria-label="Close documentary preview"
                onClick={() => setActiveDoc(null)}
                className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-surface/90 border border-outline text-on-surface hover:border-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] tracking-[0.06em] text-primary uppercase tabular-nums">
                  {activeDoc.formatLabel} · {activeDoc.duration}
                </span>
                <h3
                  id="doc-modal-title"
                  className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface"
                >
                  {activeDoc.title}
                </h3>
                <p className="font-mono text-[12px] text-on-surface-variant">
                  {activeDoc.director}
                </p>
              </div>

              <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
                {activeDoc.synopsis}
              </p>

              <div className="bg-surface-container-low border border-outline-variant rounded-[6px] p-4 flex flex-col gap-2">
                <span className="font-mono text-[11px] tracking-[0.06em] text-secondary uppercase">
                  SCREENING CHAPTERS
                </span>
                {activeDoc.chapters.map((ch) => (
                  <div
                    key={ch.time}
                    className="flex items-center gap-3 font-mono text-[12px] text-on-surface tabular-nums"
                  >
                    <span className="text-primary">{ch.time}</span>
                    <span className="font-body text-[13px] text-on-surface-variant">
                      {ch.title}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  className="px-4 py-2 rounded-[6px] border border-outline-variant font-label text-[13px] font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const doc = activeDoc;
                    setActiveDoc(null);
                    onOpenEnquiry(
                      doc.enquiryTrack,
                      `Screening request for "${doc.title}" (${doc.duration}).`
                    );
                  }}
                  className="px-5 py-2 bg-primary text-on-primary rounded-[6px] border border-primary font-label text-[13px] font-semibold hover:bg-primary-container cursor-pointer"
                >
                  {activeDoc.actionLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
