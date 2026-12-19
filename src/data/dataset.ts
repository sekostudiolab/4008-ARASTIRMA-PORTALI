import rawProjects from '@data/projects_complete.json';
import rawMeta from '@data/program_meta_2026.json';
import type { ExplorerFilters, ProgramMeta, Project } from '@/types/portal';
import { trCollator } from '@/utils/turkish';

export const PROJECTS: Project[] = rawProjects as Project[];
export const PROGRAM_META: ProgramMeta = rawMeta as ProgramMeta;

export const PROJECTS_BY_ID = new Map<string, Project>(
  PROJECTS.map((project) => [project.id, project]),
);

export const AI_PROJECTS: Project[] = PROJECTS.filter((p) => p.is_ai_focused);
export const PUBLICATION_PROJECTS: Project[] = PROJECTS.filter((p) => p.has_academic_publication);
export const SERIES_PROJECTS: Project[] = PROJECTS.filter((p) => p.is_recurring_series);
export const HIGH_SIMILARITY_PROJECTS: Project[] = PROJECTS.filter((p) =>
  p.similarity_to_my_project.startsWith('Yüksek'),
);
export const BONUS_POTENTIAL_PROJECTS: Project[] = PROJECTS.filter(
  (p) => p.only_special_needs_bonus_potential,
);

export function isNewlySyncedProject(project: Project): boolean {
  const parts = project.id.split('-');
  const num = Number.parseInt(parts[1] ?? '', 10);
  return Number.isFinite(num) && num > 215;
}

export const NEWLY_SYNCED_PROJECTS: Project[] = PROJECTS.filter(isNewlySyncedProject);

export const RECOMMENDED_BENCHMARK_CODES = [
  '124B251',
  '125B607',
  '126B333',
  '126B537',
  '126B582',
  '126B310',
  '126B096',
  '124B571',
] as const;

export const CALL_PERIODS: string[] = [...new Set(PROJECTS.map((p) => p.call_period))].sort(
  (a, b) => trCollator.compare(a, b),
);

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values.filter(Boolean))].sort((a, b) => trCollator.compare(a, b));
}

export const ALL_THEMES = uniqueSorted(PROJECTS.flatMap((p) => p.themes));
export const ALL_CALL_AREAS = uniqueSorted(PROJECTS.map((p) => p.call_area));
export const ALL_DISABILITY_GROUPS = uniqueSorted(PROJECTS.flatMap((p) => p.disability_groups));
export const ALL_METHODS = uniqueSorted(PROJECTS.flatMap((p) => p.implementation_methods));
export const ALL_GROUP_STRUCTURES = uniqueSorted(PROJECTS.map((p) => p.group_structure));
export const ALL_FAMILY_MODELS = uniqueSorted(PROJECTS.map((p) => p.family_model));
export const ALL_INSTITUTION_TYPES = uniqueSorted(PROJECTS.map((p) => p.institution_type));
export const ALL_REGIONS = uniqueSorted(PROJECTS.map((p) => p.region));
export const ALL_CITIES = uniqueSorted(PROJECTS.map((p) => p.city));
export const ALL_AI_ROLES = uniqueSorted(
  AI_PROJECTS.map((p) => p.ai_role).filter((r): r is string => Boolean(r)),
);

export const DEFAULT_FILTERS: ExplorerFilters = {
  search: '',
  onlyAi: false,
  aiRole: '',
  onlyHighSimilarity: false,
  onlyPublications: false,
  onlySeries: false,
  onlyBonusPotential: false,
  onlyNewlySynced: false,
  callPeriods: [],
  themes: [],
  callAreas: [],
  disabilityGroups: [],
  methods: [],
  groupStructures: [],
  familyModels: [],
  institutionTypes: [],
  regions: [],
  city: '',
  multiMode: 'or',
};

export interface SeriesGroup {
  seriesName: string;
  projects: Project[];
}

export const SERIES_GROUPS: SeriesGroup[] = (() => {
  const map = new Map<string, Project[]>();
  for (const project of SERIES_PROJECTS) {
    const key = project.series_name ?? project.title;
    const list = map.get(key) ?? [];
    list.push(project);
    map.set(key, list);
  }
  return [...map.entries()]
    .map(([seriesName, list]) => ({
      seriesName,
      projects: [...list].sort(
        (a, b) => a.call_year - b.call_year || trCollator.compare(a.id, b.id),
      ),
    }))
    .sort(
      (a, b) =>
        b.projects.length - a.projects.length ||
        trCollator.compare(a.seriesName, b.seriesName),
    );
})();
