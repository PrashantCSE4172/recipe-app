const Header = () => {
  return (
    <header className="bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Recipe Ideas</h1>
        <p className="text-lg opacity-90">
          Find delicious recipes based on what you have and what you're craving
        </p>
      </div>
    </header>
  );
};

export default Header;