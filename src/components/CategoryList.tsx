import React from 'react';
import { CarbonCategory } from '../data/carbonData';
import DraggableCategory from './DraggableCategory';

interface CategoryListProps {
  categories: CarbonCategory[];
  assignedCategories: string[];
  gameCompleted: boolean;
}

const CategoryList: React.FC<CategoryListProps> = ({ 
  categories, 
  assignedCategories, 
  gameCompleted 
}) => {
  const availableCategories = categories.filter(cat => 
    !assignedCategories.includes(cat.id)
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Carbon Emission Categories
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Drag these categories to the foot segments below:
      </p>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {gameCompleted ? (
          // Show all categories with their actual percentages when game is complete
          categories.map(category => (
            <div
              key={category.id}
              className="p-3 rounded-lg border-2 border-gray-200 bg-gray-50"
              style={{ borderColor: category.color }}
            >
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-800">
                  {category.name}
                </span>
                <span className="font-bold" style={{ color: category.color }}>
                  {category.percentage}%
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {category.description}
              </p>
            </div>
          ))
        ) : (
          // Show draggable categories during game
          availableCategories.map(category => (
            <DraggableCategory
              key={category.id}
              category={category}
            />
          ))
        )}
      </div>
      
      {!gameCompleted && availableCategories.length === 0 && (
        <div className="text-center py-4">
          <p className="text-green-600 font-medium">
            All categories assigned! 🎉
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Ready to see your results?
          </p>
        </div>
      )}
    </div>
  );
};

export default CategoryList;