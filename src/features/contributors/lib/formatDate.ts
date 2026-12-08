export function formatDateRange(startDate?: string, endDate?: string): string {
  if (!startDate) return "";

  if (!endDate) return startDate;

  return `${startDate} - ${endDate}`;
}
