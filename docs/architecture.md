# Architecture

A static site built with React. Netlify publishes ready-made HTML, CSS and JavaScript. There is no server code, no database and no external service.

## Stack

| Part | Choice | Why |
| --- | --- | --- |
| Interface | React 19 | The booking form, the carousel and the two fires change on the screen. Components keep the two languages identical |
| Language | TypeScript, strict | A missing translation or a wrong price type fails the build |
| Styles | Tailwind CSS 4 | The design tokens become the only classes available |
| Build | Vite 8 | Official plugins for React and Tailwind, fast, little to configure |
| Tests | Vitest and Testing Library | The booking rules are easy to get wrong and easy to test |
| Lint and format | Oxlint and Prettier | Oxlint covers React and accessibility rules, and works with TypeScript 7 |
| Hosting | Netlify | Free, HTTPS included |

Node 22.22.2 or later, 24.15 or later, or any version from 26. The tests need these versions. Commit `package-lock.json`, so every install gets the same versions.

React alone would send an empty page and draw it later on the phone. That is slower, and nothing shows if the script fails. For that reason the build also generates the HTML of each page, and React takes over once it loads.

## Folders

```text
index.html                  Portuguese page
en/index.html               English page
404.html                    Address not found
public/
  _headers                  HTTP headers for Netlify
  favicon.svg
  sharing-image.jpg         Shown when someone shares the link
scripts/
  prerender.js              Writes the generated HTML into dist/
src/
  entry-client.tsx          Starts React in the browser
  entry-server.tsx          Turns each page into HTML during the build
  app.tsx                   Chooses the page
  index.css                 Tailwind, tokens and fonts
  pages/
    home.tsx
    not-found.tsx
  sections/                 One file per section of the page
    site-header.tsx
    hero.tsx
    house-dishes.tsx
    two-fires.tsx
    menu.tsx
    house.tsx
    booking.tsx
    photo-strip.tsx
    site-footer.tsx
    booking-bar.tsx
  components/               Pieces used in more than one place
    button-link.tsx
    icon.tsx
    logo.tsx
    photo.tsx
    rose-window.tsx
    section-title.tsx
  hooks/
    use-reveal.ts           Marks an element when it enters the screen
    use-scroll-progress.ts  How far a section has been scrolled, from 0 to 1
    use-reduced-motion.ts
  booking/
    booking-form.tsx
    booking-confirmation.tsx
    form-field.tsx
    opening-hours.ts        Which days and times are open
    opening-hours.test.ts
    validate-booking.ts     What is wrong with the form
    validate-booking.test.ts
    booking-form.test.tsx
  content/
    types.ts                The shape every language must have
    pt.ts
    en.ts
  assets/
    images/
    logo/
docs/
prototype/                  Approved page with its movement. Not in the repository
README.md
netlify.toml
package.json
tsconfig.json
vite.config.ts
```

## Pages

- `index.html` uses `lang="pt-PT"`. `en/index.html` uses `lang="en"`. `404.html` is in Portuguese and links to both pages.
- Each HTML file has its own title and description, taken from `docs/content.md`, and an empty `<div id="root" data-language="pt" data-page="home">`.
- `entry-client.tsx` reads those two attributes. It uses `hydrateRoot` when the HTML is already there, and `createRoot` in development.
- The language link is a normal link to another page, with its own `lang` and `hreflang`.
- The Portuguese and English pages have `canonical`, `alternate` for each language, and the Open Graph title, description and image. These need the full address, which is written in both HTML files and has to change there if the site moves.
- `sharing-image.jpg` is what WhatsApp shows when I send the link: the hero photo with the logo, 1200 by 630. It is in `public/` so its address never changes.

## Build

```json
{
  "dev": "vite",
  "build": "tsc --noEmit && vite build && vite build --ssr src/entry-server.tsx --outDir dist-server --emptyOutDir && node scripts/prerender.js",
  "preview": "vite preview",
  "test": "vitest run",
  "lint": "oxlint --react-plugin --jsx-a11y-plugin --deny-warnings src",
  "format": "prettier --write ."
}
```

- The first `vite build` takes the three HTML files as entries, in `build.rolldownOptions.input`.
- The second one builds `entry-server.tsx`, which uses `renderToString`.
- `prerender.js` places the result inside `#root` of each file in `dist/`. It must stop with an error if it does not find `#root`.
- Each HTML file asks for the font of the titles with `rel="preload"`. Without it, the browser only finds the font after reading the CSS, and on a slow connection it arrives after the photos. The build replaces the path with the final file name.
- Set `build.assetsInlineLimit` to 0. Otherwise small files become `data:` addresses, which the security policy blocks.
- `netlify.toml` sets the build command to `npm run build` and the publish directory to `dist`.

Anything that depends on the date cannot be decided during the build, because the page would show the day it was published. Read today's date with `useSyncExternalStore`, with `null` as the server value. Until the real value arrives, the date field stays empty and keeps its size.

## Movement

- Nothing is hidden in the generated HTML. The opening of the page uses CSS animations only, so it starts with the first paint and does not wait for JavaScript.
- For the rest, `use-reveal.ts` adds the class `js` to `html`, and only then do the starting states apply. It runs after React has started, so nothing stays hidden if the script fails. Anything already on the screen at that moment is marked as seen first, so nothing appears, disappears and appears again.
- `use-reveal.ts` uses one `IntersectionObserver` for the whole page and stops watching each element after the first time.
- The two fires section is 280% of the screen height, with a stage inside that uses `position: sticky`. `use-scroll-progress.ts` writes the progress to the CSS variable `--progress`, through a ref, at most once per frame. It must not use React state, because that would draw the section again on every scroll step.
- The carousel is a native horizontal scroller with `scroll-snap`. The arrows call `scrollBy`. Touch and trackpad work without extra code. The list has `tabIndex={0}`, because Safari does not let the keyboard reach a scrolling area without it.
- Hover effects only exist inside `@media (hover: hover)`. On touch screens, the dish descriptions are always visible.
- With `prefers-reduced-motion: reduce`, the two fires section goes back to two photos side by side, or one above the other on mobile.

## Booking rules

The form is a copy of a real one, without the sending.

| Field | Type | Rule |
| --- | --- | --- |
| Day | Date field of the browser | Required. From today to 60 days ahead. Closed on Mondays. Starts on the next open day after today |
| Time | List, in two groups | 12:00, 12:30, 13:00, 13:30, 14:00, 19:00, 19:30, 20:00, 20:30 and 21:00. Starts at 20:00 |
| People | List | 1 to 8, and "more than 8". Starts at 2 |
| Where to sit | List | No preference, near the grill, by the window |
| Name | Text | Required, without surrounding spaces |
| Phone | Phone | Required. Spaces are ignored. Accepts 9 digits starting with 2 or 9, or `+` and 8 to 15 digits, for visitors from other countries |
| Allergies or requests | Long text | Optional |

- **Today:** times that start in less than one hour cannot be chosen. If none is left, today is not accepted.
- **Changing day:** if the chosen time is not available on the new day, choose the next one that is.
- **Clock:** always Portuguese time, `Europe/Lisbon`, even if the visitor is in another country.

Errors appear after pressing the button, below each field, and disappear when the field is corrected. The focus moves to the first field with an error.

After a valid request, the confirmation replaces the form, receives the focus and scrolls into view. On a phone the form is much taller than the confirmation, so without that the visitor would be left looking at another section. "Change request" goes back with everything still filled in.

Nothing is sent or stored. The values live in memory until the page closes.

`opening-hours.ts` and `validate-booking.ts` are plain functions that receive the date and the values. They do not know about React, so tests can give them any date.

## Tests

- `opening-hours`: a normal day, a Monday, a Sunday, today at 13:15, today at 20:30, the last day allowed, the change of month and the change of year.
- `validate-booking`: empty form, each required field missing, a Monday, a past day, and Portuguese and foreign numbers, valid and not.
- `booking-form`: a full booking, the errors, and going back to change.

## Images

- Keep the downloaded originals out of the repository. Only web versions go in `src/assets/images/`.
- Each photo has an AVIF version and a JPEG fallback, inside `picture`, through the `photo.tsx` component.
- Widths: 768, 1280 and 1920 for the hero, the dining room and the two fires. 480, 800 and 1200 for the others.
- The hero has a separate portrait crop for phones, chosen with `media` in `picture`.
- `embers-background` is already dark, warm and blurred in the file. A blur made by the browser is slow on phones.
- `width` and `height` are always set, so the page does not jump while loading.
- The hero uses `fetchPriority="high"` and no lazy loading. All the others use `loading="lazy"`.

## Headers

`public/_headers`:

```text
/*
  X-Robots-Tag: noindex
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'

/assets/*
  Cache-Control: public, max-age=31536000, immutable
```

- `noindex` keeps a restaurant that does not exist out of Google. A `robots.txt` block would not do the same job, because Google would not open the page and would never read the rule.
- The security policy blocks inline styles, inline scripts and `data:` images. The arrow of the lists in the form is a file, not a `data:` address.
- Headers only exist on Netlify. Check them there after the deploy, since the local preview ignores this file.

## Decisions

| Decision | Alternative | Reason |
| --- | --- | --- |
| HTML generated with a short script | Next.js or another framework | Three pages do not need routes, a server or its updates |
| One address per language | A language switch in memory | Each language can be shared and opened directly |
| Link to Google Maps | Embedded map | The embed is slow and brings Google cookies |
| Own booking form | Booking service | Shows the idea without accounts, costs or frames from other companies |
| Plain functions and React state | Form library | Seven fields do not justify another package |
| Date field of the browser | Calendar made by hand | Works with the keyboard and screen readers, and opens the calendar people know on their phone |
| CSS and two small hooks | Animation library | The movement needs no more than scroll position and transitions |
| No contacts | Made-up phone number | It could belong to someone |
| No structured data | Restaurant data for Google | The restaurant is fictional and the page is not indexed. A real client would have it |

## Known limits

- React adds about 70 KB, compressed, that a plain HTML page would not have.
- Bookings go nowhere, and tables never run out.
- The date field looks slightly different in each browser.
- The photos are from a free library. A real client needs their own.
