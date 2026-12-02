document.addEventListener('DOMContentLoaded', () => {

  const filterButtons = document.querySelectorAll('.tab-btn');
  const flavourCards = document.querySelectorAll('.flavour-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selectedCategory = button.getAttribute('data-filter');

      flavourCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (selectedCategory === 'all' || selectedCategory === cardCategory) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });

    });
  });

});
