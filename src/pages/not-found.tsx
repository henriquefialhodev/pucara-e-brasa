import { ButtonLink } from "../components/button-link";
import { Photo } from "../components/photo";

type NotFoundProps = {
  content: { title: string; text: string; home: string; english: string };
};

export function NotFound({ content }: NotFoundProps) {
  return (
    <main className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Photo name="embers-background" alt="" sizes="100vw" priority />
        <div className="absolute inset-0 bg-linear-to-t from-night via-night/60 to-transparent" />
      </div>
      <div className="mx-auto w-full max-w-page px-gutter py-section">
        <h1 className="title max-w-[8em] text-notice">{content.title}</h1>
        <p className="mt-5 text-lead">{content.text}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
          <ButtonLink href="/" look="main">
            {content.home}
          </ButtonLink>
          <a
            href="/en/"
            lang="en"
            hrefLang="en"
            className="inline-flex min-h-11 items-center text-sm font-semibold hover:text-clay"
          >
            {content.english}
          </a>
        </div>
      </div>
    </main>
  );
}
