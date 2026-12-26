import { BookingForm } from "../booking/booking-form";
import { Photo } from "../components/photo";
import type { Content } from "../content/types";

type BookingProps = {
  content: Content["booking"];
  form: Content["bookingForm"];
};

export function Booking({ content, form }: BookingProps) {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="relative isolate overflow-hidden py-section"
    >
      <div className="absolute inset-0 -z-10">
        <Photo name="embers-background" alt="" sizes="100vw" />
        <div className="absolute inset-0 bg-linear-to-b from-night via-night/35 via-30% to-night/40 to-76%" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-night to-transparent" />
      </div>
      <div className="mx-auto max-w-page px-gutter">
        <h2
          id="booking-title"
          data-reveal="rise"
          className="title max-w-[8em] text-section"
        >
          {content.title}
        </h2>
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-[clamp(1.25rem,3.4vw,3rem)] lg:grid-cols-2">
          <div
            data-reveal="rise"
            className="relative flex min-h-75 items-end overflow-hidden rounded-panel lg:min-h-120"
          >
            <div className="absolute inset-0">
              <Photo
                name="long-table"
                alt={content.photoAlt}
                sizes="(width >= 60rem) max(46vw, 42rem), max(100vw, 20rem)"
                className="object-[50%_20%]"
              />
            </div>
            <div className="relative w-full bg-linear-to-t from-night/95 from-25% via-night/75 via-65% to-transparent p-[clamp(1.5rem,2.8vw,2.5rem)] pt-28 lg:pt-40">
              <h3 className="font-display text-caption font-medium text-clay">
                {content.photoTitle}
              </h3>
              <p className="mt-3">{content.photoText}</p>
            </div>
          </div>
          <div data-reveal="rise" className="grid [--delay:0.12s]">
            <BookingForm content={form} />
          </div>
        </div>
      </div>
    </section>
  );
}
