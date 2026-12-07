// Step 1: Select elements, initialize count, and log countEl
const countEl = document.querySelector("#order-count");
const addBtn = document.querySelector("#add-btn");
const serveBtn = document.querySelector("#serve-btn");
const closeBtn = document.querySelector("#close-btn");
const board = document.querySelector("#board");

let count = 0;

console.log(countEl);

// Step 2 & Step 4: New order (count up + red at 5 or more)
addBtn.addEventListener("click", function () {
  count = count + 1;
  countEl.textContent = count;

  if (count >= 5) {
    countEl.style.color = "crimson";
  } else {
    countEl.style.color = "black";
  }
});

// Step 3 & Step 4: Serve order (count down above 0 + red at 5 or more)
serveBtn.addEventListener("click", function () {
  if (count > 0) {
    count = count - 1;
  }
  countEl.textContent = count;

  if (count >= 5) {
    countEl.style.color = "crimson";
  } else {
    countEl.style.color = "black";
  }
});

// Step 5: Close / reopen kitchen
closeBtn.addEventListener("click", function () {
  board.classList.toggle("closed");
});

// Step 6: Today's special from TheMealDB
const specialBtn = document.querySelector("#special-btn");
const specialName = document.querySelector("#special-name");
const specialImg = document.querySelector("#special-img");

specialBtn.addEventListener("click", async function () {
  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/random.php"
  );
  const data = await response.json();
  const meal = data.meals[0];

  specialName.textContent = meal.strMeal;
  specialImg.src = meal.strMealThumb;
});