import type { BookingError } from "../booking/validate-booking";
import type { PhotoName } from "../components/photo";

export type ContentPhoto = {
  name: PhotoName;
  alt: string;
};

export type Dish = {
  name: string;
  description: string;
  price: number;
  photo?: ContentPhoto;
};

export type HouseDish = Dish & { photo: ContentPhoto };

export type Fire = {
  title: string;
  text: string;
  photoAlt: string;
};

export type MenuGroup = {
  title: string;
  dishes: Dish[];
};

export type Content = {
  formatPrice: (euros: number) => string;
  header: {
    navigationLabel: string;
    menu: string;
    house: string;
    language: { label: string; lang: string; href: string };
    book: string;
  };
  hero: {
    title: [firstHalf: string, secondHalf: string];
    sentence: string;
    book: string;
    seeMenu: string;
    note: string;
    photoAlt: string;
  };
  houseDishes: {
    title: string;
    previous: string;
    next: string;
    dishes: HouseDish[];
  };
  twoFires: {
    label: string;
    slow: string;
    fast: string;
    clayPot: Fire;
    grill: Fire;
  };
  menu: {
    title: string;
    groups: MenuGroup[];
  };
  house: {
    title: string;
    text: string;
    photoAlt: string;
  };
  booking: {
    title: string;
    photoTitle: string;
    photoText: string;
    photoAlt: string;
  };
  bookingForm: {
    day: { label: string; help: string };
    time: { label: string; lunch: string; dinner: string };
    people: { label: string; options: string[] };
    seating: { label: string; options: string[] };
    name: { label: string; example: string };
    phone: { label: string; example?: string; help?: string };
    requests: { label: string; example: string };
    submit: string;
    note: string;
    errors: Record<BookingError, string>;
    confirmation: {
      title: (booking: { people: number; day: string; time: string }) => string;
      text: string;
      change: string;
    };
  };
  photoStrip: {
    label: string;
    stop: string;
    resume: string;
    photos: ContentPhoto[];
  };
  footer: {
    navigationLabel: string;
    logoAlt: string;
    title: string;
    location: string;
    map: string;
    hours: string[];
    sentence: string;
    copyright: string;
    credit: string;
  };
  bookingBar: {
    book: string;
    seeMenu: string;
  };
};
