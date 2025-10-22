import React, { useState, useContext } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { valueContext } from "../RootLayout/RootLayout.jsx";

const AddRecipes = ({ onNewRecipe }) => {
  const { user: currentUser } = useContext(valueContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [cuisine, setCuisine] = useState(""); // Added cuisine state
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const categoryOptions = ["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"];

  const handleCategoryChange = (category) => {
    setCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleImageChange = (file) => {
    if (!file) return;
    setImageFile(file);
    if (typeof file === "string") {
      // If URL is pasted
      setImage(file);
    } else {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleImageChange(file);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text");
    if (text && text.startsWith("http")) {
      handleImageChange(text);
    }
  };

  const handleClickUpload = () => {
    document.getElementById("imageInput").click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!title || !description || !image || !currentUser?.email) {
      Swal.fire({
        icon: "error",
        title: "Missing Fields",
        text: "Title, description, and image are required!",
      });
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("https://my-recipe-backend.onrender.com/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          cuisine, // included cuisine
          image,
          description,
          ingredients,
          instructions,
          prepTime: Number(prepTime),
          categories,
          user: {
            name: currentUser.displayName || "Anonymous",
            email: currentUser.email,
            profilePic:
              currentUser.photoURL ||
              "https://source.unsplash.com/50x50/?portrait",
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add recipe");

      if (onNewRecipe) onNewRecipe(data);

      // Reset form
      setTitle("");
      setCuisine(""); // reset cuisine
      setImage("");
      setImageFile(null);
      setDescription("");
      setIngredients("");
      setInstructions("");
      setPrepTime("");
      setCategories([]);

      // Success alert
      await Swal.fire({
        icon: "success",
        title: "Recipe Added!",
        text: "Your recipe has been added successfully.",
      });

      // Navigate immediately after alert
      navigate(`/recipe/${data._id}`);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
        onPaste={handlePaste}
      >
        {/* Image upload */}
        <div
          className="w-full h-64 border border-gray-300 focus:border-gray-500 focus:ring-1 focus:ring-gray-300 rounded-md flex items-center justify-center cursor-pointer bg-gray-50"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={handleClickUpload}
        >
          {image ? (
            <img
              src={image}
              alt="Recipe"
              className="w-full h-full object-cover rounded-md"
            />
          ) : (
            <span className="text-gray-400">
              Drag & Drop image, paste URL, or click to upload
            </span>
          )}
          <input
            type="file"
            id="imageInput"
            className="hidden"
            onChange={(e) => handleImageChange(e.target.files[0])}
            accept="image/*"
          />
        </div>

        {/* Title */}
        <input
          type="text"
          placeholder="Recipe Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-4 py-2 border border-gray-300 focus:border-gray-500 focus:ring-1 focus:ring-gray-300 rounded-md text-lg font-semibold"
        />

        {/* Cuisine (small) */}
        <input
          type="text"
          placeholder="Cuisine (e.g., Italian, Indian)"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          className="px-3 py-1 border border-gray-300 focus:border-gray-500 focus:ring-1 focus:ring-gray-300 rounded-md text-sm font-medium w-1/2"
        />

        {/* Description */}
        <textarea
          placeholder="Description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="px-4 py-2 border border-gray-300 focus:border-gray-500 focus:ring-1 focus:ring-gray-300 rounded-md h-28"
        />

        {/* Ingredients */}
        <textarea
          placeholder="Ingredients (comma separated)..."
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          className="px-4 py-2 border border-gray-300 focus:border-gray-500 focus:ring-1 focus:ring-gray-300 rounded-md h-28"
        />

        {/* Instructions */}
        <textarea
          placeholder="Instructions (use periods for steps)..."
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          className="px-4 py-2 border border-gray-300 focus:border-gray-500 focus:ring-1 focus:ring-gray-300 rounded-md h-36"
        />

        {/* Prep Time */}
        <input
          type="number"
          placeholder="Preparation Time (minutes)"
          value={prepTime}
          onChange={(e) => setPrepTime(e.target.value)}
          className="px-4 py-2 border border-gray-300 focus:border-gray-500 focus:ring-1 focus:ring-gray-300 rounded-md"
        />

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categoryOptions.map((cat) => (
            <label key={cat} className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={categories.includes(cat)}
                onChange={() => handleCategoryChange(cat)}
              />
              {cat}
            </label>
          ))}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
        >
          {loading ? "Adding..." : "Add Recipe"}
        </button>
      </form>
    </div>
  );
};

export default AddRecipes;