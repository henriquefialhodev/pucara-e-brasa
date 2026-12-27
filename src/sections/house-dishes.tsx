import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/icon";
import { Photo } from "../components/photo";
import type { Content, HouseDish } from "../content/types";

const arrowClass =
  "grid size-13.5 place-items-center rounded-control inset-ring-[1.5px] inset-ring-clay/50 transition hover:bg-clay/14 disabled:bg-transparent disabled:opacity-35";

type HouseDishesProps = {
  content: Content["houseDishes"];
  formatPrice: Content["formatPrice"];
};

export function HouseDishes({ content, formatPrice }: HouseDishesProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const update = () => {
      setAtStart(list.scrollLeft < 8);
      setAtEnd(list.scrollLeft > list.scrollWidth - list.clientWidth - 8);
    };

    // The observer also calls update once, as soon as it starts.
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const list = listRef.current;
    const dish = list?.firstElementChild;
    if (!list || !dish) return;

    // scroll-snap adds the gap between photos.
    list.scrollBy({ left: direction * dish.clientWidth });
  };

  return (
    <section aria-labelledby="house-dishes-title" className="py-section">
      <div className="mx-auto mb-11 flex max-w-page items-end justify-between gap-6 px-gutter">
        <h2
          id="house-dishes-title"
          data-reveal="rise"
          className="title text-section"
        >
          {content.title}
        </h2>
        <div className="hidden gap-2.5 lg:flex">
          <button
            type="button"
            aria-label={content.previous}
            disabled={atStart}
            onClick={() => move(-1)}
            className={arrowClass}
          >
            <Icon name="arrow-left" className="stroke-clay" />
          </button>
          <button
            type="button"
            aria-label={content.next}
            disabled={atEnd}
            onClick={() => move(1)}
            className={arrowClass}
          >
            <Icon name="arrow-right" className="stroke-clay" />
          </button>
        </div>
      </div>
      <ul
        ref={listRef}
        aria-labelledby="house-dishes-title"
        data-reveal="rise"
        // Safari does not let the keyboard reach a scrolling area without this.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="group/list flex snap-x snap-mandatory scroll-px-page-edge gap-4 overflow-x-auto scroll-smooth px-page-edge scrollbar-none motion-reduce:scroll-auto"
      >
        {content.dishes.map((dish) => (
          <DishCard
            key={dish.name}
            dish={dish}
            price={formatPrice(dish.price)}
          />
        ))}
      </ul>
    </section>
  );
}

function DishCard({ dish, price }: { dish: HouseDish; price: string }) {
  return (
    <li className="group/dish relative aspect-3/4 w-[74vw] max-w-85 shrink-0 snap-start overflow-hidden lg:w-[27vw] lg:max-w-97.5">
      <Photo
        name={dish.photo.name}
        alt={dish.photo.alt}
        sizes="(width >= 60rem) min(27vw, 390px), min(74vw, 340px)"
        className="ease-fire motion-safe:transition motion-safe:duration-900 motion-safe:group-hover/dish:scale-105"
      />
      {/* Only as tall as the description and its padding. The name sits on top
          of it, so when this goes down, the name goes down by the same. */}
      <div className="absolute inset-x-0 bottom-0 isolate px-6.5 pb-6.5 ease-fire can-hover:translate-y-[calc(100%-1.625rem)] can-hover:group-hover/dish:translate-y-0 can-hover:group-focus-visible/list:translate-y-0 motion-safe:transition motion-safe:duration-500">
        <div className="absolute inset-x-0 bottom-full grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 px-6.5 pt-32 pb-1.5">
          {/* Goes on behind the description. The card cuts what is left over. */}
          <div className="absolute inset-x-0 top-0 -bottom-60 -z-10 bg-linear-to-b from-transparent via-night/80 via-[6rem] to-night/95 to-[11.5rem]" />
          <h3 className="font-display text-card font-medium">{dish.name}</h3>
          <p className="text-dish font-semibold whitespace-nowrap tabular-nums">
            {price}
          </p>
        </div>
        <p className="text-sm can-hover:opacity-0 can-hover:group-hover/dish:opacity-100 can-hover:group-focus-visible/list:opacity-100 motion-safe:transition-opacity motion-safe:duration-500">
          {dish.description}
        </p>
      </div>
    </li>
  );
}
