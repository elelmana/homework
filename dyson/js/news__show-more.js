const buttonMore = document.querySelector(".news__button-more");
const cards = document.querySelectorAll(".news__card");

export const initialButtonMoreNews = () => {
  buttonMore.addEventListener("click", ({ target }) => {
    if (buttonMore.textContent.trim() === "Показать еще") {
      buttonMore.firstChild.textContent = "Скрыть";
      cards.forEach((card) => {
        if (card.classList.contains("news__card--invisible")) {
          card.classList.remove("news__card--invisible");
          card.classList.add("news__card--visible");
        }
      });
    } else {
      buttonMore.firstChild.textContent = "Показать еще";
      cards.forEach((card) => {
        if (card.classList.contains("news__card--visible")) {
          card.classList.remove("news__card--visible");
          card.classList.add("news__card--invisible");
        }
      });
    }
  });
};
