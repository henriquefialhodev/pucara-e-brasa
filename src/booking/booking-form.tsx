import { useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Button } from "../components/button-link";
import type { Content } from "../content/types";
import { BookingConfirmation } from "./booking-confirmation";
import { FormField } from "./form-field";
import {
  availableTimes,
  bookingDays,
  closestTime,
  dinnerTimes,
  lisbonTime,
  lunchTimes,
  nextOpenDay,
} from "./opening-hours";
import { validateBooking, type BookingValues } from "./validate-booking";

const requiredFields = ["day", "name", "phone"] as const;
type RequiredField = (typeof requiredFields)[number];

const controlClass =
  "min-h-13.5 w-full min-w-0 rounded-control border border-ash/55 bg-night/60 px-3.5 text-button leading-snug placeholder:text-smoke aria-invalid:border-ember aria-invalid:inset-ring aria-invalid:inset-ring-ember";
const selectClass = `${controlClass} select-arrow appearance-none pr-8 [&_optgroup]:bg-coal [&_option]:bg-coal [&_option:disabled]:text-smoke/60`;

const oneColumn = "col-span-full lg:col-span-1";
const halfRow = "max-[22rem]:col-span-full";

// The page can stay open for hours, and the times of today run out.
function subscribeToClock(onChange: () => void) {
  const timer = setInterval(onChange, 30_000);
  return () => clearInterval(timer);
}

export function BookingForm({ content }: { content: Content["bookingForm"] }) {
  // Null in the generated HTML, which would show the day of the build.
  const now = useSyncExternalStore(
    subscribeToClock,
    () => lisbonTime(new Date()),
    () => null,
  );
  const [changes, setChanges] = useState<Partial<BookingValues>>({});
  const [rejected, setRejected] = useState<RequiredField[]>([]);
  const [sent, setSent] = useState(false);

  const chosen: BookingValues = {
    day: now ? nextOpenDay(now) : "",
    time: "20:00",
    people: "2",
    seating: content.seating.options[0],
    name: "",
    phone: "",
    requests: "",
    ...changes,
  };
  const available =
    now && chosen.day
      ? availableTimes(chosen.day, now)
      : [...lunchTimes, ...dinnerTimes];
  const values = { ...chosen, time: closestTime(chosen.time, available) };

  const days = now ? bookingDays(now) : undefined;
  const problems = now ? validateBooking(values, now) : undefined;

  const errorOf = (field: RequiredField) => {
    const problem = problems?.[field];
    return problem && rejected.includes(field)
      ? content.errors[problem]
      : undefined;
  };
  const dayError = errorOf("day");
  const nameError = errorOf("name");
  const phoneError = errorOf("phone");
  const phoneDescription = [
    content.phone.help && "booking-phone-help",
    phoneError && "booking-phone-error",
  ]
    .filter(Boolean)
    .join(" ");

  const change = (change: Partial<BookingValues>) =>
    setChanges((previous) => ({ ...previous, ...change }));

  const submit = () => {
    const wrong = requiredFields.filter((field) => problems?.[field]);
    const [firstWrong] = wrong;

    // Drawn before the focus moves, so the message is read with the field.
    flushSync(() => {
      setRejected(wrong);
      setSent(wrong.length === 0);
    });

    if (firstWrong) focusField(firstWrong);
  };

  const changeRequest = () => {
    flushSync(() => setSent(false));
    focusField("day");
  };

  return (
    <div className="grid grid-cols-1 rounded-panel border border-ash/24 bg-coal/80 p-[clamp(1.25rem,2.8vw,2.5rem)]">
      {sent ? (
        <BookingConfirmation
          title={content.confirmation.title({
            people: Number(values.people),
            day: values.day,
            time: values.time,
          })}
          content={content.confirmation}
          onChangeRequest={changeRequest}
        />
      ) : (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="grid grid-cols-2 content-start gap-x-3 gap-y-5.5 lg:gap-x-5"
        >
          <FormField
            id="booking-day"
            label={content.day.label}
            help={content.day.help}
            error={dayError}
            className={oneColumn}
          >
            <input
              id="booking-day"
              type="date"
              required
              min={days?.first}
              max={days?.last}
              value={values.day}
              onChange={(event) => change({ day: event.target.value })}
              aria-invalid={dayError !== undefined}
              aria-describedby={`booking-day-help${dayError ? " booking-day-error" : ""}`}
              className={controlClass}
            />
          </FormField>
          <FormField
            id="booking-time"
            label={content.time.label}
            className={halfRow}
          >
            <select
              id="booking-time"
              value={values.time}
              onChange={(event) => change({ time: event.target.value })}
              className={selectClass}
            >
              <optgroup label={content.time.lunch}>
                <TimeOptions times={lunchTimes} available={available} />
              </optgroup>
              <optgroup label={content.time.dinner}>
                <TimeOptions times={dinnerTimes} available={available} />
              </optgroup>
            </select>
          </FormField>
          <FormField
            id="booking-people"
            label={content.people.label}
            className={halfRow}
          >
            <select
              id="booking-people"
              value={values.people}
              onChange={(event) => change({ people: event.target.value })}
              className={selectClass}
            >
              {content.people.options.map((option, index) => (
                <option key={option} value={index + 1}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
          <FormField
            id="booking-seating"
            label={content.seating.label}
            className={oneColumn}
          >
            <select
              id="booking-seating"
              value={values.seating}
              onChange={(event) => change({ seating: event.target.value })}
              className={selectClass}
            >
              {content.seating.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </FormField>
          <FormField
            id="booking-name"
            label={content.name.label}
            error={nameError}
            className={oneColumn}
          >
            <input
              id="booking-name"
              type="text"
              required
              autoComplete="name"
              placeholder={content.name.example}
              value={values.name}
              onChange={(event) => change({ name: event.target.value })}
              aria-invalid={nameError !== undefined}
              aria-describedby={nameError && "booking-name-error"}
              className={controlClass}
            />
          </FormField>
          <FormField
            id="booking-phone"
            label={content.phone.label}
            help={content.phone.help}
            error={phoneError}
            className={oneColumn}
          >
            <input
              id="booking-phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder={content.phone.example}
              value={values.phone}
              onChange={(event) => change({ phone: event.target.value })}
              aria-invalid={phoneError !== undefined}
              aria-describedby={phoneDescription || undefined}
              className={controlClass}
            />
          </FormField>
          <FormField
            id="booking-requests"
            label={content.requests.label}
            className="col-span-full"
          >
            <textarea
              id="booking-requests"
              placeholder={content.requests.example}
              value={values.requests}
              onChange={(event) => change({ requests: event.target.value })}
              className={`${controlClass} min-h-24 resize-y py-3.5`}
            />
          </FormField>
          <Button type="submit" look="main" className="col-span-full">
            {content.submit}
          </Button>
          <p className="col-span-full text-center text-help text-smoke">
            {content.note}
          </p>
        </form>
      )}
    </div>
  );
}

type TimeOptionsProps = { times: string[]; available: string[] };

function TimeOptions({ times, available }: TimeOptionsProps) {
  return times.map((time) => (
    <option key={time} disabled={!available.includes(time)}>
      {time}
    </option>
  ));
}

function focusField(field: RequiredField) {
  document.getElementById(`booking-${field}`)?.focus();
}
