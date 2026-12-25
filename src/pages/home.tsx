import type { Content } from "../content/types";
import { Hero } from "../sections/hero";
import { HouseDishes } from "../sections/house-dishes";
import { House } from "../sections/house";
import { Menu } from "../sections/menu";
import { SiteHeader } from "../sections/site-header";
import { TwoFires } from "../sections/two-fires";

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
        <TwoFires content={content.twoFires} />
        <Menu content={content.menu} formatPrice={content.formatPrice} />
        <House content={content.house} />
      </main>
    </>
  );
}
