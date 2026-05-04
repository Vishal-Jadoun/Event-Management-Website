// filter event cards by category
function filterCards(category, clickedBtn) {
  // update button styles
  var allBtns = document.querySelectorAll('.filter-btn');
  allBtns.forEach(function(b) {
    b.classList.remove('active-filter');
  });
  clickedBtn.classList.add('active-filter');

  // show/hide cards
  var cards = document.querySelectorAll('#events-container .event-card');
  cards.forEach(function(card) {
    if (category === 'all') {
      card.style.display = 'block';
    } else {
      var cardCat = card.getAttribute('data-category');
      if (cardCat === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    }
  });
}
