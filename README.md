# Echoes

A static gallery of US Letter drawings. Ink, Graphite, and Color each start with 24 temporary placeholders. Each page load shuffles the selected set.

## Replace the placeholders

Copy public-ready images to `scans/`. In `drawings.js`, replace the placeholder list for the relevant medium with records like the example below. Give each drawing a unique, stable ID and descriptive alt text. Keep the other sets as they are until their scans are ready.

```js
ink: [
  { id: "ink-01", src: "./scans/reeds.jpg", alt: "Seven black reed stems bending across the sheet." }
],
```

## Live preview in Chrome

From the repository folder on your computer, run the following with Node.js 22.12+ and npm installed:

```sh
npx --yes vite@7 --host 127.0.0.1
```

Open the Local address printed by Vite in Chrome. Leave the terminal running while you edit this checkout. CSS updates in place and other source changes refresh the page. Press Ctrl+C to stop. GitHub Pages serves the committed static files separately.
