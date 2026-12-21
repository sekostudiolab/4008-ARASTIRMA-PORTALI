export type ProposalSource = 'gemini-neon' | 'chatgpt-astra';

export interface ChatGptRubricScores {
  originality: number;      // /25
  callFit: number;          // /25
  feasibility: number;      // /20
  measurability: number;    // /15
  impact: number;           // /15
}

export interface TwoGroupAlternativeRow {
  feature: string;
  period1: string;
  period2: string;
}

export interface AiProposal {
  id: string;
  source: ProposalSource;
  sourceLabel: string;
  order: number;
  shortTitle: string;
  fullTitle: string;
  themeSubtitle: string;
  callArea: string | null;
  disabilityGroup: string;
  disabilityKeys: string[];
  ageRange: string;
  periods: number;
  daysPerPeriod: number;
  totalDays: number;
  participantsPerPeriod: number | null;
  participantsMin: number;
  participantsMax: number;
  participantsLabel: string;
  devicesCount: number | null;
  devicesLabel: string;
  plusOneBonus: boolean | null;
  plusOneBonusNote: string;
  callObjectives: string[];
  inventoryGapLabel: string;
  setupEaseLabel: string | null;
  setupEaseLevel: number | null; // 1-5 derived ONLY from Gemini's stated order (Orta=2, Yüksek=3, Çok Yüksek=4, En Yüksek=5)
  keyExperts: string | null;
  similarityTo126B232: string | null;
  coreIdea: string;
  sampleTask: string | null;
  fiveDayPlan: string[];
  methodsAndTools: string;
  accessibilityAndTeam: string;
  outputsAndMeasurement: string;
  electronicOutput: string | null;
  originalityDiff: string;
  citedProjectCodes: string[];
  riskNote: string;
  rubricScores: ChatGptRubricScores | null;
  totalScore: number | null;
  rankInSource: number | null;
  twoGroupAlternative?: {
    note: string;
    rows: TwoGroupAlternativeRow[];
    footerNote: string;
  };
}

export interface GapRontgenRow {
  category: string;
  status: string;
  strategy2026: string;
  originalityRisk: string;
  level: 'saturated' | 'caution' | 'white-space' | 'high-opportunity';
}

export interface OpportunityRow {
  visibility: string;
  theme: string;
  decision: string;
}

export interface TopPriorityRow {
  priority: string;
  candidateId: string;
  evidenceNeeded: string;
}

export interface RiskOrCheckItem {
  title: string;
  detail: string;
}

export interface HeadToHeadPreset {
  id: string;
  label: string;
  description: string;
  proposalIds: string[];
}

export interface AiProposalsDataset {
  meta: {
    title: string;
    date: string;
    targetCall: string;
    deadlineNote: string;
    locationContext: string;
    sourceFiles: {
      geminiNeon: {
        fileName: string;
        title: string;
        date: string;
        count: number;
        note: string;
      };
      chatgptAstra: {
        fileName: string;
        title: string;
        date: string;
        status: string;
        count: number;
        note: string;
      };
    };
  };
  proposals: AiProposal[];
  geminiGapRontgen: GapRontgenRow[];
  geminiStructuralFindings: RiskOrCheckItem[];
  geminiRiskSummary: RiskOrCheckItem[];
  chatgptCallAiTrend: {
    year: number;
    total: number;
    aiCount: number;
    sharePercent: number;
  }[];
  chatgptOpportunities: OpportunityRow[];
  chatgptTopPriorities: TopPriorityRow[];
  chatgptPreDecisionChecks: RiskOrCheckItem[];
  chatgptDesignDecisions: RiskOrCheckItem[];
  chatgptScopeNotes: string[];
  headToHeadPresets: HeadToHeadPreset[];
}

export interface ProposalUserScore {
  originality: number;     // 1-5
  feasibility: number;     // 1-5
  accessAndTeam: number;   // 1-5
  impact: number;          // 1-5
}
