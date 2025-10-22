import React, { useContext, useEffect } from "react";
import { Navigate, useLocation } from "react-router";
import { valueContext } from "../../Pages/RootLayout/RootLayout";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(valueContext);
  const location = useLocation();

  // Track last 5 routes except signin/signup
  useEffect(() => {
    if (location.pathname !== "/signin" && location.pathname !== "/signup") {
      const lastRoutes = JSON.parse(localStorage.getItem("lastRoutes")) || [];
      const filteredRoutes = lastRoutes.filter((r) => r !== location.pathname);
      filteredRoutes.unshift(location.pathname);
      const updatedRoutes = filteredRoutes.slice(0, 5);
      localStorage.setItem("lastRoutes", JSON.stringify(updatedRoutes));
    }
  }, [location.pathname]);

  if (loading) return <div>Loading...</div>;

  if (!user || !user?.email) {
    return (
      <Navigate
        to="/signin"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return children;
};

export default PrivateRoute;
