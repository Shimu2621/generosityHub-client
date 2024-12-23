import React from "react";
import erroranimation from "../../../public/error-page.json";
import Lottie from "lottie-react";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="text-center py-10">
      <h2 className="text-5xl font-bold text-teal-500">Page Not Found</h2>
      <p className="text-lg text-gray-500 font-semibold mt-4">
        Oops! The page you're looking for doesn't exist.
      </p>
      <div className="relative  w-full h-[500px] mx-auto">
        <Lottie
          className="w-full h-full "
          animationData={erroranimation}
          loop={true}
        />
      </div>
      <Link to="/">
        <button className="mx-auto items-center  left-1/2 w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-800 text-white font-bold rounded-md shadow-lg hover:shadow-teal-500/50 transition-shadow">
          Go Back To Homepage
        </button>
      </Link>
    </div>
  );
};

export default ErrorPage;
