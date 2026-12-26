import { Photo } from "../components/photo";
import type { Content } from "../content/types";

export function House({ content }: { content: Content["house"] }) {
  return (
    <section
      id="house"
      aria-labelledby="house-title"
      className="overflow-x-clip py-section"
    >
      <div className="mx-auto grid max-w-page grid-cols-12 items-center gap-6 px-gutter">
        <div
          data-reveal="frame"
          className="relative col-span-full mt-7 ml-4 h-87.5 before:absolute before:-top-14 before:bottom-10 before:-left-4 before:w-px before:bg-clay/45 after:absolute after:-top-4 after:right-10 after:-left-9 after:h-px after:bg-clay/45 lg:col-start-1 lg:col-end-8 lg:ml-7 lg:h-140 lg:before:-left-7 lg:after:-top-7 lg:after:-left-14"
        >
          <div data-reveal="uncover" className="h-full overflow-hidden">
            <Photo
              name="dining-room"
              alt={content.photoAlt}
              sizes="(width >= 60rem) 47rem, max(100vw, 30rem)"
              className="object-[75%_50%]"
            />
          </div>
        </div>
        <div
          data-reveal="rise"
          className="col-span-full pt-4 lg:col-start-8 lg:col-end-13 lg:pt-0 lg:pl-[3vw]"
        >
          <h2 id="house-title" className="title text-section">
            {content.title}
          </h2>
          <p className="mt-5.5 text-lead">{content.text}</p>
        </div>
      </div>
    </section>
  );
}
