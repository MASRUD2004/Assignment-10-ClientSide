import React, { useContext, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import { valueContext } from "../../Pages/RootLayout/RootLayout";
import { MdNoteAdd } from "react-icons/md";
import { GiChefToque } from "react-icons/gi";
import { MdRestaurantMenu } from "react-icons/md";

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { handleLogOut, user } = useContext(valueContext);
  const [showDropdown, setShowDropdown] = useState(false);

  // New state for tooltip visibility
  const [showTooltip, setShowTooltip] = useState(false);

  const toggleDropdown = () => setShowDropdown(!showDropdown);

  return (
    <header className="p-4 bg-slate-950 text-white relative">
      <div className="container flex justify-between h-16 mx-auto">
        <a
          rel="noopener noreferrer"
          href="#"
          aria-label="Back to homepage"
          className="flex items-center p-2 text-[#FF5C65]"
        >
          <img
            src={"public/images/recipe-book.png"}
            alt="profile"
            className="w-12 h-12 object-cover cursor-pointer"
          />
          <h1>TastyTales</h1>
        </a>

        <ul className="items-stretch hidden space-x-3 lg:flex">
          <li className="flex">
            <NavLink to="/" className="flex items-center px-4 -mb-1 ">
              Home
            </NavLink>
          </li>
          <li className="relative flex group">
            <NavLink to="/all_recipes" className="flex items-center px-4 -mb-1">
              <MdRestaurantMenu />
              {/* Tooltip below the icon */}
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 text-sm text-black bg-transparent backdrop-blur-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                All Recipes
              </span>
            </NavLink>
          </li>

          <li className="relative flex group">
            <NavLink to="/add_recipes" className="flex items-center px-4 -mb-1">
              <MdNoteAdd />
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 text-sm text-black bg-transparent backdrop-blur-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Add Recipe
              </span>
            </NavLink>
          </li>

          <li className="relative flex group">
            <NavLink to="/my_recipes" className="flex items-center px-4 -mb-1">
              <GiChefToque />
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 text-sm text-black bg-transparent backdrop-blur-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                My Recipes
              </span>
            </NavLink>
          </li>
        </ul>

        <div className="items-center flex-shrink-0 hidden lg:flex space-x-4 relative">
          {!user?.email && (
            <>
              <button
                onClick={() => navigate("/signin")}
                className={`self-center px-8 py-3 rounded ${
                  pathname === "/signin" ? "text-pink-300" : ""
                }`}
              >
                Sign in
              </button>
              <button
                onClick={() => navigate("/signup")}
                className={`self-center px-8 py-3 rounded ${
                  pathname === "/signup" ? "text-pink-300" : ""
                }`}
              >
                Sign up
              </button>
            </>
          )}

          {user?.email && (
            <div className="relative">
              <button
                onClick={toggleDropdown}
                className="flex items-center gap-2 px-4 py-2 rounded text-gray-800 hover:text-pink-300"
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <img
                  src={
                    user.photoURL ||
                    "https://i.ibb.co/2kRKr6x/default-avatar.png"
                  }
                  alt="profile"
                  className="w-8 h-8 rounded-full object-cover cursor-pointer"
                />
              </button>

              {/* Updated Tooltip - appears BELOW image with white background */}
              {showTooltip && (
                <div className="absolute top-full mt-1 left-1/2 transform -translate-x-1/2 px-3 py-1 text-xs text-gray-800 bg-white border border-gray-300 rounded shadow-md whitespace-nowrap z-20">
                  {user.displayName || "No name"}
                </div>
              )}

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white text-gray-800 rounded shadow-lg z-10 py-2">
                  <div className="px-4 py-2 border-b">
                    <p className="font-semibold">
                      {user.displayName || "No name"}
                    </p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <p
                      className={`text-xs ${
                        user.emailVerified ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {user.emailVerified
                        ? "Verified Email"
                        : "Email Not Verified"}
                    </p>
                  </div>
                  <button
                    onClick={handleLogOut}
                    className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu icon */}
        <button className="p-4 lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6 dark:text-gray-800"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
