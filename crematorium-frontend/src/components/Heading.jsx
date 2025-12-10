import React from "react";

const Heading = ({ title, description, icon, bgColor = "bg-blue-100", textColor = "text-blue-600" }) => {
  return (
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-md ${bgColor}`}>
        <div className={`font-bold ${textColor}`}>
          {React.cloneElement(icon, { size: 26 })}
        </div>
      </div>
      <div>
        <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </div>
  );
};

export default Heading;
