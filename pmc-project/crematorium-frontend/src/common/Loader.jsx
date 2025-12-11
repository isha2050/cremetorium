import React from "react";

const Loader = ({ size = "w-10 h-10", color = "border-t-blue-500" }) => {
  return (
    <div className="flex justify-center items-center mt-20">
      <div
        className={`${size} border-4 border-gray-200 ${color} rounded-full animate-spin`}
      ></div>
    </div>
  );
};

export default Loader;
