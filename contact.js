document.getElementById('contactForm')?.addEventListener('submit', function(event) {
  event.preventDefault();
  
  const form = document.getElementById('contactForm');
  const response = document.getElementById('response');
  if (!form || !response) return; // Prevent errors if elements are missing

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const message = document.getElementById('message').value;

  if (name && email && message) {
    response.textContent = `Thank you, ${name}! Your message has been sent successfully${phone ? ' and we’ll contact you at ' + phone : ''}.`;
    response.style.color = '#1a252f';
    response.classList.add('show');
    form.reset();
  } else {
    response.textContent = 'Please fill out all required fields.';
    response.style.color = '#e74c3c';
    response.classList.add('show');
  }
});





document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });
    
    if (!isActive) {
      faqItem.classList.add('active');
    }
  });
});