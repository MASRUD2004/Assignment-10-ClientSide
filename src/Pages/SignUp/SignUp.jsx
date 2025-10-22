import React, { useContext } from "react";
import { NavLink } from "react-router";
import { valueContext } from "../RootLayout/RootLayout";

const SignUp = () => {
  const { handleSignUp } = useContext(valueContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    const fullname = e.target.fullname.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;
    if (password.length < 6) {
      alert("password must contain 6 or more letters");
      return;
    }
    if (password !== confirmPassword) {
      alert("password doesn't match confirm password");
      return;
    }
    if (!/[a-z]/.test(password)) {
      alert("password must contain atleast one lower case letter");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      alert("password must contain atleast one upper case letter");
      return;
    }
    if (!/[0-9]/.test(password)) {
      alert("password must contain atleast one number");
      return;
    }
    handleSignUp(email, password, fullname);
  };

  return (
    <div className="flex justify-center">
      <div className="flex flex-col max-w-md p-6 rounded-md sm:p-10 dark:bg-gray-50 dark:text-gray-800">
        <div className="mb-8 text-center">
          <h1 className="my-3 text-4xl font-bold">Sign Up</h1>
          <p className="text-sm dark:text-gray-600">
            Sign up to a new account.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-12">
          <div className="space-y-4">
            <div>
              <label htmlFor="fullname" className="block mb-2 text-sm">
                Full name
              </label>
              <input
                required
                type="text"
                name="fullname"
                id="fullname"
                placeholder=""
                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-2 text-sm">
                Email address
              </label>
              <input
                required
                type="email"
                name="email"
                id="email"
                placeholder=""
                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
                required
              />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="password" className="text-sm">
                  Password
                </label>
              </div>
              <input
                required
                type="password"
                name="password"
                id="password"
                placeholder=""
                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
              />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="password" className="text-sm">
                  Confirm Password
                </label>
              </div>
              <input
                required
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                placeholder=""
                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
              />
            </div>
          </div>
          <div className="space-y-2">
            <div>
              <button
                type="submit"
                className="w-full px-8 py-3 font-semibold rounded-md dark:bg-violet-600 dark:text-gray-50 text-blue-600"
              >
                Sign Up
              </button>
            </div>
            <p className="px-6 text-sm text-center dark:text-gray-600">
              Already have an account?
              <NavLink
                to="/signin"
                rel="noopener noreferrer"
                href="#"
                className="hover:underline dark:text-violet-600 text-blue-600"
              >
                _Sign In
              </NavLink>
              .
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;