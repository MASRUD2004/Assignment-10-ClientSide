import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router";
import Card from "../Card/Card";
import { valueContext } from "../RootLayout/RootLayout.jsx";

const AllRecipes = ({ navigate }) => {
  const { user } = useContext(valueContext);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await fetch("https://my-recipe-backend.onrender.com/recipes");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to fetch recipes");
        setRecipes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const handleDelete = async (recipeId) => {
    if (!user?.email) {
      alert("You need to be logged in to delete a recipe.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this recipe?")) return;

    try {
      const res = await fetch(`https://my-recipe-backend.onrender.com/recipes/${recipeId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }), // send email to verify permission
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete recipe");

      // Remove deleted recipe from local state
      setRecipes((prev) => prev.filter((r) => r._id !== recipeId));
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  if (loading) return <p className="text-center mt-8 text-gray-500">Loading recipes...</p>;
  if (error) return <p className="text-center mt-8 text-red-500">Error: {error}</p>;
  if (recipes.length === 0) return <p className="text-center mt-8 text-gray-500">No recipes found.</p>;

  return (
    <div className="p-4 bg-gradient-to-r from-red-200 to-gray-200 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center">All Recipes</h2>

      {/* ✅ 4-column responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {recipes.map((recipe) => (
          <Card key={recipe._id} recipe={recipe} navigate={navigate} handleDelete={handleDelete} />
        ))}
      </div>

      {/* ✅ Back button */}
      <div className="flex justify-center mt-6">
        <Link to="/">
          <button className="bg-gray-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-gray-600 transition">
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default AllRecipes;

