import { useEffect, useRef } from 'react';
import {
  Award,
  BookOpen,
  Bot,
  Check,
  Copy,
  MapPin,
  Plus,
  Repeat,
  Users,
  X,
} from 'lucide-react';
import { SERIES_GROUPS } from '@/data/dataset';
import type { Project } from '@/types/portal';
import { buildApaPbsCitation, copyToClipboard } from '@/utils/exportData';
import { getDisplayCode } from '@/utils/turkish';
import { UrlBadges } from '@/components/UrlBadges';

interface ProjectDetailDrawerProps {
  project: Project | null;
  isInBasket: boolean;
  onClose: () => void;
  onToggleBasket: (projectId: string) => void;
  onSelectProject: (project: Project) => void;
  onNotify: (message: string) => void;
}

export function ProjectDetailDrawer({
  project,
  isInBasket,
  onClose,
  onToggleBasket,
  onSelectProject,
  onNotify,
}: ProjectDetailDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Mandatory fallback for browsers without native <dialog closedby="any">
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

  const seriesSiblings =
    project?.is_recurring_series && project.series_name
      ? SERIES_GROUPS.find((g) => g.seriesName === project.series_name)?.projects.filter(
          (p) => p.id !== project.id,
        ) ?? []
      : [];

  const handleCopyCitation = async () => {
    if (!project) return;
    const ok = await copyToClipboard(buildApaPbsCitation(project));
    onNotify(
      ok
        ? 'PBS kaynakça notu panoya kopyalandı.'
        : 'Pano erişimi engellendi; lütfen metni manuel kopyalayın.',
    );
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-drawer"
      aria-labelledby="drawer-project-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-color)] bg-[var(--bg-subtle)] px-5 py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded bg-slate-900 px-2 py-0.5 text-white">
                  {getDisplayCode(project.project_code, project.id)}
                </span>
                <span className="rounded border border-slate-300 bg-white px-2 py-0.5 text-slate-700">
                  {project.call_period}
                </span>
                <span className="text-slate-500">Kayıt: {project.id}</span>
              </div>
              <h1
                id="drawer-project-title"
                className="mt-2 text-lg font-bold leading-snug text-[var(--text-primary)]"
              >
                {project.title}
              </h1>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Proje detay çekmecesini kapat"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            {/* Action bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                aria-pressed={isInBasket}
                onClick={() => {
                  onToggleBasket(project.id);
                  onNotify(
                    isInBasket
                      ? `"${getDisplayCode(project.project_code, project.id)}" PBS sepetinden çıkarıldı.`
                      : `"${getDisplayCode(project.project_code, project.id)}" PBS karşılaştırma sepetine eklendi.`,
                  );
                }}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  isInBasket
                    ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {isInBasket ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>PBS Sepetinde</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>PBS Karşılaştırma Sepetine Ekle</span>
                  </>
                )}
              </button>

              {project.has_academic_publication && (
                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>PBS Kaynakça Notu Kopyala</span>
                </button>
              )}
            </div>

            {/* Strategic badges */}
            <div className="flex flex-wrap gap-2">
              {project.is_ai_focused && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800">
                  <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                  YZ Merkezli Proje
                </span>
              )}
              {project.only_special_needs_bonus_potential && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  +1 Ek Puan Potansiyeli (Sadece ÖG Birey)
                </span>
              )}
              {project.is_recurring_series && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-900">
                  <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
                  Tekrar Desteklenen Seri
                </span>
              )}
              {project.has_academic_publication && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-900">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Hakemli Akademik Yayın
                </span>
              )}
            </div>

            {/* Summary */}
            <section aria-labelledby="drawer-summary-heading" className="portal-surface rounded-xl p-4">
              <h2
                id="drawer-summary-heading"
                className="text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Sahada Yapılan İşler ve Somut Çıktılar
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {project.summary_and_outputs}
              </p>
            </section>

            {/* AI Role if applicable */}
            {project.is_ai_focused && project.ai_role && (
              <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                  Yapay Zekâ Kullanım Rolü
                </h2>
                <p className="mt-1 text-sm font-semibold text-indigo-950">{project.ai_role}</p>
              </div>
            )}

            {/* Metadata grid */}
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">Yürütücü ve Kurum</dt>
                <dd className="mt-1 text-sm font-medium">{project.lead_and_institution}</dd>
              </div>
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">Kurum Türü</dt>
                <dd className="mt-1 text-sm font-medium">{project.institution_type}</dd>
              </div>
              <div className="portal-card rounded-lg p-3">
                <dt className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  İl / Coğrafi Bölge
                </dt>
                <dd className="mt-1 text-sm font-medium">
                  {project.city} — {project.region}
                </dd>
              </div>
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">Resmî Çağrı Alanı</dt>
                <dd className="mt-1 text-sm font-medium">{project.call_area}</dd>
              </div>
              <div className="portal-card rounded-lg p-3">
                <dt className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Grup Yapısı (OPUS K4)
                </dt>
                <dd className="mt-1 text-sm font-medium">{project.group_structure}</dd>
              </div>
              <div className="portal-card rounded-lg p-3">
                <dt className="text-xs font-semibold text-slate-500">
                  Aile / Vasi Katılım Modeli (OPUS K9)
                </dt>
                <dd className="mt-1 text-sm font-medium">{project.family_model}</dd>
              </div>
            </dl>

            {/* Similarity box */}
            <div className="portal-card rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  YZ + Bağımsız Yaşam Vizyonu ile Benzerlik
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    project.similarity_to_my_project.startsWith('Yüksek')
                      ? 'bg-rose-100 text-rose-800'
                      : project.similarity_to_my_project.startsWith('Orta')
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {project.similarity_to_my_project}
                </span>
              </div>
              {project.similarity_reasons.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {project.similarity_reasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Tag clusters */}
            <div className="space-y-3">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Tanı Grupları
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.disability_groups.map((g) => (
                    <span
                      key={g}
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Konu / Tema Etiketleri
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.themes.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-900"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Yapılış Şekilleri (Tablo 1 Yöntemleri)
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.implementation_methods.map((m) => (
                    <span
                      key={m}
                      className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-900"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Hedef Paydaşlar
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.stakeholders.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Publication info */}
            {project.has_academic_publication && project.publication_note && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Hakemli Yayın / Bildiri Künyesi
                </h2>
                <p className="mt-1.5 text-sm font-medium text-emerald-950">
                  {project.publication_note}
                </p>
              </div>
            )}

            {/* Series info */}
            {project.is_recurring_series && project.series_name && (
              <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-sky-900">
                  Tekrar Desteklenen Seri: {project.series_name}
                </h2>
                {seriesSiblings.length > 0 ? (
                  <div className="mt-2.5 space-y-2">
                    <p className="text-xs text-sky-900">Bu serideki diğer doğrulanmış projeler:</p>
                    <ul className="space-y-1.5">
                      {seriesSiblings.map((sib) => (
                        <li key={sib.id}>
                          <button
                            type="button"
                            onClick={() => onSelectProject(sib)}
                            className="w-full rounded-lg border border-sky-300 bg-white px-3 py-2 text-left text-xs font-medium text-slate-900 hover:bg-sky-100 cursor-pointer"
                          >
                            <span className="font-bold text-sky-900">
                              {sib.call_year} ({getDisplayCode(sib.project_code, sib.id)}):
                            </span>{' '}
                            {sib.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="mt-1 text-xs text-sky-900">
                    Arşivde bu seriye ait ek bir kayıt endekslenmemiştir (2.0 sürüm notu).
                  </p>
                )}
              </div>
            )}

            {/* Verified URLs */}
            <section aria-labelledby="drawer-urls-heading" className="border-t border-[var(--border-color)] pt-4">
              <h2
                id="drawer-urls-heading"
                className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Doğrulanmış Resmî ve Akademik Kaynak Linkleri ({project.urls.length})
              </h2>
              <UrlBadges urls={project.urls} />
            </section>
          </div>
        </>
      )}
    </dialog>
  );
}
