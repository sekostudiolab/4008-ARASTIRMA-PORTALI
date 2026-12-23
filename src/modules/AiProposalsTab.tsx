import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  Copy,
  Filter,
  Scale,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALL_PROPOSAL_DISABILITIES,
  ALL_PROPOSALS,
  CHATGPT_PROPOSALS,
  computeUserScoreTotal,
  GEMINI_PROPOSALS,
  PROPOSALS_BY_ID,
  PROPOSALS_DATA,
  RUBRIC_CRITERIA,
  USER_SCORE_CRITERIA,
} from '@/data/proposals';
import type {
  AiProposal,
  ProposalSource,
  ProposalUserScore,
} from '@/types/proposals';
import { copyToClipboard } from '@/utils/exportData';
import { matchesTurkishSearch } from '@/utils/turkish';
import { AccessibleChartCard } from '@/components/AccessibleChartCard';
import { AiProposalCard } from '@/components/AiProposalCard';
import { AiProposalDetailDrawer } from '@/components/AiProposalDetailDrawer';

interface AiProposalsTabProps {
  compareIds: string[];
  proposalNotes: Record<string, string>;
  proposalUserScores: Record<string, ProposalUserScore>;
  archiveCodeSet: Set<string>;
  onToggleCompare: (proposalId: string) => void;
  onSetCompareIds: (ids: string[]) => void;
  onClearCompare: () => void;
  onUpdateNote: (proposalId: string, value: string) => void;
  onUpdateScore: (
    proposalId: string,
    field: keyof ProposalUserScore,
    value: number,
  ) => void;
  onOpenArchiveProject: (code: string) => void;
  onNotify: (message: string) => void;
}

type SortOption =
  | 'default'
  | 'chatgpt-score'
  | 'user-score'
  | 'participants'
  | 'days'
  | 'devices';

const RADAR_COLORS = [
  '#059669',
  '#4f46e5',
  '#d97706',
  '#dc2626',
  '#0284c7',
  '#7c3aed',
  '#0f766e',
  '#be123c',
];

function buildComparisonMarkdown(
  selected: AiProposal[],
  scores: Record<string, ProposalUserScore>,
  notes: Record<string, string>,
): string {
  const lines: string[] = [
    '# TÜBİTAK 4008 — YZ Proje Önerileri Karşılaştırma Özeti',
    `> Tarih: ${new Date().toLocaleDateString('tr-TR')} · Karşılaştırılan öneri sayısı: ${selected.length}`,
    '',
  ];

  const header = ['Ölçüt', ...selected.map((p) => `${p.id} (${p.sourceLabel})`)];
  lines.push(`| ${header.join(' | ')} |`);
  lines.push(`| ${header.map(() => '---').join(' | ')} |`);

  const addRow = (label: string, fn: (p: AiProposal) => string) => {
    lines.push(
      `| **${label}** | ${selected.map((p) => fn(p).replace(/\|/g, '/').replace(/\n/g, ' ')).join(' | ')} |`,
    );
  };

  addRow('Proje Adı', (p) => p.shortTitle);
  addRow('Ön Değerlendirme / Ek Puan', (p) =>
    p.totalScore !== null
      ? `${p.totalScore}/100 (#${p.rankInSource})`
      : p.plusOneBonus
        ? '+1 Ek Puan (Rubrik puanı yok)'
        : '—',
  );
  addRow('Hedef Grup & Yaş', (p) => `${p.disabilityGroup} (${p.ageRange})`);
  addRow('Katılımcı & Süre', (p) => p.participantsLabel);
  addRow('Cihaz', (p) => p.devicesLabel);
  addRow('Çağrı Alanı / Amaçları', (p) => p.callArea ?? p.callObjectives.join(', '));
  addRow('Boşluk / 126B232 Risk', (p) =>
    p.similarityTo126B232
      ? `${p.inventoryGapLabel} · 126B232: ${p.similarityTo126B232}`
      : p.inventoryGapLabel,
  );
  addRow('Kurulum / Uzmanlar', (p) =>
    `${p.setupEaseLabel ? `${p.setupEaseLabel} · ` : ''}${p.keyExperts ?? '—'}`,
  );
  addRow('Elektronik Çıktı', (p) => p.electronicOutput ?? '—');
  addRow('Anılan 4008 Kodları', (p) =>
    p.citedProjectCodes.length > 0 ? p.citedProjectCodes.join(', ') : '—',
  );
  addRow('Kişisel Karar Puanı (/20)', (p) => {
    const t = computeUserScoreTotal(scores[p.id]);
    return t !== null ? `${t} / 20` : 'Puanlanmadı';
  });
  addRow('Kişisel Not', (p) => notes[p.id]?.trim() || '—');

  return lines.join('\n');
}

export function AiProposalsTab({
  compareIds,
  proposalNotes,
  proposalUserScores,
  archiveCodeSet,
  onToggleCompare,
  onSetCompareIds,
  onClearCompare,
  onUpdateNote,
  onUpdateScore,
  onOpenArchiveProject,
  onNotify,
}: AiProposalsTabProps) {
  const [sourceFilter, setSourceFilter] = useState<'all' | ProposalSource>('all');
  const [disabilityFilter, setDisabilityFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [detailProposal, setDetailProposal] = useState<AiProposal | null>(null);

  const selectedProposals = useMemo(
    () =>
      compareIds
        .map((id) => PROPOSALS_BY_ID.get(id))
        .filter((p): p is AiProposal => Boolean(p)),
    [compareIds],
  );

  const selectedChatGpt = useMemo(
    () => selectedProposals.filter((p) => p.rubricScores !== null),
    [selectedProposals],
  );

  const leaderIds = useMemo(() => {
    const scored = selectedProposals
      .map((p) => ({ id: p.id, total: computeUserScoreTotal(proposalUserScores[p.id]) ?? 0 }))
      .filter((x) => x.total > 0);
    if (scored.length === 0) return new Set<string>();
    const max = Math.max(...scored.map((x) => x.total));
    return new Set(scored.filter((x) => x.total === max).map((x) => x.id));
  }, [selectedProposals, proposalUserScores]);

  const filteredProposals = useMemo(() => {
    const base = ALL_PROPOSALS.filter((p) => {
      if (sourceFilter !== 'all' && p.source !== sourceFilter) return false;
      if (disabilityFilter !== 'all' && !p.disabilityKeys.includes(disabilityFilter)) return false;
      if (search.trim()) {
        const haystack = [
          p.id,
          p.shortTitle,
          p.fullTitle,
          p.themeSubtitle,
          p.disabilityGroup,
          p.coreIdea,
          p.methodsAndTools,
          p.originalityDiff,
          p.citedProjectCodes.join(' '),
          p.sourceLabel,
        ].join(' ');
        if (!matchesTurkishSearch(haystack, search)) return false;
      }
      return true;
    });

    const sorted = [...base];
    switch (sortBy) {
      case 'chatgpt-score':
        sorted.sort((a, b) => (b.totalScore ?? -1) - (a.totalScore ?? -1));
        break;
      case 'user-score':
        sorted.sort(
          (a, b) =>
            (computeUserScoreTotal(proposalUserScores[b.id]) ?? -1) -
            (computeUserScoreTotal(proposalUserScores[a.id]) ?? -1),
        );
        break;
      case 'participants':
        sorted.sort((a, b) => b.participantsMax - a.participantsMax);
        break;
      case 'days':
        sorted.sort((a, b) => b.totalDays - a.totalDays);
        break;
      case 'devices':
        sorted.sort((a, b) => (b.devicesCount ?? -1) - (a.devicesCount ?? -1));
        break;
      default:
        sorted.sort((a, b) => {
          if (a.source !== b.source) return a.source === 'gemini-neon' ? -1 : 1;
          return a.order - b.order;
        });
    }
    return sorted;
  }, [sourceFilter, disabilityFilter, search, sortBy, proposalUserScores]);

  // Portfolio Chart 1: ChatGPT 8 stacked horizontal rubric
  const chatgptStackedData = useMemo(
    () =>
      [...CHATGPT_PROPOSALS]
        .sort((a, b) => (b.totalScore ?? 0) - (a.totalScore ?? 0))
        .map((p) => ({
          id: p.id,
          label: `${p.id} ${p.shortTitle.slice(0, 22)}${p.shortTitle.length > 22 ? '…' : ''}`,
          originality: p.rubricScores?.originality ?? 0,
          callFit: p.rubricScores?.callFit ?? 0,
          feasibility: p.rubricScores?.feasibility ?? 0,
          measurability: p.rubricScores?.measurability ?? 0,
          impact: p.rubricScores?.impact ?? 0,
          total: p.totalScore ?? 0,
        })),
    [],
  );

  // Portfolio Chart 2: All 14 operational scale
  const operationalScaleData = useMemo(
    () =>
      ALL_PROPOSALS.map((p) => ({
        id: p.id,
        name: p.id,
        title: p.shortTitle,
        source: p.sourceLabel,
        participantsMax: p.participantsMax,
        totalDays: p.totalDays,
        devices: p.devicesCount ?? 0,
        devicesText: p.devicesCount !== null ? String(p.devicesCount) : 'Belirtilmedi',
      })),
    [],
  );

  // Portfolio Chart 3: Disability coverage matrix
  const disabilityMatrixData = useMemo(
    () =>
      ALL_PROPOSAL_DISABILITIES.map((group) => ({
        group: group.length > 26 ? `${group.slice(0, 25)}…` : group,
        fullGroup: group,
        gemini: GEMINI_PROPOSALS.filter((p) => p.disabilityKeys.includes(group)).length,
        chatgpt: CHATGPT_PROPOSALS.filter((p) => p.disabilityKeys.includes(group)).length,
      })),
    [],
  );

  // Dynamic Comparison Radar (when >= 2 ChatGPT proposals selected)
  const compareRadarData = useMemo(
    () =>
      RUBRIC_CRITERIA.map((c) => {
        const entry: Record<string, string | number> = {
          criterion: `${c.label} (/${c.max})`,
        };
        for (const p of selectedChatGpt) {
          entry[p.id] = p.rubricScores
            ? Math.round((p.rubricScores[c.key] / c.max) * 100)
            : 0;
        }
        return entry;
      }),
    [selectedChatGpt],
  );

  // Dynamic Comparison Operational Bar
  const compareOpsData = useMemo(
    () =>
      selectedProposals.map((p) => ({
        id: p.id,
        label: `${p.id} (${p.source === 'gemini-neon' ? 'GN' : 'GPT'})`,
        participants: p.participantsMax,
        days: p.totalDays,
        devices: p.devicesCount ?? 0,
        userScore: computeUserScoreTotal(proposalUserScores[p.id]) ?? 0,
      })),
    [selectedProposals, proposalUserScores],
  );

  const handleCopyMarkdown = async () => {
    if (selectedProposals.length === 0) return;
    const md = buildComparisonMarkdown(
      selectedProposals,
      proposalUserScores,
      proposalNotes,
    );
    const ok = await copyToClipboard(md);
    onNotify(
      ok
        ? `${selectedProposals.length} önerinin karşılaştırma tablosu Markdown olarak kopyalandı.`
        : 'Pano erişimi engellendi; lütfen tarayıcı izinlerini kontrol edin.',
    );
  };

  const openById = (id: string) => {
    const found = PROPOSALS_BY_ID.get(id);
    if (found) setDetailProposal(found);
  };

  const hasFilters =
    sourceFilter !== 'all' || disabilityFilter !== 'all' || search.trim() !== '';

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <section className="portal-card rounded-2xl p-5 sm:p-6 border-l-4 border-l-indigo-600">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-bold text-indigo-900">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Gemini Neon ({GEMINI_PROPOSALS.length})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-900">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                ChatGPT 6.3 Astra ({CHATGPT_PROPOSALS.length})
              </span>
              <span className="rounded-full border border-slate-300 bg-slate-50 px-3 py-0.5 text-xs font-semibold text-slate-700">
                {PROPOSALS_DATA.meta.locationContext}
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
              YZ Proje Önerileri & Karşılaştırma Stüdyosu ({ALL_PROPOSALS.length} Konsept)
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-4xl">
              İki farklı yapay zekâ modelinin ({PROPOSALS_DATA.meta.sourceFiles.geminiNeon.count} Gemini Neon + {PROPOSALS_DATA.meta.sourceFiles.chatgptAstra.count} ChatGPT 6.3 Astra) 284 doğrulanmış 4008 projesine dayanarak ürettiği tüm özgün önerileri kart bazlı grafikleriyle inceleyebilir, modeller arası birebir karşılaştırabilir ve kendi karar puanlarınızı kaydedebilirsiniz. {PROPOSALS_DATA.meta.deadlineNote}.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:shrink-0">
            <div className="portal-surface rounded-xl px-3.5 py-2.5 text-center">
              <div className="text-xl font-extrabold text-indigo-800">{ALL_PROPOSALS.length}</div>
              <div className="text-[11px] font-semibold text-[var(--text-secondary)]">Toplam Öneri</div>
            </div>
            <div className="portal-surface rounded-xl px-3.5 py-2.5 text-center">
              <div className="text-xl font-extrabold text-indigo-700">{GEMINI_PROPOSALS.length}</div>
              <div className="text-[11px] font-semibold text-[var(--text-secondary)]">Gemini Neon</div>
            </div>
            <div className="portal-surface rounded-xl px-3.5 py-2.5 text-center">
              <div className="text-xl font-extrabold text-emerald-700">{CHATGPT_PROPOSALS.length}</div>
              <div className="text-[11px] font-semibold text-[var(--text-secondary)]">ChatGPT Astra</div>
            </div>
            <div className="portal-surface rounded-xl px-3.5 py-2.5 text-center">
              <div className="text-xl font-extrabold text-amber-700">{selectedProposals.length}</div>
              <div className="text-[11px] font-semibold text-[var(--text-secondary)]">Karşılaştırmada</div>
            </div>
          </div>
        </div>
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
          <strong>Metodoloji Notu (Sıfır Uydurma):</strong> ChatGPT 6.3 Astra kaynağı <code>/100</code> ön değerlendirme rubriği içerir; Gemini Neon kaynağı ise <code>/100</code> puanı içermez (yalnızca boşluk durumu, çağrı amaçları, +1 ek puan ve 25 günde kurulum kolaylığı belirtir). İki modelin verileri birbirine karıştırılmadan, uydurma puan eklenmeden karşılaştırılır.
        </p>
      </section>

      {/* Portfolio Comparative Charts (3 Charts) */}
      <section aria-labelledby="portfolio-charts-heading" className="space-y-4">
        <h2 id="portfolio-charts-heading" className="text-base font-bold text-[var(--text-primary)]">
          Portföy Karşılaştırma Grafikleri (14 Öneri)
        </h2>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {/* Chart 1: ChatGPT 8 Stacked Rubric */}
          <AccessibleChartCard
            title="ChatGPT 6.3 Astra — Ön Değerlendirme Puan Dağılımı (/100)"
            subtitle="8 önerinin 5 ölçüt kırılımı (TÜBİTAK'ın resmî puanlaması değildir; bir çubuğa tıklayarak kartı açın)."
            interactiveHint="Etkileşimli: Detay için çubuğa tıklayın"
            columns={[
              { key: 'id', label: 'ID' },
              { key: 'originality', label: 'Özg./25', align: 'right' },
              { key: 'callFit', label: 'Çağrı/25', align: 'right' },
              { key: 'feasibility', label: 'Uyg./20', align: 'right' },
              { key: 'measurability', label: 'Ölç./15', align: 'right' },
              { key: 'impact', label: 'Etki/15', align: 'right' },
              { key: 'total', label: 'Toplam/100', align: 'right' },
            ]}
            rows={chatgptStackedData.map((r) => ({
              id: r.id,
              originality: r.originality,
              callFit: r.callFit,
              feasibility: r.feasibility,
              measurability: r.measurability,
              impact: r.impact,
              total: r.total,
            }))}
          >
            <div className="h-[310px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chatgptStackedData}
                  layout="vertical"
                  margin={{ top: 6, right: 18, bottom: 6, left: 6 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={{ fill: 'var(--text-primary)', fontSize: 11 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={165}
                    tick={{ fill: 'var(--text-primary)', fontSize: 11, fontWeight: 600 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      color: '#0f172a',
                      fontSize: '12px',
                      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.12)',
                    }}
                    labelStyle={{ color: '#0f172a', fontWeight: 700, marginBottom: '4px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  {RUBRIC_CRITERIA.map((c) => (
                    <Bar
                      key={c.key}
                      dataKey={c.key}
                      name={`${c.label} (/${c.max})`}
                      stackId="rubric"
                      fill={c.color}
                      className="cursor-pointer"
                      onClick={(data) => {
                        const id = (data as { id?: string })?.id;
                        if (id) openById(id);
                      }}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </AccessibleChartCard>

          {/* Chart 3: Disability group coverage matrix */}
          <AccessibleChartCard
            title="Tanı Grubu Kapsam Matrisi (Gemini Neon vs. ChatGPT 6.3 Astra)"
            subtitle="İki modelin hangi özel gereksinim gruplarında örtüştüğünü ve farklılaştığını gösterir."
            columns={[
              { key: 'group', label: 'Tanı Grubu' },
              { key: 'gemini', label: 'Gemini Neon', align: 'right' },
              { key: 'chatgpt', label: 'ChatGPT Astra', align: 'right' },
            ]}
            rows={disabilityMatrixData.map((r) => ({
              group: r.fullGroup,
              gemini: r.gemini,
              chatgpt: r.chatgpt,
            }))}
          >
            <div className="h-[310px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={disabilityMatrixData}
                  layout="vertical"
                  margin={{ top: 6, right: 20, bottom: 6, left: 6 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    domain={[0, 2]}
                    tick={{ fill: 'var(--text-primary)', fontSize: 11 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="group"
                    width={175}
                    tick={{ fill: 'var(--text-primary)', fontSize: 11, fontWeight: 600 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      color: '#0f172a',
                      fontSize: '12px',
                      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.12)',
                    }}
                    labelStyle={{ color: '#0f172a', fontWeight: 700, marginBottom: '4px' }}
                    labelFormatter={(_l, payload) =>
                      (payload?.[0]?.payload as { fullGroup?: string })?.fullGroup ?? ''
                    }
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="gemini" name="Gemini Neon" fill="#4f46e5" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="chatgpt" name="ChatGPT 6.3 Astra" fill="#059669" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </AccessibleChartCard>
        </div>

        {/* Chart 2: All 14 operational scale */}
        <AccessibleChartCard
          title="14 Önerinin Operasyonel Ölçek Karşılaştırması (Katılımcı, Gün ve Cihaz)"
          subtitle="Tüm Gemini Neon ve ChatGPT 6.3 Astra önerilerinin saha ölçeği (GN-03 için cihaz adedi kaynakta belirtilmediğinden 0 gösterilir)."
          interactiveHint="Etkileşimli: Detay çekmecesini açmak için çubuğa tıklayın"
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'source', label: 'Model' },
            { key: 'title', label: 'Proje Adı' },
            { key: 'participantsMax', label: 'Katılımcı (üst)', align: 'right' },
            { key: 'totalDays', label: 'Toplam Gün', align: 'right' },
            { key: 'devicesText', label: 'Cihaz', align: 'right' },
          ]}
          rows={operationalScaleData.map((r) => ({
            id: r.id,
            source: r.source,
            title: r.title,
            participantsMax: r.participantsMax,
            totalDays: r.totalDays,
            devicesText: r.devicesText,
          }))}
        >
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={operationalScaleData}
                margin={{ top: 10, right: 16, bottom: 8, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: 'var(--text-primary)', fontSize: 11, fontWeight: 700 }}
                />
                <YAxis tick={{ fill: 'var(--text-primary)', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    color: '#0f172a',
                    fontSize: '12px',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.12)',
                  }}
                  labelStyle={{ color: '#0f172a', fontWeight: 700, marginBottom: '4px' }}
                  labelFormatter={(_l, payload) => {
                    const p = payload?.[0]?.payload as {
                      id?: string;
                      title?: string;
                      source?: string;
                    };
                    return p ? `${p.id} — ${p.title} (${p.source})` : '';
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar
                  dataKey="participantsMax"
                  name="Katılımcı (üst sınır)"
                  fill="#4f46e5"
                  radius={[4, 4, 0, 0]}
                  className="cursor-pointer"
                  onClick={(d) => {
                    const id = (d as { id?: string })?.id;
                    if (id) openById(id);
                  }}
                />
                <Bar
                  dataKey="totalDays"
                  name="Toplam Uygulama Günü"
                  fill="#059669"
                  radius={[4, 4, 0, 0]}
                  className="cursor-pointer"
                  onClick={(d) => {
                    const id = (d as { id?: string })?.id;
                    if (id) openById(id);
                  }}
                />
                <Bar
                  dataKey="devices"
                  name="Cihaz / Tablet Adedi"
                  fill="#d97706"
                  radius={[4, 4, 0, 0]}
                  className="cursor-pointer"
                  onClick={(d) => {
                    const id = (d as { id?: string })?.id;
                    if (id) openById(id);
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AccessibleChartCard>
      </section>

      {/* Interactive Cross-Model Comparison Studio */}
      <section
        aria-labelledby="compare-studio-heading"
        className="portal-card rounded-2xl p-5 space-y-4 border-2 border-indigo-200"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2
              id="compare-studio-heading"
              className="flex items-center gap-2 text-lg font-extrabold text-[var(--text-primary)]"
            >
              <Scale className="h-5 w-5 text-indigo-700" aria-hidden="true" />
              Etkileşimli Karşılaştırma Stüdyosu ({selectedProposals.length} Seçili)
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Aşağıdaki tek tık eşleşmelerden birini seçin veya kartlardaki &ldquo;Karşılaştır&rdquo; butonlarıyla kendi listenizi oluşturun (tarayıcıda otomatik saklanır).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedProposals.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-indigo-700 bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-800 cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Karşılaştırmayı Markdown Kopyala</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClearCompare();
                    onNotify('Karşılaştırma seçimi temizlendi.');
                  }}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Seçimi Temizle</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* 1-Click Head-to-Head Presets */}
        <div className="flex flex-wrap gap-2">
          {PROPOSALS_DATA.headToHeadPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                onSetCompareIds(preset.proposalIds);
                onNotify(`Hazır eşleşme yüklendi: ${preset.label}`);
              }}
              title={preset.description}
              className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-900 hover:bg-indigo-100 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Quick toggle chips for all 14 proposals */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[var(--border-color)]">
          <span className="text-[11px] font-semibold text-[var(--text-secondary)] mr-1">
            Hızlı Seç / Çıkar:
          </span>
          {ALL_PROPOSALS.map((p) => {
            const active = compareIds.includes(p.id);
            const isGem = p.source === 'gemini-neon';
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleCompare(p.id)}
                className={`rounded-md border px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                  active
                    ? isGem
                      ? 'border-indigo-700 bg-indigo-700 text-white'
                      : 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {p.id}
              </button>
            );
          })}
        </div>

        {selectedProposals.length < 2 ? (
          <div className="portal-surface rounded-xl p-6 text-center text-sm text-[var(--text-secondary)]">
            <p className="font-semibold text-[var(--text-primary)]">
              Yan yana karşılaştırma grafikleri ve tablosu için en az 2 proje önerisi seçin.
            </p>
            <p className="mt-1 text-xs">
              Yukarıdaki hazır &ldquo;Dil & Konuşma (GN-01 vs P08)&rdquo; veya &ldquo;Öncelikli İlk 3&apos;ler&rdquo; butonlarına tıklayarak hemen başlayabilirsiniz.
            </p>
          </div>
        ) : (
          <div className="space-y-5 pt-2">
            {/* Dynamic Side-by-Side Comparison Charts */}
            <div
              className={`grid grid-cols-1 gap-5 ${
                selectedChatGpt.length >= 2 ? 'xl:grid-cols-2' : ''
              }`}
            >
              {selectedChatGpt.length >= 2 && (
                <AccessibleChartCard
                  title="Seçili ChatGPT Astra Önerileri — Üst Üste Radar Karşılaştırması"
                  subtitle="Ham rubrik puanlarının yüzde karşılığı (%). Modeller arası adil karşılaştırma için yalnızca rubrik puanı bulunan öneriler çizilir."
                  columns={[
                    { key: 'criterion', label: 'Ölçüt' },
                    ...selectedChatGpt.map((p) => ({
                      key: p.id,
                      label: p.id,
                      align: 'right' as const,
                    })),
                  ]}
                  rows={compareRadarData.map((row) => {
                    const formatted: Record<string, string | number> = {
                      criterion: row.criterion,
                    };
                    for (const p of selectedChatGpt) {
                      formatted[p.id] = `%${row[p.id]}`;
                    }
                    return formatted;
                  })}
                >
                  <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={compareRadarData} outerRadius="72%">
                        <PolarGrid stroke="var(--border-strong)" />
                        <PolarAngleAxis
                          dataKey="criterion"
                          tick={{ fill: 'var(--text-primary)', fontSize: 11, fontWeight: 600 }}
                        />
                        <PolarRadiusAxis
                          angle={90}
                          domain={[0, 100]}
                          tick={{ fill: 'var(--text-secondary)', fontSize: 10 }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#ffffff',
                            border: '1px solid #cbd5e1',
                            borderRadius: '8px',
                            color: '#0f172a',
                            fontSize: '12px',
                            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.12)',
                          }}
                          labelStyle={{ color: '#0f172a', fontWeight: 700, marginBottom: '4px' }}
                          formatter={(val, name) => [`%${val}`, String(name)]}
                        />
                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                        {selectedChatGpt.map((p, idx) => (
                          <Radar
                            key={p.id}
                            name={`${p.id} (${p.totalScore}/100)`}
                            dataKey={p.id}
                            stroke={RADAR_COLORS[idx % RADAR_COLORS.length]}
                            fill={RADAR_COLORS[idx % RADAR_COLORS.length]}
                            fillOpacity={0.18}
                            strokeWidth={2}
                          />
                        ))}
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </AccessibleChartCard>
              )}

              <AccessibleChartCard
                title="Seçili Öneriler — Operasyonel Ölçek & Kişisel Karar Puanı"
                subtitle="Katılımcı üst sınırı, toplam uygulama günü, cihaz adedi ve sizin verdiğiniz /20 karar puanı."
                columns={[
                  { key: 'label', label: 'Öneri' },
                  { key: 'participants', label: 'Katılımcı', align: 'right' },
                  { key: 'days', label: 'Gün', align: 'right' },
                  { key: 'devices', label: 'Cihaz', align: 'right' },
                  { key: 'userScore', label: 'Kişisel /20', align: 'right' },
                ]}
                rows={compareOpsData.map((r) => ({
                  label: r.label,
                  participants: r.participants,
                  days: r.days,
                  devices: r.devices,
                  userScore: r.userScore,
                }))}
              >
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={compareOpsData}
                      margin={{ top: 10, right: 16, bottom: 8, left: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                      <XAxis
                        dataKey="label"
                        tick={{ fill: 'var(--text-primary)', fontSize: 11, fontWeight: 700 }}
                      />
                      <YAxis tick={{ fill: 'var(--text-primary)', fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#ffffff',
                          border: '1px solid #cbd5e1',
                          borderRadius: '8px',
                          color: '#0f172a',
                          fontSize: '12px',
                          boxShadow: '0 4px 12px rgba(15, 23, 42, 0.12)',
                        }}
                        labelStyle={{ color: '#0f172a', fontWeight: 700, marginBottom: '4px' }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Bar dataKey="participants" name="Katılımcı" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="days" name="Toplam Gün" fill="#059669" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="devices" name="Cihaz" fill="#0284c7" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="userScore" name="Kişisel Puan (/20)" fill="#d97706" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </AccessibleChartCard>
            </div>

            {/* Structured Side-by-Side Comparison Table */}
            <div
              className="table-scroll-region rounded-xl border border-[var(--border-color)]"
              tabIndex={0}
              role="region"
              aria-label="Seçili proje önerileri karşılaştırma tablosu"
            >
              <table className="w-full min-w-[780px] border-collapse text-xs">
                <caption className="sr-only">Seçili proje önerilerinin yan yana karşılaştırma tablosu</caption>
                <thead className="bg-[var(--bg-subtle)]">
                  <tr>
                    <th
                      scope="col"
                      className="sticky left-0 z-10 w-[180px] border-b border-r border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2.5 text-left font-bold"
                    >
                      Karşılaştırma Ölçütü
                    </th>
                    {selectedProposals.map((p) => {
                      const isLeader = leaderIds.has(p.id);
                      return (
                        <th
                          key={p.id}
                          scope="col"
                          className={`min-w-[230px] border-b border-r last:border-r-0 border-[var(--border-color)] px-3 py-2.5 text-left align-top ${
                            isLeader ? 'bg-amber-50' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span
                                className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                  p.source === 'gemini-neon'
                                    ? 'bg-indigo-100 text-indigo-900'
                                    : 'bg-emerald-100 text-emerald-900'
                                }`}
                              >
                                {p.sourceLabel} · {p.id}
                              </span>
                              <button
                                type="button"
                                onClick={() => setDetailProposal(p)}
                                className="mt-1 block text-left text-xs font-extrabold text-[var(--text-primary)] hover:underline cursor-pointer"
                              >
                                {p.shortTitle}
                              </button>
                              {isLeader && (
                                <span className="mt-1 inline-flex items-center gap-1 rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-950">
                                  <Star className="h-3 w-3" aria-hidden="true" />
                                  Kişisel Favori Lider
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onToggleCompare(p.id)}
                              aria-label={`${p.id} önerisini karşılaştırmadan çıkar`}
                              className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)] bg-white">
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Puan / +1 Ek Puan
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        {p.totalScore !== null ? (
                          <span className="font-bold text-emerald-800">
                            {p.totalScore}/100 (Sıra #{p.rankInSource})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-bold text-amber-900">
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            +1 Ek Puan (Rubrik /100 yok)
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Hedef Grup & Yaş
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        {p.disabilityGroup} ({p.ageRange})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Katılımcı & Süre
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        {p.participantsLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Cihaz İhtiyacı
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        {p.devicesLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Çağrı Alanı / Amaçları
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        {p.callArea ?? p.callObjectives.join(', ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Boşluk / 126B232 Riski
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        <div>{p.inventoryGapLabel}</div>
                        {p.similarityTo126B232 && (
                          <div className="mt-1 font-semibold text-amber-900">
                            126B232: {p.similarityTo126B232}
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Kurulum / Kilit Uzman
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        {p.setupEaseLabel && (
                          <div className="font-semibold text-indigo-900">
                            Kurulum: {p.setupEaseLabel}
                          </div>
                        )}
                        <div>{p.keyExperts ?? '—'}</div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Temel Fikir
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top leading-relaxed">
                        {p.coreIdea}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Yöntem ve Araçlar
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top leading-relaxed">
                        {p.methodsAndTools}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Çıktı ve Ölçme
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top leading-relaxed">
                        {p.outputsAndMeasurement}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Elektronik Çıktı
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top font-medium">
                        {p.electronicOutput ?? '—'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Hakem Riski
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top text-amber-950">
                        {p.riskNote}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Anılan 4008 Kodları
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        {p.citedProjectCodes.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {p.citedProjectCodes.map((code) =>
                              archiveCodeSet.has(code.toUpperCase()) ? (
                                <button
                                  key={code}
                                  type="button"
                                  onClick={() => onOpenArchiveProject(code)}
                                  className="rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 cursor-pointer"
                                >
                                  {code}
                                </button>
                              ) : (
                                <span
                                  key={code}
                                  className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold"
                                >
                                  {code}
                                </span>
                              ),
                            )}
                          </div>
                        ) : (
                          '—'
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-amber-50/40">
                    <th scope="row" className="sticky left-0 bg-amber-50 border-r px-3 py-2 text-left font-bold">
                      Kişisel Karar Puanı (4×1–5)
                    </th>
                    {selectedProposals.map((p) => {
                      const s = proposalUserScores[p.id];
                      const total = computeUserScoreTotal(s) ?? 0;
                      return (
                        <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top space-y-2">
                          <div className="font-extrabold text-amber-900">
                            Toplam: {total} / 20
                          </div>
                          {USER_SCORE_CRITERIA.map((c) => {
                            const val = s?.[c.key] ?? 0;
                            return (
                              <div key={c.key} className="space-y-0.5">
                                <span className="block text-[10px] font-semibold text-slate-700">
                                  {c.label}
                                </span>
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4, 5].map((n) => (
                                    <button
                                      key={n}
                                      type="button"
                                      aria-pressed={val === n}
                                      onClick={() => onUpdateScore(p.id, c.key, val === n ? 0 : n)}
                                      className={`h-6 w-6 rounded border text-[10px] font-bold cursor-pointer ${
                                        val === n
                                          ? 'border-amber-600 bg-amber-600 text-white'
                                          : 'border-slate-300 bg-white text-slate-700 hover:bg-amber-100'
                                      }`}
                                    >
                                      {n}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <th scope="row" className="sticky left-0 bg-[var(--bg-subtle)] border-r px-3 py-2 text-left font-bold">
                      Kişisel Not
                    </th>
                    {selectedProposals.map((p) => (
                      <td key={p.id} className="border-r last:border-r-0 px-3 py-2 align-top">
                        <textarea
                          rows={2}
                          value={proposalNotes[p.id] ?? ''}
                          onChange={(e) => onUpdateNote(p.id, e.target.value)}
                          aria-label={`${p.id} kişisel notu`}
                          placeholder="Not ekle..."
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                        />
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Filter Toolbar & 14 Proposal Cards Grid */}
      <section aria-labelledby="proposal-cards-heading" className="space-y-4">
        <div className="portal-card rounded-2xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="proposal-cards-heading"
              className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)]"
            >
              <Filter className="h-4 w-4 text-indigo-700" aria-hidden="true" />
              Tüm Proje Önerisi Kartları ({filteredProposals.length} / {ALL_PROPOSALS.length})
            </h2>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSourceFilter('all');
                  setDisabilityFilter('all');
                  setSearch('');
                }}
                className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: `Tümü (${ALL_PROPOSALS.length})` },
              { id: 'gemini-neon' as const, label: `Gemini Neon (${GEMINI_PROPOSALS.length})` },
              { id: 'chatgpt-astra' as const, label: `ChatGPT 6.3 Astra (${CHATGPT_PROPOSALS.length})` },
            ].map((chip) => {
              const active = sourceFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSourceFilter(chip.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <label htmlFor="proposal-search" className="sr-only">
                Önerilerde ara
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="proposal-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ID, başlık, yöntem, araç, 4008 kodu ara..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm"
              />
            </div>
            <div>
              <label htmlFor="proposal-disability-filter" className="sr-only">
                Tanı grubuna göre filtrele
              </label>
              <select
                id="proposal-disability-filter"
                value={disabilityFilter}
                onChange={(e) => setDisabilityFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="all">Tüm Tanı Grupları</option>
                {ALL_PROPOSAL_DISABILITIES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="proposal-sort" className="sr-only">
                Sıralama
              </label>
              <select
                id="proposal-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="default">Sıralama: Model & Öneri Sırası</option>
                <option value="chatgpt-score">ChatGPT Ön Puanı (Yüksek → Düşük)</option>
                <option value="user-score">Kişisel Karar Puanı (Yüksek → Düşük)</option>
                <option value="participants">Katılımcı Sayısı (Çok → Az)</option>
                <option value="days">Toplam Gün (Çok → Az)</option>
                <option value="devices">Cihaz Adedi (Çok → Az)</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProposals.length === 0 ? (
          <div className="portal-card rounded-2xl p-8 text-center text-sm text-[var(--text-secondary)]">
            Arama/filtre ölçütlerinize uyan proje önerisi bulunamadı.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {filteredProposals.map((proposal) => (
              <AiProposalCard
                key={proposal.id}
                proposal={proposal}
                isSelectedForCompare={compareIds.includes(proposal.id)}
                userScore={proposalUserScores[proposal.id]}
                archiveCodeSet={archiveCodeSet}
                onToggleCompare={onToggleCompare}
                onOpenDetail={setDetailProposal}
                onOpenArchiveProject={onOpenArchiveProject}
              />
            ))}
          </div>
        )}
      </section>

      {/* Collapsible Strategic Context Reference Panels */}
      <section aria-labelledby="strategic-ref-heading" className="space-y-3">
        <h2 id="strategic-ref-heading" className="text-base font-bold text-[var(--text-primary)]">
          Kaynak Raporların Stratejik Bağlam & Öz-Denetim Notları
        </h2>

        <details className="portal-card rounded-2xl group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-5 py-4 text-sm font-bold text-indigo-950">
            <span>Gemini Neon — 284 Proje Boşluk Röntgeni (9 Alan), Kocaeli Bulgusu ve 4 Risk Özeti</span>
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="border-t border-[var(--border-color)] px-5 py-4 space-y-4">
            <div className="table-scroll-region rounded-lg border border-[var(--border-color)]">
              <table className="w-full min-w-[700px] border-collapse text-xs">
                <thead className="bg-[var(--bg-subtle)]">
                  <tr>
                    <th scope="col" className="border-b px-3 py-2 text-left font-bold">Alan / Kategori</th>
                    <th scope="col" className="border-b px-3 py-2 text-left font-bold">284 & 17 YZ Durumu</th>
                    <th scope="col" className="border-b px-3 py-2 text-left font-bold">2026 Jüri Stratejisi</th>
                    <th scope="col" className="border-b px-3 py-2 text-left font-bold">Özgünlük / Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {PROPOSALS_DATA.geminiGapRontgen.map((row) => (
                    <tr key={row.category}>
                      <th scope="row" className="px-3 py-2 text-left font-semibold align-top">
                        {row.category}
                      </th>
                      <td className="px-3 py-2 align-top">{row.status}</td>
                      <td className="px-3 py-2 align-top font-medium">{row.strategy2026}</td>
                      <td className="px-3 py-2 align-top whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            row.level === 'saturated'
                              ? 'bg-rose-100 text-rose-900'
                              : row.level === 'caution'
                                ? 'bg-amber-100 text-amber-900'
                                : row.level === 'white-space'
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : 'bg-sky-100 text-sky-900'
                          }`}
                        >
                          {row.originalityRisk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {PROPOSALS_DATA.geminiStructuralFindings.map((item) => (
                <div key={item.title} className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-xs">
                  <h3 className="font-bold text-indigo-950">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-indigo-900">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {PROPOSALS_DATA.geminiRiskSummary.map((item) => (
                <div key={item.title} className="portal-surface rounded-xl p-3.5 text-xs">
                  <h3 className="font-bold text-[var(--text-primary)]">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </details>

        <details className="portal-card rounded-2xl group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-5 py-4 text-sm font-bold text-emerald-950">
            <span>ChatGPT 6.3 Astra — İlk 3 Öncelik Gerekçesi, 5 Karar Öncesi Kontrol ve 4 Tasarım Kararı</span>
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="border-t border-[var(--border-color)] px-5 py-4 space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {PROPOSALS_DATA.chatgptTopPriorities.map((row) => (
                <div key={row.candidateId} className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-emerald-950">{row.priority}</span>
                    <button
                      type="button"
                      onClick={() => openById(row.candidateId)}
                      className="rounded bg-emerald-700 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-emerald-800 cursor-pointer"
                    >
                      {row.candidateId} Aç
                    </button>
                  </div>
                  <p className="text-emerald-950 leading-relaxed">{row.evidenceNeeded}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="portal-surface rounded-xl p-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Karar Öncesi 5 Kontrol
                </h3>
                <ul className="space-y-2 text-xs">
                  {PROPOSALS_DATA.chatgptPreDecisionChecks.map((chk) => (
                    <li key={chk.title} className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>{chk.title}:</strong> {chk.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="portal-surface rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  4 Tasarım Kararı
                </h3>
                <ol className="list-decimal space-y-2 pl-4 text-xs">
                  {PROPOSALS_DATA.chatgptDesignDecisions.map((dec) => (
                    <li key={dec.title}>
                      <strong>{dec.title}:</strong> {dec.detail}
                    </li>
                  ))}
                </ol>
                <div className="border-t border-[var(--border-color)] pt-2.5">
                  <h4 className="text-[11px] font-bold text-slate-600 mb-1">
                    Özgünlük Fırsatları Tablosu (Kaynak Özet)
                  </h4>
                  <ul className="space-y-1 text-[11px] text-[var(--text-secondary)]">
                    {PROPOSALS_DATA.chatgptOpportunities.map((o) => (
                      <li key={o.theme}>
                        <strong>[{o.visibility}]</strong> {o.theme} → <em>{o.decision}</em>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </details>
      </section>

      {/* Proposal Detail Drawer */}
      <AiProposalDetailDrawer
        proposal={detailProposal}
        isSelectedForCompare={detailProposal ? compareIds.includes(detailProposal.id) : false}
        userScore={detailProposal ? proposalUserScores[detailProposal.id] : undefined}
        note={detailProposal ? proposalNotes[detailProposal.id] ?? '' : ''}
        archiveCodeSet={archiveCodeSet}
        onClose={() => setDetailProposal(null)}
        onToggleCompare={onToggleCompare}
        onUpdateScore={onUpdateScore}
        onUpdateNote={onUpdateNote}
        onOpenArchiveProject={onOpenArchiveProject}
        onNotify={onNotify}
      />
    </div>
  );
}
