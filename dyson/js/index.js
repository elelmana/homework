import BurgerMenu from "./burger.js";
import "./show-more.js";
import { offerSlider } from "./offer-slider.js";
import { initialCardCounters } from "./offer-card-counter.js";
import { offerFilter } from "./offer-filter.js";
// import "./reviews__show-more.js"
import { initialButtonMore } from "./reviews__show-more.js";
import { initialButtonMoreNews } from "./news__show-more.js";

try {
  new BurgerMenu({
    BURGER: "burger",
    BURGER_OPEN: "burger--open",
    HEADER_MENU: "header__menu",
    HEADER_MENU_OPEN: "header__menu--open",
    lABEL: {
      OPEN: "Открыть меню",
      CLOSE: "Закрыть меню",
    },
    PAGE_BODY: "page__body",
    PAGE_BODY_NO_SCROLL: "page__body--no-scroll",
    MENU_LINK: "menu__item-link",
    BREAKPOINT: 992,
    MAIN: "main",
  });
  const swiper = offerSlider();
  offerFilter(swiper)
  initialCardCounters();
  initialButtonMore();
  initialButtonMoreNews();
} catch (error) {
  console.error(error);
}
