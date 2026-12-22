export type AppRoute = 'catalogue' | 'specimen' | 'research' | 'media' | 'enquiry';

export type SpecimenCategory =
  | 'All Specimens'
  | 'Planetary Science'
  | 'Astrophysics'
  | 'Missions & Hardware';

export type EnquiryTrack =
  | 'Educational Partnerships'
  | 'Research Collaborations'
  | 'Media & Content Partnerships'
  | 'Advertising & Sponsorships'
  | 'Events & Webinars'
  | 'General Enquiries';

export interface TelemetryParameter {
  label: string;
  value: string;
  accent?: 'primary' | 'secondary' | 'default';
}

export interface MissionLog {
  title: string;
  statusTag: string;
  accent: 'primary' | 'secondary';
  summary: string;
}

export interface SpaceSpecimen {
  id: string;
  code: string;
  category: Exclude<SpecimenCategory, 'All Specimens'>;
  classification: string;
  title: string;
  shortTitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  telemetry: [TelemetryParameter, TelemetryParameter, TelemetryParameter, TelemetryParameter];
  missionLogs: MissionLog[];
  relatedMonographIndex: number;
  monographButtonLabel: string;
  enquiryHeading: string;
  enquiryPromptContext: string;
}

export interface Monograph {
  id: string;
  indexLabel: string;
  readTime: string;
  shortTitle: string;
  shortTeaser: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  image: string;
  imageAlt: string;
  kicker: string;
  publishedDate: string;
  title: string;
  lead: string;
  primaryTarget: string;
  keyInstrument: string;
  referenceScale: string;
  paragraphs: string[];
  relatedSpecimenId: string;
  citationText: string;
  doi: string;
}

export interface DocumentaryItem {
  id: string;
  formatLabel: string;
  duration: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  actionLabel: string;
  enquiryTrack: EnquiryTrack;
  synopsis: string;
  director: string;
  chapters: { time: string; title: string }[];
}

export interface PodcastEpisode {
  id: string;
  episodeNumber: string;
  duration: string;
  durationSeconds: number;
  topic: string;
  accentColor: 'primary' | 'secondary';
  title: string;
  description: string;
  guest: string;
  actionLabel: string;
  enquiryTrack: EnquiryTrack;
  frequencyHz: number;
  transcriptExcerpt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; isCorrect: boolean }[];
  correctFeedback: string;
  incorrectFeedback: string;
  funFact: string;
}

export interface LoggedEnquiry {
  id: string;
  track: EnquiryTrack;
  name: string;
  organization: string;
  email: string;
  brief: string;
  submittedAt: string;
}
