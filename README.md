# Púcara e Brasa

Website for a fictional restaurant in Alcobaça, Portugal: the whole menu with prices, the opening hours and a booking form, in Portuguese and English.

**[Open the site](https://pucara-e-brasa.netlify.app/)** or go straight to the [English version](https://pucara-e-brasa.netlify.app/en/).

[![First screen on a computer: the title "Two fires, one table" over a beef chop on the grill](docs/screenshots/desktop.jpg)](https://pucara-e-brasa.netlify.app/en/)

The picture is a link to the site.

## 🌟 Highlights

- **Every price is on the page.** The menu is text, not a PDF, and each language has its own address.
- **The booking form knows the opening hours.** It refuses closed days and times that already passed, accepts the next 60 days, and always uses the time in Portugal.
- **It opens fast on a phone.** The first photo shows in 1.7 seconds on a simulated slow 4G connection.
- **It works by touch, mouse or keyboard.** The dishes slide with a finger, a trackpad, the arrows or the keyboard.
- **It is private.** No cookies, no tracking and no requests to other domains.

![Four phone screens: the first screen, the house dishes, the menu with prices and the booking form](docs/screenshots/phone.webp)

## 🔥 The idea

A púcara is a clay pot, for slow cooking. Brasa is the ember, for fast grilling. The whole site follows that idea: the logo is a pot with a fire inside, the menu is divided the same way, and one section makes it move. A flame travels from "slow" to "fast" while the pot gives way to the grill.

![The same phone section at four moments of the scroll: the photo of the grill comes from below and pushes the clay pot up, while the flame moves along the line](docs/screenshots/two-fires.webp)

On a phone the photos follow the finger. On a wide screen they pass sideways. With `prefers-reduced-motion`, nothing moves and both photos are visible.

The restaurant does not exist, so the form sends nothing and there are no contacts.

## 🚀 Run it

Needs Node 22.22.2 or later, 24.15 or later, or any version from 26.

```bash
git clone https://github.com/henriquefialhodev/pucara-e-brasa.git
cd pucara-e-brasa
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

## 🧱 How it is built

React 19, TypeScript, Tailwind CSS 4 and Vite 8. React is the only runtime dependency.

- **The HTML is ready before the JavaScript.** The build writes the full HTML of the three pages, and React takes over once it loads. All the content is there without JavaScript. Three pages did not justify a framework.
- **The two languages cannot drift apart.** Both follow the same TypeScript type, so a missing translation stops the build.
- **The booking rules do not know about React.** They are plain functions that receive the date, so the tests can check a Monday, the last day of the year or a quarter past one without waiting for them.
- **The scroll does not draw the page again.** One small hook writes the progress to a CSS variable, at most once per frame, and the CSS moves everything else.
- **The security policy is strict.** No inline scripts or styles are allowed.

The reasons and the options left aside are in [docs/architecture.md](docs/architecture.md).

## ✅ Quality

| Check | Result |
| --- | --- |
| Lighthouse on the live site, phone and computer | 100 in performance, accessibility and best practices, in both languages |
| First screen on a phone | About 340 KB, photo and fonts included |
| Text contrast | Meets WCAG 2.1 AA, also over the photos, from 360 to 1920 pixels wide |
| Keyboard | Reaches everything, with a visible focus |
| Browsers | Checked in Chrome and in WebKit, the engine of Safari |

The SEO score is low on purpose. `noindex` keeps a restaurant that does not exist out of Google.

## 🚧 Known limits

- Bookings go nowhere, and tables never run out.
- The date field belongs to the browser and looks slightly different in each one.
- The photos come from a free library. A real restaurant needs its own.

## 📖 Documentation

| File | What it covers |
| --- | --- |
| [docs/architecture.md](docs/architecture.md) | Folders, build, booking rules, headers and decisions |
| [docs/design-system.md](docs/design-system.md) | Colours, type, spacing, components and motion |
| [docs/content.md](docs/content.md) | Every text of the site, in both languages |
| [docs/photo-credits.md](docs/photo-credits.md) | Where each photo comes from and who took it |

## 📷 Credits

Made by [Henrique Fialho](https://github.com/henriquefialhodev). Photos from [Unsplash](https://unsplash.com/license), with the authors listed in [docs/photo-credits.md](docs/photo-credits.md). Fonts Noto Serif Display and Hanken Grotesk, under the SIL Open Font License.
