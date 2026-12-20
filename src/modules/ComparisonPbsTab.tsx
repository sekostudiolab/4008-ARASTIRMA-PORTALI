import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECTS_BY_ID,
  RECOMMENDED_BENCHMARK_CODES,
} from '@/data/dataset';
import type { ComparisonNote, Project } from '@/types/portal';
import {
  buildAutoSuggestionFromProject,
  copyToClipboard,
  downloadTextFile,
  generatePbsProjectsDraft,
} from '@/utils/exportData';
import { countWords, getDisplayCode, matchesTurkishSearch } from '@/utils/turkish';
import { UrlBadges } from '@/components/UrlBadges';

interface ComparisonPbsTabProps {
  basketIds: string[];
  comparisonNotes: Record<string, ComparisonNote>;
  onToggleBasket: (projectId: string) => void;
  onAddMultipleToBasket: (ids: string[]) => void;
  onClearBasket: () => void;
  onUpdateComparisonNote: (
    projectId: string,
    field: 'inspiredBy' | 'uniqueDiff',
    value: string,
  ) => void;
  getBackupJson: () => string;
  onImportBackupJson: (raw: string) => { ok: boolean; message: string };
  onOpenDetail: (project: Project) => void;
  onNotify: (message: string) => void;
}

const PBS_WORD_LIMIT = 600;
const PBS_TARGET_MIN = 510;
const PBS_TARGET_MAX = 575;

export function ComparisonPbsTab({
  basketIds,
  comparisonNotes,
  onToggleBasket,
  onAddMultipleToBasket,
  onClearBasket,
  onUpdateComparisonNote,
  getBackupJson,
  onImportBackupJson,
  onOpenDetail,
  onNotify,
}: ComparisonPbsTabProps) {
  const [quickAddQuery, setQuickAddQuery] = useState('');
  const [draftText, setDraftText] = useState('');
  const [draftMode, setDraftMode] = useState<'compact' | 'detailed'>('compact');
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const basketProjects = useMemo(
    () =>
      basketIds
        .map((id) => PROJECTS_BY_ID.get(id))
        .filter((p): p is Project => Boolean(p)),
    [basketIds],
  );

  const quickAddMatches = useMemo(() => {
    const q = quickAddQuery.trim();
    if (!q) return [];
    return PROJECTS.filter(
      (p) =>
        !basketIds.includes(p.id) &&
        matchesTurkishSearch(
          `${p.project_code ?? ''} ${p.id} ${p.title} ${p.city} ${p.lead_and_institution}`,
          q,
        ),
    ).slice(0, 6);
  }, [quickAddQuery, basketIds]);

  const wordCount = useMemo(() => countWords(draftText), [draftText]);
  const pct = Math.min(100, Math.round((wordCount / PBS_WORD_LIMIT) * 100));

  const wordStatus = useMemo(() => {
    if (wordCount === 0) {
      return {
        label: 'Henüz metin oluşturulmadı',
        className: 'border-slate-300 bg-slate-100 text-slate-700',
        barColor: 'bg-slate-400',
      };
    }
    if (wordCount > PBS_WORD_LIMIT) {
      return {
        label: `Sınır aşıldı (+${wordCount - PBS_WORD_LIMIT} kelime kısaltılmalı)`,
        className: 'border-rose-300 bg-rose-100 text-rose-900',
        barColor: 'bg-rose-600',
      };
    }
    if (wordCount >= PBS_TARGET_MIN && wordCount <= PBS_TARGET_MAX) {
      return {
        label: 'İdeal hedef bandında (510–575 kelime)',
        className: 'border-emerald-300 bg-emerald-100 text-emerald-900',
        barColor: 'bg-emerald-600',
      };
    }
    if (wordCount > PBS_TARGET_MAX) {
      return {
        label: 'Üst sınıra çok yakın (tampon azaldı)',
        className: 'border-amber-300 bg-amber-100 text-amber-950',
        barColor: 'bg-amber-500',
      };
    }
    return {
      label: `Hedef bandın altında (+${PBS_TARGET_MIN - wordCount} kelime daha eklenebilir)`,
      className: 'border-sky-300 bg-sky-100 text-sky-900',
      barColor: 'bg-sky-600',
    };
  }, [wordCount]);

  const handleLoadRecommended = () => {
    const ids = RECOMMENDED_BENCHMARK_CODES.map(
      (code) => PROJECTS.find((p) => p.project_code === code)?.id,
    ).filter((id): id is string => Boolean(id));
    onAddMultipleToBasket(ids);
    onNotify(`Önerilen ${ids.length} referans proje (${RECOMMENDED_BENCHMARK_CODES.join(', ')}) sepete eklendi.`);
  };

  const handleGenerateDraft = () => {
    if (basketProjects.length === 0) {
      onNotify('Taslak üretmek için önce en az bir proje ekleyin.');
      return;
    }
    const generated = generatePbsProjectsDraft(basketProjects, comparisonNotes, draftMode);
    setDraftText(generated);
    const wc = countWords(generated);
    onNotify(
      `Karşılaştırmalı PBS taslağı (${draftMode === 'compact' ? 'kompakt' : 'detaylı'}) oluşturuldu (${wc} / ${PBS_WORD_LIMIT} kelime).`,
    );
  };

  const handleCopy = async (format: 'text' | 'markdown') => {
    if (!draftText.trim()) {
      onNotify('Kopyalanacak taslak metin bulunamadı.');
      return;
    }
    const payload =
      format === 'markdown'
        ? `## Yararlanılan (İncelenen) Projeler (${wordCount} / ${PBS_WORD_LIMIT} kelime)\n\n${draftText}`
        : draftText;
    const ok = await copyToClipboard(payload);
    onNotify(
      ok
        ? format === 'markdown'
          ? 'Markdown taslak panoya kopyalandı.'
          : 'Düz metin taslak panoya kopyalandı.'
        : 'Pano kopyalama başarısız oldu.',
    );
  };

  const handleExportBackup = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(
      `tubitak-4008-calisma-masam-yedek-${stamp}.json`,
      getBackupJson(),
      'application/json;charset=utf-8',
    );
    onNotify('Çalışma masası yedeği JSON olarak indirildi.');
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportBackupJson(String(reader.result ?? ''));
      onNotify(result.message);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const buildMarkdownTable = (): string => {
    if (basketProjects.length === 0) return '';
    const header =
      '| Kod | Çağrı | Proje Adı | İl / Kurum | Tanı Grubu | YZ Rolü | +1 Puan |\n| --- | --- | --- | --- | --- | --- | --- |';
    const rows = basketProjects.map(
      (p) =>
        `| ${getDisplayCode(p.project_code, p.id)} | ${p.call_period} | ${p.title} | ${p.city} (${p.lead_and_institution}) | ${p.disability_groups.join(', ')} | ${p.ai_role ?? '—'} | ${p.only_special_needs_bonus_potential ? 'Evet' : 'Hayır'} |`,
    );
    return [header, ...rows].join('\n');
  };

  return (
    <div className="space-y-6">
      {/* Control bar */}
      <section className="portal-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-950">
              Karşılaştırma &amp; PBS &ldquo;Yararlanılan Projeler&rdquo; Üreticisi
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Seçili projeler ve notlarınız tarayıcınızda (<code className="text-xs">localStorage</code>)
              otomatik saklanır; istediğiniz zaman JSON olarak yedekleyip geri yükleyebilirsiniz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleLoadRecommended}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Önerilen 8 Referansı Yükle</span>
            </button>

            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>JSON Yedekle</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Yedek Yükle</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={handleImportFile}
              aria-label="JSON yedek dosyası yükle"
            />

            {basketProjects.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sepeti Temizle</span>
              </button>
            )}

            {confirmClear && (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400 bg-rose-50 px-2.5 py-1">
                <span className="text-xs font-semibold text-rose-900">Emin misiniz?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearBasket();
                    setConfirmClear(false);
                    onNotify('Karşılaştırma sepeti temizlendi.');
                  }}
                  className="rounded bg-rose-600 px-2 py-0.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                >
                  Evet, sil
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded bg-white border border-slate-300 px-2 py-0.5 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Vazgeç
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Inline quick add search */}
        <div className="border-t border-[var(--border-color)] pt-3.5">
          <label
            htmlFor="quick-add-project"
            className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5"
          >
            Sepete Hızlı Proje Ekle ({PROJECTS.length} Proje İçinden Ara)
          </label>
          <input
            id="quick-add-project"
            type="search"
            value={quickAddQuery}
            onChange={(e) => setQuickAddQuery(e.target.value)}
            placeholder="Kod veya anahtar kelime yazın (örn: 124B251, 126B333, işitme, dijital güvenlik)..."
            className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
          />
          {quickAddMatches.length > 0 && (
            <ul className="mt-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
              {quickAddMatches.map((p) => (
                <li
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-bold text-slate-900">
                      {getDisplayCode(p.project_code, p.id)}
                    </span>{' '}
                    <span className="text-slate-600">({p.call_year}, {p.city})</span> —{' '}
                    <span className="font-medium text-slate-800">{p.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleBasket(p.id);
                      setQuickAddQuery('');
                      onNotify(`${getDisplayCode(p.project_code, p.id)} sepete eklendi.`);
                    }}
                    className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Ekle
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {basketProjects.length === 0 ? (
        <div className="portal-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">
            PBS Karşılaştırma Sepetiniz henüz boş.
          </p>
          <p className="mx-auto max-w-xl text-sm text-slate-600">
            Proje Kaşifi&apos;nden beğendiğiniz projeleri ekleyin veya yukarıdaki{' '}
            <strong>&ldquo;Önerilen 8 Referansı Yükle&rdquo;</strong> düğmesiyle kritik 4008
            karşılaştırma setini tek tıkla başlatın.
          </p>
          <button
            type="button"
            onClick={handleLoadRecommended}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Önerilen 8 Referansı Yükle ({RECOMMENDED_BENCHMARK_CODES.length})
          </button>
        </div>
      ) : (
        <>
          {/* Side-by-side comparison table */}
          <section className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-950">
                Yan Yana Karşılaştırma Tablosu ({basketProjects.length} Proje)
              </h3>
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyToClipboard(buildMarkdownTable());
                  onNotify(
                    ok
                      ? 'Karşılaştırma tablosu Markdown olarak kopyalandı.'
                      : 'Kopyalama başarısız.',
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Tabloyu Markdown Kopyala
              </button>
            </div>

            <div
              className="portal-card table-scroll-region rounded-2xl"
              tabIndex={0}
              role="region"
              aria-label="Seçili projeler yan yana karşılaştırma tablosu"
            >
              <table className="w-full min-w-[980px] border-collapse text-left text-xs">
                <caption className="sr-only">
                  PBS karşılaştırma sepetindeki {basketProjects.length} projenin özeti
                </caption>
                <thead className="bg-[var(--bg-subtle)] text-slate-800">
                  <tr className="border-b border-[var(--border-color)]">
                    <th scope="col" className="px-3 py-2.5 font-semibold w-[130px]">Kod / Çağrı</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold min-w-[240px]">Proje &amp; Yürütücü</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold w-[160px]">Tanı &amp; Grup Yapısı</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold w-[170px]">Yöntem &amp; YZ Rolü</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold w-[140px]">+1 / Aile Modeli</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold w-[150px]">Kaynaklar</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold w-[80px]">Çıkar</th>
                  </tr>
                </thead>
                <tbody>
                  {basketProjects.map((p) => {
                    const code = getDisplayCode(p.project_code, p.id);
                    return (
                      <tr
                        key={p.id}
                        className="border-b border-[var(--border-color)] last:border-b-0 align-top"
                      >
                        <td className="px-3 py-3">
                          <div className="font-bold text-slate-900">{code}</div>
                          <div className="text-[11px] text-slate-500">{p.call_period}</div>
                          <div className="text-[11px] text-slate-600 mt-0.5">{p.city}</div>
                        </td>
                        <td className="px-3 py-3">
                          <button
                            type="button"
                            onClick={() => onOpenDetail(p)}
                            className="text-left font-bold text-slate-900 hover:text-indigo-700 hover:underline cursor-pointer"
                          >
                            {p.title}
                          </button>
                          <div className="text-[11px] text-slate-600 mt-0.5">
                            {p.lead_and_institution}
                          </div>
                        </td>
                        <td className="px-3 py-3 space-y-1">
                          <div className="font-medium text-slate-900">
                            {p.disability_groups.join(', ')}
                          </div>
                          <div className="text-[11px] text-slate-500">{p.group_structure}</div>
                        </td>
                        <td className="px-3 py-3 space-y-1">
                          <div>{p.implementation_methods.join(', ')}</div>
                          {p.is_ai_focused && p.ai_role && (
                            <span className="inline-block rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800">
                              YZ: {p.ai_role}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3 space-y-1">
                          <div>
                            {p.only_special_needs_bonus_potential ? (
                              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                                ⭐ +1 Puan
                              </span>
                            ) : (
                              <span className="text-slate-500">Karma Paydaş</span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-600">{p.family_model}</div>
                        </td>
                        <td className="px-3 py-3">
                          <UrlBadges urls={p.urls} compact maxVisible={2} />
                        </td>
                        <td className="px-3 py-3">
                          <button
                            type="button"
                            onClick={() => onToggleBasket(p.id)}
                            aria-label={`${code} sepetten çıkar`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Per-project 2-field reflection inputs */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-slate-950">
              Proje Bazlı İlham &amp; Özgün Fark Girişleri
            </h3>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {basketProjects.map((p) => {
                const code = getDisplayCode(p.project_code, p.id);
                const note = comparisonNotes[p.id] ?? { inspiredBy: '', uniqueDiff: '' };
                const inspiredId = `cmp-inspired-${p.id}`;
                const diffId = `cmp-diff-${p.id}`;

                return (
                  <article key={p.id} className="portal-card rounded-2xl p-4 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="rounded bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
                          {code}
                        </span>
                        <h4 className="mt-1.5 text-sm font-bold text-slate-950 leading-snug">
                          {p.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const sug = buildAutoSuggestionFromProject(p);
                          onUpdateComparisonNote(p.id, 'inspiredBy', sug.inspiredBy);
                          onUpdateComparisonNote(p.id, 'uniqueDiff', sug.uniqueDiff);
                          onNotify(`${code} için veri tabanlı taslak dolduruldu.`);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-indigo-300 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-800 hover:bg-indigo-100 cursor-pointer shrink-0"
                      >
                        <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Veriden Taslak Doldur
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor={inspiredId}
                        className="block text-xs font-bold text-slate-800 mb-1"
                      >
                        İlham alınan yön
                      </label>
                      <textarea
                        id={inspiredId}
                        rows={2}
                        value={note.inspiredBy}
                        onChange={(e) =>
                          onUpdateComparisonNote(p.id, 'inspiredBy', e.target.value)
                        }
                        placeholder="Bu projeden hangi yöntem, araç veya ölçme yaklaşımını referans aldınız?"
                        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs leading-relaxed text-slate-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={diffId}
                        className="block text-xs font-bold text-slate-800 mb-1"
                      >
                        Bizim projemizin ölçülebilir özgün farkı
                      </label>
                      <textarea
                        id={diffId}
                        rows={3}
                        value={note.uniqueDiff}
                        onChange={(e) =>
                          onUpdateComparisonNote(p.id, 'uniqueDiff', e.target.value)
                        }
                        placeholder="Örn: Hedef yaş bandı, Türkçe/ücretsiz YZ seçimi, UDL 3.0 kurgusu veya 0–3 bağımsızlık ölçüm eşiği farkınız..."
                        className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs leading-relaxed text-slate-900"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* PBS Draft Generator */}
          <section className="portal-card rounded-2xl border-indigo-200 p-5 space-y-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-950">
                  <FileText className="h-5 w-5 text-indigo-700" aria-hidden="true" />
                  PBS &ldquo;Yararlanılan (İncelenen) Projeler&rdquo; Taslak Üretici
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Resmî 2026 üst sınırı: <strong>600 kelime</strong> · İdeal güvenli hedef bandı:{' '}
                  <strong>510–575 kelime</strong>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div
                  className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5"
                  role="group"
                  aria-label="PBS taslak uzunluk modu"
                >
                  <button
                    type="button"
                    aria-pressed={draftMode === 'compact'}
                    onClick={() => setDraftMode('compact')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      draftMode === 'compact'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Kompakt (510–575)
                  </button>
                  <button
                    type="button"
                    aria-pressed={draftMode === 'detailed'}
                    onClick={() => setDraftMode('detailed')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      draftMode === 'detailed'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Detaylı
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateDraft}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer shrink-0"
                >
                  <Wand2 className="h-4 w-4" aria-hidden="true" />
                  Karşılaştırmalı PBS Taslağı Oluştur
                </button>
              </div>
            </div>

            {/* Live word counter */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-extrabold tabular-nums text-slate-950">
                  {wordCount} / {PBS_WORD_LIMIT} kelime
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${wordStatus.className}`}
                >
                  {wordCount >= PBS_TARGET_MIN && wordCount <= PBS_TARGET_MAX ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : wordCount > PBS_WORD_LIMIT ? (
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : null}
                  {wordStatus.label}
                </span>
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-200">
                {/* Target band highlight (510–575 = 85%–95.8%) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 bg-emerald-200/80"
                  style={{ left: '85%', width: '10.8%' }}
                />
                <div
                  className={`relative h-full transition-all ${wordStatus.barColor}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
                <span>0</span>
                <span className="font-semibold text-emerald-700">
                  Hedef: 510–575 kelime
                </span>
                <span>600 (Sınır)</span>
              </div>
            </div>

            <div>
              <label htmlFor="pbs-draft-textarea" className="sr-only">
                PBS Yararlanılan Projeler Taslak Metni
              </label>
              <textarea
                id="pbs-draft-textarea"
                rows={12}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Karşılaştırmalı PBS taslağını oluşturmak için yukarıdaki 'Karşılaştırmalı PBS Taslağı Oluştur' düğmesine tıklayın..."
                className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!draftText.trim()}
                onClick={() => handleCopy('text')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Düz Metin Kopyala
              </button>
              <button
                type="button"
                disabled={!draftText.trim()}
                onClick={() => handleCopy('markdown')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Markdown Kopyala
              </button>
              <button
                type="button"
                disabled={!draftText.trim()}
                onClick={() => {
                  downloadTextFile('tubitak-4008-pbs-yararlanilan-projeler.txt', draftText);
                  onNotify('TXT dosyası indirildi.');
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                TXT İndir
              </button>
              <button
                type="button"
                disabled={!draftText.trim()}
                onClick={() => {
                  downloadTextFile(
                    'tubitak-4008-pbs-yararlanilan-projeler.md',
                    `# Yararlanılan (İncelenen) Projeler (${wordCount} / ${PBS_WORD_LIMIT} kelime)\n\n${draftText}\n`,
                    'text/markdown;charset=utf-8',
                  );
                  onNotify('Markdown dosyası indirildi.');
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Markdown İndir
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
