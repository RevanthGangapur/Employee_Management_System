import React from 'react';

const SummaryCard = ({ icon, text, number, bgColor = "bg-gray-200", iconBg = "bg-white" }) => {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-md shadow-md ${bgColor} text-white`}>
      <div className={`p-3 rounded-full ${iconBg}`}>
        <div className="text-2xl text-black">
          {icon}
        </div>
      </div>
      <div>
        <p className="text-sm">{text}</p>
        <p className="text-lg font-bold">{number}</p>
      </div>
    </div>
  );
};

export default SummaryCard;
