/**
 * Weekly rotation for the homepage's featured job cards.
 *
 * - Jobs posted in the last 7 days always come first (newest first), so new jobs show up straight away.
 * - The remaining slots rotate through the older open jobs: the window moves on by one job every week
 *   (Monday 00:00 Lagos time), so every open job gets its turn on the homepage.
 * - Same input + same week = same cards, so the page does not reshuffle on every visit.
 */
const DAY = 86_400_000;
const WEEK = 7 * DAY;
const LAGOS_OFFSET = 60 * 60 * 1000; // Africa/Lagos is UTC+1 all year (no daylight saving)
const MONDAY_SHIFT = 3 * DAY; // 1970-01-01 was a Thursday; shift so weeks start on Monday

export function weekNumber(asOf: string): number {
  const t = Date.parse(asOf);
  if (!Number.isFinite(t)) return 0;
  return Math.floor((t + LAGOS_OFFSET + MONDAY_SHIFT) / WEEK);
}

export function weeklyFeatured<T extends { postedAt: string }>(jobs: T[], asOf: string, count = 4): T[] {
  const now = Date.parse(asOf);
  const newestFirst = [...jobs].sort((a, b) => Date.parse(b.postedAt) - Date.parse(a.postedAt));
  const isNew = (j: T) => Number.isFinite(now) && now - Date.parse(j.postedAt) <= WEEK;
  const fresh = newestFirst.filter(isNew).slice(0, count);
  const older = newestFirst.filter((j) => !isNew(j));
  if (fresh.length >= count || older.length === 0) return fresh.concat(older).slice(0, count);
  const start = (weekNumber(asOf) * (count - fresh.length)) % older.length;
  const rotated = older.slice(start).concat(older.slice(0, start));
  return fresh.concat(rotated).slice(0, count);
}
