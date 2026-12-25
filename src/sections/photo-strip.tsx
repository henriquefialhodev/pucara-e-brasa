import { Photo } from "../components/photo";
import type { Content } from "../content/types";

export function PhotoStrip({ content }: { content: Content["photoStrip"] }) {
  return (
    <section
      aria-label={content.label}
      // Safari does not let the keyboard reach a scrolling area without this.
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className="overflow-x-auto py-1 focus-visible:-outline-offset-3"
    >
      <ul className="flex w-max gap-1">
        {content.photos.map((photo) => (
          <li
            key={photo.name}
            className="h-55 w-67.5 lg:h-82.5 lg:w-[max(26.875rem,17.2vw)]"
          >
            <Photo
              name={photo.name}
              alt={photo.alt}
              sizes="(width >= 60rem) max(27.5rem, 17.2vw), 18.5rem"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
