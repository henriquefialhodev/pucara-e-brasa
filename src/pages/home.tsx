import type { Content } from "../content/types";
import { Hero } from "../sections/hero";
import { HouseDishes } from "../sections/house-dishes";
import { SiteHeader } from "../sections/site-header";

export function Home({ content }: { content: Content }) {
  return (
    <>
      <SiteHeader content={content.header} />
      <main>
        <Hero content={content.hero} />
        <HouseDishes
          content={content.houseDishes}
          formatPrice={content.formatPrice}
        />
      </main>
    </>
  );
}
