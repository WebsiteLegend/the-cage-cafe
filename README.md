# The Cage Cafe — website

A one-page website for **The Cage Cafe**, a jail-themed vegetarian café in
F Block, Krishna Nagar, Delhi.

Live facts shown on the site come from the café's Google Maps listing and its
own website (`thecagecafe.com`), both read on 26 November 2026.

```
the-cage-cafe/
├─ index.html      the page (structure only — you rarely need to edit it)
├─ style.css       colours, fonts, spacing, animations
├─ script.js       ALL the content: text, prices, hours, links, photos
├─ assets/images/  the photographs used on the page
└─ README.md       this file
```

## Run it

Double-click `index.html`, or from this folder run:

```bash
python -m http.server 5173
# then open http://localhost:5173
```

## The one file you edit: `script.js`

Open `script.js`. Everything above the line that says `BEHAVIOUR` is content,
written in plain English. Change a value once and it updates everywhere on the
site — the phone number in the header, the hero, the contact block and the
footer all read from the same place.

### Business details (appear in many places)

At the top of `script.js`, inside `business:`:

| Field | What it controls |
| --- | --- |
| `name`, `shortName`, `hindiName` | The café's name |
| `address`, `addressLines`, `plusCode` | Address everywhere + the map |
| `phone`, `phoneTel` | Every call button and phone link |
| `whatsapp`, `whatsappMessage` | WhatsApp buttons (footer of the review widget, visit block) |
| `website`, `instagram`, `facebook`, `zomato`, `swiggy` | Outbound links |
| `googleMaps`, `googleReview`, `directions`, `mapEmbed` | Directions button, review button, embedded map |
| `rating`, `reviewCount` | The "4.1 · 4,799 reviews" lines |

### Sections — add, remove, reorder

Right below `business:` is `layout`. It is just a list:

```js
layout: ["hero", "ticker", "concept", "menu", "gallery", "reviews", "visit"],
```

- **Move** a section: move its name up or down in the list.
- **Remove** a section: delete its name from the list.
- **Restore** a section: add the name back.
- **Add a whole new section**: copy an existing `<section data-section="…">`
  block in `index.html`, give it a new `data-section` name, then add that name
  to `layout`. (This one needs a little HTML — everything else above does not.)

### Text

- `hero` — the big headline lines, the paragraph under them, the two buttons.
- `concept` — heading, subheading, paragraphs, and the four fact cards.
- `menu` — the dish list (name, description, price) and the three buttons.
- `gallery` — the four photos and their captions.
- `reviews` — the quote cards and the rating widget wording.
- `visit` — heading, hours, and the labels for each block.
- `nav` — the menu-bar links.
- `ticker` — the scrolling strip of short facts.

### Prices and menu items

In `menu.items`, each dish is one object:

```js
{ name: "Nachos Chaat", desc: "Crispy nachos loaded with chaat.", price: "₹220" }
```

Add or delete lines to add or remove dishes. Only add dishes and prices the
café has confirmed — the site currently lists the three dishes the café
publishes with prices on its own website, nothing invented.

### Photos

Put a new image into `assets/images/`, then point to it from `gallery.images`
(or `hero.image`):

```js
{
  src: "assets/images/your-photo.jpg",
  alt: "Short description of the photo, for screen readers",
  caption: "The room after dark",
  size: "wide"      // "wide", "tall", or leave it out
}
```

The current four images are **illustrative** placeholders that match the
jail-house look. Replace them with the café's own photographs when you have
permission to use them; captions in `gallery.note` say so on the page.

### Colours and fonts

Everything is at the top of `style.css` under `:root`:

```css
--ink: #0c0b09;      /* near-black backgrounds */
--bone: #ece6d9;     /* light background */
--amber: #e0a250;    /* accent colour */
--font-display: "Bebas Neue", …;
--font-body: "DM Sans", …;
```

Change `--amber` and the whole site re-skins in that accent.

## What is verified, and what still needs the owner

**Verified** (Google Maps listing + thecagecafe.com, 26 Nov 2026)

- Name, category (vegetarian restaurant / café), phone `+91 98181 80106`
- 4.1 rating from 4,799 Google reviews
- Hours: daily 11:30 AM – 11:15 PM
- Address: No F, 2/7, Block E, Krishna Nagar, Delhi 110051 (Google listing)
- Menu: Nachos Chaat ₹220, Paneer Tikka Masala ₹300, Malai Chaap ₹220
- Links: website, Instagram, Facebook, Zomato, Swiggy

**Needs the owner's confirmation**

- **Address mismatch** — Google lists *No F, 2/7, Block E, Krishna Nagar*;
  the café's own website says *F-2/8A Krishna Nagar*. The site shows the
  Google version. Update `address` / `addressLines` once the owner confirms.
- **Google review link** — built from the listing's Google place ID. Ask the
  owner for the "Share review form" link from the Google Business Profile and
  paste it into `googleReview` for the shortest route to the form.
- **WhatsApp** — uses the listed mobile number. If that number is not on
  WhatsApp, set `whatsapp: ""` and the buttons fall back to calling.
- **Hours** — Google shows 11:30 AM – 11:15 PM, while Zomato shows a 10:30 PM
  close. Confirm which is current.
- **Full menu** — only three prices are published by the café itself. A longer
  menu can be added to `menu.items` as soon as the owner supplies it.
- **Photos** — replace the illustrative images with the café's own.

## Notes on the review widget

Tapping a star always shows the **same two options**: post the review on Google,
or send the feedback to the café on WhatsApp. Nothing is stored or posted by this
website — `index.html` has no form backend, and no rating is hidden or diverted.
