/** "1 year", "4 years": the experience line on a candidate card. */
export function formatYears(years: number): string {
  return `${years} ${years === 1 ? "year" : "years"}`;
}
