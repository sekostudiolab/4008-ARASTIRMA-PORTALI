import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Award,
  BookOpen,
  Bot,
  Check,
  Download,
  Eye,
  Filter,
  LayoutGrid,
  Plus,
  Repeat,
  RotateCcw,
  Search,
  Table2,
  Target,
  X,
} from 'lucide-react';
import {
  AI_PROJECTS,
  ALL_AI_ROLES,
  ALL_CALL_AREAS,
  ALL_CITIES,
  ALL_DISABILITY_GROUPS,
  ALL_FAMILY_MODELS,
  ALL_GROUP_STRUCTURES,
  ALL_INSTITUTION_TYPES,
  ALL_METHODS,
  ALL_REGIONS,
  ALL_THEMES,
  BONUS_POTENTIAL_PROJECTS,
  CALL_PERIODS,
  DEFAULT_FILTERS,
  HIGH_SIMILARITY_PROJECTS,
  isNewlySyncedProject,
  NEWLY_SYNCED_PROJECTS,
  PROJECTS,
  PUBLICATION_PROJECTS,
  SERIES_PROJECTS,
} from '@/data/dataset';
import type { ExplorerFilters, Project } from '@/types/portal';
import { downloadFilteredCsv, downloadFilteredJson } from '@/utils/exportData';
import { getDisplayCode, matchesTurkishSearch, trCollator } from '@/utils/turkish';
import { UrlBadges } from '@/components/UrlBadges';

type SortColumn =
  | 'call_year'
  | 'project_code'
  | 'title'
  | 'city'
  | 'call_area'
  | 'similarity_to_my_project';

interface ProjectExplorerTabProps {
  filters: ExplorerFilters;
  onChangeFilters: (next: ExplorerFilters) => void;
  basketIds: string[];
  onToggleBasket: (projectId: string) => void;
  onOpenDetail: (project: Project) => void;
  onNotify: (message: string) => void;
}

const SIMILARITY_RANK: Record<string, number> = {
  'Yüksek (Doğrudan Referans & Farklılaşma)': 3,
  'Orta (Yöntem / Hedef Kitle İlhamı)': 2,
  'Düşük (Genel Ekosistem)': 1,
};

function matchesMulti(
  selected: string[],
  itemValues: string[],
  mode: 'or' | 'and',
): boolean {
  if (selected.length === 0) return true;
  return mode === 'and'
    ? selected.every((val) => itemValues.includes(val))
    : selected.some((val) => itemValues.includes(val));
}

function toggleArrayItem(arr: string[], item: string): string[] {
  return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
}

interface FilterGroupProps {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
  counts?: Map<string, number>;
  defaultOpen?: boolean;
}

function FilterGroup({
  title,
  options,
  selected,
  onToggle,
  counts,
  defaultOpen = false,
}: FilterGroupProps) {
  const [open, setOpen] = useState(defaultOpen || selected.length > 0);
  const idPrefix = title.replace(/\s+/g, '-').toLocaleLowerCase('tr-TR');

  return (
    <div className="border-b border-[var(--border-color)] py-3 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-left text-xs font-bold uppercase tracking-wide text-slate-700 hover:text-slate-950 cursor-pointer"
      >
        <span>
          {title}
          {selected.length > 0 && (
            <span className="ml-1.5 rounded-full bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800">
              {selected.length}
            </span>
          )}
        </span>
        <span aria-hidden="true" className="text-slate-500 font-bold">
          {open ? '−' : '+'}
        </span>
      </button>

      {open && (
        <fieldset className="mt-2.5 max-h-56 space-y-1.5 overflow-y-auto pr-1">
          <legend className="sr-only">{title}</legend>
          {options.map((opt, idx) => {
            const checked = selected.includes(opt);
            const inputId = `flt-${idPrefix}-${idx}`;
            const count = counts?.get(opt);
            return (
              <label
                key={opt}
                htmlFor={inputId}
                className={`flex items-start gap-2 rounded-md px-1.5 py-1 text-xs cursor-pointer transition-colors ${
                  checked ? 'bg-indigo-50 font-semibold text-indigo-950' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(opt)}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-indigo-600 cursor-pointer"
                />
                <span className="flex-1 leading-snug">{opt}</span>
                {count !== undefined && (
                  <span className="shrink-0 tabular-nums text-[11px] text-slate-500">
                    {count}
                  </span>
                )}
              </label>
            );
          })}
        </fieldset>
      )}
    </div>
  );
}

export function ProjectExplorerTab({
  filters,
  onChangeFilters,
  basketIds,
  onToggleBasket,
  onOpenDetail,
  onNotify,
}: ProjectExplorerTabProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [pageSize, setPageSize] = useState<number>(24);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortCol, setSortCol] = useState<SortColumn>('call_year');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const facetCounts = useMemo(() => {
    const countMap = (extractor: (p: Project) => string[]) => {
      const m = new Map<string, number>();
      for (const p of PROJECTS) {
        for (const v of extractor(p)) {
          m.set(v, (m.get(v) ?? 0) + 1);
        }
      }
      return m;
    };
    return {
      callPeriods: countMap((p) => [p.call_period]),
      themes: countMap((p) => p.themes),
      callAreas: countMap((p) => [p.call_area]),
      disabilityGroups: countMap((p) => p.disability_groups),
      methods: countMap((p) => p.implementation_methods),
      groupStructures: countMap((p) => [p.group_structure]),
      familyModels: countMap((p) => [p.family_model]),
      institutionTypes: countMap((p) => [p.institution_type]),
      regions: countMap((p) => [p.region]),
      aiRoles: countMap((p) => (p.ai_role ? [p.ai_role] : [])),
    };
  }, []);

  const availableCities = useMemo(() => {
    if (filters.regions.length === 0) return ALL_CITIES;
    const set = new Set<string>();
    for (const p of PROJECTS) {
      if (filters.regions.includes(p.region)) set.add(p.city);
    }
    return [...set].sort((a, b) => trCollator.compare(a, b));
  }, [filters.regions]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      if (filters.onlyAi && !p.is_ai_focused) return false;
      if (filters.onlyAi && filters.aiRole && p.ai_role !== filters.aiRole) return false;
      if (filters.onlyHighSimilarity && !p.similarity_to_my_project.startsWith('Yüksek'))
        return false;
      if (filters.onlyPublications && !p.has_academic_publication) return false;
      if (filters.onlySeries && !p.is_recurring_series) return false;
      if (filters.onlyBonusPotential && !p.only_special_needs_bonus_potential) return false;
      if (filters.onlyNewlySynced && !isNewlySyncedProject(p)) return false;

      if (filters.callPeriods.length > 0 && !filters.callPeriods.includes(p.call_period))
        return false;
      if (!matchesMulti(filters.themes, p.themes, filters.multiMode)) return false;
      if (filters.callAreas.length > 0 && !filters.callAreas.includes(p.call_area))
        return false;
      if (!matchesMulti(filters.disabilityGroups, p.disability_groups, filters.multiMode))
        return false;
      if (!matchesMulti(filters.methods, p.implementation_methods, filters.multiMode))
        return false;
      if (
        filters.groupStructures.length > 0 &&
        !filters.groupStructures.includes(p.group_structure)
      )
        return false;
      if (filters.familyModels.length > 0 && !filters.familyModels.includes(p.family_model))
        return false;
      if (
        filters.institutionTypes.length > 0 &&
        !filters.institutionTypes.includes(p.institution_type)
      )
        return false;
      if (filters.regions.length > 0 && !filters.regions.includes(p.region)) return false;
      if (filters.city && p.city !== filters.city) return false;

      if (filters.search.trim()) {
        const haystack = [
          p.id,
          p.project_code ?? '',
          p.title,
          p.lead_and_institution,
          p.city,
          p.region,
          p.summary_and_outputs,
          p.series_name ?? '',
          p.publication_note ?? '',
          p.ai_role ?? '',
          ...p.themes,
          ...p.disability_groups,
          ...p.implementation_methods,
        ].join(' ');
        if (!matchesTurkishSearch(haystack, filters.search)) return false;
      }

      return true;
    });
  }, [filters]);

  const sortedProjects = useMemo(() => {
    const factor = sortDir === 'asc' ? 1 : -1;
    return [...filteredProjects].sort((a, b) => {
      switch (sortCol) {
        case 'call_year':
          return (
            factor * (a.call_year - b.call_year) ||
            trCollator.compare(a.project_code ?? a.id, b.project_code ?? b.id)
          );
        case 'project_code':
          return factor * trCollator.compare(a.project_code ?? a.id, b.project_code ?? b.id);
        case 'title':
          return factor * trCollator.compare(a.title, b.title);
        case 'city':
          return factor * trCollator.compare(a.city, b.city);
        case 'call_area':
          return factor * trCollator.compare(a.call_area, b.call_area);
        case 'similarity_to_my_project': {
          const ra = SIMILARITY_RANK[a.similarity_to_my_project] ?? 0;
          const rb = SIMILARITY_RANK[b.similarity_to_my_project] ?? 0;
          return factor * (ra - rb) || trCollator.compare(a.title, b.title);
        }
      }
    });
  }, [filteredProjects, sortCol, sortDir]);

  const visibleProjects = pageSize === 0 ? sortedProjects : sortedProjects.slice(0, pageSize);

  const handleSort = (col: SortColumn) => {
    if (sortCol === col) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortCol(col);
      setSortDir(col === 'call_year' || col === 'similarity_to_my_project' ? 'desc' : 'asc');
    }
  };

  const renderSortIcon = (col: SortColumn) => {
    if (sortCol !== col) return <ArrowUpDown className="h-3.5 w-3.5 opacity-45" aria-hidden="true" />;
    return sortDir === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
    );
  };

  const activeFilterCount =
    (filters.search.trim() ? 1 : 0) +
    (filters.onlyAi ? 1 : 0) +
    (filters.aiRole ? 1 : 0) +
    (filters.onlyHighSimilarity ? 1 : 0) +
    (filters.onlyPublications ? 1 : 0) +
    (filters.onlySeries ? 1 : 0) +
    (filters.onlyBonusPotential ? 1 : 0) +
    (filters.onlyNewlySynced ? 1 : 0) +
    filters.callPeriods.length +
    filters.themes.length +
    filters.callAreas.length +
    filters.disabilityGroups.length +
    filters.methods.length +
    filters.groupStructures.length +
    filters.familyModels.length +
    filters.institutionTypes.length +
    filters.regions.length +
    (filters.city ? 1 : 0);

  const resetFilters = () => {
    onChangeFilters(DEFAULT_FILTERS);
    onNotify(`Tüm filtreler temizlendi. ${PROJECTS.length} proje gösteriliyor.`);
  };

  const basketSet = useMemo(() => new Set(basketIds), [basketIds]);

  const filterChips: { label: string; onRemove: () => void }[] = [];
  if (filters.onlyAi)
    filterChips.push({
      label: 'YZ Merkezli',
      onRemove: () => onChangeFilters({ ...filters, onlyAi: false, aiRole: '' }),
    });
  if (filters.aiRole)
    filterChips.push({
      label: `YZ Rolü: ${filters.aiRole}`,
      onRemove: () => onChangeFilters({ ...filters, aiRole: '' }),
    });
  if (filters.onlyHighSimilarity)
    filterChips.push({
      label: 'Yüksek Benzerlik',
      onRemove: () => onChangeFilters({ ...filters, onlyHighSimilarity: false }),
    });
  if (filters.onlyPublications)
    filterChips.push({
      label: 'Hakemli Yayın',
      onRemove: () => onChangeFilters({ ...filters, onlyPublications: false }),
    });
  if (filters.onlySeries)
    filterChips.push({
      label: 'Tekrar Desteklenen Seri',
      onRemove: () => onChangeFilters({ ...filters, onlySeries: false }),
    });
  if (filters.onlyBonusPotential)
    filterChips.push({
      label: '+1 Ek Puan Potansiyeli',
      onRemove: () => onChangeFilters({ ...filters, onlyBonusPotential: false }),
    });
  if (filters.onlyNewlySynced)
    filterChips.push({
      label: 'Yeni Eklenenler (Canlı Arşiv)',
      onRemove: () => onChangeFilters({ ...filters, onlyNewlySynced: false }),
    });
  for (const v of filters.callPeriods)
    filterChips.push({
      label: v,
      onRemove: () =>
        onChangeFilters({
          ...filters,
          callPeriods: filters.callPeriods.filter((x) => x !== v),
        }),
    });
  for (const v of filters.themes)
    filterChips.push({
      label: `Tema: ${v}`,
      onRemove: () =>
        onChangeFilters({ ...filters, themes: filters.themes.filter((x) => x !== v) }),
    });
  for (const v of filters.callAreas)
    filterChips.push({
      label: `Alan: ${v}`,
      onRemove: () =>
        onChangeFilters({
          ...filters,
          callAreas: filters.callAreas.filter((x) => x !== v),
        }),
    });
  for (const v of filters.disabilityGroups)
    filterChips.push({
      label: `Tanı: ${v}`,
      onRemove: () =>
        onChangeFilters({
          ...filters,
          disabilityGroups: filters.disabilityGroups.filter((x) => x !== v),
        }),
    });
  for (const v of filters.methods)
    filterChips.push({
      label: `Yöntem: ${v}`,
      onRemove: () =>
        onChangeFilters({ ...filters, methods: filters.methods.filter((x) => x !== v) }),
    });
  for (const v of filters.groupStructures)
    filterChips.push({
      label: v,
      onRemove: () =>
        onChangeFilters({
          ...filters,
          groupStructures: filters.groupStructures.filter((x) => x !== v),
        }),
    });
  for (const v of filters.familyModels)
    filterChips.push({
      label: v,
      onRemove: () =>
        onChangeFilters({
          ...filters,
          familyModels: filters.familyModels.filter((x) => x !== v),
        }),
    });
  for (const v of filters.institutionTypes)
    filterChips.push({
      label: `Kurum: ${v}`,
      onRemove: () =>
        onChangeFilters({
          ...filters,
          institutionTypes: filters.institutionTypes.filter((x) => x !== v),
        }),
    });
  for (const v of filters.regions)
    filterChips.push({
      label: `Bölge: ${v}`,
      onRemove: () =>
        onChangeFilters({ ...filters, regions: filters.regions.filter((x) => x !== v) }),
    });
  if (filters.city)
    filterChips.push({
      label: `İl: ${filters.city}`,
      onRemove: () => onChangeFilters({ ...filters, city: '' }),
    });

  return (
    <div className="space-y-4">
      {/* Search + Quick Filter Toggle Chips */}
      <div className="portal-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="flex-1">
            <label
              htmlFor="project-search"
              className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
            >
              Anlık Türkçe Arama (Kod, Ad, Yürütücü/Kurum, İl veya Yapılan İş)
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={filters.search}
                onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
                placeholder="Örn: 126B582, görme, yapay zeka, otizm, Trabzon, HÜEFD..."
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white pl-10 pr-10 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, search: '' })}
                  aria-label="Arama metnini temizle"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 text-sm font-semibold text-slate-800 hover:bg-slate-100 xl:hidden cursor-pointer"
          >
            <Filter className="h-4 w-4" aria-hidden="true" />
            <span>
              Detaylı Filtreler{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </span>
          </button>
        </div>

        {/* Quick Chips */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Hızlı vurgu filtreleri"
        >
          <button
            type="button"
            aria-pressed={filters.onlyAi}
            onClick={() =>
              onChangeFilters({
                ...filters,
                onlyAi: !filters.onlyAi,
                aiRole: !filters.onlyAi ? filters.aiRole : '',
              })
            }
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filters.onlyAi
                ? 'border-indigo-700 bg-indigo-600 text-white'
                : 'border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100'
            }`}
          >
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sadece YZ Merkezli ({AI_PROJECTS.length})</span>
          </button>

          <button
            type="button"
            aria-pressed={filters.onlyHighSimilarity}
            onClick={() =>
              onChangeFilters({
                ...filters,
                onlyHighSimilarity: !filters.onlyHighSimilarity,
              })
            }
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filters.onlyHighSimilarity
                ? 'border-rose-700 bg-rose-600 text-white'
                : 'border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100'
            }`}
          >
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Benim Projemle Yüksek Benzerlik ({HIGH_SIMILARITY_PROJECTS.length})</span>
          </button>

          <button
            type="button"
            aria-pressed={filters.onlyPublications}
            onClick={() =>
              onChangeFilters({
                ...filters,
                onlyPublications: !filters.onlyPublications,
              })
            }
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filters.onlyPublications
                ? 'border-emerald-700 bg-emerald-600 text-white'
                : 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hakemli Yayını Olanlar ({PUBLICATION_PROJECTS.length})</span>
          </button>

          <button
            type="button"
            aria-pressed={filters.onlySeries}
            onClick={() =>
              onChangeFilters({ ...filters, onlySeries: !filters.onlySeries })
            }
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filters.onlySeries
                ? 'border-sky-700 bg-sky-600 text-white'
                : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
            }`}
          >
            <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tekrar Desteklenen Seriler ({SERIES_PROJECTS.length})</span>
          </button>

          <button
            type="button"
            aria-pressed={filters.onlyBonusPotential}
            onClick={() =>
              onChangeFilters({
                ...filters,
                onlyBonusPotential: !filters.onlyBonusPotential,
              })
            }
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filters.onlyBonusPotential
                ? 'border-amber-700 bg-amber-600 text-white'
                : 'border-amber-200 bg-amber-50 text-amber-950 hover:bg-amber-100'
            }`}
          >
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>+1 Ek Puan Potansiyeli ({BONUS_POTENTIAL_PROJECTS.length})</span>
          </button>

          <button
            type="button"
            aria-pressed={filters.onlyNewlySynced}
            onClick={() =>
              onChangeFilters({
                ...filters,
                onlyNewlySynced: !filters.onlyNewlySynced,
              })
            }
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              filters.onlyNewlySynced
                ? 'border-teal-700 bg-teal-600 text-white'
                : 'border-teal-300 bg-teal-50 text-teal-950 hover:bg-teal-100'
            }`}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Yeni Eklenenler ({NEWLY_SYNCED_PROJECTS.length})</span>
          </button>
        </div>

        {/* Inline AI Role Filter when AI quick chip is active */}
        {filters.onlyAi && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3">
            <p className="text-xs font-bold text-indigo-900 mb-2">
              Yapay Zekâ Kullanım Rolüne Göre Daralt:
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={filters.aiRole === ''}
                onClick={() => onChangeFilters({ ...filters, aiRole: '' })}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  filters.aiRole === ''
                    ? 'border-indigo-700 bg-indigo-700 text-white'
                    : 'border-indigo-300 bg-white text-indigo-900 hover:bg-indigo-100'
                }`}
              >
                Tümü ({AI_PROJECTS.length})
              </button>
              {ALL_AI_ROLES.map((role) => {
                const count = facetCounts.aiRoles.get(role) ?? 0;
                const active = filters.aiRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeFilters({ ...filters, aiRole: role })}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      active
                        ? 'border-indigo-700 bg-indigo-700 text-white'
                        : 'border-indigo-300 bg-white text-indigo-900 hover:bg-indigo-100'
                    }`}
                  >
                    {role} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Main layout: Sidebar Filters + Results */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[310px_minmax(0,1fr)] items-start">
        {/* Multi-layer Filter Sidebar */}
        <aside
          aria-label="Çok katmanlı proje filtreleri"
          className={`portal-card rounded-2xl p-4 xl:sticky xl:top-[66px] xl:max-h-[calc(100dvh-84px)] xl:overflow-y-auto ${
            mobileFiltersOpen ? 'block' : 'hidden xl:block'
          }`}
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-color)]">
            <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-1.5">
              <Filter className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              Çok Katmanlı Filtreler
            </h2>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>

          {/* AND/OR combinator */}
          <div className="py-3 border-b border-[var(--border-color)]">
            <span className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1.5">
              Çoklu Etiket Eşleşme Kuralı
            </span>
            <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                aria-pressed={filters.multiMode === 'or'}
                onClick={() => onChangeFilters({ ...filters, multiMode: 'or' })}
                className={`rounded-md py-1 text-xs font-semibold cursor-pointer ${
                  filters.multiMode === 'or'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                VEYA (Geniş)
              </button>
              <button
                type="button"
                aria-pressed={filters.multiMode === 'and'}
                onClick={() => onChangeFilters({ ...filters, multiMode: 'and' })}
                className={`rounded-md py-1 text-xs font-semibold cursor-pointer ${
                  filters.multiMode === 'and'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                VE (Kesin)
              </button>
            </div>
          </div>

          <FilterGroup
            title="Çağrı Dönemi"
            options={CALL_PERIODS}
            selected={filters.callPeriods}
            counts={facetCounts.callPeriods}
            defaultOpen
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                callPeriods: toggleArrayItem(filters.callPeriods, v),
              })
            }
          />
          <FilterGroup
            title="Konu / Tema"
            options={ALL_THEMES}
            selected={filters.themes}
            counts={facetCounts.themes}
            defaultOpen
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                themes: toggleArrayItem(filters.themes, v),
              })
            }
          />
          <FilterGroup
            title="5 Resmî Çağrı Alanı"
            options={ALL_CALL_AREAS}
            selected={filters.callAreas}
            counts={facetCounts.callAreas}
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                callAreas: toggleArrayItem(filters.callAreas, v),
              })
            }
          />
          <FilterGroup
            title="Tanı Grubu + Yaşlılık / Nadir"
            options={ALL_DISABILITY_GROUPS}
            selected={filters.disabilityGroups}
            counts={facetCounts.disabilityGroups}
            defaultOpen
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                disabilityGroups: toggleArrayItem(filters.disabilityGroups, v),
              })
            }
          />
          <FilterGroup
            title="Yapılış Şekli (Tablo 1)"
            options={ALL_METHODS}
            selected={filters.methods}
            counts={facetCounts.methods}
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                methods: toggleArrayItem(filters.methods, v),
              })
            }
          />
          <FilterGroup
            title="Grup Yapısı (OPUS K4)"
            options={ALL_GROUP_STRUCTURES}
            selected={filters.groupStructures}
            counts={facetCounts.groupStructures}
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                groupStructures: toggleArrayItem(filters.groupStructures, v),
              })
            }
          />
          <FilterGroup
            title="Aile / Vasi Katılım Modeli"
            options={ALL_FAMILY_MODELS}
            selected={filters.familyModels}
            counts={facetCounts.familyModels}
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                familyModels: toggleArrayItem(filters.familyModels, v),
              })
            }
          />
          <FilterGroup
            title="Kurum Türü"
            options={ALL_INSTITUTION_TYPES}
            selected={filters.institutionTypes}
            counts={facetCounts.institutionTypes}
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                institutionTypes: toggleArrayItem(filters.institutionTypes, v),
              })
            }
          />
          <FilterGroup
            title="Coğrafi Bölge"
            options={ALL_REGIONS}
            selected={filters.regions}
            counts={facetCounts.regions}
            onToggle={(v) =>
              onChangeFilters({
                ...filters,
                regions: toggleArrayItem(filters.regions, v),
                city: '',
              })
            }
          />

          <div className="pt-3">
            <label
              htmlFor="filter-city-select"
              className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
            >
              İl Seçimi ({availableCities.length})
            </label>
            <select
              id="filter-city-select"
              value={filters.city}
              onChange={(e) => onChangeFilters({ ...filters, city: e.target.value })}
              className="w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
            >
              <option value="">Tüm İller</option>
              {availableCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Results Panel */}
        <div className="min-w-0 space-y-4">
          {/* Toolbar */}
          <div className="portal-card rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-medium text-slate-700">
              <strong className="text-slate-950 tabular-nums">
                {filteredProjects.length}
              </strong>{' '}
              / {PROJECTS.length} proje gösteriliyor
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* View mode toggle */}
              <div
                className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5"
                role="group"
                aria-label="Görünüm şekli"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kart</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'table'}
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    viewMode === 'table'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tablo</span>
                </button>
              </div>

              <label htmlFor="page-size-select" className="sr-only">
                Sayfa başına proje sayısı
              </label>
              <select
                id="page-size-select"
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="min-h-[34px] rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
              >
                <option value={24}>24 göster</option>
                <option value={60}>60 göster</option>
                <option value={0}>Tümü ({filteredProjects.length})</option>
              </select>

              <button
                type="button"
                disabled={filteredProjects.length === 0}
                onClick={() => {
                  downloadFilteredCsv(filteredProjects);
                  onNotify(`${filteredProjects.length} proje CSV olarak indirildi.`);
                }}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CSV İndir</span>
              </button>

              <button
                type="button"
                disabled={filteredProjects.length === 0}
                onClick={() => {
                  downloadFilteredJson(filteredProjects);
                  onNotify(`${filteredProjects.length} proje JSON olarak indirildi.`);
                }}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>JSON İndir</span>
              </button>
            </div>
          </div>

          {/* Active Filter Strip */}
          {filterChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {filterChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-900 hover:bg-indigo-100 cursor-pointer"
                  aria-label={`${chip.label} filtresini kaldır`}
                >
                  <span className="max-w-[260px] truncate">{chip.label}</span>
                  <X className="h-3 w-3 shrink-0" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetFilters}
                className="ml-1 text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
              >
                Tüm Filtreleri Temizle
              </button>
            </div>
          )}

          {/* Empty state */}
          {filteredProjects.length === 0 ? (
            <div className="portal-card rounded-2xl p-10 text-center">
              <p className="text-base font-bold text-slate-900">
                Seçili filtrelerle eşleşen proje bulunamadı.
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Arama kelimesini sadeleştirmeyi veya VE/VEYA eşleşme kuralını değiştirmeyi deneyin.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Tüm Filtreleri Temizle
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {visibleProjects.map((project) => {
                const inBasket = basketSet.has(project.id);
                const codeLabel = getDisplayCode(project.project_code, project.id);
                return (
                  <article
                    key={project.id}
                    className={`portal-card rounded-2xl p-4 flex flex-col transition-shadow hover:shadow-md ${
                      project.is_ai_focused ? 'border-indigo-300 ring-1 ring-indigo-100' : ''
                    }`}
                  >
                    {/* Card top metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-bold">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-slate-900 px-2 py-0.5 text-white tabular-nums">
                          {codeLabel}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                          {project.call_period}
                        </span>
                      </div>
                      <span className="text-slate-500 font-medium">{project.city}</span>
                    </div>

                    {/* Strategic flags */}
                    <div className="mt-2 flex flex-wrap gap-1">
                      {isNewlySyncedProject(project) && (
                        <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-900">
                          🆕 Yeni
                        </span>
                      )}
                      {project.is_ai_focused && (
                        <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-bold text-indigo-800">
                          🤖 YZ Merkezli
                        </span>
                      )}
                      {project.similarity_to_my_project.startsWith('Yüksek') && (
                        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-800">
                          🎯 Yüksek Benzerlik
                        </span>
                      )}
                      {project.only_special_needs_bonus_potential && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                          ⭐ +1 Puan
                        </span>
                      )}
                      {project.has_academic_publication && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900">
                          📄 Yayın
                        </span>
                      )}
                      {project.is_recurring_series && (
                        <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-900">
                          🔁 Seri
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-sm font-bold leading-snug text-[var(--text-primary)] line-clamp-3">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(project)}
                        className="text-left hover:text-indigo-700 hover:underline cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-xs font-medium text-slate-600 line-clamp-1">
                      {project.lead_and_institution}
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-slate-700 line-clamp-3">
                      {project.summary_and_outputs}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {project.disability_groups.slice(0, 2).map((g) => (
                        <span
                          key={g}
                          className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] text-slate-700"
                        >
                          {g}
                        </span>
                      ))}
                      {project.disability_groups.length > 2 && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">
                          +{project.disability_groups.length - 2}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto pt-3 space-y-2.5">
                      <UrlBadges urls={project.urls} compact maxVisible={3} />
                      <div className="flex items-center gap-2 border-t border-[var(--border-color)] pt-2.5">
                        <button
                          type="button"
                          onClick={() => onOpenDetail(project)}
                          className="inline-flex min-h-[34px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Detaylar</span>
                        </button>
                        <button
                          type="button"
                          aria-pressed={inBasket}
                          onClick={() => {
                            onToggleBasket(project.id);
                            onNotify(
                              inBasket
                                ? `${codeLabel} sepetten çıkarıldı.`
                                : `${codeLabel} PBS sepetine eklendi.`,
                            );
                          }}
                          className={`inline-flex min-h-[34px] flex-1 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                            inBasket
                              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'border-indigo-600 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                          }`}
                        >
                          {inBasket ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Sepette</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Sepete Ekle</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div
              className="portal-card table-scroll-region rounded-2xl"
              tabIndex={0}
              role="region"
              aria-labelledby="explorer-table-caption"
            >
              <table className="w-full min-w-[920px] border-collapse text-left text-xs">
                <caption id="explorer-table-caption" className="sr-only">
                  Filtrelenmiş TÜBİTAK 4008 projeleri tablosu ({filteredProjects.length} kayıt)
                </caption>
                <thead className="bg-[var(--bg-subtle)] text-slate-800">
                  <tr className="border-b border-[var(--border-color)]">
                    <th
                      scope="col"
                      aria-sort={
                        sortCol === 'call_year'
                          ? sortDir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : undefined
                      }
                      className="w-[100px]"
                    >
                      <button
                        type="button"
                        className="sort-btn"
                        aria-description="Sıralanabilir"
                        onClick={() => handleSort('call_year')}
                      >
                        <span>Çağrı</span>
                        {renderSortIcon('call_year')}
                      </button>
                    </th>
                    <th
                      scope="col"
                      aria-sort={
                        sortCol === 'project_code'
                          ? sortDir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : undefined
                      }
                      className="w-[115px]"
                    >
                      <button
                        type="button"
                        className="sort-btn"
                        aria-description="Sıralanabilir"
                        onClick={() => handleSort('project_code')}
                      >
                        <span>Kod</span>
                        {renderSortIcon('project_code')}
                      </button>
                    </th>
                    <th
                      scope="col"
                      aria-sort={
                        sortCol === 'title'
                          ? sortDir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : undefined
                      }
                    >
                      <button
                        type="button"
                        className="sort-btn"
                        aria-description="Sıralanabilir"
                        onClick={() => handleSort('title')}
                      >
                        <span>Proje Adı / Yürütücü</span>
                        {renderSortIcon('title')}
                      </button>
                    </th>
                    <th
                      scope="col"
                      aria-sort={
                        sortCol === 'city'
                          ? sortDir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : undefined
                      }
                      className="w-[120px]"
                    >
                      <button
                        type="button"
                        className="sort-btn"
                        aria-description="Sıralanabilir"
                        onClick={() => handleSort('city')}
                      >
                        <span>İl</span>
                        {renderSortIcon('city')}
                      </button>
                    </th>
                    <th
                      scope="col"
                      aria-sort={
                        sortCol === 'call_area'
                          ? sortDir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : undefined
                      }
                      className="w-[170px]"
                    >
                      <button
                        type="button"
                        className="sort-btn"
                        aria-description="Sıralanabilir"
                        onClick={() => handleSort('call_area')}
                      >
                        <span>Çağrı Alanı</span>
                        {renderSortIcon('call_area')}
                      </button>
                    </th>
                    <th
                      scope="col"
                      aria-sort={
                        sortCol === 'similarity_to_my_project'
                          ? sortDir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : undefined
                      }
                      className="w-[130px]"
                    >
                      <button
                        type="button"
                        className="sort-btn"
                        aria-description="Sıralanabilir"
                        onClick={() => handleSort('similarity_to_my_project')}
                      >
                        <span>Benzerlik</span>
                        {renderSortIcon('similarity_to_my_project')}
                      </button>
                    </th>
                    <th scope="col" className="w-[155px] px-3 py-2.5 font-semibold">
                      İşlem
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleProjects.map((project) => {
                    const inBasket = basketSet.has(project.id);
                    const codeLabel = getDisplayCode(project.project_code, project.id);
                    return (
                      <tr
                        key={project.id}
                        className="border-b border-[var(--border-color)] last:border-b-0 hover:bg-indigo-50/40"
                      >
                        <td className="px-3 py-2.5 whitespace-nowrap font-semibold tabular-nums">
                          {project.call_year}
                        </td>
                        <td className="px-3 py-2.5 whitespace-nowrap font-bold text-slate-900">
                          {project.project_code ?? 'Kod Arşivde'}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex flex-wrap gap-1 mb-1">
                            {isNewlySyncedProject(project) && (
                              <span className="rounded bg-teal-100 px-1.5 py-0.5 text-[10px] font-bold text-teal-900">
                                Yeni
                              </span>
                            )}
                            {project.is_ai_focused && (
                              <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800">
                                YZ
                              </span>
                            )}
                            {project.has_academic_publication && (
                              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
                                Yayın
                              </span>
                            )}
                            {project.is_recurring_series && (
                              <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-900">
                                Seri
                              </span>
                            )}
                            {project.only_special_needs_bonus_potential && (
                              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                                +1
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenDetail(project)}
                            className="text-left font-semibold text-slate-900 hover:text-indigo-700 hover:underline cursor-pointer"
                          >
                            {project.title}
                          </button>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {project.lead_and_institution}
                          </div>
                        </td>
                        <td className="px-3 py-2.5 whitespace-nowrap">{project.city}</td>
                        <td className="px-3 py-2.5 text-slate-700">{project.call_area}</td>
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                              project.similarity_to_my_project.startsWith('Yüksek')
                                ? 'bg-rose-100 text-rose-800'
                                : project.similarity_to_my_project.startsWith('Orta')
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {project.similarity_to_my_project.split(' ')[0]}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onOpenDetail(project)}
                              className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold hover:bg-slate-100 cursor-pointer"
                              aria-label={`${codeLabel} detaylarını aç`}
                            >
                              Detay
                            </button>
                            <button
                              type="button"
                              aria-pressed={inBasket}
                              onClick={() => onToggleBasket(project.id)}
                              className={`rounded border px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                                inBasket
                                  ? 'border-emerald-600 bg-emerald-600 text-white'
                                  : 'border-indigo-300 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                              }`}
                              aria-label={
                                inBasket
                                  ? `${codeLabel} sepetten çıkar`
                                  : `${codeLabel} sepete ekle`
                              }
                            >
                              {inBasket ? 'Sepette ✓' : '+ Sepet'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Load all / pagination indicator */}
          {pageSize !== 0 && sortedProjects.length > visibleProjects.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setPageSize(0)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-900 hover:bg-indigo-100 cursor-pointer"
              >
                Kalan {sortedProjects.length - visibleProjects.length} projeyi de göster (Tümü:{' '}
                {sortedProjects.length})
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
