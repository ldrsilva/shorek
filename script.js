const copyBtn = document.getElementById('copy-btn');
const caValue = document.getElementById('ca-value');

if (copyBtn && caValue) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(caValue.textContent.trim());
      const original = copyBtn.textContent;
      copyBtn.textContent = 'copiado!';
      setTimeout(() => { copyBtn.textContent = original; }, 1500);
    } catch (err) {
      copyBtn.textContent = 'erro';
    }
  });
}

// scroll reveal animations
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach((el) => revealObserver.observe(el));

// floating buy button appears after scrolling past the hero
const fabBuy = document.getElementById('fab-buy');
const hero = document.getElementById('top');

if (fabBuy && hero) {
  const fabObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      fabBuy.classList.toggle('is-visible', !entry.isIntersecting);
    });
  }, { threshold: 0 });

  fabObserver.observe(hero);
}
