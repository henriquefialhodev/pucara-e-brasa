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

// Only in Portuguese, with a link to the English page.
export const notFound = {
  title: "Esta página já arrefeceu",
  text: "O endereço não existe ou mudou.",
  home: "Voltar ao início",
  english: "English version",
};

const longWeekday = new Intl.DateTimeFormat("pt-PT", {
  weekday: "long",
  timeZone: "UTC",
});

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
  booking: {
    title: "Guarde a sua mesa",
    photoTitle: "Uma noite sem pressa, à luz da brasa",
    photoText:
      "Grupos grandes são bem-vindos. Diga-nos quantos são nos pedidos.",
    photoAlt: "Mesa comprida posta à luz das velas",
  },
  bookingForm: {
    day: { label: "Dia", help: "Fechado à segunda" },
    time: { label: "Hora", lunch: "Almoço", dinner: "Jantar" },
    people: {
      label: "Pessoas",
      options: [
        "1 pessoa",
        "2 pessoas",
        "3 pessoas",
        "4 pessoas",
        "5 pessoas",
        "6 pessoas",
        "7 pessoas",
        "8 pessoas",
        "Mais de 8",
      ],
    },
    seating: {
      label: "Onde quer ficar",
      options: ["Tanto faz", "Perto da grelha", "Junto à janela"],
    },
    name: { label: "Nome", example: "Ex.: Marta Sousa" },
    phone: { label: "Telemóvel", example: "9 algarismos" },
    requests: {
      label: "Alergias ou pedidos (opcional)",
      example: "Alergias, aniversários, grupos grandes…",
    },
    submit: "Pedir mesa",
    note: "Este restaurante é fictício. Nada do que escrever aqui é enviado.",
    errors: {
      noDay: "Escolha o dia.",
      closedDay: "À segunda estamos fechados. Escolha outro dia.",
      dayOutOfRange: "Escolha um dia nos próximos dois meses.",
      noTimesLeft: "Hoje já não temos mesas. Escolha outro dia.",
      noName: "Escreva o seu nome.",
      noPhone: "Escreva o seu número.",
      phoneTooShort: "Faltam números. São 9 no total.",
      invalidPhone: "Confirme o número. Se for de outro país, comece por +.",
    },
    confirmation: {
      title: ({ people, day, time }) => {
        // "sexta-feira" becomes "sexta".
        const [weekday] = longWeekday.format(new Date(day)).split("-");
        return `Mesa para ${people > 8 ? "mais de 8" : people}, ${weekday} às ${time}`;
      },
      text: "Num restaurante verdadeiro, recebia agora a confirmação no telemóvel. Aqui nada foi enviado, porque a Púcara e Brasa não existe.",
      change: "Mudar o pedido",
    },
  },
  photoStrip: {
    label: "Fotografias da cozinha",
    stop: "Parar",
    resume: "Continuar",
    photos: [
      { name: "mackerel", alt: "Cavalas a grelhar sobre as brasas" },
      { name: "wine", alt: "Vinho tinto a rodar no copo" },
      { name: "bread", alt: "Pão cortado às fatias" },
      { name: "potatoes", alt: "Batatas assadas com alecrim" },
      { name: "embers", alt: "Carvão em brasa" },
      { name: "garlic", alt: "Cabeças de alho sobre a madeira" },
    ],
  },
  footer: {
    navigationLabel: "Rodapé",
    logoAlt: "Púcara e Brasa",
    title: "Visite-nos",
    location: "Junto ao Mosteiro de Alcobaça",
    map: "https://www.google.com/maps/search/?api=1&query=Mosteiro+de+Alcoba%C3%A7a",
    hours: [
      "Terça a domingo",
      "12:00 às 15:00 e 19:00 às 22:00",
      "Fechado à segunda",
    ],
    sentence:
      "O barro leva a manhã inteira. A brasa, poucos minutos. A mesa é a mesma.",
    copyright: "© 2026 Púcara e Brasa. Restaurante fictício.",
    credit: "Site criado por Henrique Fialho",
  },
  bookingBar: {
    book: "Reservar mesa",
    seeMenu: "Ver ementa",
  },
};
