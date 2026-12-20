// Fades an element in once it scrolls into view.
export function reveal(node, delay = 0) {
  node.classList.add('reveal');
  if (delay) node.style.setProperty('--d', `${delay}ms`);

  if (!('IntersectionObserver' in window)) {
    node.classList.add('in');
    return;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('in');
        observer.disconnect();
      }
    },
    { threshold: 0.15 }
  );
  observer.observe(node);

  return { destroy: () => observer.disconnect() };
}
