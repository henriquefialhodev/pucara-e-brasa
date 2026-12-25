import logoStacked from "../assets/logo/logo-stacked.svg";
import { Icon } from "../components/icon";
import { RoseWindow } from "../components/rose-window";
import type { Content } from "../content/types";

const linkClass =
  "inline-flex min-h-11 items-center font-semibold hover:text-clay";

type SiteFooterProps = {
  content: Content["footer"];
  links: Content["header"];
};

export function SiteFooter({ content, links }: SiteFooterProps) {
  return (
    <footer className="relative isolate overflow-hidden">
      <RoseWindow className="-top-5 left-1/2 -z-10 size-95 -translate-x-1/2 opacity-13 lg:top-1/2 lg:size-155 lg:-translate-y-86.25" />
      <div className="mx-auto grid max-w-page gap-12 px-gutter pt-16 pb-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-[clamp(1.5rem,3.4vw,3rem)] lg:py-24">
        <div>
          <h2 className="title text-footer">{content.title}</h2>
          <a
            href={content.map}
            className="mt-4.5 flex min-h-11 w-fit items-center gap-3.5 hover:text-clay"
          >
            <Icon name="pin" className="stroke-ember" />
            {content.location}
          </a>
          <div className="mt-2.5 flex gap-3.5">
            <Icon name="clock" className="mt-0.5 stroke-ember" />
            <ul>
              {content.hours.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="order-first mx-auto flex max-w-95 flex-col items-center gap-5 text-center lg:order-none">
          <img
            src={logoStacked}
            alt={content.logoAlt}
            width={744}
            height={420}
            loading="lazy"
            className="w-82.5"
          />
          <p className="text-smoke">{content.sentence}</p>
        </div>
        <nav aria-label={content.navigationLabel}>
          <ul className="grid grid-cols-2 lg:grid-cols-1 lg:justify-items-end">
            <li>
              <a href="#menu" className={linkClass}>
                {links.menu}
              </a>
            </li>
            <li>
              <a href="#house" className={linkClass}>
                {links.house}
              </a>
            </li>
            <li>
              <a href="#booking" className={linkClass}>
                {links.book}
              </a>
            </li>
            <li>
              <a
                href={links.language.href}
                lang={links.language.lang}
                hrefLang={links.language.lang}
                className={linkClass}
              >
                {links.language.label}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-clay/22">
        <div className="mx-auto flex max-w-page flex-wrap justify-between gap-x-8 gap-y-1 px-gutter py-5 text-sm text-smoke">
          <p>{content.copyright}</p>
          <p>{content.credit}</p>
        </div>
      </div>
    </footer>
  );
}
