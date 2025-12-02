const ratingBtns = document.querySelectorAll(".rating-btn");
const submitBtn = document.getElementById("submit-btn");
const ratingState = document.getElementById("rating-state");
const thankyouState = document.getElementById("thankyou-state");
const selectedRating = document.getElementById("selected-rating");

let rating = 0;

ratingBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    ratingBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    rating = btn.textContent;
  });
});

submitBtn.addEventListener("click", () => {
  if (rating === 0) {
    alert("Please select a rating first!");
    return;
  }

  selectedRating.textContent = rating;
  ratingState.classList.add("hidden");
  thankyouState.classList.remove("hidden");
});
