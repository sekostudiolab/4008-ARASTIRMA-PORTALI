import { useEffect, useRef } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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
  AlertTriangle,
  Award,
  Check,
  FileText,
  Lightbulb,
  Plus,
  Sparkles,
  Star,
  Wrench,
  X,
} from 'lucide-react';
import {
  computeUserScoreTotal,
  RUBRIC_CRITERIA,
  USER_SCORE_CRITERIA,
} from '@/data/proposals';
import type { AiProposal, ProposalUserScore } from '@/types/proposals';
import { AccessibleChartCard } from '@/components/AccessibleChartCard';

interface AiProposalDetailDrawerProps {
  proposal: AiProposal | null;
  isSelectedForCompare: boolean;
  userScore?: ProposalUserScore;
  note: string;
  archiveCodeSet: Set<string>;
  onClose: () => void;
  onToggleCompare: (proposalId: string) => void;
  onUpdateScore: (
    proposalId: string,
    field: keyof ProposalUserScore,
    value: number,
  ) => void;
  onUpdateNote: (proposalId: string, value: string) => void;
  onOpenArchiveProject: (code: string) => void;
  onNotify: (message: string) => void;
}

export function AiProposalDetailDrawer({
  proposal,
  isSelectedForCompare,
  userScore,
  note,
  archiveCodeSet,
  onClose,
  onToggleCompare,
  onUpdateScore,
  onUpdateNote,
  onOpenArchiveProject,
  onNotify,
}: AiProposalDetailDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (proposal && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!proposal && dialog.open) {
      dialog.close();
    }
  }, [proposal]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native <dialog closedby="any">
    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  const userTotal = computeUserScoreTotal(userScore);
  const isGemini = proposal?.source === 'gemini-neon';

  const radarData =
    proposal?.rubricScores
      ? RUBRIC_CRITERIA.map((c) => {
          const val = proposal.rubricScores![c.key];
          return {
            criterion: `${c.label} (/${c.max})`,
            pct: Math.round((val / c.max) * 100),
            raw: `${val} / ${c.max}`,
          };
        })
      : [];

  const geminiOpsData = proposal
    ? [
        {
          metric: 'Katılımcı (üst)',
          value: proposal.participantsMax,
          maxRef: 30,
          pct: Math.round((proposal.participantsMax / 30) * 100),
          detail: proposal.participantsLabel,
          fill: '#4f46e5',
        },
        {
          metric: 'Toplam Gün',
          value: proposal.totalDays,
          maxRef: 10,
          pct: Math.round((proposal.totalDays / 10) * 100),
          detail: `${proposal.periods} dönem × ${proposal.daysPerPeriod} gün`,
          fill: '#6366f1',
        },
        {
          metric: 'Cihaz Adedi',
          value: proposal.devicesCount ?? 0,
          maxRef: 25,
          pct: proposal.devicesCount !== null ? Math.round((proposal.devicesCount / 25) * 100) : 0,
          detail: proposal.devicesLabel,
          fill: proposal.devicesCount !== null ? '#7c3aed' : '#94a3b8',
        },
        {
          metric: 'Kurulum Kolaylığı',
          value: proposal.setupEaseLevel ?? 0,
          maxRef: 5,
          pct: proposal.setupEaseLevel !== null ? Math.round((proposal.setupEaseLevel / 5) * 100) : 0,
          detail: proposal.setupEaseLabel ?? 'Belirtilmedi',
          fill: '#0284c7',
        },
      ]
    : [];

  return (
    <dialog
      ref={dialogRef}
      className="project-drawer"
      aria-labelledby="drawer-proposal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {proposal && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-color)] bg-[var(--bg-subtle)] px-5 py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-bold ${
                    isGemini
                      ? 'bg-indigo-100 text-indigo-900'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {proposal.sourceLabel}
                </span>
                <span className="rounded bg-slate-900 px-2 py-0.5 text-white">
                  {proposal.id}
                </span>
                {proposal.totalScore !== null && proposal.rankInSource !== null && (
                  <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-white font-bold">
                    {proposal.totalScore}/100 · Sıra #{proposal.rankInSource}
                  </span>
                )}
                {proposal.plusOneBonus && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-amber-900 font-bold">
                    <Award className="h-3 w-3" aria-hidden="true" />
                    +1 Ek Puan
                  </span>
                )}
              </div>
              <h1
                id="drawer-proposal-title"
                className="mt-2 text-lg font-bold leading-snug text-[var(--text-primary)]"
              >
                {proposal.fullTitle}
              </h1>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Proje önerisi detay çekmecesini kapat"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            {/* Top actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                aria-pressed={isSelectedForCompare}
                onClick={() => {
                  onToggleCompare(proposal.id);
                  onNotify(
                    isSelectedForCompare
                      ? `${proposal.id} karşılaştırma listesinden çıkarıldı.`
                      : `${proposal.id} (${proposal.shortTitle}) karşılaştırma listesine eklendi.`,
                  );
                }}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  isSelectedForCompare
                    ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'border-indigo-700 bg-indigo-700 text-white hover:bg-indigo-800'
                }`}
              >
                {isSelectedForCompare ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Karşılaştırma Listesinde</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Karşılaştırmaya Ekle</span>
                  </>
                )}
              </button>
              {userTotal !== null && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  Kişisel Karar Puanın: {userTotal} / 20
                </span>
              )}
            </div>

            {/* Dedicated Large Chart */}
            {!isGemini && proposal.rubricScores ? (
              <AccessibleChartCard
                title={`${proposal.id} Ön Değerlendirme Rubriği (${proposal.totalScore}/100)`}
                subtitle="Normalize edilmiş yüzde değerleri radar ekseninde gösterilir; ham kesirler veri tablosunda ve ipucunda yer alır. Bu puanlar TÜBİTAK'ın resmî puanlaması değildir."
                columns={[
                  { key: 'criterion', label: 'Ölçüt' },
                  { key: 'raw', label: 'Ham Puan', align: 'right' },
                  { key: 'pct', label: 'Doluluk (%)', align: 'right' },
                ]}
                rows={radarData.map((r) => ({
                  criterion: r.criterion,
                  raw: r.raw,
                  pct: `%${r.pct}`,
                }))}
              >
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData} outerRadius="74%">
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
                        labelStyle={{ color: '#0f172a', fontWeight: 700, marginBottom: '2px' }}
                        itemStyle={{ color: '#065f46', fontWeight: 600 }}
                        formatter={(_v, _n, item) => [
                          `${(item?.payload as { raw?: string })?.raw} (%${(item?.payload as { pct?: number })?.pct})`,
                          proposal.shortTitle,
                        ]}
                      />
                      <Radar
                        name={proposal.shortTitle}
                        dataKey="pct"
                        stroke="#059669"
                        fill="#10b981"
                        fillOpacity={0.35}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </AccessibleChartCard>
            ) : (
              <AccessibleChartCard
                title={`${proposal.id} Operasyonel Ölçek & Kurulum Profili`}
                subtitle="Gemini Neon kaynağı /100 sayısal puanlama içermez. Grafik yalnızca kaynaktaki gerçek katılımcı, gün, cihaz ve kurulum kolaylığı düzeyini gösterir."
                columns={[
                  { key: 'metric', label: 'Parametre' },
                  { key: 'detail', label: 'Kaynak Değeri' },
                  { key: 'pct', label: 'Görsel Ölçek (%)', align: 'right' },
                ]}
                rows={geminiOpsData.map((d) => ({
                  metric: d.metric,
                  detail: d.detail,
                  pct: d.metric === 'Cihaz Adedi' && proposal.devicesCount === null ? 'Belirtilmedi' : `%${d.pct}`,
                }))}
              >
                <div className="h-[240px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={geminiOpsData}
                      layout="vertical"
                      margin={{ top: 8, right: 20, bottom: 8, left: 10 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                      <XAxis
                        type="number"
                        domain={[0, 100]}
                        tick={{ fill: 'var(--text-primary)', fontSize: 11 }}
                        unit="%"
                      />
                      <YAxis
                        type="category"
                        dataKey="metric"
                        width={110}
                        tick={{ fill: 'var(--text-primary)', fontSize: 11, fontWeight: 600 }}
                      />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (!active || !payload || payload.length === 0) return null;
                          const row = payload[0]?.payload as { metric?: string; detail?: string; fill?: string } | undefined;
                          if (!row) return null;
                          return (
                            <div className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-lg">
                              <div className="font-bold text-slate-900">{row.metric}</div>
                              <div className="mt-0.5 flex items-center gap-1.5 font-semibold text-slate-700">
                                <span
                                  className="inline-block h-2 w-2 rounded-full"
                                  style={{ backgroundColor: row.fill ?? '#4f46e5' }}
                                  aria-hidden="true"
                                />
                                <span>{row.detail}</span>
                              </div>
                            </div>
                          );
                        }}
                      />
                      <Bar dataKey="pct" radius={[0, 6, 6, 0]} barSize={22}>
                        {geminiOpsData.map((d) => (
                          <Cell key={d.metric} fill={d.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </AccessibleChartCard>
            )}

            {/* Metadata Grid */}
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">Hedef Tanı ve Yaş</dt>
                <dd className="mt-1 text-sm font-medium">
                  {proposal.disabilityGroup} ({proposal.ageRange})
                </dd>
              </div>
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">Katılımcı & Süre</dt>
                <dd className="mt-1 text-sm font-medium">{proposal.participantsLabel}</dd>
              </div>
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">Cihaz İhtiyacı</dt>
                <dd className="mt-1 text-sm font-medium">{proposal.devicesLabel}</dd>
              </div>
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">
                  {proposal.callArea ? 'Çağrı Alanı' : 'Çağrı Amaçları'}
                </dt>
                <dd className="mt-1 text-sm font-medium">
                  {proposal.callArea ?? proposal.callObjectives.join(', ')}
                </dd>
              </div>
              {proposal.keyExperts && (
                <div className="portal-card rounded-lg p-3">
                  <dt className="text-xs font-semibold text-slate-500">Kilit Uzmanlar</dt>
                  <dd className="mt-1 text-sm font-medium">{proposal.keyExperts}</dd>
                </div>
              )}
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">
                  {proposal.similarityTo126B232 ? '126B232 Benzerlik Riski' : '+1 Ek Puan & Kurulum'}
                </dt>
                <dd className="mt-1 text-sm font-medium">
                  {proposal.similarityTo126B232 ??
                    `${proposal.plusOneBonusNote}${proposal.setupEaseLabel ? ` · Kurulum: ${proposal.setupEaseLabel}` : ''}`}
                </dd>
              </div>
            </dl>

            {/* Verbatim Narrative Sections */}
            <section className="portal-surface rounded-xl p-4 space-y-2">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                <Lightbulb className="h-4 w-4 text-indigo-700" aria-hidden="true" />
                Temel Fikir
              </h2>
              <p className="text-sm leading-relaxed">{proposal.coreIdea}</p>
            </section>

            {proposal.sampleTask && (
              <section className="portal-card rounded-xl p-4 space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Örnek Görev / Uygulama Kurgusu
                </h2>
                <p className="text-sm leading-relaxed">{proposal.sampleTask}</p>
              </section>
            )}

            {proposal.fiveDayPlan.length > 0 && (
              <section className="portal-card rounded-xl p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
                  5 Günlük Örnek Uygulama Akışı
                </h2>
                <ol className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                  {proposal.fiveDayPlan.map((step, i) => (
                    <li
                      key={step}
                      className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 text-xs"
                    >
                      <span className="block font-extrabold text-emerald-900">
                        {i + 1}. Gün
                      </span>
                      <span className="mt-1 block font-medium text-slate-900">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className="portal-card rounded-xl p-4 space-y-2">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                <Wrench className="h-4 w-4 text-indigo-700" aria-hidden="true" />
                Yöntem ve Ücretsiz Araçlar
              </h2>
              <p className="text-sm leading-relaxed">{proposal.methodsAndTools}</p>
            </section>

            <section className="portal-card rounded-xl p-4 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Erişilebilirlik, Ekip ve Altyapı
              </h2>
              <p className="text-sm leading-relaxed">{proposal.accessibilityAndTeam}</p>
            </section>

            <section className="portal-card rounded-xl p-4 space-y-2">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                <FileText className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Çıktı ve Ölçme
              </h2>
              <p className="text-sm leading-relaxed">{proposal.outputsAndMeasurement}</p>
              {proposal.electronicOutput && (
                <p className="mt-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-950">
                  Elektronik Çıktı: {proposal.electronicOutput}
                </p>
              )}
            </section>

            <section className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                Özgünlük Farkı ve 4008 Arşiv Karşılaştırması
              </h2>
              <p className="text-sm leading-relaxed text-indigo-950">
                {proposal.originalityDiff}
              </p>
              {proposal.citedProjectCodes.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-indigo-900">
                    Anılan Projeler:
                  </span>
                  {proposal.citedProjectCodes.map((code) => {
                    const exists = archiveCodeSet.has(code.toUpperCase());
                    return exists ? (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onOpenArchiveProject(code)}
                        className="rounded-md border border-indigo-400 bg-white px-2.5 py-1 text-xs font-bold text-indigo-900 hover:bg-indigo-100 cursor-pointer"
                      >
                        {code} (Arşivde Aç)
                      </button>
                    ) : (
                      <span
                        key={code}
                        className="rounded-md border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700"
                      >
                        {code}
                      </span>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="rounded-xl border border-amber-300 bg-amber-50 p-4 space-y-1.5">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                Hakem Riski & Ön Koşullar
              </h2>
              <p className="text-sm leading-relaxed text-amber-950">
                {proposal.riskNote}
              </p>
            </section>

            {/* P01 Two-Group Alternative */}
            {proposal.twoGroupAlternative && (
              <section className="portal-card rounded-xl p-4 space-y-3 border-sky-300">
                <div>
                  <h2 className="text-sm font-bold text-sky-950">
                    P01 İçin İki Hedef Gruplu Alternatif Senaryo
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {proposal.twoGroupAlternative.note}
                  </p>
                </div>
                <div className="table-scroll-region rounded-lg border border-[var(--border-color)]">
                  <table className="w-full border-collapse text-xs">
                    <thead className="bg-sky-50">
                      <tr>
                        <th scope="col" className="border-b px-3 py-2 text-left font-bold">
                          Özellik
                        </th>
                        <th scope="col" className="border-b px-3 py-2 text-left font-bold">
                          1. Dönem
                        </th>
                        <th scope="col" className="border-b px-3 py-2 text-left font-bold">
                          2. Dönem
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {proposal.twoGroupAlternative.rows.map((row) => (
                        <tr
                          key={row.feature}
                          className="border-b border-[var(--border-color)] last:border-b-0 odd:bg-white even:bg-slate-50/50"
                        >
                          <th scope="row" className="px-3 py-2 text-left font-semibold">
                            {row.feature}
                          </th>
                          <td className="px-3 py-2">{row.period1}</td>
                          <td className="px-3 py-2">{row.period2}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {proposal.twoGroupAlternative.footerNote}
                </p>
              </section>
            )}

            {/* Personal Scoring & Notes */}
            <section className="portal-surface rounded-xl p-4 space-y-4 border-t-2 border-indigo-600">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
                  <Star className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  Kişisel Karar Puanlama (localStorage Kayıtlı)
                </h2>
                <span className="rounded-full bg-slate-900 px-3 py-0.5 text-xs font-bold text-white">
                  Toplam: {userTotal ?? 0} / 20
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {USER_SCORE_CRITERIA.map((crit) => {
                  const val = userScore?.[crit.key] ?? 0;
                  return (
                    <div key={crit.key} className="rounded-lg border border-[var(--border-color)] bg-white p-2.5">
                      <span className="block text-xs font-semibold text-slate-800 mb-1.5">
                        {crit.label}
                      </span>
                      <div className="flex items-center gap-1" role="group" aria-label={`${crit.label} puanı`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            aria-pressed={val === n}
                            onClick={() => onUpdateScore(proposal.id, crit.key, val === n ? 0 : n)}
                            className={`h-8 w-8 rounded-md border text-xs font-bold transition-colors cursor-pointer ${
                              val === n
                                ? 'border-amber-600 bg-amber-600 text-white'
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-amber-50'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <label
                  htmlFor={`drawer-note-${proposal.id}`}
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Bu öneri için kişisel notların (ekip, kurum, revizyon fikirleri)
                </label>
                <textarea
                  id={`drawer-note-${proposal.id}`}
                  rows={3}
                  value={note}
                  onChange={(e) => onUpdateNote(proposal.id, e.target.value)}
                  placeholder="Örn: Çayırova RAM kapasitesi doğrulanacak; GTÜ BT bölümünden uzman aranacak..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
                />
              </div>
            </section>
          </div>
        </>
      )}
    </dialog>
  );
}
