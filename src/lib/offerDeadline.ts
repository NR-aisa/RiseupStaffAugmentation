/**
 * Utility to calculate dynamic rolling offer deadline so promotional offers never expire.
 * 
 * Rules:
 * - Base starting anchor: Nov 15 (or any specified base).
 * - Rolls forward in 5-day intervals (e.g. Nov 15 -> Nov 20 -> Nov 25 -> Nov 30 -> Dec 5 ...).
 * - Allows manual URL override via `?offer_date=Nov+25` or `?offer_until=Nov+25`.
 */

export function getRollingOfferDeadline(nowDate: Date = new Date()): string {
  // 1. Check for manual URL slug/query override
  if (typeof window !== "undefined") {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlDate = params.get("offer_date") || params.get("offer_until") || params.get("offer_deadline");
      if (urlDate && urlDate.trim()) {
        return urlDate.trim();
      }
    } catch {
      // Ignore sandboxed iframe restriction
    }
  }

  // 2. Dynamic 5-day rolling interval
  // Anchor reference: Nov 15, 2026 (or current year)
  const currentYear = nowDate.getFullYear();
  
  // Starting milestone in the current month: day 15
  // Milestones in any month: 5, 10, 15, 20, 25, end-of-month
  const currentDay = nowDate.getDate();
  const currentMonth = nowDate.getMonth(); // 0-indexed (10 = November)

  // Find the next 5-day cutoff strictly greater than or equal to currentDay (or next day)
  // We want the deadline to always be in the future (at least today or next milestone).
  // Standard step targets: 5, 10, 15, 20, 25, and last day of month.
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const stepDays = [5, 10, 15, 20, 25, daysInMonth];

  let targetDay = stepDays.find((d) => d >= currentDay);
  let targetMonth = currentMonth;
  let targetYear = currentYear;

  if (!targetDay) {
    // If past the last day, roll over to the 5th of the next month
    targetDay = 5;
    targetMonth = currentMonth + 1;
    if (targetMonth > 11) {
      targetMonth = 0;
      targetYear += 1;
    }
  }

  const deadlineDate = new Date(targetYear, targetMonth, targetDay);

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const formattedMonth = monthNames[deadlineDate.getMonth()];
  const formattedDay = deadlineDate.getDate();

  return `${formattedMonth} ${formattedDay}`;
}
