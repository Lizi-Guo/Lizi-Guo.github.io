const root = document.documentElement;
const theme = document.querySelector('.theme');
function themeLabel() {
  theme.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
themeLabel();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  themeLabel();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

const menu = document.querySelector('.menu');
const setMenu = (open) => {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.querySelector('.bar').classList.toggle('open', open);
};
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.bar') || event.target.closest('nav a')) setMenu(false);
});
document.querySelectorAll('.copy').forEach(button => {
  button.addEventListener('click', async () => {
    const citation = button.parentNode.querySelector('pre');
    const label = button.querySelector('span');
    try {
      await navigator.clipboard.writeText(citation.textContent);
      label.textContent = 'Copied';
    } catch {
      const range = new Range();
      range.selectNodeContents(citation);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = 'Text selected';
    }
    setTimeout(() => { label.textContent = 'Copy'; }, 2200);
  });
});
