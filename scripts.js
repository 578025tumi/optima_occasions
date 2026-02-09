document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for reaching out! Our team will contact you shortly.');
});

function openPaymentForm() {
  document.getElementById('paymentForm').style.display = 'block';
    }



function startCarousel(carouselId, interval = 7000) {
  const carousel = document.getElementById(carouselId);
  const images = carousel.getElementsByTagName('img');
  let index = 0;

  images[index].classList.add('active');

  setInterval(() => {
    images[index].classList.remove('active');
    index = (index + 1) % images.length;
    images[index].classList.add('active');
  }, interval);
}

startCarousel('carousel1');
startCarousel('carousel2');
startCarousel('carousel3');
