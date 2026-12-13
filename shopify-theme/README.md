# Floating Store · Shopify theme

The DESRT CLUB floating orbit store, packaged as a Shopify theme any clothing brand can install. Products, variants, prices, inventory, the bag and checkout all come from Shopify. Colours, logo, accent colours, carousel photos and copy are theme settings, so a new brand needs no code.

## Install (5 minutes)

1. Zip this folder (or use the zip you were given).
2. Shopify admin → **Online Store → Themes → Add theme → Upload zip file**.
3. Click **Customize** on the new theme.
4. On the home page, open the **Floating store** section and fill it in (below).
5. **Theme settings → Colours** for the field, sphere, grain, text and button colours.
6. Publish.

## Section settings (home page → Floating store)

| Setting | What it does |
|---|---|
| Collection to show | Which products float in the orbit. Empty shows every product (up to 120). |
| Knock out white backgrounds | On by default. Product photos shot on pure white are turned into transparent cutouts in the browser, so the floating look works with ordinary mockups. Turn off if your photos are already transparent PNG or WebP. |
| Header logo | Transparent PNG. Shown top left. |
| Centre logo object | Transparent, roughly square. The object floating in the middle of the wheel. Falls back to the header logo. |
| Grain speed | Milliseconds between grain frames. 115 is the DESRT setting; higher is calmer. |
| Social | Instagram handle and links. The carousel only appears when you add Carousel photo blocks. |
| Copy | Ship note, sold out note, bag note, Join the list, Contact, Returns and FAQ text. |

### Blocks

- **Accent colour.** Give it a label (BYU), the product tag or product type that triggers it (BYU), a field colour and a glow colour. Hovering (or on phones, holding a finger on) any product with that tag freezes the wheel and fades the whole field to those colours. Each accent also becomes a filter chip on the grid page.
- **Carousel photo.** One photo plus the link to its Instagram post. 4:5 photos look best. Add as many as you like; the carousel loops.
- **Menu link.** Extra entries for the frosted dropdown menu.

### Product data conventions

- **Sizes** come from an option called *Size* (or *Amount* for gift cards). Sold out sizes are disabled in the picker.
- **Colour name** comes from an option called *Color*, or a tag `color:Washed Blue`.
- **Swatch** is guessed from the colour name. Override with a tag `swatch:#5b6f8c`.
- **Filter chips** are the accent blocks followed by every distinct product type in the collection (Hoodies, Sweatpants, …). Set product types in Shopify.
- **Photos.** First image is the front, second the back; the product page shows arrows, thumbnails and swipe when there is more than one. Up to 6 are used.

## What is in the box

```
layout/theme.liquid              shell: fonts, tokens from theme settings, field, grain canvas
sections/floating-store.liquid   the whole store: markup, settings schema, product JSON for the script
sections/fs-content.liquid       page, blog, article, search, 404, password and customer pages, styled to match
assets/floating-store.css        all styles; tokens at the top
assets/floating-store.js         orbit, zoom, hover, grid, product page, Shopify cart, popups, carousel
templates/*.json                 every template routes to one of the two sections
config/settings_schema.json      theme settings (colours, grain, favicon)
locales/en.default.json
```

## Tuning knobs (assets/floating-store.js)

- Spin speed `.0016`, zoom range `.55` to `1.9`, depth `2.2/(2.2-z*1.1)`, blur `(.12-z)*7.5` capped at 9 px.
- Orbit radius: desktop `W*.47` × `H*.46`, phone `W*.5` × `H*.45`. Item size is in the CSS (`.it`, and the 600px media query for phones).
- Touch: a finger on a piece shows its accent at once and keeps it through the drag; a quick tap (under 450 ms) opens it.

## Notes

- Hash links work for sharing: `yourstore.com/#washed-red-utah-hoodie` opens that product. Normal `/products/handle` URLs also open the product inside the orbit.
- Join the list uses Shopify's customer form (tags the customer `newsletter`); Contact uses Shopify's contact form. Both reopen their popup after submitting.
- Grain is a canvas at device pixel ratio, hard light blend, 8 pre-rendered tiles swapped about 9 times a second with a 62% crossfade. Reduced motion turns it static and stops the spin.
- The Shopify CDN sends CORS headers, which is what lets the white knockout run in the browser.

Built by WebBuild Media from the DESRT CLUB site (github.com/webbuildmedia/desrtclub).
