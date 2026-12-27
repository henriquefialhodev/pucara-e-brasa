import { describe, expect, test } from "vitest";
import { validateBooking, type BookingValues } from "./validate-booking";

// A Wednesday.
const now = "2026-03-11T10:00";

const validBooking: BookingValues = {
  day: "2026-03-13",
  time: "20:00",
  people: "2",
  seating: "",
  name: "Marta Sousa",
  phone: "912345678",
  requests: "",
};

function errorsWith(changes: Partial<BookingValues>, moment = now) {
  return validateBooking({ ...validBooking, ...changes }, moment);
}

test("a valid booking has no errors", () => {
  expect(errorsWith({})).toEqual({});
});

test("an empty form has an error in every required field", () => {
  expect(errorsWith({ day: "", name: "", phone: "" })).toEqual({
    day: "noDay",
    name: "noName",
    phone: "noPhone",
  });
});

describe("day", () => {
  test.each([
    ["missing", "", "noDay"],
    ["a Monday", "2026-03-16", "closedDay"],
    ["yesterday", "2026-03-10", "dayOutOfRange"],
    ["today", "2026-03-11", undefined],
    ["60 days ahead", "2026-05-10", undefined],
    ["more than 60 days ahead", "2026-05-12", "dayOutOfRange"],
  ])("%s", (_, day, expected) => {
    expect(errorsWith({ day })).toEqual({ day: expected });
  });

  test("today, with no times left", () => {
    expect(errorsWith({ day: "2026-03-11" }, "2026-03-11T20:30")).toEqual({
      day: "noTimesLeft",
    });
  });
});

describe("name", () => {
  test.each([
    ["missing", ""],
    ["only spaces", "   "],
  ])("%s", (_, name) => {
    expect(errorsWith({ name })).toEqual({ name: "noName" });
  });
});

describe("phone", () => {
  test.each([
    ["missing", "", "noPhone"],
    ["only spaces", "  ", "noPhone"],
    ["Portuguese mobile", "912345678", undefined],
    ["Portuguese landline", "262123456", undefined],
    ["with spaces", " 912 345 678 ", undefined],
    ["with the Portuguese code", "+351 912 345 678", undefined],
    ["foreign, 8 digits", "+12345678", undefined],
    ["foreign, 15 digits", "+123456789012345", undefined],
    ["too short", "91234567", "phoneTooShort"],
    ["9 digits with another start", "312345678", "invalidPhone"],
    ["too long", "9123456789", "invalidPhone"],
    ["foreign, too short", "+1234567", "invalidPhone"],
    ["foreign, too long", "+1234567890123456", "invalidPhone"],
    ["letters", "nine one two", "invalidPhone"],
  ])("%s", (_, phone, expected) => {
    expect(errorsWith({ phone })).toEqual({ phone: expected });
  });
});
