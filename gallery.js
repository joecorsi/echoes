const gallery = document.querySelector('ul');
for (const drawing of drawings) {
  const cell = document.createElement('li');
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
