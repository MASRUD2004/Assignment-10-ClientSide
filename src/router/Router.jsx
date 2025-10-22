import { createBrowserRouter } from "react-router"; // use "react-router-dom" for web apps

import SignIn from "../Pages/SignIn/SignIn";
import RootLayout from "../Pages/RootLayout/RootLayout";
import PrivateRoute from "../Components/PrivateRoute/PrivateRoute";
import SignUp from "../Pages/Signup/Signup";
import MyRecipes from "../Pages/Recipe-book/MyRecipes";
import AllRecipes from "../Pages/Recipe-book/AllRecipes";
import AddRecipes from "../Pages/Recipe-book/AddRecipes";
import Home from "../Pages/Home/Home";
import RecipeDetails from "../Pages/Recipe-book/RecipeDetails";
import UpdateRecipe from "../Pages/Recipe-book/UpdateRecipe"; // new page
import ErrorPage from "../Pages/Error/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />, // use `element` instead of `Component`
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: () => fetch("/subscription.json"),
      },
      {
        path: "/my_recipes",
        element: (
          <PrivateRoute>
            <MyRecipes />
          </PrivateRoute>
        ),
      },
      {
        path: "/all_recipes",
        element: <AllRecipes />,
      },
      {
        path: "/add_recipes",
        element: (
          <PrivateRoute>
            <AddRecipes />
          </PrivateRoute>
        ),
      },
      {
        path: "/recipe/:id", // dynamic route for recipe details
        element: (
          <PrivateRoute>
            <RecipeDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/recipe/:id/edit", // dynamic route for updating recipe
        element: (
          <PrivateRoute>
            <UpdateRecipe />
          </PrivateRoute>
        ),
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/signin",
        element: <SignIn />,
      },
    ],
  },
]);
