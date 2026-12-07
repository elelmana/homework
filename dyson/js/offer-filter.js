const allCard = document.querySelectorAll(".card");
const summary = document.querySelector(".offer__summary");
const filter = document.querySelector(".offer__filter");
const filterItems = document.querySelectorAll(".offer__filter-item");

export const offerFilter = (swiper) => {
  filter.addEventListener("click", ({ target }) => {
    const item = target.closest(".offer__filter-item");

    if (!item) return;

    filterItems.forEach((item) => {
      const check = item.querySelector(".filter-item-check");
      check.classList.remove("check--active");
    });

    const check = item.querySelector(".filter-item-check");
    check.classList.add("check--active");

    const button = item.querySelector(".offer__filter-buttton");
    summary.firstChild.textContent = button.textContent.trim();
    const groups = document.querySelectorAll('[role="group"]');
    const cardsContainers = [...groups].map((group) =>
      group.querySelector(".offer__card"),
    );

    if (item.dataset.sort === "cheap") {
      const cardsArray = [...allCard];
      const compareFn = (a, b) => {
        const priceA = Number(
          a.querySelector(".card__price-now").textContent.replace(/\D/g, ""),
        );
        const priceB = Number(
          b.querySelector(".card__price-now").textContent.replace(/\D/g, ""),
        );
        return priceA - priceB;
      };
      cardsArray.sort(compareFn);
      swiper.slideTo(0);
      cardsContainers[0].append(...cardsArray.slice(0, 6));
      cardsContainers[1].append(...cardsArray.slice(6, 12));
      cardsContainers[2].append(...cardsArray.slice(12, 18));
    } else if (item.dataset.sort === "expensive") {
      const cardsArray = [...allCard];
      const compareFn = (a, b) => {
        const priceA = Number(
          a.querySelector(".card__price-now").textContent.replace(/\D/g, ""),
        );
        const priceB = Number(
          b.querySelector(".card__price-now").textContent.replace(/\D/g, ""),
        );
        return priceB - priceA;
      };
      cardsArray.sort(compareFn);
      swiper.slideTo(0);
      cardsContainers[0].append(...cardsArray.slice(0, 6));
      cardsContainers[1].append(...cardsArray.slice(6, 12));
      cardsContainers[2].append(...cardsArray.slice(12, 18));
    } else if (item.dataset.sort === "popular") {
      const cardsArray = [...allCard];
      swiper.slideTo(0);
      cardsContainers[0].append(...cardsArray.slice(0, 6));
      cardsContainers[1].append(...cardsArray.slice(6, 12));
      cardsContainers[2].append(...cardsArray.slice(12, 18));
    } else if (item.dataset.sort === "new") {
      swiper.slideTo(1);
      const cardsArray = [...allCard];
      cardsContainers[0].append(...cardsArray.slice(0, 6));
      cardsContainers[1].append(...cardsArray.slice(6, 12));
      cardsContainers[2].append(...cardsArray.slice(12, 18));
    } else if (item.dataset.sort === "rating") {
      swiper.slideTo(2);
      const cardsArray = [...allCard];
      cardsContainers[0].append(...cardsArray.slice(0, 6));
      cardsContainers[1].append(...cardsArray.slice(6, 12));
      cardsContainers[2].append(...cardsArray.slice(12, 18));
    }
  });
};
