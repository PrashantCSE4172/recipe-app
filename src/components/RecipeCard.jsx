const RecipeCard = ({ recipe }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img 
        src={recipe.strMealThumb} 
        alt={recipe.strMeal}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2">{recipe.strMeal}</h3>
        <div className="flex items-center mb-2">
          <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
            {recipe.strCategory}
          </span>
          <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded ml-2">
            {recipe.strArea} cuisine
          </span>
        </div>
        <p className="text-gray-700 text-sm mb-4 line-clamp-3">
          {recipe.strInstructions?.substring(0, 100)}...
        </p>
        <a
          href={recipe.strYoutube || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-500 hover:text-orange-600 font-medium text-sm inline-flex items-center"
        >
          View Recipe 
          <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default RecipeCard;