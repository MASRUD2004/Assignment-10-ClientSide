import React from 'react';

const Faq = () => {
  return (
    <section className="dark:bg-gray-100 dark:text-gray-800">
      <div className="container flex flex-col justify-center px-4 py-8 mx-auto md:p-8 ">
        <h2 className="text-2xl font-semibold sm:text-4xl">Frequently Asked Questions</h2>
        <p className="mt-4 mb-8 dark:text-gray-600">
          Here are some common questions about our recipe book website to help you get started.
        </p>
        <div className="space-y-4 ">
          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg ">
              Do I need an account to like or save recipes?
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              Yes! You need to sign in using Google or email/password to like recipes or save them to your favorites.
            </p>
          </details>

          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              Can I submit my own recipes to the website?
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              Currently, recipe submissions are limited to registered users. You can sign in and submit recipes through your account dashboard.
            </p>
          </details>

          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              How often are new recipes added?
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              We update the recipe book weekly with new recipes from different cuisines around the world.
            </p>
          </details>

          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              Can I search recipes by cuisine or ingredients?
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              Absolutely! You can filter recipes by cuisine, category, or ingredients using our search and filter options on the homepage.
            </p>
          </details>

          <details className="w-full rounded-lg bg-gray-100">
            <summary className="px-4 py-6 focus:outline-none focus-visible:dark:ring-violet-600 rounded-lg">
              What should I do if I forget my password?
            </summary>
            <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
              You can reset your password using the "Forgot Password" link on the sign-in page. A password reset email will be sent to your registered email.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
};

export default Faq;
