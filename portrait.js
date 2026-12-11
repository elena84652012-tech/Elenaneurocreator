const portrait = document.querySelector('#hero-portrait');

function useLocalPortrait() {
  if (portrait.getAttribute('src') !== portrait.dataset.fallbackSrc) {
    portrait.src = portrait.dataset.fallbackSrc;
  }
}

portrait.addEventListener('error', useLocalPortrait, { once: true });

if (portrait.complete && portrait.naturalWidth === 0) {
  useLocalPortrait();
}
