# Product requirements

| | |
| --- | --- |
| Product | Púcara e Brasa |
| Type | Restaurant website, one page in two languages |
| Owner | Henrique Fialho |
| Date | 16 December 2026 |

## Purpose

Several restaurants in Alcobaça have hundreds of reviews on Google and no website that I could find. I need one finished site to open on my phone and say "yours could look like this". The same site goes in my portfolio.

It has three audiences:

- **The owner I am talking to.** Looks at it for about two minutes, on my phone, standing up. Judges the photos, the menu and how fast it opens.
- **The customer the owner imagines.** Wants to know what there is to eat, how much it costs, when it opens and how to book. Many are tourists visiting the Monastery.
- **The portfolio visitor.** Sees it on a computer or a phone, may open the repository, and wants to see care in the details.

## References

| Reference | What I took from it |
| --- | --- |
| Vito's Steakhouse, concept on Behance | Black page, centred title over the food, tall narrow letters, fine lines, menu on a card over a photo |
| La Luce, concept on Behance | Dishes that slide sideways with arrows, text that appears over the photos, a section that stays in place while its content passes |
| NoTalho, restaurant in Lisbon | Moving strip of photos, and a footer in three columns with the logo in the centre |
| A reservation form from a sushi restaurant | Photo on one side and a compact form on the other |

| What I want to avoid | What this site does instead |
| --- | --- |
| A menu that only exists as a PDF | Full menu with prices, as text |
| Prices that are hard to find | Every dish has its price on the page |
| Booking inside a frame from another company | A booking form that belongs to the site |
| Leftover sample text and emojis | Only finished texts, from `docs/content.md` |
| Gold on black, as in many steakhouses | The colour of clay for titles, and ember orange for booking |

The logo, colours, fonts, words, photos and drawings are different from theirs. Nothing is copied from those sites.

## The idea

The name is the structure. A púcara is a clay pot, for slow cooking. Brasa is the ember, for fast grilling. The logo is a clay pot with a fire inside, the title says it, and one section makes it move: a flame travels from "slow" to "fast" while the pot gives way to the grill. The menu is divided the same way.

## The site must

1. Show what the restaurant is and a booking button on the first mobile screen, without scrolling.
2. Let a visitor choose day, time, people and place in the room, and see a confirmation.
3. Say clearly, before and after booking, that nothing is sent, because the restaurant is fictional.
4. Show the full menu with prices as text.
5. Show opening hours, including the closing day.
6. Open the location in Google Maps from a link.
7. Exist in Portuguese and English, each with its own address and a visible link to the other.
8. Show every text and photo even if JavaScript fails.
9. Stay complete, without movement, for people who ask their device for less motion.
10. Stay out of search engines.
11. Show a page of its own when an address does not exist.

## Sections, in order

1. Header, over the photo: section links, logo in the centre, language link and booking button
2. Hero: title, one sentence, two buttons, and the meat on the grill below them
3. House dishes: five large photos that slide sideways
4. Two fires: Púcara and Brasa, with the flame on the line above
5. Menu: a card with four groups, over a photo that changes with the dish
6. The house: dining room photo and a short text
7. Booking: photo and form
8. Photo strip, moving from right to left
9. Footer: location and hours, logo, links, and a last line with the author

On mobile, a bar with the booking and menu buttons stays at the bottom of the screen.

## Out of scope

Phone number, email, server, database, accounts, payments, blog, newsletter, reviews, cookies, analytics, embedded maps and content management.

The booking form works on the screen only. A real client would need somewhere to receive the bookings, a limit on tables, contacts and a privacy policy. Those depend on the client.

## Quality

- **Speed:** largest element visible in under 2.5 seconds on a mid-range phone on 4G. First screen under 700 KB, whole page under 3 MB.
- **Accessibility:** WCAG 2.1 AA.
- **Browsers:** current Chrome, Safari, Firefox and Edge. Safari on iPhone and Chrome on Android matter most.
- **Privacy:** no cookies, nothing stored and no requests to other domains.

## It worked if

- An owner says something about the photos or the food before I explain anything.
- An owner books a table on my phone without help.
- The page opens on my phone, on mobile data, before I finish saying what it is.

## Open questions

| Question | Who decides | Needed before |
| --- | --- | --- |
| Netlify address of the site | Me | Canonical, language and sharing links |
| Address of my portfolio | Me | Linking my name in the footer |
