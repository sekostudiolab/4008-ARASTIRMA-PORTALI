import { useMemo } from 'react';
import {
  ArrowRight,
  Banknote,
  Bot,
  CalendarClock,
  CheckCircle2,
  Compass,
  ExternalLink,
  FolderKanban,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AI_PROJECTS,
  PROGRAM_META,
  PROJECTS,
} from '@/data/dataset';
import type { ExplorerFilters } from '@/types/portal';
import { formatPercentTr, formatTL } from '@/utils/turkish';
import { AccessibleChartCard } from '@/components/AccessibleChartCard';

interface AnalyticsTabProps {
  onApplyCrossFilter: (partial: Partial<ExplorerFilters>, description: string) => void;
}

function getGapFilter(area: string): {
  partial: Partial<ExplorerFilters>;
  label: string;
} {
  if (area.includes('Yetişkinlik')) {
    return {
      partial: { disabilityGroups: ['Yaşlılık / Kognitif Yetersizlik'] },
      label: 'Yaşlılık / Kognitif projeleri gör',
    };
  }
  if (area.includes('Dil ve Konuşma')) {
    return {
      partial: { disabilityGroups: ['Dil ve Konuşma Bozukluğu'] },
      label: 'Dil ve Konuşma projelerini gör',
    };
  }
  if (area.includes('Çoklu Yetersizlik')) {
    return {
      partial: { disabilityGroups: ['Çoklu / Nadir Yetersizlik & Hastalıklar'] },
      label: 'Nadir / Çoklu projeleri gör',
    };
  }
  if (area.includes('Fiziksel')) {
    return {
      partial: {
        disabilityGroups: ['Fiziksel Yetersizlik', 'Görme Yetersizliği', 'İşitme Yetersizliği'],
        multiMode: 'or',
      },
      label: 'Görme / İşitme / Fiziksel projeleri gör',
    };
  }
  if (area.includes('Acil Durum')) {
    return {
      partial: { themes: ['Afet, Koruyucu Güvenlik, Mahremiyet & Dijital Güvenlik'] },
      label: 'Afet / Güvenlik projelerini gör',
    };
  }
  return {
    partial: {
      institutionTypes: ['Belediye'],
    },
    label: 'Belediye projelerini gör',
  };
}

function shortenLabel(label: string, max = 26): string {
  return label.length > max ? `${label.slice(0, max - 1)}…` : label;
}

export function AnalyticsTab({ onApplyCrossFilter }: AnalyticsTabProps) {
  const coverage = PROGRAM_META.dataset_coverage;
  const rules = PROGRAM_META.rules_2026;

  const aiCallTrend = useMemo(() => {
    const years = [2022, 2023, 2024, 2025];
    const counts = years.map((yr) => AI_PROJECTS.filter((p) => p.call_year === yr).length);
    return {
      arrow: counts.join(' → '),
      call4Count: counts[3],
    };
  }, []);

  const callTrendData = useMemo(
    () =>
      PROGRAM_META.call_statistics.map((stat) => ({
        call: stat.call.replace(' (202', '\n(202').split('\n')[0],
        fullCall: stat.call,
        year: stat.year,
        supported: stat.supported ?? 0,
        verified: stat.verified,
        budgetK: Math.round(stat.budget_limit_tl / 1000),
        budgetTL: stat.budget_limit_tl,
        acceptance: stat.acceptance_rate ? formatPercentTr(stat.acceptance_rate, 2) : '—',
        notes: stat.notes,
      })),
    [],
  );

  const themeData = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of PROJECTS) {
      for (const t of p.themes) {
        map.set(t, (map.get(t) ?? 0) + 1);
      }
    }
    return [...map.entries()]
      .map(([name, count]) => ({ name, short: shortenLabel(name, 36), count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  const disabilityData = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of PROJECTS) {
      for (const d of p.disability_groups) {
        map.set(d, (map.get(d) ?? 0) + 1);
      }
    }
    return [...map.entries()]
      .map(([name, count]) => ({ name, short: shortenLabel(name, 34), count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  const institutionData = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of PROJECTS) {
      map.set(p.institution_type, (map.get(p.institution_type) ?? 0) + 1);
    }
    return [...map.entries()]
      .map(([name, count]) => ({ name, short: shortenLabel(name, 28), count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  const belediyeStats = useMemo(() => {
    const count = PROJECTS.filter((p) => p.institution_type === 'Belediye').length;
    return {
      count,
      percent: formatPercentTr((count / PROJECTS.length) * 100),
    };
  }, []);

  const regionData = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of PROJECTS) {
      map.set(p.region, (map.get(p.region) ?? 0) + 1);
    }
    return [...map.entries()]
      .map(([name, count]) => ({ name, short: shortenLabel(name, 28), count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <section aria-label="Temel program göstergeleri" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="portal-card rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500">
            <span>Desteklenen (2022–25)</span>
            <FolderKanban className="h-4 w-4 text-slate-700" aria-hidden="true" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-950 tabular-nums">
            {coverage.total_supported_projects_2022_2025}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            4 çağrıda toplam kabul edilen proje
          </div>
        </div>

        <div className="portal-card rounded-2xl p-4 border-emerald-200">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-emerald-700">
            <span>Doğrulanmış Envanter</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-800 tabular-nums">
            {PROJECTS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            Kapsam oranı: {formatPercentTr(coverage.coverage_percent)}
          </div>
        </div>

        <div className="portal-card rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500">
            <span>2026 Bütçe Limiti</span>
            <Banknote className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-950 tabular-nums">
            {formatTL(rules.budget_limit_tl)}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            KDV dâhil, PTİ hariç üst tavan
          </div>
        </div>

        <div className="portal-card rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500">
            <span>Azami Proje Süresi</span>
            <CalendarClock className="h-4 w-4 text-amber-600" aria-hidden="true" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-950 tabular-nums">
            {rules.max_duration_months} Ay
          </div>
          <div className="mt-1 text-xs text-slate-600">
            En az {rules.min_event_days_per_period} gün etkinlik dönemi
          </div>
        </div>

        <div className="portal-card rounded-2xl p-4 border-indigo-200 bg-indigo-50/40">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-indigo-700">
            <span>YZ Projesi Sıçraması</span>
            <Bot className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-indigo-800 tabular-nums">
            {AI_PROJECTS.length} Proje
          </div>
          <div className="mt-1 text-xs text-indigo-900">
            4. Çağrıda {aiCallTrend.call4Count} proje ({aiCallTrend.arrow})
          </div>
        </div>
      </section>

      {/* Call & Budget Trend + Themes */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <AccessibleChartCard
          title="Çağrı Sayısı ve Bütçe Tavanı Trendi (2022–2026)"
          subtitle="Desteklenen ve doğrulanan proje sayıları ile yıllık bütçe üst limiti (Bin TL)"
          interactiveHint="2022–2025 çubuklarına tıklayarak ilgili çağrı dönemini Kaşifte açın"
          columns={[
            { key: 'fullCall', label: 'Çağrı' },
            { key: 'supported', label: 'Desteklenen', align: 'right' },
            { key: 'verified', label: 'Doğrulanan', align: 'right' },
            { key: 'budgetFormatted', label: 'Bütçe Limiti', align: 'right' },
            { key: 'acceptance', label: 'Kabul Oranı', align: 'right' },
          ]}
          rows={callTrendData.map((d) => ({
            fullCall: d.fullCall,
            supported: d.year === 2026 ? 'Açık Çağrı' : d.supported,
            verified: d.verified,
            budgetFormatted: formatTL(d.budgetTL),
            acceptance: d.acceptance,
          }))}
        >
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={callTrendData}
                margin={{ top: 16, right: 16, left: 0, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="call" tick={{ fontSize: 12, fill: 'var(--text-primary)' }} />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 12, fill: 'var(--text-primary)' }}
                  allowDecimals={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 11, fill: '#4F46E5' }}
                  tickFormatter={(v) => `${v}B`}
                />
                <Tooltip
                  formatter={(value: number, name: string) => {
                    if (name === 'budgetK') return [`${value}.000 TL`, 'Bütçe Limiti'];
                    return [value, name === 'supported' ? 'Desteklenen' : 'Doğrulanan'];
                  }}
                  contentStyle={{ borderRadius: '0.75rem', borderColor: '#CBD5E1' }}
                />
                <Legend
                  formatter={(value) => {
                    if (value === 'supported') return 'Desteklenen';
                    if (value === 'verified') return 'Doğrulanan';
                    return 'Bütçe Limiti (Bin TL)';
                  }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="supported"
                  fill="#0F172A"
                  radius={[5, 5, 0, 0]}
                  className="cursor-pointer"
                  onClick={(entry) => {
                    if (entry && entry.year !== 2026) {
                      onApplyCrossFilter(
                        { callPeriods: [entry.fullCall as string] },
                        `Çağrı dönemi: ${entry.fullCall}`,
                      );
                    }
                  }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="verified"
                  fill="#059669"
                  radius={[5, 5, 0, 0]}
                  className="cursor-pointer"
                  onClick={(entry) => {
                    if (entry && entry.year !== 2026) {
                      onApplyCrossFilter(
                        { callPeriods: [entry.fullCall as string] },
                        `Çağrı dönemi: ${entry.fullCall}`,
                      );
                    }
                  }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="budgetK"
                  stroke="#4F46E5"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#4F46E5' }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </AccessibleChartCard>

        <AccessibleChartCard
          title={`Konu / Tema Dağılımı (Çoklu Etiketli ${PROJECTS.length} Proje)`}
          subtitle="Projeler birden fazla tema etiketi taşıyabilir"
          interactiveHint="Tema çubuğuna tıklayarak Proje Kaşifi'ni o temaya filtreleyin"
          columns={[
            { key: 'name', label: 'Konu / Tema' },
            { key: 'count', label: 'Proje Sayısı', align: 'right' },
          ]}
          rows={themeData.map((d) => ({ name: d.name, count: d.count }))}
        >
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={themeData}
                layout="vertical"
                margin={{ top: 6, right: 28, left: 6, bottom: 6 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text-primary)' }} />
                <YAxis
                  type="category"
                  dataKey="short"
                  width={220}
                  tick={{ fontSize: 11, fill: 'var(--text-primary)' }}
                />
                <Tooltip
                  formatter={(v: number, _n, item) => [`${v} proje`, item.payload.name]}
                  contentStyle={{ borderRadius: '0.75rem', borderColor: '#CBD5E1' }}
                />
                <Bar
                  dataKey="count"
                  radius={[0, 6, 6, 0]}
                  className="cursor-pointer"
                  onClick={(entry) => {
                    if (entry?.name) {
                      onApplyCrossFilter(
                        { themes: [entry.name as string] },
                        `Tema: ${entry.name}`,
                      );
                    }
                  }}
                >
                  {themeData.map((t) => (
                    <Cell
                      key={t.name}
                      fill={
                        t.name.includes('Yapay Zekâ')
                          ? '#4F46E5'
                          : t.name.includes('Afet')
                            ? '#D97706'
                            : '#1E3A5F'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AccessibleChartCard>
      </div>

      {/* Disability Density */}
      <AccessibleChartCard
        title="Özel Gereksinim Tanı Grubu Yoğunluğu (Yığılma vs. Stratejik Boşluk)"
        subtitle="Yeşil çubuklar ≤ 5 proje içeren düşük doygunluklu yüksek özgünlük fırsat alanlarını gösterir"
        interactiveHint="Tanı çubuğuna tıklayarak ilgili projeleri Kaşifte inceleyin"
        columns={[
          { key: 'name', label: 'Tanı Grubu' },
          { key: 'count', label: 'Proje Sayısı', align: 'right' },
          { key: 'share', label: `Oran (${PROJECTS.length} içinde)`, align: 'right' },
        ]}
        rows={disabilityData.map((d) => ({
          name: d.name,
          count: d.count,
          share: formatPercentTr((d.count / PROJECTS.length) * 100),
        }))}
      >
        <div className="h-[370px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={disabilityData}
              layout="vertical"
              margin={{ top: 6, right: 32, left: 6, bottom: 6 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis type="number" tick={{ fontSize: 12, fill: 'var(--text-primary)' }} />
              <YAxis
                type="category"
                dataKey="short"
                width={225}
                tick={{ fontSize: 11, fill: 'var(--text-primary)' }}
              />
              <Tooltip
                formatter={(v: number, _n, item) => [
                  `${v} proje (${formatPercentTr((v / PROJECTS.length) * 100)})`,
                  item.payload.name,
                ]}
                contentStyle={{ borderRadius: '0.75rem', borderColor: '#CBD5E1' }}
              />
              <Bar
                dataKey="count"
                radius={[0, 6, 6, 0]}
                className="cursor-pointer"
                onClick={(entry) => {
                  if (entry?.name) {
                    onApplyCrossFilter(
                      { disabilityGroups: [entry.name as string] },
                      `Tanı grubu: ${entry.name}`,
                    );
                  }
                }}
              >
                {disabilityData.map((d) => (
                  <Cell
                    key={d.name}
                    fill={d.count <= 5 ? '#059669' : d.count >= 35 ? '#0F172A' : '#3B82F6'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </AccessibleChartCard>

      {/* Institution & Region */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <AccessibleChartCard
          title="Kurum Türüne Göre Dağılım"
          subtitle={`Yürütücü kurum tipleri (Belediye: ${belediyeStats.count} proje / ${belediyeStats.percent})`}
          interactiveHint="Çubuğa tıklayarak kurum türüne göre filtreleyin"
          columns={[
            { key: 'name', label: 'Kurum Türü' },
            { key: 'count', label: 'Proje Sayısı', align: 'right' },
          ]}
          rows={institutionData.map((d) => ({ name: d.name, count: d.count }))}
        >
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={institutionData}
                layout="vertical"
                margin={{ top: 6, right: 28, left: 6, bottom: 6 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text-primary)' }} />
                <YAxis
                  type="category"
                  dataKey="short"
                  width={195}
                  tick={{ fontSize: 11, fill: 'var(--text-primary)' }}
                />
                <Tooltip
                  formatter={(v: number, _n, item) => [`${v} proje`, item.payload.name]}
                  contentStyle={{ borderRadius: '0.75rem', borderColor: '#CBD5E1' }}
                />
                <Bar
                  dataKey="count"
                  radius={[0, 6, 6, 0]}
                  className="cursor-pointer"
                  onClick={(entry) => {
                    if (entry?.name) {
                      onApplyCrossFilter(
                        { institutionTypes: [entry.name as string] },
                        `Kurum türü: ${entry.name}`,
                      );
                    }
                  }}
                >
                  {institutionData.map((d) => (
                    <Cell
                      key={d.name}
                      fill={d.name === 'Belediye' ? '#059669' : '#334155'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AccessibleChartCard>

        <AccessibleChartCard
          title="Coğrafi Bölgeye Göre Dağılım"
          subtitle="Doğu ve Güneydoğu Anadolu bölgeleri düşük temsil (çifte dezavantaj fırsatı)"
          interactiveHint="Çubuğa tıklayarak bölgeye göre filtreleyin"
          columns={[
            { key: 'name', label: 'Bölge' },
            { key: 'count', label: 'Proje Sayısı', align: 'right' },
          ]}
          rows={regionData.map((d) => ({ name: d.name, count: d.count }))}
        >
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={regionData}
                layout="vertical"
                margin={{ top: 6, right: 28, left: 6, bottom: 6 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text-primary)' }} />
                <YAxis
                  type="category"
                  dataKey="short"
                  width={195}
                  tick={{ fontSize: 11, fill: 'var(--text-primary)' }}
                />
                <Tooltip
                  formatter={(v: number, _n, item) => [`${v} proje`, item.payload.name]}
                  contentStyle={{ borderRadius: '0.75rem', borderColor: '#CBD5E1' }}
                />
                <Bar
                  dataKey="count"
                  radius={[0, 6, 6, 0]}
                  className="cursor-pointer"
                  onClick={(entry) => {
                    if (entry?.name) {
                      onApplyCrossFilter(
                        { regions: [entry.name as string] },
                        `Bölge: ${entry.name}`,
                      );
                    }
                  }}
                >
                  {regionData.map((d) => (
                    <Cell
                      key={d.name}
                      fill={
                        d.name.includes('Doğu') ? '#059669' : '#1E3A5F'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AccessibleChartCard>
      </div>

      {/* 6 Strategic Gaps Opportunity Cards */}
      <section aria-labelledby="gaps-heading" className="space-y-4">
        <div>
          <h2
            id="gaps-heading"
            className="text-lg font-bold text-slate-950 flex items-center gap-2"
          >
            <Compass className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            6 Stratejik Boşluk &amp; Yüksek Özgünlük Fırsat Haritası
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            {PROJECTS.length} doğrulanmış projenin dağılımından tespit edilen, C.1.h özgünlük değerlendirmesinde
            rekabet avantajı sunan boşluk alanları.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {PROGRAM_META.strategic_gaps.map((gap) => {
            const action = getGapFilter(gap.area);
            return (
              <article
                key={gap.area}
                className="portal-card rounded-2xl border-emerald-200 bg-gradient-to-b from-emerald-50/50 to-white p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white tabular-nums">
                      Pay: {formatPercentTr(gap.share_percent)}
                    </span>
                    <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                      Fırsat: {gap.opportunity_level}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-950 leading-snug">
                    {gap.area}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-700">{gap.detail}</p>
                </div>

                <div className="pt-2 border-t border-emerald-100 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onApplyCrossFilter(action.partial, gap.area)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                  >
                    <span>{action.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {gap.area.includes('Doğu/Güneydoğu') && (
                    <button
                      type="button"
                      onClick={() =>
                        onApplyCrossFilter(
                          {
                            regions: ['Doğu Anadolu', 'Güneydoğu Anadolu'],
                            multiMode: 'or',
                          },
                          'Doğu ve Güneydoğu Anadolu',
                        )
                      }
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-emerald-600 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                    >
                      Doğu / Güneydoğu
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Official Archive Sources */}
      <section className="portal-card rounded-2xl p-5 space-y-2.5">
        <h2 className="text-sm font-bold text-slate-900">
          Resmî Arşiv Erişim Bağlantıları (Endekslenmemiş {coverage.unindexed_archive_projects} Arşiv Kaydı İçin)
        </h2>
        <div className="flex flex-wrap gap-2">
          {coverage.archive_access_urls.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
