const searchBox = document.querySelector(".searchBox");
const searchButton = document.querySelector(".searchButton");
const recipeContainer = document.querySelector(".recipe-container");
const recipeDetailsContent = document.querySelector(".recipe-details-content");
const recipeCloseButton = document.querySelector(".recipe-close-button");
// function to get the recipes from the API
const fetchrecipes = async (query) => {
  recipeContainer.innerHTML = "<h2>Fetching Recipes...</h2>";
  try {
    const recipesUrl = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`,
    );

    const response = await recipesUrl.json();
    // recipeContainer.innerHTML = "";
    recipeContainer.innerHTML = "";

    response.meals.forEach((meal) => {
      // recipeContainer.innerHTML = "Fetching Recipes..."; // Clear previous results
      // console.log(meal);
      const recipeDiv = document.createElement("div");
      recipeDiv.classList.add("recipe");
      recipeDiv.innerHTML = `
    <img src="${meal.strMealThumb}">
    <h3>${meal.strMeal}</h3>
    <p><span>${meal.strArea}</span> Dish</p>
    <p>Belongs to <span>${meal.strCategory}</span> Category </p>
    `;
      const button = document.createElement("button");
      button.textContent = "View Recipe";
      recipeDiv.appendChild(button);

      button.addEventListener("click", () => {
        openRecipePopup(meal);
      });
      recipeContainer.appendChild(recipeDiv);
    });
  } catch (error) {
    recipeContainer.innerHTML = "<h2>Error fetching recipes</h2>";
  }
};
const fetchIngredients = (meal) => {
  // Function to fetch ingredients from the meal object
  console.log(meal);
  let ingredientList = "";
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    // console.log(i);
    if (ingredient) {
      // console.log(ingredient);
      const measure = meal[`strMeasure${i}`];
      console.log(`measure: ${measure}, ingredient: ${ingredient}`);
      ingredientList += `<li>${measure} ${ingredient}</li>`;
    } else {
      console.log("No more ingredients found");
      break; // Stop if no more ingredients
    }
  }
  return ingredientList;
};
openRecipePopup = (meal) => {
  recipeDetailsContent.innerHTML = `
    <h2 class="recipeName">${meal.strMeal}</h2>
    <h3>Ingredients :</h3>
    <ul class="ingredient-list">${fetchIngredients(meal)}</ul>

  <div class="recipeInstructions">
    <h3>Instructions :</h3>
    <p >${meal.strInstructions}</p>
  </div>
  `;
  recipeDetailsContent.parentElement.style.display = "block"; // Show the recipe details popup
};

recipeCloseButton.addEventListener("click", () => {
  recipeDetailsContent.parentElement.style.display = "none"; // Hide the recipe details popup
});
searchButton.addEventListener("click", (e) => {
  e.preventDefault();
  const searchInput = searchBox.value.trim();
  if (searchInput === "") {
    recipeContainer.innerHTML = "<h2>Please enter a search term</h2>";
    return;
  }
  // console.log("Button clicked");
  fetchrecipes(searchInput);
});
