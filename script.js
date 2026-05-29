const themeToggle = document.getElementById('themeToggle');
const hero = document.querySelector('.hero');

function setTheme(isDark) {
  document.body.classList.toggle('light-mode', !isDark);
  themeToggle.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('preferredTheme', isDark ? 'dark' : 'light');
}

function initTheme() {
  const storedTheme = localStorage.getItem('preferredTheme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const useDark = storedTheme ? storedTheme === 'dark' : prefersDark;
  setTheme(useDark);
}

themeToggle.addEventListener('click', () => {
  const isCurrentlyDark = !document.body.classList.contains('light-mode');
  setTheme(!isCurrentlyDark);
});

if (hero) {
  hero.addEventListener('mousemove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 35;
    const rotateX = ((y / rect.height) - 0.5) * -18;
    hero.style.setProperty('--cube-tilt-x', `${rotateX}deg`);
    hero.style.setProperty('--cube-tilt-y', `${rotateY}deg`);
    hero.style.setProperty('--cube-speed', '7s');
  });

  hero.addEventListener('mouseleave', () => {
    hero.style.setProperty('--cube-tilt-x', '18deg');
    hero.style.setProperty('--cube-tilt-y', '28deg');
    hero.style.setProperty('--cube-speed', '14s');
  });
}

// The form is configured to submit via FormSubmit.co, which forwards messages to saiemhaider125@gmail.com.
