import { availableTimes, bookingDays, isClosed } from "./opening-hours";

export type BookingValues = {
  day: string;
  time: string;
  people: string;
  seating: string;
  name: string;
  phone: string;
  requests: string;
};

export type BookingError =
  | "noDay"
  | "closedDay"
  | "dayOutOfRange"
  | "noTimesLeft"
  | "noName"
  | "noPhone"
  | "phoneTooShort"
  | "invalidPhone";

/** What is wrong with each field that can be wrong. The others are lists. */
export function validateBooking(values: BookingValues, now: string) {
  return {
    day: findDayError(values.day, now),
    name: values.name.trim() ? undefined : "noName",
    phone: findPhoneError(values.phone),
  } satisfies Record<string, BookingError | undefined>;
}

function findDayError(day: string, now: string): BookingError | undefined {
  const { first, last } = bookingDays(now);

  if (!day) return "noDay";
  if (isClosed(day)) return "closedDay";
  if (day < first || day > last) return "dayOutOfRange";
  if (availableTimes(day, now).length === 0) return "noTimesLeft";
}

function findPhoneError(phone: string): BookingError | undefined {
  const number = phone.replace(/\s/g, "");

  if (!number) return "noPhone";
  if (/^([29]\d{8}|\+\d{8,15})$/.test(number)) return undefined;
  return /^\d{1,8}$/.test(number) ? "phoneTooShort" : "invalidPhone";
}
