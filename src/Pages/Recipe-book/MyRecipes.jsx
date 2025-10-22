import React, { useEffect, useState, useContext } from "react";
import { valueContext } from "../RootLayout/RootLayout.jsx";
import Card from "../Card/Card.jsx";
import Swal from "sweetalert2";

const MyRecipes = () => {
  const { user } = useContext(valueContext);
  const [myRecipes, setMyRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingRecipe, setEditingRecipe] = useState(null); // Recipe being edited
  const [updateData, setUpdateData] = useState({ title: "", cuisine: "", image: "" });

  useEffect(() => {
    if (!user?.email) return;

    const fetchMyRecipes = async () => {
      try {
        const res = await fetch(`https://my-recipe-backend.onrender.com/recipes/my/${user.email}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to fetch recipes");
        setMyRecipes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyRecipes();
  }, [user]);

  const handleDelete = async (recipeId) => {
    try {
      const res = await fetch(`https://my-recipe-backend.onrender.com/recipes/${recipeId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete recipe");

      setMyRecipes((prev) => prev.filter((r) => r._id !== recipeId));
      Swal.fire("Deleted!", "Your recipe has been deleted.", "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Error", err.message, "error");
    }
  };

  // Open modal for update
  const handleUpdate = (recipe) => {
    setEditingRecipe(recipe);
    setUpdateData({
      title: recipe.title || "",
      cuisine: recipe.cuisine || "",
      image: recipe.image || "",
    });
  };

  // Submit update to server
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`https://my-recipe-backend.onrender.com/recipes/${editingRecipe._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...updateData, email: user.email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update recipe");

      // Update local state
      setMyRecipes((prev) =>
        prev.map((r) => (r._id === editingRecipe._id ? { ...r, ...updateData } : r))
      );

      Swal.fire("Updated!", "Your recipe has been updated.", "success");
      setEditingRecipe(null);
    } catch (err) {
      console.error(err);
      Swal.fire("Error", err.message, "error");
    }
  };

  if (loading)
    return <p className="text-center mt-8 text-gray-500">Loading your recipes...</p>;
  if (error)
    return <p className="text-center mt-8 text-red-500">Error: {error}</p>;
  if (myRecipes.length === 0)
    return <p className="text-center mt-8 text-gray-500">You haven't added any recipes yet.</p>;

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4">
      <h2 className="text-3xl font-semibold mb-6 text-center">My Recipes</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myRecipes.map((recipe) => (
          <Card
            key={recipe._id}
            recipe={recipe}
            handleDelete={handleDelete}
            handleUpdate={handleUpdate}
            showDetails={true} // Important: enables buttons
          />
        ))}
      </div>

      {/* Update Modal */}
      {editingRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-96">
            <h3 className="text-xl font-semibold mb-4">Update Recipe</h3>
            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={updateData.title}
                onChange={(e) =>
                  setUpdateData({ ...updateData, title: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
                required
              />
              <input
                type="text"
                placeholder="Cuisine"
                value={updateData.cuisine}
                onChange={(e) =>
                  setUpdateData({ ...updateData, cuisine: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                value={updateData.image}
                onChange={(e) =>
                  setUpdateData({ ...updateData, image: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
              />
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEditingRecipe(null)}
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRecipes;


