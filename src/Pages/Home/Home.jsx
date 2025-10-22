import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import Banner from "../banner/Banner";
import TopRecipes from "../Recipe-book/TopRecipes";
import Faq from "../Faq/FAQ";
import Tips from "../Tips/Tips";

const Home = ({ navigate }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://my-recipe-backend.onrender.com/recipes/top")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-gradient-to-r from-red-200 to-gray-200 pb-16">
      <Banner />
      <div className="max-w-7xl mx-auto px-4 bg-gradient-to-r from-red-200 to-gray-200">
        <h2 className="text-2xl font-bold text-gray-600 pb-16 text-5xl mb-4 mt-6 text-center">
          Top Recipes
        </h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading top recipes...</p>
        ) : recipes.length === 0 ? (
          <p className="text-center text-gray-500">No recipes available.</p>
        ) : (
          <TopRecipes recipes={recipes} navigate={navigate} />
        )}

        <div className="flex justify-center mt-6">
          <Link to="/all_recipes">
            <button className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer flex items-center">
              See All Recipes
            </button>
          </Link>
        </div>
      </div>

      {/* ✅ Add FAQ section below recipes */}
      <Faq className="pt-16"/>
      <Tips />
    </div>
  );
};

export default Home;


