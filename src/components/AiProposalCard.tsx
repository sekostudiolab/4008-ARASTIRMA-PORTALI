import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  Award,
  Check,
  Clock,
  Eye,
  Monitor,
  Plus,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { computeUserScoreTotal, RUBRIC_CRITERIA } from '@/data/proposals';
import type { AiProposal, ProposalUserScore } from '@/types/proposals';

interface AiProposalCardProps {
  proposal: AiProposal;
  isSelectedForCompare: boolean;
  userScore?: ProposalUserScore;
  archiveCodeSet: Set<string>;
  onToggleCompare: (proposalId: string) => void;
  onOpenDetail: (proposal: AiProposal) => void;
  onOpenArchiveProject: (code: string) => void;
}

export function AiProposalCard({
  proposal,
  isSelectedForCompare,
  userScore,
  archiveCodeSet,
  onToggleCompare,
  onOpenDetail,
  onOpenArchiveProject,
}: AiProposalCardProps) {
  const isGemini = proposal.source === 'gemini-neon';
  const userTotal = computeUserScoreTotal(userScore);

  const miniChartData = isGemini
    ? [
        {
          name: 'Katıl.',
          pct: Math.round((proposal.participantsMax / 30) * 100),
          display: proposal.participantsMin === proposal.participantsMax
            ? `${proposal.participantsMax} kişi`
            : `${proposal.participantsMin}–${proposal.participantsMax} kişi`,
          fill: '#4f46e5',
        },
        {
          name: 'Gün',
          pct: Math.round((proposal.totalDays / 10) * 100),
          display: `${proposal.periods}×${proposal.daysPerPeriod} = ${proposal.totalDays} gün`,
          fill: '#6366f1',
        },
        {
          name: 'Cihaz',
          pct: proposal.devicesCount !== null ? Math.round((proposal.devicesCount / 25) * 100) : 0,
          display: proposal.devicesCount !== null ? `${proposal.devicesCount} tablet/cihaz` : 'Adet belirtilmedi',
          fill: proposal.devicesCount !== null ? '#7c3aed' : '#94a3b8',
        },
        {
          name: 'Kurulum',
          pct: proposal.setupEaseLevel !== null ? Math.round((proposal.setupEaseLevel / 5) * 100) : 0,
          display: proposal.setupEaseLabel ?? 'Belirtilmedi',
          fill: '#0284c7',
        },
      ]
    : RUBRIC_CRITERIA.map((c) => {
        const raw = proposal.rubricScores ? proposal.rubricScores[c.key] : 0;
        return {
          name:
            c.key === 'originality'
              ? 'Özg.'
              : c.key === 'callFit'
                ? 'Çağrı'
                : c.key === 'feasibility'
                  ? 'Uyg.'
                  : c.key === 'measurability'
                    ? 'Ölç.'
                    : 'Etki',
          pct: Math.round((raw / c.max) * 100),
          display: `${c.label}: ${raw} / ${c.max}`,
          fill: c.color,
        };
      });

  return (
    <article
      className={`portal-card flex flex-col rounded-2xl p-4 sm:p-5 transition-shadow hover:shadow-md ${
        isSelectedForCompare
          ? 'ring-2 ring-indigo-600'
          : isGemini
            ? 'border-indigo-200/80'
            : 'border-emerald-200/80'
      }`}
    >
      {/* Top badges */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
              isGemini
                ? 'bg-indigo-100 text-indigo-900'
                : 'bg-emerald-100 text-emerald-900'
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {proposal.sourceLabel}
          </span>
          <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
            {proposal.id}
          </span>
          {userTotal !== null && (
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-900">
              <Star className="h-3 w-3" aria-hidden="true" />
              Senin: {userTotal}/20
            </span>
          )}
        </div>

        {proposal.totalScore !== null && proposal.rankInSource !== null ? (
          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700">
              #{proposal.rankInSource}
            </span>
            <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-xs font-extrabold text-white tabular-nums">
              {proposal.totalScore}/100
            </span>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
            <Award className="h-3 w-3" aria-hidden="true" />
            +1 Ek Puan
          </span>
        )}
      </div>

      {/* Title & Subtitle */}
      <h3 className="mt-2.5 text-base font-bold leading-snug text-[var(--text-primary)]">
        {proposal.shortTitle}
      </h3>
      <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
        {proposal.themeSubtitle}
      </p>

      {/* Target group & key operational strip */}
      <div className="mt-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5 text-xs space-y-1.5">
        <p className="font-semibold text-[var(--text-primary)] line-clamp-2">
          {proposal.disabilityGroup} · {proposal.ageRange}
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {proposal.participantsMin === proposal.participantsMax
              ? `${proposal.participantsMax} kişi`
              : `${proposal.participantsMin}–${proposal.participantsMax} kişi`}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {proposal.periods}×{proposal.daysPerPeriod} gün ({proposal.totalDays}g)
          </span>
          <span className="inline-flex items-center gap-1">
            <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {proposal.devicesCount !== null ? `${proposal.devicesCount} cihaz` : 'Belirtilmedi'}
          </span>
        </div>
      </div>

      {/* Embedded Mini Chart */}
      <div className="mt-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-2.5">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-1">
          <span className="text-[11px] font-bold text-[var(--text-secondary)]">
            {isGemini
              ? 'Operasyonel Profil (Kaynak /100 puanı içermez)'
              : 'Ön Değerlendirme Rubriği (% Normalize)'}
          </span>
          {isGemini && proposal.setupEaseLabel && (
            <span className="shrink-0 whitespace-nowrap rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-900">
              Kurulum: {proposal.setupEaseLabel.split(' (')[0]}
            </span>
          )}
        </div>
        <div className="h-[112px] w-full" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={miniChartData}
              layout="vertical"
              margin={{ top: 2, right: 10, bottom: 2, left: 4 }}
            >
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis
                type="category"
                dataKey="name"
                width={48}
                tick={{ fill: 'var(--text-primary)', fontSize: 10, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'rgb(15 23 42 / 0.08)' }}
                wrapperStyle={{ zIndex: 30, pointerEvents: 'none' }}
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const entry = payload[0]?.payload as { name?: string; display?: string; fill?: string } | undefined;
                  if (!entry?.display) return null;
                  return (
                    <div className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                      <span
                        className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
                        style={{ backgroundColor: entry.fill ?? '#60a5fa' }}
                        aria-hidden="true"
                      />
                      <span className="text-white">{entry.display}</span>
                    </div>
                  );
                }}
              />
              <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={12}>
                {miniChartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Key highlight tags */}
      <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
        <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-800">
          {proposal.inventoryGapLabel}
        </span>
        {proposal.similarityTo126B232 && (
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold ${
              proposal.similarityTo126B232.includes('yüksek')
                ? 'bg-rose-100 text-rose-900'
                : proposal.similarityTo126B232.includes('Orta')
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
            }`}
          >
            <AlertTriangle className="h-3 w-3" aria-hidden="true" />
            126B232 Risk: {proposal.similarityTo126B232}
          </span>
        )}
        {proposal.callObjectives.map((obj) => (
          <span
            key={obj}
            className="rounded-md bg-indigo-50 px-2 py-0.5 font-bold text-indigo-800"
          >
            {obj}
          </span>
        ))}
        {proposal.twoGroupAlternative && (
          <span className="rounded-md border border-sky-300 bg-sky-50 px-2 py-0.5 font-semibold text-sky-900">
            2 Gruplu Alternatif Var
          </span>
        )}
      </div>

      {/* Cited 4008 project codes */}
      {proposal.citedProjectCodes.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-[var(--text-muted)]">
            Referans 4008:
          </span>
          {proposal.citedProjectCodes.map((code) => {
            const existsInArchive = archiveCodeSet.has(code.toUpperCase());
            return existsInArchive ? (
              <button
                key={code}
                type="button"
                onClick={() => onOpenArchiveProject(code)}
                className="rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 cursor-pointer"
                title={`${code} arşiv kartını aç`}
              >
                {code}
              </button>
            ) : (
              <span
                key={code}
                className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700"
              >
                {code}
              </span>
            );
          })}
        </div>
      )}

      {/* Action buttons */}
      <div className="mt-auto pt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenDetail(proposal)}
          className="flex-1 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Tam Detay & Grafikler</span>
        </button>
        <button
          type="button"
          aria-pressed={isSelectedForCompare}
          onClick={() => onToggleCompare(proposal.id)}
          className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
            isSelectedForCompare
              ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800'
              : 'border-indigo-700 bg-indigo-700 text-white hover:bg-indigo-800'
          }`}
        >
          {isSelectedForCompare ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Seçili</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Karşılaştır</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
