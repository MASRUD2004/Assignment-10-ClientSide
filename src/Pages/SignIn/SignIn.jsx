import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { signInWithPopup, sendPasswordResetEmail } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { valueContext } from "../RootLayout/RootLayout.jsx";
import { auth, db, provider } from "../FireBase/FireBase.config.js";

const SignIn = () => {
  const { handleLogin, setUser } = useContext(valueContext);
  const navigate = useNavigate();

  // ✅ Redirect to home after any successful login
  const redirectToHome = () => {
    navigate("/", { replace: true });
  };

  // Email/password login
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    handleLogin(email, password)
      .then(() => {
        redirectToHome();
      })
      .catch((err) => {
        console.error(err);
        alert("Login failed. Please check your credentials.");
      });
  };

  // Google login
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Save or update user info in Firestore
      await setDoc(doc(db, "users", user.uid), {
        name: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
      });

      setUser(user);
      redirectToHome();
    } catch (error) {
      console.error("Google login error", error);
      alert("Failed to sign in with Google.");
    }
  };

  // Forgot password
  const handleForgotPassword = async () => {
    const email = prompt("Please enter your email to reset your password:");
    if (!email) return;

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent! Check your inbox.");
    } catch (error) {
      console.error(error);
      alert("Failed to send password reset email.");
    }
  };

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-md p-4 rounded-md mt-10 sm:p-8 dark:bg-gray-50 dark:text-gray-800">
        <h2 className="mb-3 text-3xl font-semibold text-center">
          Sign-in to your account
        </h2>
        <p className="text-sm text-center dark:text-gray-600">
          Don't have an account?{" "}
          <NavLink
            to="/signup"
            className="focus:underline hover:underline text-blue-600"
          >
            Sign up here
          </NavLink>
        </p>

        <div className="my-6 space-y-4">
          {/* Google login */}
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="flex items-center justify-center w-full p-4 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 dark:border-gray-600 focus:dark:ring-violet-600"
          >
            <p>Sign-in with Google</p>
          </button>

          {/* GitHub login (placeholder) */}
          <button
            aria-label="Sign-in with GitHub"
            role="button"
            className="flex items-center justify-center w-full p-4 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 dark:border-gray-600 focus:dark:ring-violet-600"
          >
            <p>Sign-in with GitHub</p>
          </button>

          {/* Twitter login (placeholder) */}
          <button
            aria-label="Sign-in with Twitter"
            role="button"
            className="flex items-center justify-center w-full p-4 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 dark:border-gray-600 focus:dark:ring-violet-600"
          >
            <p>Sign-in with Twitter</p>
          </button>
        </div>

        <div className="flex items-center w-full my-4">
          <hr className="w-full dark:text-gray-600" />
          <p className="px-3 dark:text-gray-600">OR</p>
          <hr className="w-full dark:text-gray-600" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm">
                Email address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label htmlFor="password" className="text-sm">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs hover:underline dark:text-gray-600"
                >
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                name="password"
                id="password"
                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-8 py-3 font-semibold rounded-md dark:bg-violet-600 dark:text-gray-50 text-blue-600"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignIn;

