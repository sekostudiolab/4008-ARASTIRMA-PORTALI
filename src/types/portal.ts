import type { ProposalUserScore } from '@/types/proposals';

export interface ProjectUrl {
  label: string;
  url: string;
  type: string;
}

export interface Project {
  id: string;
  call_period: string;
  call_year: number;
  project_code: string | null;
  title: string;
  lead_and_institution: string;
  institution_type: string;
  city: string;
  region: string;
  call_area: string;
  themes: string[];
  is_ai_focused: boolean;
  ai_role: string | null;
  disability_groups: string[];
  group_structure: string;
  stakeholders: string[];
  only_special_needs_bonus_potential: boolean;
  family_model: string;
  implementation_methods: string[];
  summary_and_outputs: string;
  is_recurring_series: boolean;
  series_name: string | null;
  has_academic_publication: boolean;
  publication_note: string | null;
  similarity_to_my_project: string;
  similarity_reasons: string[];
  urls: ProjectUrl[];
}

export interface ArchiveAccessUrl {
  label: string;
  url: string;
}

export interface CallStatistic {
  call: string;
  year: number;
  applications: number | null;
  supported: number | null;
  verified: number;
  acceptance_rate: number | null;
  budget_limit_tl: number;
  max_duration_months: number;
  notes: string;
}

export interface CallObjective {
  code: string;
  text: string;
}

export interface StrategicGap {
  area: string;
  share_percent: number;
  opportunity_level: string;
  detail: string;
}

export interface PbsWordLimit {
  section: string;
  limit: number;
  target: string;
}

export interface Rules2026 {
  application_window: string;
  activity_window: string;
  max_duration_months: number;
  min_event_days_per_period: number;
  max_residential_days: string;
  budget_limit_tl: number;
  machinery_limit_tl: number;
  machinery_limit_percent: number;
  print_promotion_limit_tl: number;
  print_promotion_limit_percent: number;
  misc_stationery_limit_tl: number;
  online_activity_max_percent: number;
  pti_lead_single_period_tl: number;
  pti_lead_multi_period_tl: number;
  meal_limit_daily_tl: number;
  accommodation_limit_daily_tl: number;
  max_experts: number;
  expert_min_contribution_percent: number;
  role_quota_max_points: number;
  mandatory_health_staff: boolean;
  plus_one_bonus_rule: string;
  critical_2026_warning: string;
  pbs_word_limits: PbsWordLimit[];
}

export interface RedAlarm {
  id: string;
  title: string;
  risk: string;
  guardrail: string;
}

export interface AiToolSuitabilityRow {
  group: string;
  recommended_tools: string[];
  avoid_or_caution: string[];
}

export interface ExtraAiReference {
  code: string;
  title: string;
  note: string;
}

export interface UserBenchmarkProfile {
  previous_project_code: string;
  previous_title: string;
  target_groups_focus: string[];
  key_differentiator_goal: string;
  previously_cited_extra_ai_projects: ExtraAiReference[];
}

export interface ProgramMeta {
  program_title: string;
  dataset_coverage: {
    total_supported_projects_2022_2025: number;
    verified_projects_in_portal: number;
    coverage_percent: number;
    unindexed_archive_projects: number;
    last_synced_at?: string;
    unique_cities_covered?: number;
    ai_focused_verified_count?: number;
    recurring_series_count?: number;
    deduplication_note?: string;
    archive_access_urls: ArchiveAccessUrl[];
  };
  call_statistics: CallStatistic[];
  official_call_areas: string[];
  official_call_objectives: CallObjective[];
  strategic_gaps: StrategicGap[];
  rules_2026: Rules2026;
  six_red_alarms: RedAlarm[];
  ai_tool_suitability_matrix: AiToolSuitabilityRow[];
  user_benchmark_profile: UserBenchmarkProfile;
}

export type PortalTabId =
  | 'explorer'
  | 'ai-lab'
  | 'analytics'
  | 'series-pubs'
  | 'comparison'
  | 'compliance'
  | 'ai-proposals';

export type FontScale = 'normal' | 'large' | 'xlarge';

export interface ExplorerFilters {
  search: string;
  onlyAi: boolean;
  aiRole: string;
  onlyHighSimilarity: boolean;
  onlyPublications: boolean;
  onlySeries: boolean;
  onlyBonusPotential: boolean;
  callPeriods: string[];
  themes: string[];
  callAreas: string[];
  disabilityGroups: string[];
  methods: string[];
  groupStructures: string[];
  familyModels: string[];
  institutionTypes: string[];
  regions: string[];
  city: string;
  multiMode: 'or' | 'and';
}

export interface ComparisonNote {
  inspiredBy: string;
  uniqueDiff: string;
}

export interface PortalPersistedState {
  basketIds: string[];
  comparisonNotes: Record<string, ComparisonNote>;
  aiNotes: Record<string, string>;
  checkedAlarms: string[];
  selectedObjectives: string[];
  proposalCompareIds: string[];
  proposalNotes: Record<string, string>;
  proposalUserScores: Record<string, ProposalUserScore>;
  highContrast: boolean;
  fontScale: FontScale;
}
