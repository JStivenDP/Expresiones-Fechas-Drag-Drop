document.addEventListener('DOMContentLoaded', () => {
  const links = Array.from(document.querySelectorAll('.menu-link'));

  try {
    const saved = sessionStorage.getItem('lastExercise');
    if (saved) {
      const match = links.find(a => a.getAttribute('href') === saved);
      if (match) match.classList.add('active');
    }
  } catch (err) {
  }

  links.forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      try {
        sessionStorage.setItem('lastExercise', href);
      } catch (err) {}
    });
  });
});
