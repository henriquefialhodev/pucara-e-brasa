import { useEffect, useState } from "react";
import { ButtonLink } from "../components/button-link";
import type { Content } from "../content/types";

export function BookingBar({ content }: { content: Content["bookingBar"] }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) onScreen.add(target);
        else onScreen.delete(target);
      }
      setShown(onScreen.size === 0);
    });

    // Both sections have their own way to book.
    for (const id of ["hero", "booking"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    // Sticky and last on the page, so it takes its own space and never covers
    // the footer. It clips the bar, which would make the page longer when it
    // slides out, and lets clicks through while it is empty.
    <div className="pointer-events-none sticky bottom-0 z-10 overflow-clip lg:hidden">
      <div
        className={`pointer-events-auto flex gap-2 border-t border-clay/25 bg-night px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] ease-fire motion-safe:transition-[translate,visibility] motion-safe:duration-300 ${shown ? "" : "invisible translate-y-full noscript:visible noscript:translate-none"}`}
      >
        <ButtonLink
          href="#booking"
          look="main"
          className="inline-flex min-w-0 flex-1"
        >
          {content.book}
        </ButtonLink>
        <ButtonLink href="#menu" look="second">
          {content.seeMenu}
        </ButtonLink>
      </div>
    </div>
  );
}
