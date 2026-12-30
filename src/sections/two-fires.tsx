import { Photo, type PhotoName } from "../components/photo";
import type { Content, Fire } from "../content/types";
import { useScrollProgress } from "../hooks/use-scroll-progress";

export function TwoFires({ content }: { content: Content["twoFires"] }) {
  const sectionRef = useScrollProgress();

  return (
    <section
      ref={sectionRef}
      aria-label={content.label}
      // Has its height from the first paint, so links to the sections below land
      // in the right place.
      className="can-pin:h-[280svh]"
    >
      <div className="flex flex-col gap-[clamp(1.75rem,4vw,3.25rem)] overflow-hidden py-[clamp(3.5rem,6vw,5.5rem)] pinned:sticky pinned:top-0 pinned:h-svh pinned:gap-7 pinned:pt-8 pinned:pb-0">
        <div className="mx-auto grid w-full max-w-page grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-8 px-gutter font-display text-line font-medium text-clay">
          <p>{content.slow}</p>
          <TimeLine />
          <p>{content.fast}</p>
        </div>
        {/* Cuts the photos, so they never go over the line when they move up. */}
        <div className="pinned:min-h-0 pinned:flex-1 pinned:overflow-hidden">
          {/* Upwards on phones, where the photos have to follow the finger. */}
          <div className="grid gap-1 [--shift:calc(var(--progress,0)*-50%)] lg:grid-cols-2 pinned:h-[200%] pinned:translate-y-(--shift) pinned:grid-rows-2 pinned:gap-0 pinned:will-change-[translate] pinned:lg:h-full pinned:lg:w-[200%] pinned:lg:translate-x-(--shift) pinned:lg:translate-y-0 pinned:lg:grid-rows-1">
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
        </div>
      </div>
    </section>
  );
}

function TimeLine() {
  return (
    <div className="relative h-px bg-clay/40 [--position:0.5] pinned:[--position:var(--progress,0)]">
      <div className="absolute -top-px left-0 h-0.75 w-full origin-left scale-x-(--position) bg-ember" />
      {/* As wide as the line, so moving it by 100% takes the flame to the end. */}
      <div className="absolute inset-0 translate-x-[calc(var(--position)*100%)]">
        <svg
          className="absolute bottom-0 left-0 h-11.5 w-9.5 -translate-x-1/2 fill-ember"
          viewBox="31 30 40 53"
          aria-hidden="true"
        >
          <path d="M56 30C57.5 40.5 70.5 47.5 70.5 63.5C70.5 75.5 61.8 83 50.8 83C39.6 83 31 75.6 31 64.5C31 56.5 35.8 51.5 38 44.5C41.6 47.2 43.6 50.2 44.6 54C50.8 48.5 55 40.5 56 30Z" />
        </svg>
      </div>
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
    <article className="relative flex h-122.5 items-end overflow-hidden [--turn:0] even:[--turn:1] lg:h-[clamp(32.5rem,50vw,43.75rem)] pinned:h-full">
      {/* Moves a little slower than its frame, and is larger so no edge shows. */}
      <div className="absolute inset-0 [--shift:calc((var(--progress,0)-var(--turn))*9%)] pinned:-inset-y-[6%] pinned:translate-y-(--shift) pinned:lg:-inset-x-[6%] pinned:lg:inset-y-0 pinned:lg:translate-x-(--shift) pinned:lg:translate-y-0">
        <Photo
          name={photo}
          alt={fire.photoAlt}
          // Less than the real width on phones, to keep the file light.
          sizes="(width >= 60rem) max(112vw, 103vh), 26rem"
          className={position}
        />
      </div>
      <div className="relative w-full bg-linear-to-t from-night/95 from-15% via-night/70 via-55% to-transparent pinned:via-60% p-[clamp(1.5rem,4vw,3.5rem)] pt-40 pinned:pt-52 pinned:pb-26 pinned:lg:pb-[clamp(1.5rem,4vw,3.5rem)]">
        <h2 className="title text-section pinned:text-fire">{fire.title}</h2>
        <p className="mt-3.5 max-w-127 text-lead">{fire.text}</p>
      </div>
    </article>
  );
}
