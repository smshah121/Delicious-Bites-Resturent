document.getElementById('reservationForm')?.addEventListener('submit', function(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;
  const requests = document.getElementById('requests').value;
  const response = document.getElementById('reservation-response');

  // Basic email validation
  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  // Check if date is in the future
  const today = new Date();
  const selectedDate = new Date(date);
  const isFutureDate = selectedDate >= today.setHours(0, 0, 0, 0);

  if (name && email && phone && date && time && guests) {
    if (!emailRegex.test(email)) {
      response.textContent = 'Please enter a valid email address.';
      response.style.color = '#e74c3c';
      response.classList.add('show');
    } else if (!isFutureDate) {
      response.textContent = 'Please select a date in the future.';
      response.style.color = '#e74c3c';
      response.classList.add('show');
    } else if (guests < 1 || guests > 10) {
      response.textContent = 'Number of guests must be between 1 and 10.';
      response.style.color = '#e74c3c';
      response.classList.add('show');
    } else {
      response.textContent = `Thank you, ${name}! Your reservation for ${guests} guest(s) on ${date} at ${time} has been submitted.${requests ? ' We have noted your special requests.' : ''}`;
      response.style.color = '#1a252f';
      response.classList.add('show');
      document.getElementById('reservationForm').reset();
    }
  } else {
    response.textContent = 'Please fill out all required fields.';
    response.style.color = '#e74c3c';
    response.classList.add('show');
  }
});





