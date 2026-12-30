# Design system

`docs/design/system.jpg` shows most of what is described here. `prototype/` shows how it moves.

## Idea

Two fires: the slow one under the clay pot and the fast one under the grill. The page is black, like a dining room at night, and the light comes from the photos. Titles have the colour of clay. The ember colour means one thing: book a table.

## Principles

1. **The photo does the work.** Large, close and warm. No rounded corners on food, no shadows.
2. **Big words, few words.** Titles are very large and narrow. No paragraph has more than three short sentences.
3. **One thing to tap.** The ember button always leads to the booking.
4. **Fine lines, never boxes.** Lines of one pixel, in clay, hold the page together.

## Logo

A púcara with a fire inside. The two tongues of the flame are the two fires. In the name, a small flame takes the place of the accent on the "Ú".

| File in `docs/design/logo/` | Use |
| --- | --- |
| `logo-horizontal.svg` | Header |
| `logo-stacked.svg` | Footer |
| `symbol.svg` | Symbol alone, on dark |
| `symbol-on-light.svg` | Symbol alone, on a light background |
| `symbol-one-color.svg` | Stamps and receipts. Takes the colour of the text around it |
| `wordmark.svg` | Name alone |
| `favicon.svg` | Browser tab. Goes in `public/` |

- The letters are already converted to paths, so no font is needed.
- Space around the logo: at least the width of the pot handle.
- Smallest sizes: 16px for the symbol, 120px wide for the name.
- On ember, the pot is coal and the flame is ash.
- Do not rotate, outline, stretch or recolour it.
- In the header, place the symbol as part of the page and not as an image, because its flame is animated.

## Tokens

These go in `src/index.css`. The first lines remove the default colours, fonts, text sizes, corners and breakpoints of Tailwind, so only the ones below exist.

```css
@theme {
  --color-*: initial;
  --font-*: initial;
  --text-*: initial;
  --radius-*: initial;
  --breakpoint-*: initial;

  --breakpoint-lg: 60rem;

  --color-transparent: transparent;
  --color-current: currentColor;
  --color-night: #0b0908;
  --color-coal: #14110f;
  --color-clay: #e2bd9c;
  --color-ash: #f3ece2;
  --color-smoke: #b9aca0;
  --color-ember: #ef6a2e;
  --color-ember-bright: #ff8248;
  --color-error: #ff9a6b;

  --font-display: "Noto Serif Display Variable", "Noto Serif Display Fallback", serif;
  --font-display--font-variation-settings: "wdth" 62.5;
  --font-body: "Hanken Grotesk Variable", system-ui, sans-serif;

  --text-help: 0.9375rem;
  --text-help--line-height: 1.4;
  --text-sm: 1rem;
  --text-sm--line-height: 1.45;
  --text-button: 1.0625rem;
  --text-button--line-height: 1;
  --text-base: 1.1875rem;
  --text-base--line-height: 1.55;
  --text-dish: 1.25rem;
  --text-dish--line-height: 1.3;
  --text-lead: clamp(1.1875rem, 1.5vw, 1.375rem);
  --text-lead--line-height: 1.45;
  --text-card: 2rem;
  --text-card--line-height: 1.1;
  --text-line: clamp(1.625rem, 2.6vw, 2.375rem);
  --text-line--line-height: 1.1;
  --text-group: 2.375rem;
  --text-group--line-height: 1.1;
  --text-footer: 2.75rem;
  --text-footer--line-height: 0.96;
  --text-caption: clamp(2.25rem, 3.4vw, 3.125rem);
  --text-caption--line-height: 1.02;
  --text-notice: clamp(2.625rem, 4.6vw, 4.125rem);
  --text-notice--line-height: 1;
  --text-section: clamp(3.875rem, 8vw, 7.25rem);
  --text-section--line-height: 0.96;
  --text-fire: clamp(5.25rem, 15vw, 14.375rem);
  --text-fire--line-height: 0.96;
  --text-hero: min(17.4vw, 9.375rem);
  --text-hero--line-height: 0.94;
  --text-hero-wide: min(9vw, 8.25rem);
  --text-hero-wide--line-height: 0.94;

  --spacing-gutter: clamp(1.25rem, 4.4vw, 4rem);
  --spacing-section: clamp(4rem, 9vw, 8.5rem);
  --container-page: 90rem;
  --radius-control: 0.1875rem;
  --radius-panel: 0.25rem;

  --ease-fire: cubic-bezier(0.2, 0.7, 0.2, 1);
  --animate-strip: strip 60s linear infinite;

  @keyframes strip {
    to {
      transform: translateX(-50%);
    }
  }
}
```

The names become classes: `bg-night`, `text-clay`, `text-hero`, `font-display`, `px-gutter`, `py-section`, `max-w-page`, `rounded-control`, `animate-strip`. The lines use clay with transparency, such as `border-clay/30`. For the remaining spaces, use the normal Tailwind scale, where 1 is 4px.

## Colour

| Pair | Use | Contrast |
| --- | --- | --- |
| clay on night | Titles | 11.3:1 |
| clay on coal | Menu groups, titles in the form | 10.7:1 |
| ash on night | Text, dish names, prices | 16.9:1 |
| smoke on night | Sentence and last line of the footer | 9.0:1 |
| smoke on coal | Dish descriptions, help in the form | 8.5:1 |
| ember on night | Icons, flames and the progress line | 6.4:1 |
| coal on ember | Main button | 6.1:1 |
| coal on clay | Second button, hover | 10.7:1 |
| error on coal | Error messages | 9.0:1 |

- Text on ember is always coal. Ash on ember is only 2.6:1.
- Ember never colours text or titles. It is for the booking button, the flames, the icons, the progress line and the line of a field with an error.
- Lines use clay at 20% to 45%. They are decoration, so they never carry meaning on their own. The line around form fields uses ash at 55%.

## Type

| Role | Font | Size |
| --- | --- | --- |
| Hero title | Display 500, capitals, clay | `text-hero`, and `text-hero-wide` from `lg` |
| Púcara and Brasa, while moving | Display 500, capitals, clay | `text-fire` |
| Section title | Display 500, capitals, clay | `text-section` |
| Footer title | Display 500, capitals, clay | `text-footer` |
| Confirmation, page not found | Display 500, clay. Page not found in capitals | `text-notice` |
| Title over the booking photo | Display 500, clay | `text-caption` |
| Menu group | Display 500, clay | `text-group` |
| Slow and fast | Display 500, clay | `text-line` |
| Dish in the carousel | Display 500, ash | `text-card` |
| Dish name and price | Body 600 | `text-dish` |
| Hero sentence, two fires, the house | Body 400 | `text-lead` |
| Body, hours, footer links | Body 400, links 600 | `text-base` |
| Buttons | Body 700 | `text-button` |
| Dish description, header links, form labels, errors | Body 400, links, labels and errors 600 | `text-sm` |
| Help in the form | Body 400 | `text-help` |

- Display is Noto Serif Display at its narrowest width, 62.5%. Body is Hanken Grotesk.
- While Noto Serif Display loads, the titles use "Noto Serif Display Fallback": Georgia at 80% of its size, declared with `@font-face` in `src/index.css`. It takes the same width, so nothing jumps when the font arrives.
- Titles have letter spacing of -0.005em and `text-wrap: balance`.
- Prices use `tabular-nums`, so they line up. The confirmation uses `lining-nums`.
- Keep price and euro sign together with a non-breaking space.
- Capitals come from `uppercase`, never from the text itself.
- Both fonts are free under the SIL Open Font License. Install `@fontsource-variable/noto-serif-display` and `@fontsource-variable/hanken-grotesk` as development packages. Import `standard.css` from the first, which has weight and width, and `wght.css` from the second. The browser only downloads the latin files.

## Layout

- Mobile first. One breakpoint, `lg`, at 60rem.
- Text sits inside `max-w-page` with `px-gutter`. The hero, the carousel, the two fires and the strip go edge to edge.

| Section | Mobile | From `lg` |
| --- | --- | --- |
| Header | Logo on the left, two links on the right | Links on the left, logo in the centre, language and button on the right. A clay line below |
| Hero | 780px tall or the screen height, whichever is smaller. Title on two lines. Photo in the lower two thirds | 940px tall or the screen height. Title on one line. Photo in the lower three quarters, fading into the page at the top |
| House dishes | Photos of 74% of the width, 3:4. No arrows | Photos of 27% of the width, up to 390px, 3:4. Arrows at the right of the title |
| Two fires, moving | The stage fills the screen. Line at the top, one photo at a time, the second one below the first | Same, with the second photo to the right of the first |
| Two fires, still | One above the other, 490px tall | Side by side, half each, up to 700px tall |
| Menu | Photo of 340px, with the card 56px over it. One column | Photo in columns 1 to 5 of 12, 640px tall. Card in columns 5 to 12, over it, with two columns |
| The house | Photo of 350px with two lines, then the text | Photo in columns 1 to 7, 560px tall, with the two lines crossing at its top left corner. Text in columns 8 to 12 |
| Booking | Photo, then form. Time and people share one row, the other fields take one row each | Title at the left, then two equal halves: photo and form. Fields in two columns |
| Photo strip | Photos of 270 by 220px | Photos of 430 by 330px, wider on screens above 2500px so the strip always fills the width |
| Footer | Logo, visit us, links in two columns | Visit us on the left, logo in the centre, links aligned right |

## Components

### Button

At least 54px tall, 28px of side padding, a little less on phones narrower than 390px, `rounded-control`.

| Kind | Look | Hover | Keyboard focus |
| --- | --- | --- | --- |
| Main | Ember, coal text | `ember-bright` | `ember-bright`, 3px ash outline with a 3px gap |
| Second | Night at 45%, ash text, 1.5px clay line inside | Clay, coal text | 3px ash outline with a 3px gap |
| Arrow | 54px square, 1.5px clay line at 50%, clay arrow | Clay at 14% | 3px ash outline with a 3px gap |

Pressed, main and second go to `scale-98`. An arrow with nowhere left to go is disabled, at 35%.

### Section title with lines

Used in the menu. The title is in the centre, with a line on each side. The left line sits 22px higher than the middle and the right one 22px lower.

### Rose window

A circular drawing in fine clay lines, with twelve petals, inspired by gothic church windows. The drawing is in `prototype/index.html`, in the elements with the class `rosacea`. It appears twice, always behind the text and hidden from screen readers: cut by the right edge at the start of the menu, at 20%, and behind the logo in the footer, at 13%.

### Dish carousel

A list that scrolls sideways, with `scroll-snap`. Name and price are always visible at the bottom of each photo, over a dark gradient. With a mouse, the description rises when the pointer is over the photo. The whole carousel receives keyboard focus once, and every description is visible while it has focus. On touch screens, the description is always visible.

### Time line

"Slow" on the left, "fast" on the right, and a thin line between them. The flame of the logo stands on the line and the part behind it is ember. In the still version, the flame stays in the middle.

### Menu card

Coal background, with a thin clay line 14px inside the edge. Each group is a real list under its own heading. Each dish has a line on top, 14px above and below, and the price on the first line, at the right.

With a mouse, passing over one of the five dishes that have a photo changes the photo beside the card, and the line on top of the dish turns ember. The photo starts with the octopus.

### Form

Coal at 80%, with a 1px ash line at 24% and corners of 4px. Fields are at least 54px tall, with the label above, always visible.

With an error, the line of the field becomes 2px and ember, and the message appears below, linked with `aria-describedby`. Use `autocomplete="name"` and `autocomplete="tel"`.

Set `color-scheme: dark`, so the calendar of the browser is dark too.

### Confirmation

Takes the place of the fields, inside the same panel: symbol, title in `text-notice`, one paragraph and the second button.

### Text over a photo

Text always sits at the bottom of the photo, over a gradient that ends in night at 90% or more. In the hero, the text sits above the photo, where the page is already night. Check the contrast at every width, because the photo moves behind the text.

### Photo strip

- The list of six photos appears twice in a row and moves left by half of its width, in 60 seconds. When it restarts, nobody sees the jump.
- The second copy is hidden from screen readers and has empty alternative text.
- A button at the bottom right stops and continues the movement. It is required, because WCAG asks for a way to stop anything that moves for more than 5 seconds.
- It also stops while the mouse is over it.

### Footer

Night background, with the rose window behind the logo. Two icons, for location and hours, with a 1.8px ember line and 24px. A thin line separates the last row.

### Booking bar, mobile only

Fixed at the bottom, night background, with the main button and the menu button. It appears when the hero leaves the screen and hides while the booking section is visible, so it never covers the form. Leave room for the iPhone home bar with `env(safe-area-inset-bottom)`. The page needs the same space at the end, so the footer is never covered. In the two fires section, the text keeps 104px free at the bottom.

### Page not found

The embers photo fills the screen, darkened from the middle down. Title, one sentence, the main button and a link to the English page.

## Motion

It should feel like a fire being lit: it starts slowly, glows, then stays still. Open `prototype/index.html` to see it.

| Moment | What happens |
| --- | --- |
| Page opens | The hero photo comes out of the dark: from invisible, dark and 12% larger, to a short glow, to normal, in 2.2s |
| Title | Each half rises from behind an edge in 1.1s, starting at 0.55s and 0.72s |
| Header, sentence, buttons, note | Fade in together in 1s, starting at 1.15s. The flame in the logo grows from its base at 1.3s |
| Sections, on scroll | Titles, cards and text rise 34px and fade in, in about 1s, once |
| Lines, on scroll | The lines beside the menu title and around the house photo draw themselves in 1.1s |
| Photos of the menu and the house, on scroll | Uncovered from bottom to top in 1.3s, while the photo goes from 15% larger to normal |
| House dishes, with a mouse | The photo grows 5% in 0.9s and the description rises in 0.5s |
| Two fires, on scroll | The stage stays still. The photos pass sideways from `lg`, and upwards on smaller screens, so they follow the finger. The flame travels along the line, and each photo moves a little slower than its frame |
| Menu, with a mouse | The photo changes with a fade of 0.6s |
| Booking, when confirmed | The flame in the symbol grows from its base in 0.8s |
| Photo strip | Moves from right to left, always at the same speed |
| Booking bar | Slides up in 0.3s |

- In the two fires, the first and last 12% of the scroll do nothing, so both photos have time to be seen. The movement in between starts and ends slowly.
- On screens shorter than 480px, such as a phone on its side, the two fires use the still version, because the text does not fit over the photo.
- Use `ease-fire` for everything that enters.
- Only animate `transform`, `opacity` and `clip-path`. The short glow when the page opens is the only exception.
- A photo with `clip-path` may not be detected when it enters the screen. Watch the element around it.
- With `prefers-reduced-motion: reduce`, nothing moves and everything is visible from the start. The photo strip becomes a row that scrolls sideways with the finger, the second copy disappears and so does the stop button.

## Do not

- Add gold, a second accent colour, or gradients that are not over photos.
- Use small labels above titles.
- Centre long text.
- Add shadows, or icons outside the arrows and the footer.
- Use a photo that is not in `docs/photo-credits.md`.
