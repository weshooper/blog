const theme = document.getElementById('theme');

if (localStorage.getItem('theme') === 'dark') {
  theme.checked = true;
}

theme.addEventListener('change', () => {
  localStorage.setItem('theme', theme.checked ? 'dark' : 'light');
});
