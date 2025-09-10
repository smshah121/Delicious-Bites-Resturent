function subscribeNewsletter() {
  const email = document.getElementById('newsletter-email').value;
  const response = document.getElementById('newsletter-response');

  if (email) {
    response.textContent = 'Thank you for subscribing! You’ll receive our latest updates soon.';
    response.style.color = '#1a252f';
    document.getElementById('newsletter-email').value = '';
  } else {
    response.textContent = 'Please enter a valid email address.';
    response.style.color = '#e74c3c';
  }
}

