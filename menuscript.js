document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', function() {
    // Remove active class from all buttons and add to the clicked one
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    this.classList.add('active');
    
    // Get the filter value
    const filter = this.getAttribute('data-filter');
    
    // Select all menu cards
    const cards = document.querySelectorAll('.card');
    
    // Remove any existing no-results message
    document.querySelectorAll('.no-results').forEach(msg => msg.remove());
    
    // Show or hide cards based on filter
    let visibleCards = 0;
    cards.forEach(card => {
      const categories = card.getAttribute('data-category') || '';
      if (filter === 'all' || categories.split(' ').includes(filter)) {
        card.style.display = 'block';
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transition = 'opacity 0.3s ease';
        }, 10);
        visibleCards++;
      } else {
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });

    // Add no-results message if no cards are visible
    if (visibleCards === 0) {
      const noResults = document.createElement('p');
      noResults.className = 'no-results';
      noResults.textContent = 'No items match this filter.';
      noResults.style.textAlign = 'center';
      noResults.style.color = '#e74c3c';
      noResults.style.margin = '2rem 0';
      document.querySelector('.content').appendChild(noResults);
    }
  });
});