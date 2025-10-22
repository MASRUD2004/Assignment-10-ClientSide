import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { valueContext } from "../RootLayout/RootLayout.jsx";
import Swal from "sweetalert2";

const Card = ({ recipe, handleDelete, handleUpdate, showDetails = false }) => {
  const { user } = useContext(valueContext);
  const navigate = useNavigate();

  const [likes, setLikes] = useState(recipe.likes || 0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (user && recipe.likedBy?.includes(user.email)) {
      setLiked(true);
    } else {
      setLiked(false);
    }
  }, [user, recipe.likedBy]);

  const handleLike = async () => {
    if (!user) {
      Swal.fire({
        icon: "info",
        title: "Login required",
        text: "You must be logged in to like a recipe!",
      });
      return;
    }
    try {
      const res = await fetch(`https://my-recipe-backend.onrender.com/recipes/${recipe._id}/like`, {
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
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message,
      });
    }
  };

  const isOwner = user?.email === recipe.user?.email;

  const handleDeleteClick = async () => {
    if (!handleDelete) return;

    const result = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "This recipe will be deleted permanently!",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      handleDelete(recipe._id);
    }
  };

  // Helper to truncate long text
  const truncate = (text, max = 60) => (text && text.length > max ? text.slice(0, max) + "..." : text);

  return (
    <div className="rounded-md shadow-md bg-white text-gray-800 flex flex-col">
      {/* User info */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-2">
          <img
            src={recipe.user?.profilePic || "https://source.unsplash.com/50x50/?portrait"}
            alt={recipe.user?.name || "User"}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div>
            <h2 className="text-sm font-semibold">{recipe.user?.name || "Unknown"}</h2>
            <span className="text-xs text-gray-500">{recipe.cuisine} cuisine</span>
          </div>
        </div>

        {isOwner && showDetails && (
          <div className="flex gap-2">
            <button
              onClick={handleDeleteClick}
              className="text-red-500 hover:text-red-700 text-sm font-semibold"
            >
              Delete
            </button>
            <button
              onClick={() => handleUpdate(recipe)}
              className="text-green-500 hover:text-green-700 text-sm font-semibold"
            >
              Update
            </button>
          </div>
        )}
      </div>

      {/* Recipe image */}
      <img
        src={recipe.image || "https://source.unsplash.com/301x301/?food"}
        alt={recipe.title}
        className="w-full h-64 object-cover"
      />

      {/* Dish name */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <h3 className="text-lg font-bold">{recipe.title}</h3>

        {/* Preview sections */}
        {showDetails && (
          <>
            {recipe.description && (
              <p className="text-gray-700 text-sm">
                <strong>Description: </strong>
                {truncate(recipe.description, 80)}
              </p>
            )}
            {recipe.ingredients && (
              <p className="text-gray-700 text-sm">
                <strong>Ingredients: </strong>
                {truncate(recipe.ingredients, 60)}
              </p>
            )}
            {recipe.instructions && (
              <p className="text-gray-700 text-sm">
                <strong>Instructions: </strong>
                {truncate(recipe.instructions, 60)}
              </p>
            )}
            {recipe.categories && recipe.categories.length > 0 && (
              <p className="text-gray-700 text-sm">
                <strong>Categories: </strong>
                {recipe.categories.join(", ")}
              </p>
            )}
            {recipe.prepTime && (
              <p className="text-gray-700 text-sm">
                <strong>Prep Time: </strong>
                {recipe.prepTime} min
              </p>
            )}
          </>
        )}
      </div>

      {/* Likes and View Details */}
      <div className="p-3 flex items-center justify-between">
        <button
          onClick={handleLike}
          className="px-3 py-1 rounded flex items-center gap-1"
        >
          <span className="text-lg">{liked ? "❤️" : "🤍"}</span>
          <span className="text-gray-800">{likes}</span>
        </button>

        <button
          className="bg-blue-500 text-white px-3 py-1 rounded"
          onClick={() => navigate(`/recipe/${recipe._id}`)}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default Card;
