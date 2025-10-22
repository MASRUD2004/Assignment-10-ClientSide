import React from "react";

const Banner = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Banner Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 bg-gradient-to-r from-red-200 to-gray-200">
        {/* Left: Logo + Website Name */}
        <div className="flex flex-col items-start text-left w-full md:w-1/3 md:items-center sm:items-center ">
          {/* Logo + Name side by side */}
          <div className="flex items-center gap-4">
            <img
              src="public/images/recipe-book.png"
              alt="Logo"
              className="w-20 h-20"
            />
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              TastyTales
            </h1>
          </div>

          {/* Tagline */}
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl font-extrabold text-gray-700">
              Discover the Flavors of Tradition and Innovation
            </h1>
            <p className="mt-4 text-lg text-justify">
              Explore a curated collection of authentic and modern recipes from
              around the world. From hearty meals like Biryani and Halim to
              sweet delights like Kulfi and Rasmalai, our recipe book brings
              culinary inspiration to your kitchen. Cook, learn, and savor every
              bite with easy-to-follow recipes designed for home chefs of all
              levels.
            </p>
          </div>

          {/* Button */}
          <button className="mt-6 px-6 py-3 rounded-xl bg-black text-white hover:bg-gray-700 transition">
            Pedir agora
          </button>
        </div>

        {/* Right: 5 Overlapping Images (Mirrored) */}
        <div className="relative mt-10 md:mt-0 flex gap-6 w-full md:w-2/3 justify-center">
          {/* Left column (3 images) */}
          <div className="flex flex-col gap-6 transform scale-x-[-1]">
            <img
              src="public/images/biryani.png"
              alt="Dish 1"
              className="w-48 h-48 md:w-56 md:h-56 lg:w-56 lg:h-56 xl:w-72 xl:h-72 object-cover rounded-2xl shadow-lg"
            />
            <img
              src="public/images/Halim.png"
              alt="Dish 2"
              className="w-48 h-48 md:w-56 md:h-56 lg:w-48 lg:h-48 xl:w-72 xl:h-72 object-cover rounded-2xl shadow-lg -ml-4"
            />
            <img
              src="public/images/kulfi.png"
              alt="Dish 3"
              className="w-48 h-48 md:w-56 md:h-56 lg:w-48 lg:h-48 xl:w-72 xl:h-72 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Right column (2 images) */}
          <div className="flex flex-col gap-6 mt-12 transform scale-x-[-1]">
            <img
              src="public/images/beef korma.png"
              alt="Dish 4"
              className="w-48 h-48 md:w-56 md:h-56 lg:w-48 lg:h-48 xl:w-72 xl:h-72 object-cover rounded-2xl shadow-lg"
            />
            <img
              src="public/images/chicken tikka.png"
              alt="Dish 5"
              className="w-48 h-48 md:w-56 md:h-56 lg:w-48 lg:h-48 xl:w-72 xl:h-72 object-cover rounded-2xl shadow-lg -ml-4"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banner;
