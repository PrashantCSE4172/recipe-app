import { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchFilters from './components/SearchFilters';
import RecipeList from './components/RecipeList';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    ingredients: '',
    category: '',
    maxTime: ''
  });

  const fetchRecipes = async () => {
    if (!filters.ingredients) {
      setRecipes([]);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${filters.ingredients}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch recipes');
      }
      
      const data = await response.json();
      
      if (data.meals) {
        const recipesWithDetails = await Promise.all(
          data.meals.slice(0, 12).map(async (meal) => {
            const detailResponse = await fetch(
              `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
            );
            const detailData = await detailResponse.json();
            return detailData.meals[0];
          })
        );
        
        let filteredRecipes = recipesWithDetails;
        
        if (filters.category) {
          filteredRecipes = filteredRecipes.filter(
            recipe => recipe.strCategory === filters.category
          );
        }
        
        if (filters.maxTime) {
          filteredRecipes = filteredRecipes.filter(
            recipe => recipe.strMeal.length <= parseInt(filters.maxTime) * 2
          );
        }
        
        setRecipes(filteredRecipes);
      } else {
        setRecipes([]);
      }
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRecipes();
    }, 500);

    return () => clearTimeout(timer);
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <SearchFilters 
          filters={filters} 
          onFilterChange={handleFilterChange} 
        />
        
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <RecipeList recipes={recipes} filters={filters} />
        )}
      </div>
    </div>
  );
}

export default App;