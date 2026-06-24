import { useState } from "react";
import "./App.css";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const searchRecipes = async () => {
    if (!ingredient.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );

      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error(error);
      setRecipes([]);
    }

    setLoading(false);
  };

  const getRecipeDetails = async (id) => {
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );

      const data = await response.json();

      if (data.meals) {
        setSelectedRecipe(data.meals[0]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1>🍲 Recipe Finder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter ingredient..."
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
        />

        <button onClick={searchRecipes}>
          Search
        </button>
      </div>

      {loading && <h2>Loading...</h2>}

      {!loading && searched && recipes.length === 0 && (
        <h2 className="no-results">
          No recipes found!
        </h2>
      )}

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <div className="card" key={recipe.idMeal}>
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
            />

            <h3>{recipe.strMeal}</h3>

            <button
              onClick={() =>
                getRecipeDetails(recipe.idMeal)
              }
            >
              Recipe Details
            </button>
          </div>
        ))}
      </div>

      {selectedRecipe && (
        <div className="modal-overlay">
          <div className="recipe-modal">

            <button
              className="close-btn"
              onClick={() =>
                setSelectedRecipe(null)
              }
            >
              ✕
            </button>

            <div className="modal-header">
              <img
                src={selectedRecipe.strMealThumb}
                alt={selectedRecipe.strMeal}
                className="recipe-image"
              />

              <div className="recipe-summary">
                <h2>{selectedRecipe.strMeal}</h2>

                <div className="tags">
                  <span>
                    {selectedRecipe.strCategory}
                  </span>

                  <span>
                    {selectedRecipe.strArea}
                  </span>
                </div>

                <h3>Ingredients</h3>

                <ul className="ingredient-list">
                  {[...Array(20)].map((_, index) => {
                    const ingredient =
                      selectedRecipe[
                        `strIngredient${index + 1}`
                      ];

                    const measure =
                      selectedRecipe[
                        `strMeasure${index + 1}`
                      ];

                    return ingredient &&
                      ingredient.trim() ? (
                      <li key={index}>
                        {measure} {ingredient}
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            </div>

            <div className="instructions-section">
              <h3>Instructions</h3>

              <p>
                {selectedRecipe.strInstructions}
              </p>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;