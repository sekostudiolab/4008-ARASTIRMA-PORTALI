import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Eye,
  Plus,
  Repeat,
} from 'lucide-react';
import { PUBLICATION_PROJECTS, SERIES_GROUPS, SERIES_PROJECTS } from '@/data/dataset';
import type { Project } from '@/types/portal';
import { buildApaPbsCitation, copyToClipboard } from '@/utils/exportData';
import { getDisplayCode } from '@/utils/turkish';
import { UrlBadges } from '@/components/UrlBadges';

interface SeriesPublicationsTabProps {
  basketIds: string[];
  onToggleBasket: (projectId: string) => void;
  onOpenDetail: (project: Project) => void;
  onNotify: (message: string) => void;
}

export function SeriesPublicationsTab({
  basketIds,
  onToggleBasket,
  onOpenDetail,
  onNotify,
}: SeriesPublicationsTabProps) {
  const [sectionView, setSectionView] = useState<'all' | 'series' | 'pubs'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const basketSet = useMemo(() => new Set(basketIds), [basketIds]);

  const handleCopyCitation = async (project: Project) => {
    const ok = await copyToClipboard(buildApaPbsCitation(project));
    if (ok) {
      setCopiedId(project.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === project.id ? null : prev));
      }, 2200);
      onNotify(
        `${getDisplayCode(project.project_code, project.id)} PBS kaynakça notu kopyalandı.`,
      );
    } else {
      onNotify('Pano kopyalama başarısız oldu.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header summary strip */}
      <section className="portal-card rounded-2xl p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-950">
            Tekrar Desteklenen Seriler &amp; Hakemli Akademik Yayın Kanıtları
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            <strong>{SERIES_GROUPS.length} seri</strong> ({SERIES_PROJECTS.length} proje kaydı)
            sürdürülebilirlik ve farklılaşma stratejilerini;{' '}
            <strong>{PUBLICATION_PROJECTS.length} hakemli yayın</strong> ise OPUS K6–K7 uyumlu
            ölçme kanıtlarını gösterir.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap rounded-xl border border-slate-300 bg-slate-100 p-1 shrink-0"
          role="group"
          aria-label="Bölüm görünümü"
        >
          {[
            { id: 'all' as const, label: 'Tümü' },
            { id: 'series' as const, label: `Seriler (${SERIES_GROUPS.length})` },
            { id: 'pubs' as const, label: `Yayınlar (${PUBLICATION_PROJECTS.length})` },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              aria-pressed={sectionView === btn.id}
              onClick={() => setSectionView(btn.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                sectionView === btn.id
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </section>

      {/* 15 Recurring Series Matrix */}
      {(sectionView === 'all' || sectionView === 'series') && (
        <section aria-labelledby="series-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <Repeat className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <h3 id="series-heading" className="text-lg font-bold text-slate-950">
              Tekrar Desteklenen {SERIES_GROUPS.length} Seri — Gelişim ve Farklılaşma Matrisi
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {SERIES_GROUPS.map((group) => {
              const first = group.projects[0];
              const distinctCities = [...new Set(group.projects.map((p) => p.city))];
              const gainedAi = group.projects.some((p) => p.is_ai_focused);
              const gainedPub = group.projects.some((p) => p.has_academic_publication);

              return (
                <article
                  key={group.seriesName}
                  className="portal-card rounded-2xl border-sky-200 p-4 sm:p-5 flex flex-col gap-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-color)] pb-2.5">
                    <div>
                      <h4 className="text-base font-bold text-slate-950">{group.seriesName}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {group.projects.length} doğrulanmış dönem · Şehirler:{' '}
                        {distinctCities.join(' → ')}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {gainedAi && (
                        <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-bold text-indigo-800">
                          🤖 YZ İçeriyor
                        </span>
                      )}
                      {gainedPub && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900">
                          📄 Yayınlı
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {group.projects.map((proj, idx) => {
                      const prev = idx > 0 ? group.projects[idx - 1] : null;
                      const newMethods = prev
                        ? proj.implementation_methods.filter(
                            (m) => !prev.implementation_methods.includes(m),
                          )
                        : [];
                      const newGroups = prev
                        ? proj.disability_groups.filter(
                            (g) => !prev.disability_groups.includes(g),
                          )
                        : [];
                      const newCity = prev && prev.city !== proj.city ? proj.city : null;
                      const codeLabel = getDisplayCode(proj.project_code, proj.id);
                      const inBasket = basketSet.has(proj.id);

                      return (
                        <div
                          key={proj.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                              <span className="rounded bg-slate-900 px-2 py-0.5 text-white tabular-nums">
                                {proj.call_year}
                              </span>
                              <span className="rounded bg-white border border-slate-300 px-2 py-0.5 text-slate-800">
                                {codeLabel}
                              </span>
                              <span className="text-slate-600 font-medium">{proj.city}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onOpenDetail(proj)}
                                className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold hover:bg-slate-100 cursor-pointer"
                              >
                                <Eye className="h-3 w-3" aria-hidden="true" />
                                Detay
                              </button>
                              <button
                                type="button"
                                aria-pressed={inBasket}
                                onClick={() => onToggleBasket(proj.id)}
                                className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold cursor-pointer ${
                                  inBasket
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-indigo-300 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                                }`}
                              >
                                {inBasket ? (
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                ) : (
                                  <Plus className="h-3 w-3" aria-hidden="true" />
                                )}
                                {inBasket ? 'Sepette' : 'Sepet'}
                              </button>
                            </div>
                          </div>

                          <p className="text-xs font-semibold text-slate-900 leading-snug">
                            {proj.title}
                          </p>
                          <p className="text-[11px] text-slate-700 leading-relaxed">
                            {proj.summary_and_outputs}
                          </p>

                          {(newMethods.length > 0 || newGroups.length > 0 || newCity) && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                              <span className="inline-flex items-center gap-1 font-bold text-sky-900">
                                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                Farklılaşma:
                              </span>
                              {newCity && (
                                <span className="rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-950">
                                  Yeni İl: {newCity}
                                </span>
                              )}
                              {newGroups.map((g) => (
                                <span
                                  key={g}
                                  className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-950"
                                >
                                  Yeni Grup: {g}
                                </span>
                              ))}
                              {newMethods.map((m) => (
                                <span
                                  key={m}
                                  className="rounded bg-indigo-100 px-2 py-0.5 font-semibold text-indigo-950"
                                >
                                  Yeni Yöntem: {m}
                                </span>
                              ))}
                            </div>
                          )}

                          {idx === 0 && !first.is_ai_focused && group.projects.length === 1 && (
                            <p className="text-[11px] italic text-slate-600">
                              Portal kaydında önceki sürüm ayrı kodla yer almamaktadır (2.0 sürüm olarak doğrulanmıştır).
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 13 Academic Publication Projects */}
      {(sectionView === 'all' || sectionView === 'pubs') && (
        <section aria-labelledby="publications-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <h3 id="publications-heading" className="text-lg font-bold text-slate-950">
              Hakemli Makale &amp; Bildiri Üreten {PUBLICATION_PROJECTS.length} Proje (Ölçme Kanıtları)
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {PUBLICATION_PROJECTS.map((project) => {
              const codeLabel = getDisplayCode(project.project_code, project.id);
              const inBasket = basketSet.has(project.id);
              const isCopied = copiedId === project.id;

              return (
                <article
                  key={project.id}
                  className="portal-card rounded-2xl border-emerald-200 p-5 flex flex-col gap-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                      <span className="rounded bg-emerald-700 px-2 py-0.5 text-white">
                        {codeLabel}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                        {project.call_period}
                      </span>
                      {project.is_ai_focused && (
                        <span className="rounded bg-indigo-100 px-2 py-0.5 text-indigo-800">
                          🤖 YZ
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-500">{project.city}</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-950 leading-snug">
                      {project.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-600">{project.lead_and_institution}</p>
                  </div>

                  <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3">
                    <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
                      Yayın / Ölçme Bulgusu Künyesi
                    </div>
                    <p className="mt-1 text-xs font-semibold text-emerald-950">
                      {project.publication_note}
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-700">
                    {project.summary_and_outputs}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {project.disability_groups.map((g) => (
                      <span
                        key={g}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px]"
                      >
                        {g}
                      </span>
                    ))}
                    {project.implementation_methods.map((m) => (
                      <span
                        key={m}
                        className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] text-indigo-900"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <UrlBadges urls={project.urls} />

                  <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--border-color)] pt-3">
                    <button
                      type="button"
                      onClick={() => handleCopyCitation(project)}
                      className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        isCopied
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-emerald-600 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyalandı ✓</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>PBS Kaynakça Notu Kopyala</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenDetail(project)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Detay
                    </button>

                    <button
                      type="button"
                      aria-pressed={inBasket}
                      onClick={() => onToggleBasket(project.id)}
                      className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        inBasket
                          ? 'border-indigo-700 bg-indigo-700 text-white'
                          : 'border-indigo-300 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                      }`}
                    >
                      {inBasket ? 'Sepette ✓' : '+ Sepet'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
