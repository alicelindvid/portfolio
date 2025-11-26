// 🎨 Bakgrundsfärg: "Choose color of the day"
const colorButtons = document.querySelectorAll('.color');

colorButtons.forEach(button => {
  button.addEventListener('click', () => {
    const color = button.getAttribute('data-color');
    document.body.style.backgroundColor = color;
  });
});

// 🔗 Smooth scroll till sektioner
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// 🧠 Filtreringssystem för projektkategorier
const filterButtons = document.querySelectorAll('.work-filters button');
const workCategories = document.querySelectorAll('.work-category');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Uppdatera aktiv knapp
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');

    workCategories.forEach(category => {
      if (filter === 'all' || category.classList.contains(filter)) {
        category.classList.remove('hidden');
      } else {
        category.classList.add('hidden');
      }
    });
  });
});
