/** Años completos desde un mes `AAAA-MM` hasta hoy. */
export function yearsSince(month: string, now = new Date()) {
  const [startYear, startMonth] = month.split('-').map(Number);
  const beforeAnniversary = now.getMonth() + 1 < startMonth;
  return now.getFullYear() - startYear - (beforeAnniversary ? 1 : 0);
}

/** Mes `AAAA-MM` abreviado en el idioma dado, por ejemplo "may 2019". */
export const formatMonth = (month: string, lang: string) =>
  new Date(`${month}-01`).toLocaleDateString(lang, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
