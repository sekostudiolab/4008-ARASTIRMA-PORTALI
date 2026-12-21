import { useCallback, useEffect, useState } from 'react';
import { PROJECTS_BY_ID } from '@/data/dataset';
import { PROPOSALS_BY_ID } from '@/data/proposals';
import type { FontScale, PortalPersistedState } from '@/types/portal';
import type { ProposalUserScore } from '@/types/proposals';

const STORAGE_KEY = 'tubitak_4008_portal_state_v1';

const INITIAL_STATE: PortalPersistedState = {
  basketIds: [],
  comparisonNotes: {},
  aiNotes: {},
  checkedAlarms: [],
  selectedObjectives: [],
  proposalCompareIds: [],
  proposalNotes: {},
  proposalUserScores: {},
  highContrast: false,
  fontScale: 'normal',
};

function clampScore(val: unknown): number {
  const num = typeof val === 'number' && Number.isFinite(val) ? Math.round(val) : 0;
  return Math.max(0, Math.min(5, num));
}

function sanitizeState(raw: unknown): PortalPersistedState {
  if (!raw || typeof raw !== 'object') return INITIAL_STATE;
  const obj = raw as Partial<PortalPersistedState>;

  const basketIds = Array.isArray(obj.basketIds)
    ? [...new Set(obj.basketIds.filter((id): id is string => typeof id === 'string' && PROJECTS_BY_ID.has(id)))]
    : [];

  const comparisonNotes: PortalPersistedState['comparisonNotes'] = {};
  if (obj.comparisonNotes && typeof obj.comparisonNotes === 'object') {
    for (const [key, val] of Object.entries(obj.comparisonNotes)) {
      if (PROJECTS_BY_ID.has(key) && val && typeof val === 'object') {
        const note = val as { inspiredBy?: unknown; uniqueDiff?: unknown };
        comparisonNotes[key] = {
          inspiredBy: typeof note.inspiredBy === 'string' ? note.inspiredBy : '',
          uniqueDiff: typeof note.uniqueDiff === 'string' ? note.uniqueDiff : '',
        };
      }
    }
  }

  const aiNotes: PortalPersistedState['aiNotes'] = {};
  if (obj.aiNotes && typeof obj.aiNotes === 'object') {
    for (const [key, val] of Object.entries(obj.aiNotes)) {
      if (PROJECTS_BY_ID.has(key) && typeof val === 'string') {
        aiNotes[key] = val;
      }
    }
  }

  const checkedAlarms = Array.isArray(obj.checkedAlarms)
    ? [...new Set(obj.checkedAlarms.filter((id): id is string => typeof id === 'string'))]
    : [];

  const selectedObjectives = Array.isArray(obj.selectedObjectives)
    ? [...new Set(obj.selectedObjectives.filter((code): code is string => typeof code === 'string'))]
    : [];

  const proposalCompareIds = Array.isArray(obj.proposalCompareIds)
    ? [
        ...new Set(
          obj.proposalCompareIds.filter(
            (id): id is string => typeof id === 'string' && PROPOSALS_BY_ID.has(id),
          ),
        ),
      ]
    : [];

  const proposalNotes: PortalPersistedState['proposalNotes'] = {};
  if (obj.proposalNotes && typeof obj.proposalNotes === 'object') {
    for (const [key, val] of Object.entries(obj.proposalNotes)) {
      if (PROPOSALS_BY_ID.has(key) && typeof val === 'string') {
        proposalNotes[key] = val;
      }
    }
  }

  const proposalUserScores: PortalPersistedState['proposalUserScores'] = {};
  if (obj.proposalUserScores && typeof obj.proposalUserScores === 'object') {
    for (const [key, val] of Object.entries(obj.proposalUserScores)) {
      if (PROPOSALS_BY_ID.has(key) && val && typeof val === 'object') {
        const score = val as Partial<ProposalUserScore>;
        proposalUserScores[key] = {
          originality: clampScore(score.originality),
          feasibility: clampScore(score.feasibility),
          accessAndTeam: clampScore(score.accessAndTeam),
          impact: clampScore(score.impact),
        };
      }
    }
  }

  const highContrast = Boolean(obj.highContrast);
  const fontScale: FontScale =
    obj.fontScale === 'large' || obj.fontScale === 'xlarge' ? obj.fontScale : 'normal';

  return {
    basketIds,
    comparisonNotes,
    aiNotes,
    checkedAlarms,
    selectedObjectives,
    proposalCompareIds,
    proposalNotes,
    proposalUserScores,
    highContrast,
    fontScale,
  };
}

function loadState(): PortalPersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    return sanitizeState(JSON.parse(raw));
  } catch {
    return INITIAL_STATE;
  }
}

export function usePortalState() {
  const [state, setState] = useState<PortalPersistedState>(() => loadState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-contrast',
      state.highContrast ? 'high' : 'default',
    );
  }, [state.highContrast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', state.fontScale);
  }, [state.fontScale]);

  const toggleBasket = useCallback((projectId: string) => {
    setState((prev) => {
      const exists = prev.basketIds.includes(projectId);
      return {
        ...prev,
        basketIds: exists
          ? prev.basketIds.filter((id) => id !== projectId)
          : [...prev.basketIds, projectId],
      };
    });
  }, []);

  const addMultipleToBasket = useCallback((ids: string[]) => {
    setState((prev) => {
      const next = new Set(prev.basketIds);
      for (const id of ids) {
        if (PROJECTS_BY_ID.has(id)) next.add(id);
      }
      return { ...prev, basketIds: [...next] };
    });
  }, []);

  const clearBasket = useCallback(() => {
    setState((prev) => ({ ...prev, basketIds: [] }));
  }, []);

  const updateComparisonNote = useCallback(
    (projectId: string, field: 'inspiredBy' | 'uniqueDiff', value: string) => {
      setState((prev) => ({
        ...prev,
        comparisonNotes: {
          ...prev.comparisonNotes,
          [projectId]: {
            inspiredBy: prev.comparisonNotes[projectId]?.inspiredBy ?? '',
            uniqueDiff: prev.comparisonNotes[projectId]?.uniqueDiff ?? '',
            [field]: value,
          },
        },
      }));
    },
    [],
  );

  const updateAiNote = useCallback((projectId: string, value: string) => {
    setState((prev) => ({
      ...prev,
      aiNotes: {
        ...prev.aiNotes,
        [projectId]: value,
      },
    }));
  }, []);

  const toggleRedAlarm = useCallback((alarmId: string) => {
    setState((prev) => {
      const exists = prev.checkedAlarms.includes(alarmId);
      return {
        ...prev,
        checkedAlarms: exists
          ? prev.checkedAlarms.filter((id) => id !== alarmId)
          : [...prev.checkedAlarms, alarmId],
      };
    });
  }, []);

  const toggleObjective = useCallback((code: string) => {
    setState((prev) => {
      const exists = prev.selectedObjectives.includes(code);
      return {
        ...prev,
        selectedObjectives: exists
          ? prev.selectedObjectives.filter((c) => c !== code)
          : [...prev.selectedObjectives, code],
      };
    });
  }, []);

  const toggleProposalCompare = useCallback((proposalId: string) => {
    if (!PROPOSALS_BY_ID.has(proposalId)) return;
    setState((prev) => {
      const exists = prev.proposalCompareIds.includes(proposalId);
      return {
        ...prev,
        proposalCompareIds: exists
          ? prev.proposalCompareIds.filter((id) => id !== proposalId)
          : [...prev.proposalCompareIds, proposalId],
      };
    });
  }, []);

  const setProposalCompareIds = useCallback((ids: string[]) => {
    const valid = [...new Set(ids.filter((id) => PROPOSALS_BY_ID.has(id)))];
    setState((prev) => ({ ...prev, proposalCompareIds: valid }));
  }, []);

  const clearProposalCompare = useCallback(() => {
    setState((prev) => ({ ...prev, proposalCompareIds: [] }));
  }, []);

  const updateProposalNote = useCallback((proposalId: string, value: string) => {
    if (!PROPOSALS_BY_ID.has(proposalId)) return;
    setState((prev) => ({
      ...prev,
      proposalNotes: {
        ...prev.proposalNotes,
        [proposalId]: value,
      },
    }));
  }, []);

  const updateProposalUserScore = useCallback(
    (proposalId: string, field: keyof ProposalUserScore, value: number) => {
      if (!PROPOSALS_BY_ID.has(proposalId)) return;
      const safe = clampScore(value);
      setState((prev) => {
        const existing = prev.proposalUserScores[proposalId] ?? {
          originality: 0,
          feasibility: 0,
          accessAndTeam: 0,
          impact: 0,
        };
        return {
          ...prev,
          proposalUserScores: {
            ...prev.proposalUserScores,
            [proposalId]: {
              ...existing,
              [field]: safe,
            },
          },
        };
      });
    },
    [],
  );

  const toggleHighContrast = useCallback(() => {
    setState((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  }, []);

  const setFontScale = useCallback((fontScale: FontScale) => {
    setState((prev) => ({ ...prev, fontScale }));
  }, []);

  const getBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        schema: 'tubitak-4008-portal-backup',
        version: 1,
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2,
    );
  }, [state]);

  const importBackupJson = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(rawJson) as { data?: unknown } | unknown;
        const payload =
          parsed && typeof parsed === 'object' && 'data' in parsed
            ? (parsed as { data: unknown }).data
            : parsed;
        const validated = sanitizeState(payload);
        setState(validated);
        return {
          ok: true,
          message: `Yedek başarıyla yüklendi (${validated.basketIds.length} sepet projesi, ${validated.checkedAlarms.length}/6 alarm kontrolü).`,
        };
      } catch {
        return {
          ok: false,
          message: 'Geçersiz JSON yedek dosyası. Lütfen bu portaldan dışa aktarılmış bir dosya seçin.',
        };
      }
    },
    [],
  );

  return {
    state,
    toggleBasket,
    addMultipleToBasket,
    clearBasket,
    updateComparisonNote,
    updateAiNote,
    toggleRedAlarm,
    toggleObjective,
    toggleProposalCompare,
    setProposalCompareIds,
    clearProposalCompare,
    updateProposalNote,
    updateProposalUserScore,
    toggleHighContrast,
    setFontScale,
    getBackupJson,
    importBackupJson,
  };
}
