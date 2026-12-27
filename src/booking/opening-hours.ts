export const lunchTimes = ["12:00", "12:30", "13:00", "13:30", "14:00"];
export const dinnerTimes = ["19:00", "19:30", "20:00", "20:30", "21:00"];

const lastDayAhead = 60;
const minutesOfNotice = 60;

const lisbonClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Lisbon",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/**
 * The time on the clock of the restaurant, as "2026-03-11T13:15". Every "now"
 * in this file has this shape. In this order, text compares like dates do.
 */
export function lisbonTime(instant: Date) {
  const parts = lisbonClock.formatToParts(instant);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${read("year")}-${read("month")}-${read("day")}T${read("hour")}:${read("minute")}`;
}

/** The first and the last day that can be booked. */
export function bookingDays(now: string) {
  const today = dayOf(now);
  return { first: today, last: addDays(today, lastDayAhead) };
}

export function isClosed(day: string) {
  return asUtc(day).getUTCDay() === 1;
}

export function nextOpenDay(now: string) {
  const tomorrow = addDays(dayOf(now), 1);
  return isClosed(tomorrow) ? addDays(tomorrow, 1) : tomorrow;
}

export function availableTimes(day: string, now: string) {
  if (isClosed(day)) return [];

  const earliest = asUtc(now);
  earliest.setUTCMinutes(earliest.getUTCMinutes() + minutesOfNotice);
  const earliestText = earliest.toISOString().slice(0, 16);

  return [...lunchTimes, ...dinnerTimes].filter(
    (time) => `${day}T${time}` >= earliestText,
  );
}

/** The chosen time or, when it is not available, the next one that is. */
export function closestTime(chosen: string, available: string[]) {
  return available.find((time) => time >= chosen) ?? chosen;
}

function dayOf(now: string) {
  return now.slice(0, 10);
}

function addDays(day: string, days: number) {
  const date = asUtc(day);
  date.setUTCDate(date.getUTCDate() + days);
  return dayOf(date.toISOString());
}

// Read as UTC only to do the sums. UTC has no summer time, so every day has 24
// hours, wherever the visitor is.
function asUtc(text: string) {
  return new Date(text.includes("T") ? `${text}Z` : text);
}
