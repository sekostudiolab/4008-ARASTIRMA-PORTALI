import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  Eye,
  Info,
  Plus,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AI_PROJECTS, ALL_AI_ROLES, PROGRAM_META, PROJECTS } from '@/data/dataset';
import type { Project } from '@/types/portal';
import { getDisplayCode } from '@/utils/turkish';
import { AccessibleChartCard } from '@/components/AccessibleChartCard';
import { UrlBadges } from '@/components/UrlBadges';

interface AiLabTabProps {
  aiNotes: Record<string, string>;
  onUpdateAiNote: (projectId: string, value: string) => void;
  basketIds: string[];
  onToggleBasket: (projectId: string) => void;
  onOpenDetail: (project: Project) => void;
  onNotify: (message: string) => void;
}

const ROLE_COLORS = ['#4F46E5', '#059669', '#D97706'];

function shortenRole(role: string): string {
  if (role.includes('Öğretmen')) return 'Öğretmen / Materyal';
  if (role.includes('Doğrudan')) return 'Doğrudan ÖG Birey';
  if (role.includes('Sanat')) return 'Sanat & Yaratıcı Üretim';
  return role;
}

export function AiLabTab({
  aiNotes,
  onUpdateAiNote,
  basketIds,
  onToggleBasket,
  onOpenDetail,
  onNotify,
}: AiLabTabProps) {
  const [selectedRole, setSelectedRole] = useState<string>('');
  const basketSet = useMemo(() => new Set(basketIds), [basketIds]);

  const yearlyTrendData = useMemo(() => {
    const years = [2022, 2023, 2024, 2025];
    const callNames: Record<number, string> = {
      2022: '1. Çağrı (2022)',
      2023: '2. Çağrı (2023)',
      2024: '3. Çağrı (2024)',
      2025: '4. Çağrı (2025)',
    };
    return years.map((yr) => ({
      call: callNames[yr],
      year: yr,
      count: AI_PROJECTS.filter((p) => p.call_year === yr).length,
    }));
  }, []);

  const yearlyArrow = useMemo(
    () => yearlyTrendData.map((d) => d.count).join(' → '),
    [yearlyTrendData],
  );

  const roleBreakdownData = useMemo(() => {
    return ALL_AI_ROLES.map((role) => ({
      role,
      shortLabel: shortenRole(role),
      count: AI_PROJECTS.filter((p) => p.ai_role === role).length,
    })).sort((a, b) => b.count - a.count);
  }, []);

  const visibleAiProjects = useMemo(() => {
    const list = selectedRole
      ? AI_PROJECTS.filter((p) => p.ai_role === selectedRole)
      : AI_PROJECTS;
    return [...list].sort((a, b) => b.call_year - a.call_year);
  }, [selectedRole]);

  const benchmark = PROGRAM_META.user_benchmark_profile;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="portal-card rounded-2xl p-5 sm:p-6 bg-gradient-to-r from-indigo-50 via-white to-emerald-50 border-indigo-200">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              Yapay Zekâ Ekosistemi Analizi
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              {AI_PROJECTS.length} Doğrulanmış YZ Merkezli Proje &amp; Yeni Nesil Araç Laboratuvarı
            </h2>
            <p className="mt-1 max-w-4xl text-sm text-slate-700">
              TÜBİTAK 4008&apos;de yapay zekâ merkezli projeler 1. çağrıdan 4. çağrıya{' '}
              <strong>{yearlyArrow}</strong> sıçraması yaptı. Aşağıda her projenin YZ rolünü
              inceleyip kişisel farklılaşma notlarınızı kaydedebilir ve Türkçe/ücretsiz araç
              uygunluk matrisini kontrol edebilirsiniz.
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-indigo-200 bg-white px-4 py-3 text-center shadow-xs">
            <div className="text-2xl font-extrabold text-indigo-700 tabular-nums">
              {AI_PROJECTS.length}
            </div>
            <div className="text-[11px] font-semibold text-slate-600 uppercase">
              Doğrulanmış YZ Projesi
            </div>
          </div>
        </div>
      </section>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <AccessibleChartCard
          title="Çağrılara Göre YZ Merkezli Proje Yükselişi"
          subtitle={`2022–2025 yılları arasında desteklenen ${AI_PROJECTS.length} doğrulanmış YZ projesinin dağılımı`}
          columns={[
            { key: 'call', label: 'Çağrı Dönemi' },
            { key: 'count', label: 'YZ Projesi Sayısı', align: 'right' },
          ]}
          rows={yearlyTrendData.map((d) => ({ call: d.call, count: d.count }))}
        >
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yearlyTrendData} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="call" tick={{ fontSize: 12, fill: 'var(--text-primary)' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--text-primary)' }} />
                <Tooltip
                  formatter={(value: number) => [`${value} proje`, 'YZ Merkezli']}
                  contentStyle={{ borderRadius: '0.75rem', borderColor: '#CBD5E1' }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]} name="YZ Projesi">
                  {yearlyTrendData.map((entry) => (
                    <Cell
                      key={entry.call}
                      fill={entry.year === 2025 ? '#4F46E5' : '#64748B'}
                    />
                  ))}
                  <LabelList
                    dataKey="count"
                    position="top"
                    style={{ fill: 'var(--text-primary)', fontWeight: 700, fontSize: 13 }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AccessibleChartCard>

        <AccessibleChartCard
          title="YZ Kullanım Rolü Kırılımı"
          subtitle="OPUS H10 uyarısı kapsamında doğrudan ÖG birey kullanımı vs. öğretmen/materyal ayrımı"
          interactiveHint={`Bir çubuğa tıklayarak aşağıdaki ${AI_PROJECTS.length} kartı o role göre filtreleyin`}
          columns={[
            { key: 'role', label: 'YZ Kullanım Rolü' },
            { key: 'count', label: 'Proje Sayısı', align: 'right' },
          ]}
          rows={roleBreakdownData.map((d) => ({ role: d.role, count: d.count }))}
        >
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={roleBreakdownData}
                layout="vertical"
                margin={{ top: 10, right: 32, left: 10, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--text-primary)' }} />
                <YAxis
                  type="category"
                  dataKey="shortLabel"
                  width={155}
                  tick={{ fontSize: 12, fill: 'var(--text-primary)', fontWeight: 600 }}
                />
                <Tooltip
                  formatter={(value: number, _name, item) => [
                    `${value} proje`,
                    item.payload.role,
                  ]}
                  contentStyle={{ borderRadius: '0.75rem', borderColor: '#CBD5E1' }}
                />
                <Bar
                  dataKey="count"
                  radius={[0, 8, 8, 0]}
                  className="cursor-pointer"
                  onClick={(entry) => {
                    const clickedRole = entry?.role as string | undefined;
                    if (!clickedRole) return;
                    setSelectedRole((prev) => (prev === clickedRole ? '' : clickedRole));
                  }}
                >
                  {roleBreakdownData.map((entry, idx) => (
                    <Cell
                      key={entry.role}
                      fill={
                        selectedRole && selectedRole !== entry.role
                          ? '#CBD5E1'
                          : ROLE_COLORS[idx % ROLE_COLORS.length]
                      }
                    />
                  ))}
                  <LabelList
                    dataKey="count"
                    position="right"
                    style={{ fill: 'var(--text-primary)', fontWeight: 700, fontSize: 13 }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AccessibleChartCard>
      </div>

      {/* Role filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-600 mr-1">
          Rol Filtresi:
        </span>
        <button
          type="button"
          aria-pressed={selectedRole === ''}
          onClick={() => setSelectedRole('')}
          className={`rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
            selectedRole === ''
              ? 'border-indigo-700 bg-indigo-700 text-white'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
          }`}
        >
          Tümü ({AI_PROJECTS.length})
        </button>
        {ALL_AI_ROLES.map((role) => {
          const active = selectedRole === role;
          const cnt = AI_PROJECTS.filter((p) => p.ai_role === role).length;
          return (
            <button
              key={role}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedRole(active ? '' : role)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                active
                  ? 'border-indigo-700 bg-indigo-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {shortenRole(role)} ({cnt})
            </button>
          );
        })}
      </div>

      {/* OPUS H10 AI Exclusion Note */}
      <aside
        aria-labelledby="opus-h10-note-heading"
        className="portal-card rounded-2xl border-sky-200 bg-sky-50/70 p-4 flex flex-col gap-2.5 sm:flex-row sm:items-start"
      >
        <Info className="h-5 w-5 shrink-0 text-sky-700 mt-0.5" aria-hidden="true" />
        <div className="space-y-2">
          <div>
            <h3 id="opus-h10-note-heading" className="text-sm font-bold text-sky-950">
              OPUS H10 YZ Eleme Notu (Sıfır Yanlış Etiketleme İlkesi)
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-sky-950/90">
              <strong>325B467</strong> (<em>Özel Öğrenme Güçlüğü: Fark Et, Uygula, Geliştir-3</em>),{' '}
              <strong>325B469</strong> (<em>STEM İle Engelleri Aşıyoruz-3</em>) ve{' '}
              <strong>126B513</strong> (<em>Kimseyi Görmedin Sen, Bizden Daha Özel-II</em>)
              projelerinin özet veya anahtar kelimelerinde yapay zekâ geçmesine rağmen ana pedagojik
              eksenleri YZ olmadığı için <strong>OPUS H10</strong> kuralı gereği YZ Laboratuvarı
              dışında tutulmuştur; bu projeler Proje Kaşifi ve Seri Projeler modüllerinde yer alır.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['325B467', '325B469', '126B513'] as const).map((code) => {
              const proj = PROJECTS.find((p) => p.project_code === code);
              if (!proj) return null;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onOpenDetail(proj)}
                  className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-950 hover:bg-sky-100 cursor-pointer"
                >
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  <span>{code} Kartını İncele</span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Dynamic AI Project cards with localStorage differentiation note */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {visibleAiProjects.map((project) => {
          const codeLabel = getDisplayCode(project.project_code, project.id);
          const inBasket = basketSet.has(project.id);
          const noteValue = aiNotes[project.id] ?? '';
          const noteId = `ai-note-${project.id}`;

          return (
            <article
              key={project.id}
              className="portal-card rounded-2xl p-5 flex flex-col gap-3 border-indigo-200"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                  <span className="rounded bg-indigo-700 px-2 py-0.5 text-white">
                    {codeLabel}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                    {project.call_period}
                  </span>
                  <span className="text-slate-500 font-medium">{project.city}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenDetail(project)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Detay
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
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      inBasket
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-indigo-300 bg-indigo-50 text-indigo-900 hover:bg-indigo-100'
                    }`}
                  >
                    {inBasket ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Sepette
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Sepet
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold leading-snug text-slate-950">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">{project.lead_and_institution}</p>
              </div>

              {project.ai_role && (
                <div className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-900">
                  Rol: {project.ai_role}
                </div>
              )}

              <p className="text-xs leading-relaxed text-slate-700">
                {project.summary_and_outputs}
              </p>

              <div className="flex flex-wrap gap-1">
                {project.disability_groups.map((g) => (
                  <span
                    key={g}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <UrlBadges urls={project.urls} compact />

              <div className="mt-auto border-t border-[var(--border-color)] pt-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label
                    htmlFor={noteId}
                    className="text-xs font-bold text-slate-800"
                  >
                    Benim Projem Bundan Nasıl Farklılaşabilir?
                  </label>
                  {noteValue.trim() && (
                    <span className="text-[11px] font-semibold text-emerald-700">
                      Kaydedildi ✓
                    </span>
                  )}
                </div>
                <textarea
                  id={noteId}
                  rows={2}
                  value={noteValue}
                  onChange={(e) => onUpdateAiNote(project.id, e.target.value)}
                  placeholder="Örn: Bu proje yalnızca öğretmen eğitimi veriyor; biz doğrudan 14–18 yaş ÖG bireyle Türkçe ücretsiz YZ + 0–3 bağımsızlık ölçümü uygulayacağız..."
                  className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs leading-relaxed text-slate-900 placeholder:text-slate-400"
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* AI Tool Suitability Matrix */}
      <section aria-labelledby="ai-matrix-heading" className="space-y-4 pt-2">
        <div>
          <h2
            id="ai-matrix-heading"
            className="text-lg font-bold text-slate-950 flex items-center gap-2"
          >
            <Sparkles className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            Yeni Nesil Türkçe / Ücretsiz YZ Araç Uygunluk Matrisi (2026)
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            OPUS ve 2026 ÜYZ Rehberi incelemesine göre önerilen doğrulanmış araçlar ile
            elenen/riskli veya yanlış etiketli araçlar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROGRAM_META.ai_tool_suitability_matrix.map((row) => (
            <div key={row.group} className="portal-card rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-950 border-b border-[var(--border-color)] pb-2">
                {row.group}
              </h3>

              <div className="space-y-1.5">
                <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Önerilen Doğrulanmış Araçlar
                </h4>
                <ul className="space-y-1.5">
                  {row.recommended_tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-950"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5">
                <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-rose-800">
                  <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Elenen / Riskli / Dikkat Gerektirenler
                </h4>
                <ul className="space-y-1.5">
                  {row.avoid_or_caution.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-950"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Extra AI References from previous application */}
      <section
        aria-labelledby="extra-ai-refs-heading"
        className="portal-card rounded-2xl border-amber-300 bg-amber-50/60 p-5 space-y-4"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
          <div>
            <h2 id="extra-ai-refs-heading" className="text-base font-bold text-amber-950">
              Önceki Çalışmalardan Ek YZ Referansları &amp; Hedef Farklılaşma Profili
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-amber-950/90">
              <strong>Önceki Proje:</strong> {benchmark.previous_project_code} —{' '}
              {benchmark.previous_title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-950/90">
              <strong>Hedef Farklılaşma:</strong> {benchmark.key_differentiator_goal}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {benchmark.target_groups_focus.map((g) => (
                <span
                  key={g}
                  className="rounded-full border border-amber-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-amber-950"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {benchmark.previously_cited_extra_ai_projects.map((ref) => {
            const matched = PROJECTS.find(
              (p) => p.project_code?.toUpperCase() === ref.code.toUpperCase(),
            );
            return (
              <div
                key={ref.code}
                className={`rounded-xl border p-4 flex flex-col gap-2 ${
                  matched
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-amber-300 bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-900 px-2 py-0.5 text-xs font-bold text-white">
                      {ref.code}
                    </span>
                    {matched ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Ana Listede ({matched.id})
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                        Arşivden Ek Referans
                      </span>
                    )}
                  </div>
                  {matched && (
                    <button
                      type="button"
                      onClick={() => onOpenDetail(matched)}
                      className="inline-flex items-center gap-1 rounded-md border border-emerald-600 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      {matched.id} Kartını Aç
                    </button>
                  )}
                </div>
                <h3 className="text-sm font-bold text-slate-950">{ref.title}</h3>
                <p className="text-xs text-slate-700">{ref.note}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
