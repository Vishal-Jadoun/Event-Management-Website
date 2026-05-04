// search past events
function searchEvents() {
  var query = document.getElementById('search-input').value.toLowerCase();
  var cards = document.querySelectorAll('.past-card');
  var found = 0;

  cards.forEach(function(card) {
    var name = card.getAttribute('data-name') || '';
    var text = card.innerText.toLowerCase();
    if (text.includes(query) || name.includes(query)) {
      card.style.display = 'block';
      found++;
    } else {
      card.style.display = 'none';
    }
  });

  var noResult = document.getElementById('no-results');
  if (found === 0) {
    noResult.style.display = 'block';
  } else {
    noResult.style.display = 'none';
  }
}
