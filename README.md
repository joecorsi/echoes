# Echoes

Joey Corsi’s black-ink drawings on US Letter cardstock. Open index.html in a browser for a local preview. The gallery ships with 24 labeled, CSS-only placeholders and requires no build.

## Replace the placeholders

1. Copy web-sized scans intended for public display into `scans/`. Use lowercase filenames with hyphens.
2. Replace the contents of `drawings.js` with an ordered list like the example below, one entry per drawing. Write alt text describing each drawing.
3. Open the page and verify the order, framing and images. Each sheet fits inside a 17:22 cell without cropping. Relative paths work under the GitHub Pages project directory.

```js
const drawings = [
  { src: "./scans/reeds.jpg", alt: "Seven black reed stems bending across the sheet." }
];
```
