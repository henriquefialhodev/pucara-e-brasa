import { ButtonLink } from "../components/button-link";
import type { Content } from "../content/types";

export function BookingBar({ content }: { content: Content["bookingBar"] }) {
  return (
    // Sticky and last on the page, so it takes its own space and never covers the footer.
    <div className="sticky bottom-0 z-10 flex gap-2 border-t border-clay/25 bg-night px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] lg:hidden">
      <ButtonLink href="#booking" look="main" className="inline-flex flex-1">
        {content.book}
      </ButtonLink>
      <ButtonLink href="#menu" look="second">
        {content.seeMenu}
      </ButtonLink>
    </div>
  );
}
