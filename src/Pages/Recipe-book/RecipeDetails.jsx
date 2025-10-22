import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router";
import { valueContext } from "../RootLayout/RootLayout.jsx";
import Swal from "sweetalert2";

const RecipeDetails = () => {
  const { user } = useContext(valueContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  // Toggle states
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showFullInstructions, setShowFullInstructions] = useState(false);
  const [showFullIngredients, setShowFullIngredients] = useState(false);

  // Like states
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://localhost:5000/recipes/${id}`);
        const data = await res.json();
        setRecipe(data);
        setLikes(data.likes || 0);
        setLiked(user && data.likedBy?.includes(user.email));
      } catch (err) {
        console.error(err);
        setRecipe(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchRecipe();
  }, [id, user]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!recipe) return <p className="text-center mt-10">Recipe not found</p>;

  const truncateText = (text, length = 150) =>
    text && text.length > length ? text.slice(0, length) + "..." : text;

  const ingredientsList = recipe.ingredients
    ? recipe.ingredients.split(",").map((item) => item.trim()).filter(Boolean)
    : [];

  const instructionsList = recipe.instructions
    ? recipe.instructions.split(/[,\.]+/).map((step) => step.trim()).filter(Boolean)
    : [];

  const isOwner = user?.email === recipe.user?.email;

  // Like/unlike handler
  const handleLike = async () => {
    if (!user) {
      Swal.fire({
        icon: "info",
        title: "Login required",
        text: "You must be logged in to like this recipe!",
      });
      return;
    }

    try {
      const res = await fetch(`https://localhost:5000/recipes/${recipe._id}/like`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }),
      });

      if (!res.ok) throw new Error("Failed to update like");

      const data = await res.json();
      setLikes(data.likes);
      setLiked(data.liked);
    } catch (err) {
      console.error(err);
      Swal.fire("Error", err.message, "error");
    }
  };

  const handleDelete = async () => {
    const confirm = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "This recipe will be permanently deleted!",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(`https://localhost:5000/recipes/${recipe._id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to delete recipe");
        Swal.fire("Deleted!", "Your recipe has been deleted.", "success");
        navigate("/");
      } catch (err) {
        Swal.fire("Error", err.message, "error");
      }
    }
  };

  return (
    <div className="flex flex-col w-full p-6 max-w-4xl mx-auto my-16 shadow-md rounded-md bg-gradient-to-r from-red-200 to-gray-200">
      {/* Recipe Image */}
      <img
        src={recipe.image || "https://source.unsplash.com/600x400/?food"}
        alt={recipe.title}
        className="w-full h-96 object-cover rounded-md mb-6"
      />

      {/* Recipe Info */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">{recipe.title}</h1>
        <span className="text-gray-500 text-sm">{recipe.cuisine || "N/A"} cuisine</span>

        {recipe.prepTime && (
          <p className="text-gray-600 text-sm">
            ⏱️ Preparation Time: <b>{recipe.prepTime} minutes</b>
          </p>
        )}

        {recipe.categories?.length > 0 && (
          <p className="text-gray-600 text-sm">🍽️ Categories: {recipe.categories.join(", ")}</p>
        )}

        {/* Likes */}
        <div className="flex items-center gap-4 mt-2">
          <button
            onClick={handleLike}
            className="flex items-center gap-1 text-lg"
          >
            <span>{liked ? "❤️" : "🤍"}</span>
            <span className="text-gray-800">{likes}</span>
          </button>
        </div>

        {/* Description with toggle */}
        {recipe.description && (
          <div className="mt-4">
            <p className="text-gray-700">
              {showFullDescription ? recipe.description : truncateText(recipe.description, 150)}
            </p>
            {recipe.description.length > 150 && (
              <button
                onClick={() => setShowFullDescription(!showFullDescription)}
                className="text-blue-500 text-sm mt-1 hover:underline"
              >
                {showFullDescription ? "See Less" : "See More"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Ingredients */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">🧂 Ingredients</h2>
        <ul className="list-disc list-inside text-gray-700">
          {(showFullIngredients ? ingredientsList : ingredientsList.slice(0, 5)).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        {ingredientsList.length > 5 && (
          <button
            onClick={() => setShowFullIngredients(!showFullIngredients)}
            className="text-blue-500 text-sm mt-1 hover:underline"
          >
            {showFullIngredients ? "See Less" : "See More"}
          </button>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">👨‍🍳 Instructions</h2>
        <ol className="list-decimal list-inside text-gray-700 space-y-1">
          {(showFullInstructions ? instructionsList : instructionsList.slice(0, 5)).map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
        {instructionsList.length > 5 && (
          <button
            onClick={() => setShowFullInstructions(!showFullInstructions)}
            className="text-blue-500 text-sm mt-1 hover:underline"
          >
            {showFullInstructions ? "See Less" : "See More"}
          </button>
        )}
      </div>

      {/* User Info + Owner Actions */}
      <div className="flex items-center mt-8 gap-3 border-t pt-4 justify-between">
        <div className="flex items-center gap-3">
          <img
            src={recipe.user?.profilePic || "https://source.unsplash.com/50x50/?portrait"}
            alt={recipe.user?.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h2 className="text-lg font-semibold">{recipe.user?.name || "Unknown"}</h2>
            <p className="text-sm text-gray-500">{recipe.user?.email || "No email available"}</p>
            <span className="text-sm text-gray-500">Recipe Author</span>
          </div>
        </div>

        {isOwner && (
          <div className="flex gap-2">
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Delete
            </button>
            <button
              onClick={() => navigate(`/recipe/${recipe._id}/edit`)}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Update
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetails;

