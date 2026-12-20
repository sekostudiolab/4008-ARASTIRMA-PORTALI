import type { ComparisonNote, Project } from '@/types/portal';
import { getDisplayCode } from '@/utils/turkish';

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = 'text/plain;charset=utf-8',
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function downloadFilteredCsv(projects: Project[]): void {
  const headers = [
    'ID',
    'Proje Kodu',
    'Çağrı Dönemi',
    'Çağrı Yılı',
    'Proje Adı',
    'Yürütücü ve Kurum',
    'Kurum Türü',
    'İl',
    'Bölge',
    'Resmî Çağrı Alanı',
    'Temalar',
    'YZ Merkezli',
    'YZ Rolü',
    'Tanı Grupları',
    'Grup Yapısı',
    'Paydaşlar',
    '+1 Ek Puan Potansiyeli',
    'Aile/Vasi Modeli',
    'Yapılış Şekilleri',
    'Özet ve Çıktılar',
    'Tekrar Desteklenen Seri',
    'Seri Adı',
    'Hakemli Yayın',
    'Yayın Notu',
    'Benzerlik Düzeyi',
    'Benzerlik Gerekçeleri',
    'Doğrulanmış Bağlantılar',
  ];

  const rows = projects.map((p) =>
    [
      p.id,
      p.project_code ?? 'Kod Arşivde',
      p.call_period,
      p.call_year,
      p.title,
      p.lead_and_institution,
      p.institution_type,
      p.city,
      p.region,
      p.call_area,
      p.themes.join(' | '),
      p.is_ai_focused ? 'Evet' : 'Hayır',
      p.ai_role ?? '',
      p.disability_groups.join(' | '),
      p.group_structure,
      p.stakeholders.join(' | '),
      p.only_special_needs_bonus_potential ? 'Evet' : 'Hayır',
      p.family_model,
      p.implementation_methods.join(' | '),
      p.summary_and_outputs,
      p.is_recurring_series ? 'Evet' : 'Hayır',
      p.series_name ?? '',
      p.has_academic_publication ? 'Evet' : 'Hayır',
      p.publication_note ?? '',
      p.similarity_to_my_project,
      p.similarity_reasons.join(' | '),
      p.urls.map((u) => `${u.label}: ${u.url}`).join(' | '),
    ]
      .map(escapeCsvCell)
      .join(','),
  );

  // UTF-8 BOM for proper Turkish character rendering in Excel
  const csv = `\uFEFF${[headers.map(escapeCsvCell).join(','), ...rows].join('\r\n')}`;
  const stamp = new Date().toISOString().slice(0, 10);
  downloadTextFile(
    `tubitak-4008-filtrelenmis-${projects.length}-proje-${stamp}.csv`,
    csv,
    'text/csv;charset=utf-8',
  );
}

export function downloadFilteredJson(projects: Project[]): void {
  const stamp = new Date().toISOString().slice(0, 10);
  downloadTextFile(
    `tubitak-4008-filtrelenmis-${projects.length}-proje-${stamp}.json`,
    JSON.stringify(projects, null, 2),
    'application/json;charset=utf-8',
  );
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

export function buildApaPbsCitation(project: Project): string {
  const code = getDisplayCode(project.project_code, project.id);
  const academicUrl = project.urls.find((u) => u.type.includes('Akademik'))?.url;
  const fallbackUrl = project.urls[0]?.url;
  const link = academicUrl ?? fallbackUrl;

  if (project.publication_note) {
    return `${project.publication_note}. [TÜBİTAK 4008 Proje: ${code} – "${project.title}", ${project.call_period}, ${project.lead_and_institution}].${link ? ` Erişim: ${link}` : ''}`;
  }

  return `${project.lead_and_institution} (${project.call_year}). ${project.title} [TÜBİTAK 4008 Projesi, ${code}, ${project.call_period}].${link ? ` Erişim: ${link}` : ''}`;
}

export function buildAutoSuggestionFromProject(project: Project): ComparisonNote {
  const methods = project.implementation_methods.join(', ');
  const groups = project.disability_groups.join(', ');
  const inspiredBy = project.has_academic_publication && project.publication_note
    ? `${project.call_period} kapsamında ${groups} grubunda uygulanan ${methods} yaklaşımı ve hakemli yayın/ölçme çıktısı (${project.publication_note}).`
    : `${project.call_period} kapsamında ${groups} grubunda yürütülen "${methods}" deneyimi ve saha uygulaması (${project.summary_and_outputs.slice(0, 140)}).`;

  const uniqueDiff = project.is_ai_focused
    ? `İncelenen çalışmanın odaklandığı "${project.ai_role ?? 'yapay zekâ'}" kapsamından farklı olarak, ücretsiz ve Türkçe erişilebilir YZ araçları UDL 3.0 ve SETT/HAAT çerçevesinde doğrudan gerçek yaşam görevlerine transfer edilecek; kontrol grupsuz 0–3 bağımsızlık performans listesi ve Wilcoxon testiyle ölçülebilir (%80+ bağımsız kullanım, en az 4 tam gün) kazanım üretilecektir.`
    : `İncelenen çalışma yapay zekâ merkezli olmadığı için, projemiz Türkçe/ücretsiz erişilebilir YZ araçlarını UDL 3.0 uyarlamalarıyla günlük bağımsız yaşam görevlerine entegre ederek ve en az 4 tam günlük yapılandırılmış uygulama + 0–3 bağımsızlık kontrol listesiyle ölçülebilir fark yaratacaktır.`;

  return { inspiredBy, uniqueDiff };
}

function trimToWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text.trim();
  if (maxWords <= 0) return '';
  const sliced = words.slice(0, maxWords).join(' ').replace(/[,;:–-]+$/, '');
  return sliced.endsWith('.') ? sliced : `${sliced}.`;
}

export function generatePbsProjectsDraft(
  projects: Project[],
  notes: Record<string, ComparisonNote>,
  mode: 'compact' | 'detailed' = 'compact',
): string {
  if (projects.length === 0) {
    return '';
  }

  if (mode === 'detailed') {
    const intro =
      'Bu proje tasarlanırken TÜBİTAK 4008 kapsamında 2022–2025 yılları arasında desteklenen ve doğrulanmış arşiv kayıtlarından incelenen benzer/komşu projelerin kapsamı, hedef kitlesi, teknolojik araçları ve ölçme tasarımları sistematik olarak analiz edilmiştir. Aşağıdaki karşılaştırma, C.1.h özgünlük ölçütü doğrultusunda incelenen çalışmaların katkısını ve önerilen projenin ölçülebilir farklılaşma alanlarını ortaya koymaktadır:';

    const items = projects.map((project, index) => {
      const code = getDisplayCode(project.project_code, project.id);
      const note = notes[project.id];
      const groups = project.disability_groups.join(', ');
      const methods = project.implementation_methods.join(', ');

      const inspiredText = note?.inspiredBy?.trim()
        ? note.inspiredBy.trim()
        : `${groups} hedef kitlesinde ${methods} yöntemini kullanan yapı ve saha deneyimi (${project.summary_and_outputs}).`;

      const diffText = note?.uniqueDiff?.trim()
        ? note.uniqueDiff.trim()
        : `Önerilen projemiz, bu çalışmanın kapsamından farklı olarak ücretsiz/Türkçe erişilebilir yapay zekâ araçlarını UDL 3.0 ilkeleriyle doğrudan bağımsız yaşam görevlerine bağlamakta, en az 4 tam günlük uygulama ve 0–3 bağımsızlık performans kontrol listesi ile ölçülebilir gelişim hedeflemektedir.`;

      const pubClause =
        project.has_academic_publication && project.publication_note
          ? ` İlgili akademik çıktı (${project.publication_note}) ölçme yaklaşımına kaynaklık etmiştir.`
          : '';

      return `${index + 1}) ${project.title} (${code}, ${project.call_period}, ${project.city}): ${project.lead_and_institution} tarafından yürütülen bu projeden ${inspiredText}${pubClause} Bizim projemizin ölçülebilir özgün farkı: ${diffText}`;
    });

    const closing =
      'Özetle, incelenen projelerin birikiminden yararlanılmakla birlikte önerilen çalışma; tekrar düşmeyen özgün kurgusu, 2026 yılı 5. Çağrı mevzuatına tam uyumlu süresi (azami 7 ay, her dönem en az 4 tam gün), KVKK/ÜYZ Rehberi (2026) güvenlik protokolleri ve nicel ölçme-değerlendirme eşikleriyle alana özgün katkı sunmayı hedeflemektedir.';

    return [intro, '', ...items, '', closing].join('\n\n');
  }

  // Compact mode: dynamically budgeted to stay in the ideal 510–575 word band (strictly <= 600)
  const intro =
    'Bu proje tasarlanırken TÜBİTAK 4008 kapsamında 2022–2025 döneminde desteklenen benzer çalışmalar C.1.h özgünlük ölçütü doğrultusunda incelenmiş; yararlanılan yönler ve önerilen projenin ölçülebilir farkları aşağıda özetlenmiştir:';
  const closing =
    'Özetle önerilen çalışma; incelenen projelerin birikimini tekrara düşmeden 2026 mevzuatına (azami 7 ay, en az 4 tam gün), KVKK/ÜYZ Rehberi (2026) ilkelerine ve nicel ölçme eşiklerine bağlamaktadır.';

  const targetTotalWords = 550;
  const fixedWords =
    intro.split(/\s+/).length + closing.split(/\s+/).length;
  const perProjectBudget = Math.max(
    36,
    Math.floor((targetTotalWords - fixedWords) / projects.length),
  );

  const items = projects.map((project, index) => {
    const code = project.project_code?.trim() || project.id;
    const note = notes[project.id];
    const shortTitle = trimToWords(project.title, 7).replace(/\.$/, '');
    const primaryGroup = project.disability_groups[0] ?? 'ÖG bireyler';
    const primaryMethod = project.implementation_methods[0] ?? 'uygulamalı atölye';
    const header = `${index + 1}) ${code} – ${shortTitle} (${project.call_year}, ${project.city}):`;
    const headerWords = header.split(/\s+/).length;
    const remaining = Math.max(20, perProjectBudget - headerWords);
    const inspiredBudget = Math.max(10, Math.floor(remaining * 0.48));
    const diffBudget = Math.max(10, remaining - inspiredBudget);

    const rawInspired = note?.inspiredBy?.trim()
      ? note.inspiredBy.trim()
      : `${primaryGroup} grubunda ${primaryMethod} yaklaşımı referans alındı.`;
    const rawDiff = note?.uniqueDiff?.trim()
      ? note.uniqueDiff.trim()
      : project.is_ai_focused
        ? 'Fark: ücretsiz/Türkçe YZ araçları UDL 3.0 ve 0–3 bağımsızlık listesiyle günlük yaşama transfer ediliyor.'
        : 'Fark: Türkçe erişilebilir YZ, en az 4 gün uygulama ve nicel Wilcoxon ölçümü ekleniyor.';

    return `${header} İlham: ${trimToWords(rawInspired, inspiredBudget)} ${trimToWords(rawDiff, diffBudget)}`;
  });

  const draft = [intro, '', ...items, '', closing].join('\n\n');
  const totalWords = draft.trim().split(/\s+/).filter(Boolean).length;
  if (totalWords <= 575) return draft;
  return trimToWords(draft, 570);
}
