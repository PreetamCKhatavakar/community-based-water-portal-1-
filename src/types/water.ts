export type NavSection = 'overview' | 'reports' | 'observations' | 'awareness';

export type IssueCategory =
  | 'Discoloration'
  | 'Odor or Taste'
  | 'Low Pressure'
  | 'Pipe Leak'
  | 'Sediment'
  | 'Suspected Contamination';

export type IssueSeverity = 'Low' | 'Moderate' | 'Urgent';

export type IssueStatus = 'Open' | 'Under Review' | 'Resolved';

export type WaterSource =
  | 'Municipal Tap'
  | 'Public Standpipe'
  | 'Community Tank'
  | 'Private Well'
  | 'School / Clinic Tap';

export type ClarityLevel = 'Clear' | 'Slightly Cloudy' | 'Turbid / Murky';

export type OdorLevel = 'None' | 'Slight Chlorine' | 'Earthy / Musty' | 'Metallic / Chemical' | 'Rotten Egg';

export type GuidelineLevel = 'Safe Range' | 'Watch Closely' | 'Action Needed';

export interface WaterReport {
  id: string;
  referenceCode: string;
  title: string;
  category: IssueCategory;
  severity: IssueSeverity;
  status: IssueStatus;
  source: WaterSource;
  ward: string;
  location: string;
  description: string;
  reporterName: string;
  isAnonymous: boolean;
  reportedAt: string; // ISO string
  confirmations: number;
  isUserCreated?: boolean;
}

export interface WaterObservation {
  id: string;
  referenceCode: string;
  ward: string;
  location: string;
  source: WaterSource;
  ph: number;
  chlorine: number; // mg/L
  temperature: number; // °C
  clarity: ClarityLevel;
  odor: OdorLevel;
  notes: string;
  observerName: string;
  observedAt: string; // ISO string
  assessment: GuidelineLevel;
  isUserCreated?: boolean;
}

export interface GuideSection {
  heading: string;
  body: string;
  steps?: string[];
}

export interface AwarenessGuide {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  imageUrl?: string;
  imageAlt?: string;
  sections: GuideSection[];
  callUtilityWhen: string;
  sourceNote: string;
}

export interface ChecklistItem {
  id: string;
  category: string;
  label: string;
  detail: string;
}
