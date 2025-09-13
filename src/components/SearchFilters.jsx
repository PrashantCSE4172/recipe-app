import { useState } from 'react';

const categories = [
  'Beef', 'Chicken', 'Dessert', 'Lamb', 'Miscellaneous',
  'Pasta', 'Pork', 'Seafood', 'Vegetarian', 'Vegan', 'Breakfast', 'Goat'
];

const SearchFilters = ({ filters, onFilterChange }) => {
  const [ingredientInput, setIngredientInput] = useState(filters.ingredients);

  const handleInputChange = (e) => {
    setIngredientInput(e.target.value);
    onFilterChange({ ingredients: e.target.value });
  };

  const handleCategoryChange = (e) => {
    onFilterChange({ category: e.target.value });
  };

  const handleMaxTimeChange = (e) => {
    onFilterChange({ maxTime: e.target.value });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ingredients I Have
          </label>
          <input
            type="text"
            placeholder="e.g. chicken, rice, tomatoes"
            value={ingredientInput}
            onChange={handleInputChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:outline-none"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Meal Category
          </label>
          <select
            value={filters.category}
            onChange={handleCategoryChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:outline-none"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Max Cooking Time (mins)
          </label>
          <select
            value={filters.maxTime}
            onChange={handleMaxTimeChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:outline-none"
          >
            <option value="">Any Time</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">60+ minutes</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;