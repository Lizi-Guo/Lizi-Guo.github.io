// Load the matching page revision, then keep the canonical URL for sharing.
if (location.search === '?v=3' && /^https?:$/.test(location.protocol)) {
  history.replaceState(history.state, '', location.pathname + location.hash);
}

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
