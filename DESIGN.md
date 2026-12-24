# Xapely Web design

How the marketing site looks and why. The values live in `src/styles/app.css`; this file says how to use them.
Orbit's screens before login follow the same direction. See `DESIGN.md` in the Orbit frontend repo.

## The idea

Visitors come to find out what Orbit does and whether it suits them, so the pages show the product: an invoice
getting paid, a dashboard, and the page a client pays on. Everything around those scenes stays quiet.

A page is white. The hero is a soft pale blue with Orbit's rings behind the invoice. Rounded pale panels hold
supporting sections. Navy is for one or two moments on a page, such as the dashboard section and the vision panel.

**No large areas of solid Orbit Blue.** We tried it and it hid the product. Blue is for buttons, links, marks and
small highlights such as one tile or one card.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `brand` | #3C83F6 | Marks, chart line, small tiles. Takes navy text (4.7:1), not small white text (3.6:1) |
| `brand-press` | #2563D9 | Buttons with white text (5.4:1) |
| `brand-strong` | #2563D9, lighter at night | Links and icons on the page colour |
| `tint` | #ECF2FD | Hero and panel background |
| `ledger` | #0A1B3D | Navy section and `.night` panels |
| `ink`, `body`, `muted` | navy greys | Headings, text, small notes |
| `paid` | #0B7A53 | Confirmed payments only |

Tailwind's own palette is switched off, so every colour comes from the tokens. No gradients on text, no glows.

## Type

Bricolage Grotesque for headings and money, Figtree for everything else. Headings are semibold, tight, and set in
sentence case. There are no small capital labels above headings. Amounts use tabular figures.

## Shape

- `rounded-control` (8px): buttons and fields.
- `rounded-sheet` (12px): invoices, cards inside a scene.
- `rounded-panel` (24px): a panel that holds a section.
- Full pills are only for payment status.
- One shadow, `shadow-sheet`, for paper or a screen lifted off its panel.

## Building blocks

- `Split`: plain text beside a rounded pale panel.
- `.night`: turns any panel navy and gives everything inside it the night palette. Forms and buttons need no changes.
- `OrbitRings`: the brand motif. Use it behind a scene in the hero, the navy section or a navy panel. Keep its dots
  away from text.
- `scenes/`: the product drawings. They are code, not image files, so they stay sharp and follow the theme. They use
  sample data, and the page says so. Hide them from screen readers, or give the group one description.
- `Button`: `primary` for the main action, `navy` or `outline` beside it.

Do not use the old clip-art PNGs in `assets/images`.

## Movement

Movement shows something happening to the invoice. In the hero it is created, sent and paid. In "From invoice to
paid" your invoice list and your client's phone stay in place while the invoice travels between them and both update. Hover and focus are small colour changes. Everything
is switched off when the visitor asks for reduced motion.

## Light and dark

Light is the default for everyone, whatever the device setting. The switch in the header turns on dark mode and the
choice is remembered. Dark uses navy surfaces, never black.

## Words

- **Say each fact once per page.** If a scene already shows it, the text doesn't repeat it.
- **One waitlist prompt on screen at a time.** The header button is the prompt on every page. On the homepage and the
  waitlist page the form takes over, so the button is hidden while the homepage form is in view and always on the
  waitlist page. Don't add waitlist buttons to sections, plans or the footer.
- Keep detail closed until someone asks for it, like the feature table on the pricing page.

Plain sentences. Name the action on the button. Do not add customer numbers, reviews or claims we cannot prove. Prices
are marked as draft until they are final.

## Before you ship a page

Check it at 390px and 1440px in both themes: no sideways scrolling, text at 4.5:1 or better, every control reachable
by keyboard with a visible focus outline, and the error, empty and loading states.
