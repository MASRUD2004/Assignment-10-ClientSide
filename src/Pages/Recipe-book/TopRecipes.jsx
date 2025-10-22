// client/src/components/TopRecipes.jsx
import React from "react";
import Card from "../Card/Card";

const TopRecipes = ({ recipes, navigate }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <Card key={recipe._id} recipe={recipe} navigate={navigate} />
      ))}
    </div>
  );
};

export default TopRecipes;

