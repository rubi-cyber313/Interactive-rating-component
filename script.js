const form = document.getElementById("rating-form");
    const ratingState = document.getElementById("rating-state");
    const thankYouState = document.getElementById("thank-you");
    const selectedRating = document.getElementById("selected-rating");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const checkedRating = form.querySelector('input[name="rating"]:checked');
      

      selectedRating.textContent = checkedRating.value;
      ratingState.hidden = true;
      thankYouState.hidden = false;
      thankYouState.focus();
    });