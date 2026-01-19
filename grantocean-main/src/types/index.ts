// Startup Profile
export type Stage = 'idea' | 'mvp' | 'early-revenue';
export type FounderBackground = 'student' | 'professional' | 'researcher';
export type RevenueRange = '0' | '0-10L' | '10-25L' | '25-50L';

export interface StartupProfile {
  id: string;
  name: string;
  sectors: string[];
  stage: Stage;
  revenueRange: RevenueRange;
  isIncorporated: boolean;
  founderBackground: FounderBackground;
  state: string;
  city: string;
  teamSize: number;
  ideaDescription?: string; // Detailed description for AI matching
  demoLink?: string;
  githubLink?: string;
  pitchDeckLink?: string;
  createdAt: string;
  updatedAt: string;
}

// Opportunity Types
export type OpportunityType = 'grant' | 'hackathon' | 'fellowship';
export type EffortLevel = 'low' | 'medium' | 'high';
export type EligibilityStatus = 'eligible' | 'disqualified' | 'edge-case';

export interface OpportunityConstraints {
  sectors?: string[];
  stages?: Stage[];
  maxRevenue?: RevenueRange;
  requiresIncorporation?: boolean;
  founderBackgrounds?: FounderBackground[];
  states?: string[];
  minTeamSize?: number;
  maxTeamSize?: number;
}

export interface Opportunity {
  id: string;
  name: string;
  type: OpportunityType;
  organizer: string;
  description: string;
  constraints: OpportunityConstraints;
  deadline: string;
  fundingAmount: string;
  benefits: string[];
  effortLevel: EffortLevel;
  credibilityScore: number; // 1-10
  sourceUrl: string;
  lastVerifiedAt: string;
  isActive: boolean;
  applicationChecklist?: string[];
  commonQuestions?: string[];
  estimatedHours?: number;
  aiSummary?: string; // AI generated brief
  matchBreakdown?: string[]; // Personalized reasons why it matches
}

export interface EligibilityResult {
  status: EligibilityStatus;
  opportunity: Opportunity;
  matchScore: number;
  reasons: string[];
  disqualificationReason?: string;
}

export interface OpportunityAction {
  opportunityId: string;
  action: 'applied' | 'ignored' | 'rejected' | 'shortlisted' | 'won' | 'payout-received';
  timestamp: string;
  notes?: string;
  payoutAmount?: number;
}

// Sectors
export const SECTORS = [
  'Fintech',
  'Healthtech',
  'Edtech',
  'Agritech',
  'Cleantech',
  'SaaS',
  'Consumer',
  'D2C',
  'AI/ML',
  'Hardware',
  'Deeptech',
  'Social Impact',
  'Mobility',
  'Gaming',
  'Other'
] as const;

// Indian States
export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Chandigarh'
] as const;
