import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  Award,
  Banknote,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  FileText,
  HeartPulse,
  ShieldAlert,
  Target,
  Users,
} from 'lucide-react';
import { PROGRAM_META } from '@/data/dataset';
import { copyToClipboard } from '@/utils/exportData';
import { countWords, formatTL } from '@/utils/turkish';

interface ComplianceShieldTabProps {
  checkedAlarms: string[];
  selectedObjectives: string[];
  onToggleAlarm: (alarmId: string) => void;
  onToggleObjective: (code: string) => void;
  onNotify: (message: string) => void;
}

export function ComplianceShieldTab({
  checkedAlarms,
  selectedObjectives,
  onToggleAlarm,
  onToggleObjective,
  onNotify,
}: ComplianceShieldTabProps) {
  const rules = PROGRAM_META.rules_2026;
  const alarms = PROGRAM_META.six_red_alarms;
  const objectives = PROGRAM_META.official_call_objectives;
  const wordLimits = rules.pbs_word_limits;

  const [selectedSectionIdx, setSelectedSectionIdx] = useState(4); // Yararlanılan Projeler (600)
  const [checkerText, setCheckerText] = useState('');

  const activeLimit = wordLimits[selectedSectionIdx] ?? wordLimits[0];
  const checkerWords = useMemo(() => countWords(checkerText), [checkerText]);

  const alarmPct = Math.round((checkedAlarms.length / alarms.length) * 100);

  const handleCopyAuditSummary = async () => {
    const lines = [
      `TÜBİTAK 4008 (2026) – 6 Kırmızı Alarm Öz-Denetim Özeti (${checkedAlarms.length}/${alarms.length})`,
      '',
      ...alarms.map((a) => {
        const done = checkedAlarms.includes(a.id);
        return `[${done ? '✓' : ' '}] ${a.id}: ${a.title}\n    Koruma: ${a.guardrail}`;
      }),
    ];
    const ok = await copyToClipboard(lines.join('\n'));
    onNotify(ok ? 'Denetim durumu panoya kopyalandı.' : 'Kopyalama başarısız.');
  };

  const handleCopyObjectives = async () => {
    const chosen = objectives.filter((o) => selectedObjectives.includes(o.code));
    if (chosen.length === 0) {
      onNotify('Kopyalamak için en az bir çağrı amacı seçin.');
      return;
    }
    const text = chosen.map((o) => `- ${o.code}: ${o.text}`).join('\n');
    const ok = await copyToClipboard(text);
    onNotify(ok ? `${chosen.length} çağrı amacı panoya kopyalandı.` : 'Kopyalama başarısız.');
  };

  return (
    <div className="space-y-6">
      {/* Critical 2026 warning banner */}
      <div
        role="alert"
        className="rounded-2xl border-2 border-rose-500 bg-rose-50 p-5 flex flex-col gap-3 sm:flex-row sm:items-start"
      >
        <AlertOctagon className="h-6 w-6 shrink-0 text-rose-700 mt-0.5" aria-hidden="true" />
        <div className="space-y-1.5">
          <h2 className="text-base font-extrabold text-rose-950">
            Kritik 2026 (5. Çağrı) Ön İnceleme Uyarısı
          </h2>
          <p className="text-sm font-medium text-rose-900">{rules.critical_2026_warning}</p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-rose-950">
            <span className="inline-flex items-center gap-1 rounded bg-white border border-rose-200 px-2.5 py-1">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Başvuru: {rules.application_window}
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-white border border-rose-200 px-2.5 py-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Etkinlik Dönemi: {rules.activity_window}
            </span>
          </div>
        </div>
      </div>

      {/* Parameter cards */}
      <section aria-labelledby="params-2026-heading" className="space-y-3">
        <h2 id="params-2026-heading" className="text-lg font-bold text-slate-950">
          2026 (5. Çağrı) Mali ve İdari Parametre Kartları
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="portal-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
              <span>Toplam Bütçe Limiti</span>
              <Banknote className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-slate-950 tabular-nums">
              {formatTL(rules.budget_limit_tl)}
            </div>
            <p className="mt-1 text-xs text-slate-600">
              KDV dâhil, PTİ hariç · Kırtasiye sınırı: {formatTL(rules.misc_stationery_limit_tl)}
            </p>
          </div>

          <div className="portal-card rounded-2xl p-4 border-amber-200">
            <div className="flex items-center justify-between text-xs font-bold text-amber-800 uppercase">
              <span>Makine-Teçhizat (%{rules.machinery_limit_percent})</span>
              <ShieldAlert className="h-4 w-4 text-amber-600" aria-hidden="true" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-amber-950 tabular-nums">
              {formatTL(rules.machinery_limit_tl)}
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Aşımı C.1.r doğrudan iade sebebidir
            </p>
          </div>

          <div className="portal-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
              <span>Tanıtım &amp; Baskı (%{rules.print_promotion_limit_percent})</span>
              <FileText className="h-4 w-4 text-slate-600" aria-hidden="true" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-slate-950 tabular-nums">
              {formatTL(rules.print_promotion_limit_tl)}
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Web sitesi, yazılım/YZ aboneliği desteklenmez
            </p>
          </div>

          <div className="portal-card rounded-2xl p-4 border-rose-200">
            <div className="flex items-center justify-between text-xs font-bold text-rose-800 uppercase">
              <span>Süre &amp; Etkinlik Günü</span>
              <Clock className="h-4 w-4 text-rose-600" aria-hidden="true" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-rose-900 tabular-nums">
              Max {rules.max_duration_months} Ay / Min {rules.min_event_days_per_period} Gün
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Konaklamalı: {rules.max_residential_days} · Çevrimiçi max %{rules.online_activity_max_percent}
            </p>
          </div>

          <div className="portal-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
              <span>Görev Kotası &amp; Uzman</span>
              <Users className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-slate-950 tabular-nums">
              {rules.role_quota_max_points} Puan Kotası
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Max {rules.max_experts} uzman · Asgari %{rules.expert_min_contribution_percent} katkı payı
            </p>
          </div>

          <div className="portal-card rounded-2xl p-4 border-emerald-200">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-800 uppercase">
              <span>Zorunlu Sağlık Personeli</span>
              <HeartPulse className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-emerald-800">
              {rules.mandatory_health_staff ? 'Zorunlu ✓' : 'Opsiyonel'}
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Tüm etkinlik dönemlerinde görevli bulunmalı
            </p>
          </div>

          <div className="portal-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
              <span>Yürütücü PTİ &amp; Günlük</span>
              <Banknote className="h-4 w-4 text-slate-600" aria-hidden="true" />
            </div>
            <div className="mt-2 text-lg font-extrabold text-slate-950 tabular-nums">
              {formatTL(rules.pti_lead_single_period_tl)} – {formatTL(rules.pti_lead_multi_period_tl)}
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Yemek: {formatTL(rules.meal_limit_daily_tl)} · Konaklama: {formatTL(rules.accommodation_limit_daily_tl)}
            </p>
          </div>

          <div className="portal-card rounded-2xl p-4 border-amber-300 bg-amber-50/50">
            <div className="flex items-center justify-between text-xs font-bold text-amber-900 uppercase">
              <span>+1 Ek Puan Teşviki</span>
              <Award className="h-4 w-4 text-amber-700" aria-hidden="true" />
            </div>
            <p className="mt-2 text-xs font-semibold leading-relaxed text-amber-950">
              {rules.plus_one_bonus_rule}
            </p>
          </div>
        </div>
      </section>

      {/* 6 Red Alarms interactive checklist */}
      <section aria-labelledby="alarms-heading" className="portal-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="alarms-heading"
              className="flex items-center gap-2 text-lg font-bold text-slate-950"
            >
              <ClipboardCheck className="h-5 w-5 text-rose-600" aria-hidden="true" />
              6 Kırmızı Alarm İnteraktif Öz-Denetim Kontrol Listesi (OPUS Ret Kalkanı)
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Her maddeyi PBS gönderimi öncesinde kontrol edip işaretleyin (tarayıcıda saklanır).
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white tabular-nums">
              {checkedAlarms.length} / {alarms.length} Tamamlandı (%{alarmPct})
            </span>
            <button
              type="button"
              onClick={handleCopyAuditSummary}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Özeti Kopyala
            </button>
          </div>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full transition-all ${
              checkedAlarms.length === alarms.length ? 'bg-emerald-600' : 'bg-indigo-600'
            }`}
            style={{ width: `${alarmPct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {alarms.map((alarm) => {
            const done = checkedAlarms.includes(alarm.id);
            const inputId = `alarm-chk-${alarm.id}`;
            return (
              <div
                key={alarm.id}
                className={`rounded-xl border p-4 transition-colors ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-rose-200 bg-white'
                }`}
              >
                <label
                  htmlFor={inputId}
                  className="flex items-start gap-3 cursor-pointer"
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    checked={done}
                    onChange={() => {
                      onToggleAlarm(alarm.id);
                      onNotify(
                        done
                          ? `${alarm.id} işareti kaldırıldı.`
                          : `${alarm.id} kontrol edildi olarak işaretlendi.`,
                      );
                    }}
                    className="mt-1 h-4 w-4 shrink-0 accent-emerald-600 cursor-pointer"
                  />
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                          done ? 'bg-emerald-700 text-white' : 'bg-rose-700 text-white'
                        }`}
                      >
                        {alarm.id}
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          done ? 'text-emerald-950 line-through decoration-emerald-700/50' : 'text-slate-950'
                        }`}
                      >
                        {alarm.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700">
                      <strong className="text-rose-800">Risk:</strong> {alarm.risk}
                    </p>
                    <p className="text-xs text-slate-800">
                      <strong className="text-emerald-800">Koruma Kalkanı:</strong>{' '}
                      {alarm.guardrail}
                    </p>
                  </div>
                </label>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7 Call Objectives Matcher */}
      <section aria-labelledby="objectives-heading" className="portal-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="objectives-heading"
              className="flex items-center gap-2 text-lg font-bold text-slate-950"
            >
              <Target className="h-5 w-5 text-indigo-700" aria-hidden="true" />
              7 Resmî Çağrı Amacı Eşleştirme Seçicisi (ÇA-1 – ÇA-7)
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              &ldquo;Çağrı amacına kısmen uyumlu&rdquo; panel eleştirisini önlemek için projenizin
              doğrudan karşıladığı maddeleri seçin.
            </p>
          </div>
          <button
            type="button"
            disabled={selectedObjectives.length === 0}
            onClick={handleCopyObjectives}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer shrink-0"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Seçilenleri Kopyala ({selectedObjectives.length})
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
          {objectives.map((obj) => {
            const active = selectedObjectives.includes(obj.code);
            const isGapArea = obj.code === 'ÇA-6' || obj.code === 'ÇA-7';
            return (
              <button
                key={obj.code}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleObjective(obj.code)}
                className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer flex items-start gap-3 ${
                  active
                    ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-300'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <span
                  className={`mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-xs font-bold ${
                    active ? 'bg-indigo-700 text-white' : 'bg-slate-200 text-slate-800'
                  }`}
                >
                  {obj.code}
                </span>
                <div className="space-y-1">
                  <p className="text-xs leading-relaxed text-slate-800 font-medium">{obj.text}</p>
                  {isGapArea && (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Yüksek Özgünlük Fırsat Alanı
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 13 PBS Word Limits Table + Interactive Section Counter */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start">
        <section className="portal-card rounded-2xl p-5 space-y-3">
          <h2 className="text-lg font-bold text-slate-950">
            13 PBS Bölümü Kelime Sınırı Referans Tablosu (2026)
          </h2>
          <div
            className="table-scroll-region rounded-xl border border-[var(--border-color)]"
            tabIndex={0}
            role="region"
            aria-label="13 PBS bölümü kelime sınırı tablosu"
          >
            <table className="w-full border-collapse text-xs">
              <caption className="sr-only">
                TÜBİTAK 4008 2026 PBS bölümleri resmî kelime sınırları ve önerilen hedef bantlar
              </caption>
              <thead className="bg-[var(--bg-subtle)] text-slate-800">
                <tr className="border-b border-[var(--border-color)]">
                  <th scope="col" className="px-3 py-2.5 text-left font-semibold">#</th>
                  <th scope="col" className="px-3 py-2.5 text-left font-semibold">PBS Bölümü</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-semibold">Üst Sınır</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-semibold">Hedef (%85–95)</th>
                </tr>
              </thead>
              <tbody>
                {wordLimits.map((row, idx) => (
                  <tr
                    key={row.section}
                    className={`border-b border-[var(--border-color)] last:border-b-0 ${
                      idx === selectedSectionIdx ? 'bg-indigo-50/70 font-semibold' : ''
                    }`}
                  >
                    <td className="px-3 py-2 tabular-nums text-slate-500">{idx + 1}</td>
                    <td className="px-3 py-2">
                      <button
                        type="button"
                        onClick={() => setSelectedSectionIdx(idx)}
                        className="text-left hover:text-indigo-700 hover:underline cursor-pointer"
                      >
                        {row.section}
                      </button>
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums font-bold text-slate-900">
                      {row.limit}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums text-emerald-800 font-semibold">
                      {row.target}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="portal-card rounded-2xl p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-950">
            Hızlı PBS Kelime Sayacı
          </h2>
          <div>
            <label
              htmlFor="pbs-section-select"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Kontrol Edilecek PBS Bölümü
            </label>
            <select
              id="pbs-section-select"
              value={selectedSectionIdx}
              onChange={(e) => setSelectedSectionIdx(Number(e.target.value))}
              className="w-full min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900"
            >
              {wordLimits.map((row, idx) => (
                <option key={row.section} value={idx}>
                  {row.section} (Sınır: {row.limit}, Hedef: {row.target})
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 flex items-center justify-between text-xs">
            <span className="font-bold tabular-nums text-slate-900">
              {checkerWords} / {activeLimit.limit} kelime
            </span>
            <span
              className={`font-bold ${
                checkerWords > activeLimit.limit
                  ? 'text-rose-700'
                  : 'text-emerald-800'
              }`}
            >
              Hedef: {activeLimit.target}
            </span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full transition-all ${
                checkerWords > activeLimit.limit ? 'bg-rose-600' : 'bg-emerald-600'
              }`}
              style={{
                width: `${Math.min(100, Math.round((checkerWords / activeLimit.limit) * 100))}%`,
              }}
            />
          </div>

          <div>
            <label htmlFor="pbs-quick-checker" className="sr-only">
              Taslak metni buraya yapıştırın
            </label>
            <textarea
              id="pbs-quick-checker"
              rows={9}
              value={checkerText}
              onChange={(e) => setCheckerText(e.target.value)}
              placeholder={`${activeLimit.section} taslak metninizi buraya yapıştırarak kelime sınırını anında kontrol edin...`}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs leading-relaxed text-slate-900"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
