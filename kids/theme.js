// The space identity opens in night mode; the reader can choose a light surface.
try {
  const savedTheme = localStorage.getItem('kids-website-theme');
  document.documentElement.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';
} catch {
  document.documentElement.dataset.theme = 'dark';
}
