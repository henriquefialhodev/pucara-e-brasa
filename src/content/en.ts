import type { Content, HouseDish } from "./types";

const clayPotChicken: HouseDish = {
  name: "Clay-pot chicken",
  description: "Cured ham, baby onions and Port wine.",
  price: 14,
  photo: { name: "clay-pot", alt: "Stewed chicken served in a clay pot" },
};

const beefRibChop: HouseDish = {
  name: "Beef rib chop",
  description: "On the board, with coarse salt and turnip greens.",
  price: 19,
  photo: { name: "steak", alt: "Sliced beef chop on a wooden board" },
};

const grilledOctopus: HouseDish = {
  name: "Grilled octopus",
  description: "With mashed potato and garlic mayonnaise.",
  price: 19,
  photo: { name: "octopus", alt: "Grilled octopus on a blue clay plate" },
};

const porkWithPepper: HouseDish = {
  name: "Pork with roasted pepper",
  description: "Charcoal-grilled pork, red pepper and parsley oil.",
  price: 8,
  photo: { name: "pork", alt: "Pork with roasted pepper on a clay plate" },
};

const appleTart: HouseDish = {
  name: "Apple tart",
  description: "Warm, with cream ice cream.",
  price: 5,
  photo: { name: "apple-tart", alt: "Apple tart with cream ice cream" },
};

const longWeekday = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  timeZone: "UTC",
});

export const en: Content = {
  formatPrice: (euros) => `€${euros}`,
  header: {
    navigationLabel: "Main",
    menu: "Menu",
    house: "The house",
    language: { label: "Português", lang: "pt-PT", href: "/" },
    book: "Book a table",
  },
  hero: {
    title: ["Two fires,", "one table"],
    sentence: "Clay pots and a charcoal grill, in Alcobaça.",
    book: "Book a table",
    seeMenu: "See the menu",
    note: "Tuesday to Sunday, lunch and dinner",
    photoAlt: "Beef rib chop grilling over flames",
  },
  houseDishes: {
    title: "House dishes",
    previous: "Previous dishes",
    next: "Next dishes",
    dishes: [
      clayPotChicken,
      beefRibChop,
      grilledOctopus,
      porkWithPepper,
      appleTart,
    ],
  },
  twoFires: {
    label: "The two fires",
    slow: "Slow",
    fast: "Fast",
    clayPot: {
      title: "Púcara",
      text: "The chicken spends the morning in a clay pot, with cured ham, baby onions and Port wine.",
      photoAlt: "Pot over a fire, with flames rising around it",
    },
    grill: {
      title: "Brasa",
      text: "The beef chop goes over very hot charcoal, then rests on the board before it is cut.",
      photoAlt: "Meat on a grill, surrounded by flames and smoke",
    },
  },
  menu: {
    title: "Menu",
    groups: [
      {
        title: "To start",
        dishes: [
          {
            name: "Grilled rice black pudding",
            description: "With orange and toasted bread.",
            price: 5,
          },
          porkWithPepper,
          {
            name: "Cheese with apple jam",
            description: "Cured cheese and Alcobaça apple jam.",
            price: 6,
          },
        ],
      },
      {
        title: "From the clay pot",
        dishes: [
          clayPotChicken,
          {
            name: "Clay-pot lamb",
            description: "With rosemary, garlic and new potatoes.",
            price: 18,
          },
          {
            name: "Clay-pot salt cod",
            description: "Olive oil, garlic and smashed potatoes.",
            price: 17,
          },
        ],
      },
      {
        title: "From the grill",
        dishes: [
          beefRibChop,
          grilledOctopus,
          {
            name: "Grilled mushrooms",
            description: "With cornbread and cabbage migas. Vegetarian.",
            price: 13,
          },
        ],
      },
      {
        title: "To finish",
        dishes: [
          appleTart,
          {
            name: "Leite-creme",
            description: "Portuguese custard with a burnt sugar top.",
            price: 4,
          },
        ],
      },
    ],
  },
  house: {
    title: "The house",
    text: "Wooden tables, lit candles and the grill in view as you walk in. Come as a couple or bring the whole family.",
    photoAlt: "Table set by the window, with lit candles in the background",
  },
  booking: {
    title: "Book your table",
    photoTitle: "An unhurried evening by the fire",
    photoText:
      "Large groups are welcome. Tell us how many you are in the requests.",
    photoAlt: "Long table set by candlelight",
  },
  bookingForm: {
    day: { label: "Day", help: "Closed on Mondays" },
    time: { label: "Time", lunch: "Lunch", dinner: "Dinner" },
    people: {
      label: "People",
      options: [
        "1 person",
        "2 people",
        "3 people",
        "4 people",
        "5 people",
        "6 people",
        "7 people",
        "8 people",
        "More than 8",
      ],
    },
    seating: {
      label: "Where to sit",
      options: ["No preference", "Near the grill", "By the window"],
    },
    name: { label: "Name", example: "E.g. Marta Sousa" },
    phone: {
      label: "Mobile number",
      example: "With country code, starting with +",
    },
    requests: {
      label: "Allergies or requests (optional)",
      example: "Allergies, birthdays, large groups…",
    },
    submit: "Request table",
    note: "This restaurant is fictional. Nothing you type here is sent.",
    errors: {
      noDay: "Choose a day.",
      closedDay: "We are closed on Mondays. Choose another day.",
      dayOutOfRange: "Choose a day in the next two months.",
      noTimesLeft: "We have no tables left today. Choose another day.",
      noName: "Enter your name.",
      noPhone: "Enter your number.",
      phoneTooShort: "Some digits are missing. Portuguese numbers have 9.",
      invalidPhone: "Check the number. If it is not Portuguese, start with +.",
    },
    confirmation: {
      title: ({ people, day, time }) =>
        `Table for ${people > 8 ? "more than 8" : people}, ${longWeekday.format(new Date(day))} at ${time}`,
      text: "At a real restaurant, you would now get a confirmation on your phone. Nothing was sent here, because Púcara e Brasa does not exist.",
      change: "Change request",
    },
  },
  photoStrip: {
    label: "Photos from the kitchen",
    stop: "Stop",
    resume: "Continue",
    photos: [
      { name: "mackerel", alt: "Mackerel grilling over embers" },
      { name: "wine", alt: "Red wine swirling in a glass" },
      { name: "bread", alt: "Sliced bread" },
      { name: "potatoes", alt: "Roast potatoes with rosemary" },
      { name: "embers", alt: "Glowing charcoal" },
      { name: "garlic", alt: "Garlic bulbs on a wooden board" },
    ],
  },
  footer: {
    navigationLabel: "Footer",
    logoAlt: "Púcara e Brasa",
    title: "Visit us",
    location: "Next to the Monastery of Alcobaça",
    map: "https://www.google.com/maps/search/?api=1&query=Mosteiro+de+Alcoba%C3%A7a",
    hours: [
      "Tuesday to Sunday",
      "12:00 to 15:00 and 19:00 to 22:00",
      "Closed on Mondays",
    ],
    sentence:
      "The clay pot takes all morning. The grill, a few minutes. The table is the same.",
    copyright: "© 2026 Púcara e Brasa. Fictional restaurant.",
    credit: "Website made by Henrique Fialho",
  },
  bookingBar: {
    book: "Book a table",
    seeMenu: "See the menu",
  },
};
