// app/not-found.js
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-center p-6">
      <h1 className="text-5xl font-bold mb-4 text-gray-800 dark:text-white">
        404
      </h1>
      <p className="mb-6 text-gray-600 dark:text-gray-300">Page not found.</p>
      <Link
        href="/"
        className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md"
      >
        Go Home
      </Link>
    </div>
  );
}
