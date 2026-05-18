# Caffe Italiano Coffee Catalog

A static coffee catalog app for Cloudflare Pages with English, Arabic, and Kurdish Sorani support.

## Languages

- English
- Arabic
- Kurdish Sorani

The language switcher is in the header. Arabic and Sorani automatically use right-to-left layout.

## IMPORTANT: Sarchia Baran Font File

This app requires the **Sarchia Baran** Kurdish font file to display Sorani text correctly.

### Download the font:
1. Visit https://www.kurdfonts.com/font-info/430
2. Download `Sarchia_Baran.ttf`
3. Place it in the same directory as `index.html`

### Alternative sources:
- https://www.behance.net/gallery/43624065/100-Kurdish-Fonts- (Sarchia collection)
- Search for "Sarchia Baran font download"

The CSS already references the font with:
```css
@font-face {
  font-family: 'Sarchia Baran';
  src: url('Sarchia_Baran.ttf') format('truetype');
}
```

## What It Does

- Shows product photos, names, categories, prices, and descriptions.
- **Product descriptions are now translated to Kurdish Sorani** when language is set to CKB.
- Lets customers click a product photo to open a larger preview.
- Shows a call button at the bottom of every product card.
- Includes an admin login for adding, editing, and deleting products.
- Lets admin update brand name, phone number, product photos, and descriptions.
- **All Kurdish Sorani text uses Sarchia Baran font** throughout the entire app.

## Kurdish Sorani Product Descriptions

The following default products have Sorani translations:
- Classica Napoletana
- Orzo Bio
- Cappuccino Dolce Gusto
- Gran Crema
- Espresso Bar
- Decaffeinato

## Admin Login

Default password:
```text
coffee123
```

Change `ADMIN_PASSWORD` near the top of `app.js` before publishing.

## Important Static-Site Note

This version is a static Cloudflare Pages app. Admin changes are saved in the browser with `localStorage`.

That is good for a simple starter catalog, but edits from one device will not automatically update for every visitor. For a real shared admin panel, connect it to Cloudflare D1, KV, R2, or another backend.

## Cloudflare Pages

Use this folder as a static site.

- Build command: leave empty
- Build output directory: `/`
- Framework preset: none/static
