// Keep the first Lottie playback visible when entering on a deep link.
export function observeAfterOpening(observer: IntersectionObserver, node: Element) {
  const start = () => observer.observe(node);
  if (document.documentElement.classList.contains('opening-active')) {
    document.addEventListener('knoxpo:ready', start, { once: true });
  } else {
    start();
  }
  return () => {
    document.removeEventListener('knoxpo:ready', start);
    observer.disconnect();
  };
}
