import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { valueContext } from "../RootLayout/RootLayout.jsx";

const UpdateRecipe = () => {
  const { user } = useContext(valueContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const numericId = Number(id);

  const categoryOptions = ["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"];

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [categories, setCategories] = useState([]);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await fetch(`http://my-recipe-backend.onrender.com/recipes/${numericId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Recipe not found");

        setRecipe(data);
        setTitle(data.title || "");
        setCuisine(data.cuisine || "");
        setImage(data.image || "");
        setDescription(data.description || "");
        setIngredients(data.ingredients || "");
        setInstructions(data.instructions || "");
        setPrepTime(data.prepTime || "");
        setCategories(data.categories || []);
      } catch (err) {
        console.error(err);
        Swal.fire("Error", err.message, "error");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [numericId]);

  const handleImageChange = (file) => {
    if (!file) return;
    setImageFile(file);
    setImage(typeof file === "string" ? file : URL.createObjectURL(file));
  };
  const handleDrop = (e) => { e.preventDefault(); handleImageChange(e.dataTransfer.files[0]); };
  const handleDragOver = (e) => e.preventDefault();
  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text");
    if (text && text.startsWith("http")) handleImageChange(text);
  };
  const handleClickUpload = () => document.getElementById("imageInput").click();
  const handleCategoryChange = (cat) => {
    setCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.email) {
      Swal.fire("Not Logged In", "You must be logged in to update a recipe.", "error");
      return;
    }
    if (!title || !description || !image) {
      Swal.fire("Missing Fields", "Title, description, and image are required!", "error");
      return;
    }

    try {
      const res = await fetch(`http://my-recipe-backend.onrender.com/recipes/${numericId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          cuisine,
          image,
          description,
          ingredients,
          instructions,
          prepTime: Number(prepTime),
          categories,
          email: user.email
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update recipe");

      Swal.fire("Success", "Recipe updated successfully!", "success");
      navigate(`/recipe/${numericId}`);
    } catch (err) {
      console.error(err);
      Swal.fire("Error", err.message, "error");
    }
  };

  if (loading) return <p className="text-center mt-8">Loading...</p>;
  if (!recipe) return <p className="text-center mt-8">Recipe not found</p>;

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md" onPaste={handlePaste}>
      <h2 className="text-2xl font-semibold mb-4 text-center">Edit Recipe</h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {/* Image upload */}
        <div
          className="w-full h-64 border border-gray-300 rounded-md flex items-center justify-center cursor-pointer bg-gray-50"
          onDrop={handleDrop} onDragOver={handleDragOver} onClick={handleClickUpload}
        >
          {image ? (
            <img src={image} alt="Recipe" className="w-full h-full object-cover rounded-md" />
          ) : (
            <span className="text-gray-400">Drag & Drop image, paste URL, or click to upload</span>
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
          className="px-4 py-2 border border-gray-300 rounded-md text-lg font-semibold"
        />

        {/* Cuisine (small) */}
        <input
          type="text"
          placeholder="Cuisine (e.g., Italian, Indian)"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium w-1/2"
        />

        {/* Description */}
        <textarea
          placeholder="Description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md h-28"
        />

        {/* Ingredients */}
        <textarea
          placeholder="Ingredients..."
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md h-28"
        />

        {/* Instructions */}
        <textarea
          placeholder="Instructions..."
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md h-36"
        />

        {/* Prep Time */}
        <input
          type="number"
          placeholder="Preparation Time (minutes)"
          value={prepTime}
          onChange={(e) => setPrepTime(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md"
        />

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categoryOptions.map((cat) => (
            <label key={cat} className="flex items-center gap-1">
              <input type="checkbox" checked={categories.includes(cat)} onChange={() => handleCategoryChange(cat)} />
              {cat}
            </label>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Save Changes</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateRecipe;
