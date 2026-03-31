// app/error.js
"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-100 dark:bg-red-900 text-center p-6">
      <h1 className="text-3xl font-bold mb-4 text-red-600 dark:text-red-400">
        Oops! Something went wrong.
      </h1>
      <p className="mb-6 text-gray-700 dark:text-gray-200">
        {error?.message || "Unknown error occurred."}
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md"
      >
        Try Again
      </button>
    </div>
  );
}
