import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import {
  AI_PROJECTS,
  DEFAULT_FILTERS,
  PROGRAM_META,
  PROJECTS,
} from '@/data/dataset';
import { ALL_PROPOSALS } from '@/data/proposals';
import { usePortalState } from '@/hooks/usePortalState';
import type { ExplorerFilters, PortalTabId, Project } from '@/types/portal';
import { formatPercentTr } from '@/utils/turkish';
import { PortalHeader } from '@/components/PortalHeader';
import { PortalTabs } from '@/components/PortalTabs';
import { ProjectDetailDrawer } from '@/components/ProjectDetailDrawer';
import { ProjectExplorerTab } from '@/modules/ProjectExplorerTab';
import { AiLabTab } from '@/modules/AiLabTab';
import { AnalyticsTab } from '@/modules/AnalyticsTab';
import { SeriesPublicationsTab } from '@/modules/SeriesPublicationsTab';
import { ComparisonPbsTab } from '@/modules/ComparisonPbsTab';
import { ComplianceShieldTab } from '@/modules/ComplianceShieldTab';
import { AiProposalsTab } from '@/modules/AiProposalsTab';

const TAB_TITLES: Record<PortalTabId, string> = {
  explorer: `Proje Kaşifi (${PROJECTS.length})`,
  'ai-lab': `YZ Laboratuvarı (${AI_PROJECTS.length})`,
  analytics: 'Analitik & Fırsat Haritası',
  'series-pubs': 'Seri & Akademik Yayınlar',
  comparison: 'Karşılaştırma & PBS Üretici',
  compliance: '2026 Mevzuat & OPUS Kalkanı',
  'ai-proposals': `YZ Proje Önerileri (${ALL_PROPOSALS.length})`,
};

export default function App() {
  const {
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
  } = usePortalState();

  const [activeTab, setActiveTab] = useState<PortalTabId>('explorer');
  const [filters, setFilters] = useState<ExplorerFilters>(DEFAULT_FILTERS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [liveMessage, setLiveMessage] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = `${TAB_TITLES[activeTab]} | TÜBİTAK 4008 Analiz Portalı (2022–2026)`;
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    setLiveMessage('');
    window.setTimeout(() => setLiveMessage(message), 20);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3400);
  }, []);

  const handleApplyCrossFilter = useCallback(
    (partial: Partial<ExplorerFilters>, description: string) => {
      setFilters({ ...DEFAULT_FILTERS, ...partial });
      setActiveTab('explorer');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      notify(`Proje Kaşifi filtrelendi: ${description}`);
    },
    [notify],
  );

  const archiveProjectsByCode = useMemo(() => {
    const map = new Map<string, Project>();
    for (const p of PROJECTS) {
      if (p.project_code) {
        map.set(p.project_code.trim().toUpperCase(), p);
      }
    }
    return map;
  }, []);

  const archiveCodeSet = useMemo(
    () => new Set(archiveProjectsByCode.keys()),
    [archiveProjectsByCode],
  );

  const handleOpenArchiveProject = useCallback(
    (code: string) => {
      const target = archiveProjectsByCode.get(code.trim().toUpperCase());
      if (target) {
        setSelectedProject(target);
      } else {
        notify(`${code} arşiv veri setinde bulunamadı.`);
      }
    },
    [archiveProjectsByCode, notify],
  );

  const coverage = PROGRAM_META.dataset_coverage;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a href="#main-content" className="visually-hidden skip-link">
        Ana içeriğe atla
      </a>
      <PortalHeader
        basketCount={state.basketIds.length}
        highContrast={state.highContrast}
        fontScale={state.fontScale}
        onToggleContrast={() => {
          toggleHighContrast();
          notify(
            state.highContrast
              ? 'Varsayılan açık tema etkinleştirildi.'
              : 'Yüksek kontrastlı erişilebilirlik modu etkinleştirildi.',
          );
        }}
        onChangeFontScale={(scale) => {
          setFontScale(scale);
          notify(
            scale === 'normal'
              ? 'Yazı boyutu varsayılana döndürüldü.'
              : scale === 'large'
                ? 'Büyük yazı boyutu etkinleştirildi.'
                : 'Çok büyük yazı boyutu etkinleştirildi.',
          );
        }}
        onOpenComparison={() => {
          setActiveTab('comparison');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <PortalTabs
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        totalProjects={PROJECTS.length}
        aiCount={AI_PROJECTS.length}
        basketCount={state.basketIds.length}
        proposalsCount={ALL_PROPOSALS.length}
        alarmDoneCount={state.checkedAlarms.length}
        alarmTotalCount={PROGRAM_META.six_red_alarms.length}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 lg:px-8 focus:outline-none"
      >
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
        >
          {activeTab === 'explorer' && (
            <ProjectExplorerTab
              filters={filters}
              onChangeFilters={setFilters}
              basketIds={state.basketIds}
              onToggleBasket={toggleBasket}
              onOpenDetail={setSelectedProject}
              onNotify={notify}
            />
          )}

          {activeTab === 'ai-lab' && (
            <AiLabTab
              aiNotes={state.aiNotes}
              onUpdateAiNote={updateAiNote}
              basketIds={state.basketIds}
              onToggleBasket={toggleBasket}
              onOpenDetail={setSelectedProject}
              onNotify={notify}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsTab onApplyCrossFilter={handleApplyCrossFilter} />
          )}

          {activeTab === 'series-pubs' && (
            <SeriesPublicationsTab
              basketIds={state.basketIds}
              onToggleBasket={toggleBasket}
              onOpenDetail={setSelectedProject}
              onNotify={notify}
            />
          )}

          {activeTab === 'comparison' && (
            <ComparisonPbsTab
              basketIds={state.basketIds}
              comparisonNotes={state.comparisonNotes}
              onToggleBasket={toggleBasket}
              onAddMultipleToBasket={addMultipleToBasket}
              onClearBasket={clearBasket}
              onUpdateComparisonNote={updateComparisonNote}
              getBackupJson={getBackupJson}
              onImportBackupJson={importBackupJson}
              onOpenDetail={setSelectedProject}
              onNotify={notify}
            />
          )}

          {activeTab === 'compliance' && (
            <ComplianceShieldTab
              checkedAlarms={state.checkedAlarms}
              selectedObjectives={state.selectedObjectives}
              onToggleAlarm={toggleRedAlarm}
              onToggleObjective={toggleObjective}
              onNotify={notify}
            />
          )}

          {activeTab === 'ai-proposals' && (
            <AiProposalsTab
              compareIds={state.proposalCompareIds}
              proposalNotes={state.proposalNotes}
              proposalUserScores={state.proposalUserScores}
              archiveCodeSet={archiveCodeSet}
              onToggleCompare={toggleProposalCompare}
              onSetCompareIds={setProposalCompareIds}
              onClearCompare={clearProposalCompare}
              onUpdateNote={updateProposalNote}
              onUpdateScore={updateProposalUserScore}
              onOpenArchiveProject={handleOpenArchiveProject}
              onNotify={notify}
            />
          )}
        </div>
      </main>

      <footer className="mt-10 border-t border-[var(--border-color)] bg-[var(--bg-card)]">
        <div className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6 lg:px-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-xs text-[var(--text-secondary)]">
          <div>
            <p className="font-semibold text-[var(--text-primary)]">
              {PROGRAM_META.program_title}
            </p>
            <p className="mt-0.5">
              Doğrulanmış Veri Kaynağı: <code>data/projects_complete.json</code> ({coverage.verified_projects_in_portal}/{coverage.total_supported_projects_2022_2025}, {formatPercentTr(coverage.coverage_percent)}) ve <code>data/program_meta_2026.json</code>{coverage.last_synced_at ? ` · Son eşitleme: ${coverage.last_synced_at}` : ''} · %100 istemci tarafı (tarayıcı içi depolama).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {coverage.archive_access_urls.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-indigo-700 hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{link.label.split(' (')[0]}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>

      <ProjectDetailDrawer
        project={selectedProject}
        isInBasket={selectedProject ? state.basketIds.includes(selectedProject.id) : false}
        onClose={() => setSelectedProject(null)}
        onToggleBasket={toggleBasket}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onNotify={notify}
      />

      {/* Single centralized polite live region (WCAG 4.1.3) */}
      <div role="status" aria-live="polite" aria-atomic="true" className="visually-hidden">
        {liveMessage}
      </div>

      {/* Subtle visual toast */}
      {toastMessage && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-5 right-5 z-50 flex max-w-md items-center gap-2 rounded-xl border border-emerald-500/40 bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
