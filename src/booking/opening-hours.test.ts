import { describe, expect, test } from "vitest";
import {
  availableTimes,
  bookingDays,
  closestTime,
  dinnerTimes,
  isClosed,
  lisbonTime,
  lunchTimes,
  nextOpenDay,
} from "./opening-hours";

const everyTime = [...lunchTimes, ...dinnerTimes];

// 11 March 2026 is a Wednesday.
const wednesday = "2026-03-11T10:00";

describe("lisbonTime", () => {
  test.each([
    ["in winter, the same as UTC", "2026-01-15T19:05:00Z", "2026-01-15T19:05"],
    ["in summer, one hour ahead", "2026-07-01T19:05:00Z", "2026-07-01T20:05"],
    ["after midnight", "2026-07-01T23:30:00Z", "2026-07-02T00:30"],
    [
      "for a visitor in New York",
      "2026-01-15T20:00:00-05:00",
      "2026-01-16T01:00",
    ],
  ])("%s", (_, instant, expected) => {
    expect(lisbonTime(new Date(instant))).toBe(expected);
  });
});

describe("bookingDays", () => {
  test.each([
    ["a normal day", wednesday, "2026-03-11", "2026-05-10"],
    ["the change of year", "2026-12-31T10:00", "2026-12-31", "2027-03-01"],
  ])("goes from today to 60 days ahead: %s", (_, now, first, last) => {
    expect(bookingDays(now)).toEqual({ first, last });
  });
});

describe("isClosed", () => {
  test.each([
    ["Sunday", "2026-03-15", false],
    ["Monday", "2026-03-16", true],
    ["Tuesday", "2026-03-17", false],
  ])("%s", (_, day, expected) => {
    expect(isClosed(day)).toBe(expected);
  });
});

describe("nextOpenDay", () => {
  test.each([
    ["on a normal day, tomorrow", wednesday, "2026-03-12"],
    ["on a Sunday, skips Monday", "2026-03-15T10:00", "2026-03-17"],
    ["on a Monday, tomorrow", "2026-03-16T10:00", "2026-03-17"],
    ["on the last day of a month", "2026-01-31T10:00", "2026-02-01"],
    ["on the last day of the year", "2026-12-31T10:00", "2027-01-01"],
    ["when the clocks change that night", "2026-03-28T23:30", "2026-03-29"],
  ])("%s", (_, now, expected) => {
    expect(nextOpenDay(now)).toBe(expected);
  });
});

describe("availableTimes", () => {
  test("every time on another open day", () => {
    expect(availableTimes("2026-03-12", wednesday)).toEqual(everyTime);
  });

  test("every time on the last day allowed", () => {
    expect(availableTimes("2026-05-10", wednesday)).toEqual(everyTime);
  });

  test("none on a Monday", () => {
    expect(availableTimes("2026-03-16", wednesday)).toEqual([]);
  });

  test("none on a day that has passed", () => {
    expect(availableTimes("2026-03-10", wednesday)).toEqual([]);
  });

  test("only dinner, today at 13:15", () => {
    expect(availableTimes("2026-03-11", "2026-03-11T13:15")).toEqual(
      dinnerTimes,
    );
  });

  test("a time that starts in exactly one hour is still available", () => {
    expect(availableTimes("2026-03-11", "2026-03-11T20:00")).toEqual(["21:00"]);
  });

  test("none, today at 20:30", () => {
    expect(availableTimes("2026-03-11", "2026-03-11T20:30")).toEqual([]);
  });

  test("none, today just before midnight", () => {
    expect(availableTimes("2026-03-11", "2026-03-11T23:30")).toEqual([]);
  });
});

describe("closestTime", () => {
  test("keeps the chosen time when it is available", () => {
    expect(closestTime("20:00", everyTime)).toBe("20:00");
  });

  test("moves to the next one when it is not", () => {
    expect(closestTime("12:30", dinnerTimes)).toBe("19:00");
  });

  test("keeps the chosen time when there is none", () => {
    expect(closestTime("20:00", [])).toBe("20:00");
  });
});
