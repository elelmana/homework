import { initialFilter } from "./offer-filter";

export const offerSlider = () => {
  const pageHumber = document.querySelector(".offer__page--counter")
  new Swiper(".offer__slider", {
    slidesPerView: "auto", //чтобы первый слайд всегда было видно
    centeredSlides: true, // на всякий случай центрировать слайд
    mousewheel: {
      //чтобы можно было на трекпаде листать либо shift + колесико мыши
      forceToAxis: true,
    },
    navigation: {
      prevEl: ".offer__page-button--prev",
      nextEl: ".offer__page-button--next",
    },
    on: {
      slideChange: function () {
        pageHumber.textContent = this.activeIndex + 1;
      },
    },
  });
};


