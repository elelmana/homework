const buttonMore = document.querySelector(".reviews__button-more");
const rewiews = document.querySelectorAll(".reviews__person");
const container = document.querySelector(".reviews__container");

export const initialButtonMore = () => {
  buttonMore.addEventListener("click", ({ target }) => {
    if (buttonMore.textContent.trim() === "Показать еще") {
      buttonMore.firstChild.textContent = "Скрыть";
      rewiews.forEach((rewiew) => {
        if (rewiew.classList.contains("reviews__person--invisible")) {
          rewiew.classList.remove("reviews__person--invisible");
          rewiew.classList.add("reviews__person--visible");
        }
      });
    } else {
      buttonMore.firstChild.textContent = "Показать еще";
      rewiews.forEach((rewiew) => {
        if (rewiew.classList.contains("reviews__person--visible")) {
          rewiew.classList.remove("reviews__person--visible");
          rewiew.classList.add("reviews__person--invisible");
        }
      });
    }
  });

  container.addEventListener("click", ({ target }) => {
    const button = target.closest(".reviews__person-feedback-link");
    if (!button) return;
    const review = button.closest(".reviews__person");
    const photos = review.querySelectorAll(".feedback-img-more");

    if (button.textContent.trim() === "Смотреть все фото") {
      button.textContent = "Скрыть фото";

      photos.forEach((photo) => {
        photo.classList.remove("feedback-img--invisible");
        photo.classList.add("feedback-img--visible");
      });
    } else {
      button.textContent = "Смотреть все фото";

      photos.forEach((photo) => {
        photo.classList.remove("feedback-img--visible");
        photo.classList.add("feedback-img--invisible");
      });
    }
  });
  // buttonSeePhotos.forEach((button) => {
  //   button.addEventListener("click", ({ target }) => {
  //     if (button.textContent.trim() === "Смотреть все фото") {
  //       button.textContent = "Скрыть фото";
  //       allPhotos.forEach((photo) => {
  //         if (photo.classList.contains("feedback-img--invisible")) {
  //           photo.classList.remove("feedback-img--invisible");
  //           photo.classList.add("feedback-img--visible");
  //         }
  //       });
  //     } else {
  //       button.textContent = "Смотреть все фото";
  //       allPhotos.forEach((photo) => {
  //         if (photo.classList.contains("feedback-img--visible")) {
  //           photo.classList.remove("feedback-img--visible");
  //           photo.classList.add("feedback-img--invisible");
  //         }
  //       });
  //     }
  //   });
  // });
};
