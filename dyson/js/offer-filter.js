const allCard = document.querySelectorAll(".card");
const summary = document.querySelector(".offer__summary");
const filter = document.querySelector(".offer__filter");
const filterItems = document.querySelectorAll(".offer__filter-item");

export const initialFilter = () => {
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

    if (item.dataset.sort === "cheap") {
      allCard.forEach((card, index) => {
        console.log(index);
      });
    } else if (item.dataset.sort === "expensive") {
    } else if (item.dataset.sort === "popular") {
    } else if (item.dataset.sort === "new") {
    } else if (item.dataset.sort === "rating") {
    }
  });
};
