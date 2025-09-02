// BestSellers

const swiper = new Swiper(".bestsellers-swiper", {
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  speed: 700,
  slidesPerView: "auto",
  spaceBetween: 0, 
});

const swiper1 = new Swiper(".home_swiper", {
  loop: true,
  autoplay: {
    delay: 1500,
    disableOnInteraction: false,
  },
  speed: 800,
  slidesPerView:2.3,
  spaceBetween:20,
});

