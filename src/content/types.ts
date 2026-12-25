import type { PhotoName } from "../components/photo";

export type DishPhoto = {
  name: PhotoName;
  alt: string;
};

export type Dish = {
  name: string;
  description: string;
  price: number;
};

export type HouseDish = Dish & { photo: DishPhoto };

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
};
