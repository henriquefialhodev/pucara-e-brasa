import type { Content, HouseDish } from "./types";

const clayPotChicken: HouseDish = {
  name: "Frango na púcara",
  description: "Presunto, cebolinhas e vinho do Porto.",
  price: 14,
  photo: {
    name: "clay-pot",
    alt: "Frango estufado servido numa panela de barro",
  },
};

const beefRibChop: HouseDish = {
  name: "Costeleta de novilho",
  description: "Na tábua, com sal grosso e grelos.",
  price: 19,
  photo: {
    name: "steak",
    alt: "Costeleta de novilho fatiada numa tábua de madeira",
  },
};

const grilledOctopus: HouseDish = {
  name: "Polvo na brasa",
  description: "Com puré de batata e maionese de alho.",
  price: 19,
  photo: {
    name: "octopus",
    alt: "Polvo grelhado num prato de barro azul",
  },
};

const porkWithPepper: HouseDish = {
  name: "Lombinhos com pimento assado",
  description: "Porco na brasa, pimento vermelho e azeite de salsa.",
  price: 8,
  photo: {
    name: "pork",
    alt: "Lombinhos de porco com pimento assado num prato de barro",
  },
};

const appleTart: HouseDish = {
  name: "Tarte de maçã",
  description: "Morna, com gelado de nata.",
  price: 5,
  photo: {
    name: "apple-tart",
    alt: "Tarte de maçã com gelado de nata",
  },
};

export const pt: Content = {
  // \u00a0 is a non-breaking space. It keeps the number and the sign together.
  formatPrice: (euros) => `${euros}\u00a0€`,
  header: {
    navigationLabel: "Principal",
    menu: "Ementa",
    house: "A casa",
    language: { label: "English", lang: "en", href: "/en/" },
    book: "Reservar mesa",
  },
  hero: {
    title: ["Dois lumes,", "uma mesa"],
    sentence: "Panela de barro e grelha a carvão, em Alcobaça.",
    book: "Reservar mesa",
    seeMenu: "Ver ementa",
    note: "Terça a domingo, almoço e jantar",
    photoAlt: "Costeleta de novilho a grelhar sobre as chamas",
  },
  houseDishes: {
    title: "Pratos da casa",
    previous: "Pratos anteriores",
    next: "Pratos seguintes",
    dishes: [
      clayPotChicken,
      beefRibChop,
      grilledOctopus,
      porkWithPepper,
      appleTart,
    ],
  },
  twoFires: {
    label: "Os dois lumes",
    slow: "Devagar",
    fast: "Depressa",
    clayPot: {
      title: "Púcara",
      text: "O frango passa a manhã no barro, com presunto, cebolinhas e vinho do Porto.",
      photoAlt: "Panela ao lume, com as chamas a subir pelos lados",
    },
    grill: {
      title: "Brasa",
      text: "A costeleta vai ao carvão bem quente e descansa na tábua antes de ser cortada.",
      photoAlt: "Carne numa grelha, rodeada de chamas e fumo",
    },
  },
  menu: {
    title: "Ementa",
    groups: [
      {
        title: "Para começar",
        dishes: [
          {
            name: "Morcela de arroz grelhada",
            description: "Com laranja e pão torrado.",
            price: 5,
          },
          porkWithPepper,
          {
            name: "Queijo com doce de maçã",
            description: "Queijo curado e doce de maçã de Alcobaça.",
            price: 6,
          },
        ],
      },
      {
        title: "Da púcara",
        dishes: [
          clayPotChicken,
          {
            name: "Borrego no barro",
            description: "Com alecrim, alho e batata nova.",
            price: 18,
          },
          {
            name: "Bacalhau no barro",
            description: "Azeite, alho e batata a murro.",
            price: 17,
          },
        ],
      },
      {
        title: "Da brasa",
        dishes: [
          beefRibChop,
          grilledOctopus,
          {
            name: "Cogumelos na brasa",
            description: "Com migas de broa e couve. Vegetariano.",
            price: 13,
          },
        ],
      },
      {
        title: "Para acabar",
        dishes: [
          appleTart,
          {
            name: "Leite-creme",
            description: "Queimado na hora.",
            price: 4,
          },
        ],
      },
    ],
  },
  house: {
    title: "A casa",
    text: "Mesas de madeira, velas acesas e a grelha à vista de quem entra. Venha a dois ou traga a família inteira.",
    photoAlt: "Mesa posta junto à janela, com velas acesas ao fundo",
  },
};
