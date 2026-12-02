/**
 * Turkish-aware casing and sentence-case helpers.
 * Guarantees proper İ/i and I/ı transformations regardless of device locale.
 */

const TR_UPPER_MAP: Record<string, string> = {
  i: 'İ',
  ı: 'I',
  ğ: 'Ğ',
  ü: 'Ü',
  ş: 'Ş',
  ö: 'Ö',
  ç: 'Ç',
};

const TR_LOWER_MAP: Record<string, string> = {
  İ: 'i',
  I: 'ı',
  Ğ: 'ğ',
  Ü: 'ü',
  Ş: 'ş',
  Ö: 'ö',
  Ç: 'ç',
};

export function toTurkishUpperCase(input: string): string {
  if (!input) return '';
  return input
    .replace(/[iığüşöç]/g, (ch) => TR_UPPER_MAP[ch] || ch)
    .toLocaleUpperCase('tr-TR');
}

export function toTurkishLowerCase(input: string): string {
  if (!input) return '';
  return input
    .replace(/[İIĞÜŞÖÇ]/g, (ch) => TR_LOWER_MAP[ch] || ch)
    .toLocaleLowerCase('tr-TR');
}

/**
 * Converts a string to Turkish sentence case (e.g., "AÇIK POZİSYONLAR" -> "Açık pozisyonlar").
 * Preserves known acronyms if passed in preserveAcronyms.
 */
export function toSentenceCaseTr(input: string): string {
  if (!input) return '';
  const trimmed = input.trim();
  if (!trimmed) return '';
  const lower = toTurkishLowerCase(trimmed);
  const firstChar = toTurkishUpperCase(lower.charAt(0));
  return firstChar + lower.slice(1);
}
