import type { Content } from "../content/types";
import { FormField } from "./form-field";

const lunchTimes = ["12:00", "12:30", "13:00", "13:30", "14:00"];
const dinnerTimes = ["19:00", "19:30", "20:00", "20:30", "21:00"];

const controlClass =
  "min-h-13.5 w-full min-w-0 rounded-control border border-ash/55 bg-night/60 px-3.5 text-button leading-snug placeholder:text-smoke";
const selectClass = `${controlClass} select-arrow appearance-none pr-8 [&_optgroup]:bg-coal [&_option]:bg-coal`;

const oneColumn = "col-span-full lg:col-span-1";
const halfRow = "max-[22rem]:col-span-full";

export function BookingForm({ content }: { content: Content["bookingForm"] }) {
  return (
    <form
      noValidate
      onSubmit={(event) => event.preventDefault()}
      className="grid grid-cols-2 content-start gap-x-3 gap-y-5.5 rounded-panel border border-ash/24 bg-coal/80 p-[clamp(1.25rem,2.8vw,2.5rem)] lg:gap-x-5"
    >
      <FormField
        id="booking-day"
        label={content.day.label}
        help={content.day.help}
        className={oneColumn}
      >
        <input
          id="booking-day"
          type="date"
          required
          aria-describedby="booking-day-help"
          className={controlClass}
        />
      </FormField>
      <FormField
        id="booking-time"
        label={content.time.label}
        className={halfRow}
      >
        <select id="booking-time" defaultValue="20:00" className={selectClass}>
          <optgroup label={content.time.lunch}>
            {lunchTimes.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </optgroup>
          <optgroup label={content.time.dinner}>
            {dinnerTimes.map((time) => (
              <option key={time}>{time}</option>
            ))}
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
          defaultValue={content.people.options[1]}
          className={selectClass}
        >
          {content.people.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </FormField>
      <FormField
        id="booking-seating"
        label={content.seating.label}
        className={oneColumn}
      >
        <select id="booking-seating" className={selectClass}>
          {content.seating.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </FormField>
      <FormField
        id="booking-name"
        label={content.name.label}
        className={oneColumn}
      >
        <input
          id="booking-name"
          type="text"
          required
          autoComplete="name"
          placeholder={content.name.example}
          className={controlClass}
        />
      </FormField>
      <FormField
        id="booking-phone"
        label={content.phone.label}
        className={oneColumn}
      >
        <input
          id="booking-phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder={content.phone.example}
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
          className={`${controlClass} min-h-24 resize-y py-3.5`}
        />
      </FormField>
      <button
        type="submit"
        className="col-span-full min-h-13.5 rounded-control bg-ember px-7 text-button font-bold text-coal transition hover:bg-ember-bright focus-visible:bg-ember-bright active:scale-98"
      >
        {content.submit}
      </button>
      <p className="col-span-full text-center text-help text-smoke">
        {content.note}
      </p>
    </form>
  );
}
