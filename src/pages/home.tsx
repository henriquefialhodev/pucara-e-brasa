import type { Content } from "../content/types";
import { useReveal } from "../hooks/use-reveal";
import { Booking } from "../sections/booking";
import { BookingBar } from "../sections/booking-bar";
import { Hero } from "../sections/hero";
import { HouseDishes } from "../sections/house-dishes";
import { House } from "../sections/house";
import { Menu } from "../sections/menu";
import { PhotoStrip } from "../sections/photo-strip";
import { SiteFooter } from "../sections/site-footer";
import { SiteHeader } from "../sections/site-header";
import { TwoFires } from "../sections/two-fires";

export function Home({ content }: { content: Content }) {
  useReveal();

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
        <Booking content={content.booking} form={content.bookingForm} />
        <PhotoStrip content={content.photoStrip} />
      </main>
      <SiteFooter content={content.footer} links={content.header} />
      <BookingBar content={content.bookingBar} />
    </>
  );
}
