/** Años completos desde un mes `AAAA-MM` hasta hoy. */
export function yearsSince(month: string, now = new Date()) {
  const [startYear, startMonth] = month.split('-').map(Number);
  const beforeAnniversary = now.getMonth() + 1 < startMonth;
  return now.getFullYear() - startYear - (beforeAnniversary ? 1 : 0);
}
