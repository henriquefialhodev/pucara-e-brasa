# Púcara e Brasa

Website for a fictional restaurant in Alcobaça, Portugal, in Portuguese and English.

Online in [Portuguese](https://pucara-e-brasa.netlify.app/) and in [English](https://pucara-e-brasa.netlify.app/en/).

A púcara is a clay pot, for slow cooking. Brasa is the ember, for fast grilling. The whole site follows that idea: the logo is a pot with a fire inside, the menu is divided the same way, and one section makes it move, with a flame that travels from "slow" to "fast" while the pot gives way to the grill.

![First screen on a computer: the title "Two fires, one table" over a beef chop on the grill](docs/screenshots/desktop.jpg)

![Four phone screens: the first screen, the clay pot over the fire, the menu with prices and the booking form](docs/screenshots/phone.jpg)

## What it has

- Full menu with prices, as text, in two languages. Each language has its own address.
- Booking form that knows the opening hours: closed days, times that already passed, the next 60 days, and always the time in Portugal.
- Dishes that slide sideways by touch, trackpad, arrows or keyboard.
- Movement tied to the scroll, with a still version for `prefers-reduced-motion`.
- Its own page for unknown addresses.

The restaurant does not exist, so the form sends nothing and there are no contacts.

## Run it

Needs Node 22.22.2 or later, 24.15 or later, or any version from 26.

```bash
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local server while working |
| `npm run build` | Type check, build and page generation, into `dist/` |
| `npm run preview` | Serves `dist/`, as it will be online |
| `npm test` | Unit and component tests |
| `npm run lint` | Oxlint, with the React and accessibility rules |
| `npm run format` | Prettier |

## How it is built

React 19, TypeScript, Tailwind CSS 4 and Vite 8. React is the only runtime dependency.

- **The HTML is ready before the JavaScript.** The build writes the full HTML of the three pages, and React takes over once it loads. On a slow connection the first photo shows in about one second, and all the content is there without JavaScript. Three pages did not justify a framework.
- **The two languages cannot drift apart.** Both follow the same TypeScript type, so a missing translation stops the build.
- **The booking rules do not know about React.** They are plain functions that receive the date, so the tests can check a Monday, the last day of the year or a quarter past one without waiting for them.
- **The scroll does not draw the page again.** One small hook writes the progress to a CSS variable, at most once per frame, and the CSS moves everything else.
- **Strict security policy.** No inline scripts or styles, no cookies and no requests to other domains.

The reasons and the options left aside are in [docs/architecture.md](docs/architecture.md).

## Quality

- Lighthouse on mobile, on the local build: 100 in performance, accessibility and best practices, on the three pages. The SEO score is low on purpose, because `noindex` keeps a restaurant that does not exist out of Google.
- First load on a phone: about 520 KB, photos and fonts included.
- Text contrast meets WCAG 2.1 AA, also over the photos, from 360 to 1920 pixels wide.
- Works with the keyboard only, with a visible focus everywhere.

## Known limits

- Bookings go nowhere, and tables never run out.
- The date field belongs to the browser and looks slightly different in each one.
- The photos come from a free library. A real restaurant needs its own.

## Documentation

| File | What it covers |
| --- | --- |
| [docs/architecture.md](docs/architecture.md) | Folders, build, booking rules, headers and decisions |
| [docs/design-system.md](docs/design-system.md) | Colours, type, spacing, components and motion |
| [docs/content.md](docs/content.md) | Every text of the site, in both languages |
| [docs/photo-credits.md](docs/photo-credits.md) | Where each photo comes from and who took it |

## Credits

Made by Henrique Fialho. Photos from [Unsplash](https://unsplash.com/license), with the authors listed in [docs/photo-credits.md](docs/photo-credits.md). Fonts Noto Serif Display and Hanken Grotesk, under the SIL Open Font License.
