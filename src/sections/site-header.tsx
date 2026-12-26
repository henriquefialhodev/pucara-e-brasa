import { ButtonLink } from "../components/button-link";
import { Logo } from "../components/logo";
import type { Content } from "../content/types";

const linkClass = "min-h-11 items-center text-sm font-semibold hover:text-clay";

export function SiteHeader({ content }: { content: Content["header"] }) {
  return (
    <header id="top" className="absolute inset-x-0 top-0 z-10">
      <div className="opening-fade mx-auto max-w-page px-gutter">
        <div className="grid h-21 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3.5 border-b border-clay/30 lg:h-22 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          <nav
            aria-label={content.navigationLabel}
            className="order-2 flex gap-9 lg:order-none"
          >
            <a href="#menu" className={`inline-flex ${linkClass}`}>
              {content.menu}
            </a>
            <a href="#house" className={`hidden lg:inline-flex ${linkClass}`}>
              {content.house}
            </a>
          </nav>
          <a href="#top" className="order-1 min-w-0 lg:order-none">
            <Logo />
          </a>
          <div className="order-3 flex items-center justify-end gap-7 lg:order-none">
            <a
              href={content.language.href}
              lang={content.language.lang}
              hrefLang={content.language.lang}
              className={`inline-flex ${linkClass}`}
            >
              {content.language.label}
            </a>
            <ButtonLink
              href="#booking"
              look="main"
              className="hidden lg:inline-flex"
            >
              {content.book}
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
