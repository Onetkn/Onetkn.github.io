const root = document.documentElement;
const theme = document.querySelector('#theme');
theme.hidden = false;
theme.addEventListener('click', () => {
  const mode = getComputedStyle(root).colorScheme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = mode;
  try { localStorage.setItem('color-scheme', mode); } catch (e) {}
});

const language = document.querySelector('#language');
const target = language.getAttribute('href');
const syncLanguageLink = () => {
  language.href = target + location.hash;
};
syncLanguageLink();
window.addEventListener('hashchange', syncLanguageLink);

for (const button of document.querySelectorAll('.bib button')) {
  const code = button.parentElement.querySelector('code');
  const label = button.textContent;
  let timeout;
  button.hidden = false;
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = button.dataset.copied;
    } catch (e) {
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      button.textContent = button.dataset.select;
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => { button.textContent = label; }, 2200);
  });
}

const masthead = document.querySelector('header');
const anchors = [...masthead.querySelectorAll('nav a')].map(link => ({
  link, section: document.getElementById(link.hash.slice(1))
})).filter(item => item.section);
function updateNavigation() {
  masthead.classList.toggle('scrolled', window.scrollY > 8);
  if (!anchors.length) return;
  const edge = masthead.offsetHeight + 64;
  let active;
  for (const entry of anchors) {
    if (entry.section.getBoundingClientRect().top <= edge) active = entry;
  }
  if (window.scrollY + innerHeight >= root.scrollHeight - 2) active = anchors.at(-1);
  for (const entry of anchors) {
    if (entry === active) entry.link.setAttribute('aria-current','location');
    else entry.link.removeAttribute('aria-current');
  }
}
updateNavigation();
window.addEventListener('scroll', updateNavigation, {passive:true});
window.addEventListener('resize', updateNavigation);

// Wait for the demo player to take its space before measuring the first screen.
document.addEventListener('DOMContentLoaded', () => {
  if (!('IntersectionObserver' in window) ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const incoming = new IntersectionObserver((entries, observer) => {
    let order = 0;
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      // Skip content already high on screen after a jump or history restoration.
      if (boundingClientRect.top < innerHeight * .3) continue;
      target.style.setProperty('--stagger', Math.min(order++, 2) * 55 + 'ms');
      target.classList.add('arrive');
    }
  });

  // Keep the anchors, sticky navigation and interactive player stationary.
  const items = document.querySelectorAll(
    '.block > h2, .school, .entry, .record, .essay > :not(.back)'
  );
  for (const item of items) {
    if (item.getBoundingClientRect().top >= innerHeight) incoming.observe(item);
  }
}, { once:true });
