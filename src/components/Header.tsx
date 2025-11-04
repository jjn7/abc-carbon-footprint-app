import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
        Australia's Carbon Footprint
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-2">
        Interactive Educational Quiz
      </p>
      <p className="text-sm md:text-base text-gray-500 max-w-3xl mx-auto">
        Drag the carbon emission categories to different parts of the footprint. 
        Each segment represents a percentage of Australia's total emissions. 
        Try to match the categories with their actual contribution sizes!
      </p>
    </div>
  );
};

export default Header;