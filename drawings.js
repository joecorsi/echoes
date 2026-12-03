function placeholders(set, prefix, count) {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, '0');
    return { id: set + '-' + number, placeholder: true, label: prefix + number };
  });
}

const drawingSets = {
  ink: placeholders('ink', 'Placeholder ', 24),
  graphite: placeholders('graphite', 'Graphite placeholder ', 24),
  color: placeholders('color', 'Color placeholder ', 24)
};
