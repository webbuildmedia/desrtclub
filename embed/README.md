# Floating Store · one line embed for Shopify

Paste one script tag into any Shopify store and it becomes the DESRT CLUB floating orbit store: the grainy field, the sphere, the spinning product wheel with zoom and team colour hover, the round glass buttons, the plus menu, the grid with filter chips, the product page with front and back flip, the bag drawer and checkout, the popups and the Instagram carousel. Products, prices, sizes, stock and the cart all come from the store itself.

## Install

Shopify admin → Online Store → Themes → Customize → the three dots menu → **Edit code** → `layout/theme.liquid`. Paste this right before `</body>`:

```html
<script src="https://webbuildmedia.github.io/desrtclub/embed/floating-store.js"
  data-brand="DESRT CLUB"
  data-logo="https://cdn.shopify.com/s/files/.../logo.png"
  data-bg="#dcdcdc" data-sphere="#8a8a8a" data-ink="#141414" data-button="#1c1c1c"
  data-accents="BYU:#c5cfe8:#1c3fd8, Utah:#e6c9c6:#d12b2b"
  data-instagram="desrtclub"
  data-ig="https://cdn.shopify.com/.../shot1.jpg|https://www.instagram.com/p/AAA, https://cdn.shopify.com/.../shot2.jpg|https://www.instagram.com/p/BBB"
  data-note="Vegas-born · Utah-based"
  data-ship-note="Ships in 13 to 20 days. Tracking emailed when it leaves."></script>
```

Or add a **Custom Liquid** section on the home page and paste the same tag there (then it only takes over the home page, products and cart pages still work through the hash links).

Upload the logo and carousel photos under Content → Files in Shopify and use those URLs.

## What it picks up on its own

With no attributes at all, the tag reads the store's products, variants, prices, stock and photos from Shopify; finds the logo the current theme shows in its header (and uses it as the centre object); takes the brand name from the store; and finds Instagram, TikTok, X and LinkedIn links in the theme's footer. The attributes below only override or add to that.

## Attributes (all optional)

| Attribute | What it does |
|---|---|
| `data-brand` | Store name. Defaults to the page title. |
| `data-logo` | Transparent PNG for the header. Also used as the centre object unless `data-core-logo` is set. |
| `data-core-logo` | Transparent, roughly square image floating in the middle of the wheel. |
| `data-bg`, `data-sphere`, `data-ink`, `data-button` | Field (base background) colour, sphere colour, text colour, button colour. |
| `data-sphere-opacity` | Sphere strength, 0 to 1. Default .42. |
| `data-grain-tint` | Hex colour the film grain is built from. Default neutral grey, which reads as pure texture on any field. A warm tint (`#8a7a66`) or a cool one (`#6f7a8a`) colours the grain itself. |
| `data-grain-opacity` | Grain strength, 0 to 1. Default .55. |
| `data-mode` | `dark` flips the glass, buttons and text for a dark field colour. |
| `data-accents` | Comma list of `Label:field:glow[:tag]`. Products tagged with the label (or the optional tag) glow those colours on hover and get a filter chip. |
| `data-collection` | Collection handle to show. Default `all`. Up to 250 products. |
| `data-knockout` | `true` (default) turns photos on pure white into cutouts in the browser. Set `false` if your photos are already transparent. |
| `data-instagram` | Handle, no @. Turns on the carousel section. |
| `data-ig` | Comma list of `imageURL|postURL` for the carousel. |
| `data-tiktok`, `data-x`, `data-linkedin` | Extra social pills. |
| `data-social-label` | Caption next to the follow heading. Default "Worn by the club". |
| `data-note` | Small text bottom right of the wheel. |
| `data-ship-note`, `data-empty-bag` | Copy under the add button and in the empty bag. |
| `data-grain-speed` | Milliseconds between grain frames. Default 115. Higher is calmer. |
| `data-products` | URL of a products JSON in Shopify's `/products.json` shape. Use it outside Shopify or for demos. |
| `data-demo` | `true` keeps the bag in memory and disables checkout. For demos and static sites without a Shopify cart. |

Live demo: **webbuildmedia.github.io/desrtclub/demo/** is a plain default style store for a fictional brand (HALFLIGHT) with the one tag added; **/demo/before.html** is the same page without it.

### Popup text

Set before the script tag if you want custom FAQ or returns copy:

```html
<script>window.FloatingStore={popups:{
  faq:'<details><summary>Sizing</summary><p>Unisex, oversized. Size down for a closer fit.</p></details>',
  returns:'<p>Returns accepted within 30 days. Email us your order number first.</p>'
}}</script>
```

## Product conventions

- Sizes come from an option named **Size**. Sold out sizes are disabled.
- Colour name from an option named **Color** or a tag `color:Washed Blue`; swatch guessed from the name, or set with a tag `swatch:#5b6f8c`.
- Filter chips: your accents, then every product type in the collection. Set product types in Shopify.
- First image is the front, second the back. The product page gets arrows, thumbnails and swipe when there is more than one.

## Notes

- The script hides the existing theme's body content and mounts the store on top; the theme stays installed, nothing is deleted. Remove the tag and the old theme is back.
- It stays out of checkout, account, pages, blogs and policy pages.
- Join the list posts to Shopify's customer form (tag `newsletter`); Contact posts to the contact form.
- Works outside Shopify too: set `window.FloatingStore.products` to an array in the same shape the script builds (see `fromShopify` in the source) and point `moneyFormat` at your currency.

Source: this repo, `embed/floating-store.js`. The static DESRT CLUB site in the root uses the same styles and logic.
