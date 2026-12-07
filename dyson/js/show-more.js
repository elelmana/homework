const buttonMore = document.querySelector(".offer__button-more");
const hintList = document.querySelector(".offer__hint-list");
const hintItem = document.querySelectorAll(".offer__hint-item-more");

buttonMore.addEventListener("click", ({ target }) => {
  if (buttonMore.textContent.trim() === "Показать еще") {
    buttonMore.textContent = "Скрыть";
    hintItem.forEach((hint) => {
      hint.classList.add("item--visible");
    });
  } else {
    buttonMore.textContent = "Показать еще";
    hintItem.forEach((hint) => {
      hint.classList.remove("item--visible");
    });
  }
});
