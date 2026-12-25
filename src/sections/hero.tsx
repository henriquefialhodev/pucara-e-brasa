import { ButtonLink } from "../components/button-link";
import { Photo } from "../components/photo";
import type { Content } from "../content/types";

export function Hero({ content }: { content: Content["hero"] }) {
  const [firstHalf, secondHalf] = content.title;

  return (
    <section className="relative isolate flex min-h-[min(48.75rem,100svh)] flex-col overflow-hidden pt-21 text-center lg:min-h-[min(58.75rem,100svh)] lg:pt-22">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 mask-t-from-66% mask-t-to-100% lg:h-3/4">
        <Photo
          name="hero"
          alternative={{ name: "hero-portrait", media: "(width < 40rem)" }}
          alt={content.photoAlt}
          sizes="100vw"
          className="object-bottom"
          priority
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-night from-12% via-night/50 via-42% to-transparent to-60%" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-linear-to-t from-night to-transparent" />

      <div className="flex flex-col items-center gap-5.5 px-gutter pt-[clamp(1.875rem,3.6vw,3.25rem)]">
        <h1 className="title text-hero lg:text-hero-wide">
          <span className="block whitespace-nowrap lg:inline">{firstHalf}</span>{" "}
          <span className="block whitespace-nowrap lg:inline">
            {secondHalf}
          </span>
        </h1>
        <p className="text-lead">{content.sentence}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="#booking" look="main">
            {content.book}
          </ButtonLink>
          <ButtonLink href="#menu" look="second">
            {content.seeMenu}
          </ButtonLink>
        </div>
      </div>
      <p className="mt-auto px-gutter pt-7 pb-10 text-sm lg:pb-7">
        {content.note}
      </p>
    </section>
  );
}
