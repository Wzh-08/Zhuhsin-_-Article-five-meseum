// script.js（與先前相同，不需改動）
(function () {
  const cards = Array.from(document.querySelectorAll('.link-card'));

  const byShortcut = {};
  cards.forEach((el) => {
    const key = el.getAttribute('data-shortcut');
    if (key) byShortcut[key] = el;
  });

  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || e.isComposing;
    if (isTyping) return;

    const key = e.key;
    if (/^[1-6]$/.test(key)) {
      const card = byShortcut[key];
      if (card) {
        e.preventDefault();
        const url = card.getAttribute('href');
        window.open(url, '_blank', 'noopener');
        card.focus({ preventScroll: true });
      }
    }
  });

  cards.forEach((card) => {
    card.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        card.click();
      }
    });
  });
})();
