new Swiper(".delivery-swiper", {
  slidesPerView: 2,
  spaceBetween: 10,
  navigation: {
    nextEl: ".delivery-swiper .delivery-next",
    prevEl: ".delivery-swiper .delivery-prev",
  },
  breakpoints: {
    768: {
      slidesPerView: 4,
    },
    1200: {
      slidesPerView: 7,
    },
  },
});
// Vitamins Slider
new Swiper(".vitamins-swiper", {
  slidesPerView: 2,
  spaceBetween: 0,

  navigation: {
    nextEl: ".vitamins-swiper .swiper-button-next",
    prevEl: ".vitamins-swiper .swiper-button-prev",
  },

  breakpoints: {
    768: {
      slidesPerView: 3,
    },
    1200: {
      slidesPerView: 7,
    },
  },
});
