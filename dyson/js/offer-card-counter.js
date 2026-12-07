const cardCounters = document.querySelectorAll(".card__cart-counter");

export const initialCardCounters = () => {
  cardCounters.forEach((card) => {
    const buttonPlus = card.querySelector(".counter-button--plus");
    const buttonMinus = card.querySelector(".counter-button--minus");
    const counter = card.querySelector(".counter");

    let currentCounter = 1;

    buttonPlus.addEventListener("click", () => {
      if (currentCounter < 5) {
        currentCounter++;
        counter.textContent = currentCounter;
      }
    });

    buttonMinus.addEventListener("click", () => {
      if (currentCounter > 0) {
        currentCounter--;
        counter.textContent = currentCounter;
      }
    });
  });
};
