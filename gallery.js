const requestedSet = new URLSearchParams(location.search).get('set');
const set = Object.hasOwn(drawingSets, requestedSet) ? requestedSet : 'ink';
const activeLink = document.querySelector('nav a[href="?set=' + set + '"]');
activeLink.setAttribute('aria-current', 'page');

const drawings = [...drawingSets[set]];
for (let i = drawings.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [drawings[i], drawings[j]] = [drawings[j], drawings[i]];
}

const order = () => JSON.stringify(drawings.map(drawing => drawing.id));
try {
  const key = 'echoes.order.' + set;
  if (drawings.length > 1 && sessionStorage.getItem(key) === order()) {
    [drawings[0], drawings[1]] = [drawings[1], drawings[0]];
  }
  sessionStorage.setItem(key, order());
} catch {
  // The shuffled gallery also works when browser storage is unavailable.
}

const gallery = document.querySelector('ul');
gallery.setAttribute('aria-label', activeLink.textContent + ' drawings');
for (const drawing of drawings) {
  const cell = document.createElement('li');
  cell.id = drawing.id;
  if (drawing.placeholder) {
    cell.className = 'placeholder';
    const caption = document.createElement('span');
    caption.textContent = drawing.label;
    cell.append(caption);
  } else {
    const image = document.createElement('img');
    image.alt = drawing.alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = drawing.src;
    cell.append(image);
  }
  gallery.append(cell);
}
