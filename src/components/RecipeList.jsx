import RecipeCard from './RecipeCard';

const RecipeList = ({ recipes, filters }) => {
  if (!filters.ingredients) {
    return (
      <div className="text-center py-12">
        <div className="text-orange-500 text-6xl mb-4">🍳</div>
        <h2 className="text-xl text-gray-600">
          Enter some ingredients to find delicious recipes!
        </h2>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-orange-500 text-6xl mb-4">🔍</div>
        <h2 className="text-xl text-gray-600">
          No recipes found with those filters. Try different ingredients or categories.
        </h2>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map(recipe => (
        <RecipeCard key={recipe.idMeal} recipe={recipe} />
      ))}
    </div>
  );
};

export default RecipeList;