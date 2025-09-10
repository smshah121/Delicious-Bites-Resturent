document.querySelectorAll('.carousel-prev, .carousel-next').forEach(button => {
  button.addEventListener('click', () => {
    const carousel = document.querySelector('.carousel-container');
    const profiles = document.querySelectorAll('.chef-profile');
    const currentIndex = Array.from(profiles).findIndex(profile => profile.classList.contains('active'));
    let newIndex;

    if (button.classList.contains('carousel-next')) {
      newIndex = (currentIndex + 1) % profiles.length;
    } else {
      newIndex = (currentIndex - 1 + profiles.length) % profiles.length;
    }

    profiles[currentIndex].classList.remove('active');
    profiles[newIndex].classList.add('active');
    carousel.style.transform = `translateX(-${newIndex * 100}%)`;

    // Update button states
    document.querySelector('.carousel-prev').disabled = newIndex === 0;
    document.querySelector('.carousel-next').disabled = newIndex === profiles.length - 1;
  });
});

// Initialize the carousel
document.addEventListener('DOMContentLoaded', () => {
  const profiles = document.querySelectorAll('.chef-profile');
  if (profiles.length > 0) {
    profiles[0].classList.add('active');
    document.querySelector('.carousel-prev').disabled = true;
    document.querySelector('.carousel-next').disabled = profiles.length === 1;
  }
});