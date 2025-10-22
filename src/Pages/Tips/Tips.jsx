import React from 'react';

const Tips = () => {
  return (
    <section className="dark:bg-gray-50 dark:text-gray-800">
      <div className="container flex flex-col justify-center px-4 py-8 mx-auto md:p-8">
        <h2 className="text-2xl font-semibold sm:text-4xl">Recipe Tips & Tricks</h2>
        <p className="mt-4 mb-8 dark:text-gray-600">
          Some useful tips to help you cook like a pro and make your recipes perfect every time.
        </p>
        <div className="space-y-4">
          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              Always read the full recipe before starting
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              Understanding all steps and ingredients helps prevent mistakes and saves time while cooking.
            </p>
          </details>

          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              Prep ingredients before cooking
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              Measure, chop, and organize all ingredients first. It makes cooking smoother and avoids burning or overcooking.
            </p>
          </details>

          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              Use fresh ingredients whenever possible
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              Fresh vegetables, herbs, and spices greatly enhance the flavor and aroma of your dishes.
            </p>
          </details>

          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              Taste as you cook
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              Adjust seasonings gradually to suit your taste. This ensures balanced flavors in your final dish.
            </p>
          </details>

          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              Clean as you go
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              Keeping your workspace clean prevents clutter, reduces stress, and makes cooking more enjoyable.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
};

export default Tips;
