// theme toggling and persistent settings
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('dark-toggle');
  // Restore previously chosen theme
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'dark') {
    document.body.classList.add('dark');
  }
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const newTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
    });
  }
});