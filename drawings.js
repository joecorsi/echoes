// Replace temporary entries with { src: "./scans/filename.jpg", alt: "Description" }.
const drawings = Array.from({ length: 24 }, (_, i) => ({
  placeholder: true,
  label: 'Placeholder ' + String(i + 1).padStart(2, '0')
}));
