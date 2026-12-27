import { useState } from "react";
import { Photo, type PhotoName } from "../components/photo";
import { RoseWindow } from "../components/rose-window";
import { SectionTitle } from "../components/section-title";
import type { Content, MenuGroup } from "../content/types";

type MenuProps = {
  content: Content["menu"];
  formatPrice: Content["formatPrice"];
};

export function Menu({ content, formatPrice }: MenuProps) {
  const [shownPhoto, setShownPhoto] = useState<PhotoName>("octopus");

  const photos = content.groups
    .flatMap((group) => group.dishes)
    .flatMap((dish) => (dish.photo ? [dish.photo.name] : []));

  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="relative isolate overflow-hidden py-section"
    >
      <RoseWindow className="-top-15 -right-47.5 -z-10 size-95 opacity-20 lg:-top-30 lg:-right-55 lg:size-140" />
      <div className="mx-auto max-w-page px-gutter">
        <SectionTitle id="menu-title">{content.title}</SectionTitle>
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-12 items-center">
          <div
            data-reveal="uncover"
            className="relative col-span-full row-start-1 h-85 overflow-hidden lg:col-start-1 lg:col-end-6 lg:h-160"
          >
            {photos.map((name) => (
              <div
                key={name}
                // Without a mouse the other photos are never needed, and a
                // hidden photo is not downloaded.
                className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-600 ${name === shownPhoto ? "" : "hidden opacity-0 can-hover:block"}`}
              >
                <Photo
                  name={name}
                  alt=""
                  sizes="(width >= 60rem) max(38vw, 30rem), 100vw"
                />
              </div>
            ))}
          </div>
          <div
            data-reveal="rise"
            className="relative col-span-full row-start-2 -mt-14 bg-coal p-3.5 lg:col-start-5 lg:col-end-13 lg:row-start-1 lg:mt-0"
          >
            <div className="grid gap-x-[clamp(1.75rem,4vw,4rem)] gap-y-10 border border-clay/30 px-4 py-6 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:p-[clamp(1.5rem,3.4vw,3.25rem)]">
              {content.groups.map((group) => (
                <DishGroup
                  key={group.title}
                  group={group}
                  formatPrice={formatPrice}
                  onShowPhoto={setShownPhoto}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type DishGroupProps = {
  group: MenuGroup;
  formatPrice: Content["formatPrice"];
  onShowPhoto: (name: PhotoName) => void;
};

function DishGroup({ group, formatPrice, onShowPhoto }: DishGroupProps) {
  return (
    <div>
      <h3 className="mb-2.5 font-display text-group font-medium text-clay">
        {group.title}
      </h3>
      <ul>
        {group.dishes.map((dish) => (
          <li
            key={dish.name}
            onPointerEnter={(event) => {
              if (dish.photo && event.pointerType === "mouse") {
                onShowPhoto(dish.photo.name);
              }
            }}
            className={`grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 gap-y-0.5 border-t border-clay/20 py-3.5 ${dish.photo ? "group/dish transition-colors hover:border-ember" : ""}`}
          >
            <h4 className="text-dish font-semibold group-hover/dish:text-clay">
              {dish.name}
            </h4>
            <p className="text-dish font-semibold whitespace-nowrap tabular-nums">
              {formatPrice(dish.price)}
            </p>
            <p className="text-sm text-smoke">{dish.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
