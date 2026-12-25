import { Photo, type PhotoName } from "../components/photo";
import type { Content, Fire } from "../content/types";

export function TwoFires({ content }: { content: Content["twoFires"] }) {
  return (
    <section
      aria-label={content.label}
      className="flex flex-col gap-[clamp(1.75rem,4vw,3.25rem)] py-[clamp(3.5rem,6vw,5.5rem)]"
    >
      <div className="mx-auto grid w-full max-w-page grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-8 px-gutter font-display text-line font-medium text-clay">
        <p>{content.slow}</p>
        <TimeLine />
        <p>{content.fast}</p>
      </div>
      <div className="grid gap-1 lg:grid-cols-2">
        <FirePhoto
          fire={content.clayPot}
          photo="pot-over-fire"
          position="object-[50%_22%]"
        />
        <FirePhoto
          fire={content.grill}
          photo="grill-flames"
          position="object-[50%_62%]"
        />
      </div>
    </section>
  );
}

function TimeLine() {
  return (
    <div className="relative h-px bg-clay/40">
      <div className="absolute -top-px left-0 h-0.75 w-1/2 bg-ember" />
      <svg
        className="absolute bottom-0 left-1/2 h-11.5 w-9.5 -translate-x-1/2 fill-ember"
        viewBox="31 30 40 53"
        aria-hidden="true"
      >
        <path d="M56 30C57.5 40.5 70.5 47.5 70.5 63.5C70.5 75.5 61.8 83 50.8 83C39.6 83 31 75.6 31 64.5C31 56.5 35.8 51.5 38 44.5C41.6 47.2 43.6 50.2 44.6 54C50.8 48.5 55 40.5 56 30Z" />
      </svg>
    </div>
  );
}

type FirePhotoProps = {
  fire: Fire;
  photo: PhotoName;
  position: string;
};

function FirePhoto({ fire, photo, position }: FirePhotoProps) {
  return (
    <article className="relative flex h-122.5 items-end overflow-hidden lg:h-[clamp(32.5rem,50vw,43.75rem)]">
      <div className="absolute inset-0">
        <Photo
          name={photo}
          alt={fire.photoAlt}
          sizes="(width >= 60rem) max(50vw, 45rem), max(100vw, 32rem)"
          className={position}
        />
      </div>
      <div className="relative w-full bg-linear-to-t from-night/95 from-15% via-night/70 via-55% to-transparent p-[clamp(1.5rem,4vw,3.5rem)] pt-40">
        <h2 className="title text-section">{fire.title}</h2>
        <p className="mt-3.5 max-w-127 text-lead">{fire.text}</p>
      </div>
    </article>
  );
}
