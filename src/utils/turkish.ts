export const trCollator = new Intl.Collator('tr', {
  numeric: true,
  sensitivity: 'base',
});

const CIRCUMFLEX_MAP: Record<string, string> = {
  â: 'a',
  î: 'i',
  û: 'u',
  ê: 'e',
  ô: 'o',
};

const ASCII_FOLD_MAP: Record<string, string> = {
  â: 'a',
  î: 'i',
  û: 'u',
  ê: 'e',
  ô: 'o',
  ç: 'c',
  ğ: 'g',
  ı: 'i',
  ö: 'o',
  ş: 's',
  ü: 'u',
};

/**
 * Normalizes Turkish text for strict lowercasing (preserving ş, ğ, ç, ö, ü, ı)
 * while folding circumflex vowels (â→a, î→i, û→u).
 */
export function normalizeTurkishStrict(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/[âîûêô]/g, (ch) => CIRCUMFLEX_MAP[ch] ?? ch)
    .replace(/\u0307/g, '')
    .trim();
}

/**
 * Folds Turkish diacritics to ASCII equivalents so queries like "istanbul" or
 * "yapay zeka" match "İstanbul" and "Yapay Zekâ".
 */
export function normalizeTurkishFolded(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/\u0307/g, '')
    .replace(/[âîûêôçğıöşü]/g, (ch) => ASCII_FOLD_MAP[ch] ?? ch)
    .trim();
}

/**
 * Matches a search query against a haystack string with full Turkish casing,
 * circumflex folding, and optional diacritic-insensitive fallback.
 */
export function matchesTurkishSearch(haystack: string, rawQuery: string): boolean {
  const query = rawQuery.trim();
  if (!query) return true;
  const strictHaystack = normalizeTurkishStrict(haystack);
  const strictQuery = normalizeTurkishStrict(query);
  if (strictHaystack.includes(strictQuery)) return true;

  const foldedHaystack = normalizeTurkishFolded(haystack);
  const foldedQuery = normalizeTurkishFolded(query);
  return foldedHaystack.includes(foldedQuery);
}

export function formatTL(amount: number): string {
  return `${new Intl.NumberFormat('tr-TR').format(amount)} TL`;
}

export function formatPercentTr(value: number, maxDigits = 1, minDigits = 1): string {
  return `%${value.toLocaleString('tr-TR', {
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
  })}`;
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function getDisplayCode(projectCode: string | null, id: string): string {
  return projectCode && projectCode.trim() ? projectCode.trim() : `Kod Arşivde (${id})`;
}
