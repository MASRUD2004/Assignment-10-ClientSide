import React from "react";
import { Link, useRouteError } from "react-router";

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-red-200 to-gray-200 text-center overflow-hidden px-6">
      {/* Decorative veggie emojis */}
      <span className="absolute text-5xl animate-bounce top-10 left-10">🥕</span>
      <span className="absolute text-4xl animate-bounce delay-100 bottom-16 right-12">🥦</span>
      <span className="absolute text-6xl animate-bounce delay-200 top-24 right-20">🍅</span>
      <span className="absolute text-4xl animate-bounce delay-300 bottom-24 left-16">🥬</span>

      {/* Main 404 title */}
      <h1 className="text-7xl sm:text-8xl font-extrabold text-orange-600 drop-shadow-md">
        4<span className="inline-block align-middle">🍩</span>4
      </h1>

      <p className="mt-4 text-2xl sm:text-3xl font-semibold text-brown-700">
        Oops! This recipe seems to be missing...
      </p>

      <p className="mt-2 text-lg text-gray-700 max-w-md">
        Maybe it’s still baking in the oven or got eaten by someone hungry 😋
      </p>

      {/* Buttons */}
      <div className="mt-8 flex gap-4">
        <Link to="/">
          <button className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-md transition">
            Go Home
          </button>
        </Link>

        <Link to="/contact">
          <button className="px-6 py-3 bg-white text-orange-600 border border-orange-400 hover:bg-orange-100 font-semibold rounded-xl shadow-md transition">
            Contact Us
          </button>
        </Link>
      </div>

      <div className="mt-10 text-sm text-gray-500 italic">
        “Don’t worry — even the best chefs burn a few pages.”
      </div>
    </section>
  );
};

export default ErrorPage;


