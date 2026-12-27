import { useState } from "react";
import { Photo } from "../components/photo";
import type { Content, ContentPhoto } from "../content/types";
import { useReducedMotion } from "../hooks/use-reduced-motion";

export function PhotoStrip({ content }: { content: Content["photoStrip"] }) {
  const moving = !useReducedMotion();
  const [stopped, setStopped] = useState(false);

  return (
    <section
      aria-label={content.label}
      // Safari does not let the keyboard reach a scrolling area without this.
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={moving ? undefined : 0}
      className={`relative py-1 focus-visible:-outline-offset-3 motion-safe:scrollbar-none ${moving ? "overflow-hidden" : "overflow-x-auto"}`}
    >
      <div
        className={`flex w-max ${moving ? "animate-strip hover:[animation-play-state:paused]" : ""} ${stopped ? "[animation-play-state:paused]" : ""}`}
      >
        <PhotoList photos={content.photos} />
        {moving && <PhotoList photos={content.photos} isCopy />}
      </div>
      {moving && (
        <button
          type="button"
          onClick={() => setStopped(!stopped)}
          className="absolute right-6 bottom-6 min-h-11 rounded-control bg-night/86 px-4.5 text-sm font-semibold transition-colors hover:bg-night"
        >
          {stopped ? content.resume : content.stop}
        </button>
      )}
    </section>
  );
}

type PhotoListProps = {
  photos: ContentPhoto[];
  isCopy?: boolean;
};

function PhotoList({ photos, isCopy = false }: PhotoListProps) {
  return (
    // The padding is one more gap, so both lists together are exactly twice as
    // wide as one and the restart does not show.
    <ul aria-hidden={isCopy || undefined} className="flex gap-1 pr-1">
      {photos.map((photo) => (
        <li
          key={photo.name}
          className="h-55 w-67.5 lg:h-82.5 lg:w-[max(26.875rem,17.2vw)]"
        >
          <Photo
            name={photo.name}
            alt={isCopy ? "" : photo.alt}
            sizes="(width >= 60rem) max(27.5rem, 17.2vw), 18.5rem"
          />
        </li>
      ))}
    </ul>
  );
}
