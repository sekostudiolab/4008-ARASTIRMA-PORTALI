import { Contrast, Scale, ShieldCheck, Type } from 'lucide-react';
import {
  AI_PROJECTS,
  PROGRAM_META,
  PROJECTS,
  SERIES_GROUPS,
  UNIQUE_CITIES_COUNT,
} from '@/data/dataset';
import type { FontScale } from '@/types/portal';
import { formatPercentTr } from '@/utils/turkish';

interface PortalHeaderProps {
  basketCount: number;
  highContrast: boolean;
  fontScale: FontScale;
  onToggleContrast: () => void;
  onChangeFontScale: (scale: FontScale) => void;
  onOpenComparison: () => void;
}

const FONT_SCALE_OPTIONS: { value: FontScale; label: string; ariaLabel: string }[] = [
  { value: 'normal', label: 'A', ariaLabel: 'Varsayılan yazı boyutu' },
  { value: 'large', label: 'A+', ariaLabel: 'Büyük yazı boyutu' },
  { value: 'xlarge', label: 'A++', ariaLabel: 'Çok büyük yazı boyutu' },
];

export function PortalHeader({
  basketCount,
  highContrast,
  fontScale,
  onToggleContrast,
  onChangeFontScale,
  onOpenComparison,
}: PortalHeaderProps) {
  const coverage = PROGRAM_META.dataset_coverage;

  return (
    <header className="portal-header border-b border-slate-800/80 shadow-sm">
      <a href="#main-content" className="visually-hidden skip-link">
        Ana içeriğe atla
      </a>
      <div className="mx-auto max-w-[1600px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-emerald-300 uppercase">
              <span
                title={coverage.deduplication_note ?? `${UNIQUE_CITIES_COUNT} il • ${AI_PROJECTS.length} YZ Projesi • ${SERIES_GROUPS.length} Seri`}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {PROJECTS.length} / {coverage.total_supported_projects_2022_2025}{' '}
                Doğrulanmış Proje ({formatPercentTr(coverage.coverage_percent)})
              </span>
              <span className="rounded-full border border-sky-400/40 bg-sky-500/15 px-2.5 py-0.5 text-sky-100 normal-case font-medium">
                {UNIQUE_CITIES_COUNT} il • {AI_PROJECTS.length} YZ Projesi • {SERIES_GROUPS.length} Seri
              </span>
              <span className="rounded-full border border-indigo-400/40 bg-indigo-500/20 px-2.5 py-0.5 text-indigo-200">
                5. Çağrı (2026) Hazır
              </span>
            </div>
            <h1 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[1.75rem]">
              TÜBİTAK 4008 Stratejik Proje Analiz ve İlham Portalı{' '}
              <span className="font-normal text-slate-300">(2022–2026)</span>
            </h1>
            <p className="mt-1 max-w-4xl text-sm text-slate-300">
              Özel gereksinimli bireylere yönelik kapsayıcı toplum uygulamalarında sıfır halüsinasyonlu
              arşiv analizi, YZ araç doğrulaması, OPUS ret kalkanı ve PBS metin üreticisi.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5 shrink-0"
            role="group"
            aria-label="Hızlı erişim ve erişilebilirlik kontrolleri"
          >
            <button
              type="button"
              onClick={onToggleContrast}
              aria-pressed={highContrast}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                highContrast
                  ? 'border-[#FFE600] bg-[#FFE600] text-black'
                  : 'border-slate-500/70 bg-slate-800/80 text-white hover:bg-slate-700'
              }`}
            >
              <Contrast className="h-4 w-4" aria-hidden="true" />
              <span>Yüksek Kontrast</span>
            </button>

            <div
              className="inline-flex items-center rounded-lg border border-slate-500/70 bg-slate-800/80 p-1"
              role="group"
              aria-label="Yazı boyutu ayarı"
            >
              <Type className="mx-1.5 h-4 w-4 text-slate-300" aria-hidden="true" />
              {FONT_SCALE_OPTIONS.map((opt) => {
                const active = fontScale === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeFontScale(opt.value)}
                    aria-pressed={active}
                    aria-label={opt.ariaLabel}
                    className={`min-h-[30px] min-w-[34px] rounded-md px-2 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900'
                        : 'text-slate-200 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenComparison}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-indigo-400/70 bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 cursor-pointer"
            >
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>PBS Sepeti</span>
              <span className="inline-flex min-w-[1.35rem] items-center justify-center rounded-full bg-white px-1.5 py-0.5 text-[11px] font-bold text-indigo-800">
                {basketCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
