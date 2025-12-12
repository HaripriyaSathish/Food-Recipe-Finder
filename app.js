const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const recipeList = document.getElementById("recipeList");

async function searchMeals(query) {
  recipeList.innerHTML = "<p>Searching...</p>";

  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
  const res = await fetch(url);
  const data = await res.json();

  displayMeals(data.meals);
}

function displayMeals(meals) {
  recipeList.innerHTML = "";

  if (!meals) {
    recipeList.innerHTML = "<p>No results found.</p>";
    return;
  }

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${meal.strMealThumb}">
      <h3>${meal.strMeal}</h3>
      <p>${meal.strArea} | ${meal.strCategory}</p>
    `;

    card.addEventListener("click", () => showPopup(meal));
    recipeList.appendChild(card);
  });
}

/* Popup handling */
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const mealTitle = document.getElementById("mealTitle");
const mealImg = document.getElementById("mealImg");
const mealIngredients = document.getElementById("mealIngredients");
const mealInstructions = document.getElementById("mealInstructions");

closePopup.onclick = () => popup.classList.add("hidden");

function showPopup(meal) {
  mealTitle.innerText = meal.strMeal;
  mealImg.src = meal.strMealThumb;
  mealInstructions.innerText = meal.strInstructions;

  mealIngredients.innerHTML = "";
  for (let i = 1; i <= 20; i++) {
    let ing = meal[`strIngredient${i}`];
    let measure = meal[`strMeasure${i}`];
    if (ing) {
      let li = document.createElement("li");
      li.innerText = `${ing} - ${measure}`;
      mealIngredients.appendChild(li);
    }
  }

  popup.classList.remove("hidden");
}

searchBtn.addEventListener("click", () => {
  let query = searchInput.value.trim();
  if (query) searchMeals(query);
});

searchInput.addEventListener("keypress", e => {
  if (e.key === "Enter") searchMeals(searchInput.value.trim());
});
