import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center p-6">

      <h1 className="text-5xl font-bold text-gray-700 mb-4">
        404
      </h1>

      <p className="text-lg text-gray-500 mb-6">
        Oops! Page not found
      </p>

      <Link
        to="/"
        className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition"
      >
        Go Back Home
      </Link>

    </div>
  );
};

export default NotFound;