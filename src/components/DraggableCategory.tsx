import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CarbonCategory } from '../data/carbonData';

interface DraggableCategoryProps {
  category: CarbonCategory;
}

const DraggableCategory: React.FC<DraggableCategoryProps> = ({ category }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: category.id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  const combinedStyle = {
    borderColor: category.color,
    boxShadow: isDragging ? `0 0 20px ${category.color}40` : undefined,
    ...style
  };

  return (
    <div
      ref={setNodeRef}
      style={combinedStyle}
      {...listeners}
      {...attributes}
      className={`
        p-3 rounded-lg border-2 cursor-move transition-all duration-200
        ${isDragging 
          ? 'opacity-50 scale-95 shadow-lg z-50' 
          : 'hover:shadow-md hover:scale-105'
        }
        ${isDragging ? 'bg-white' : 'bg-white hover:bg-gray-50'}
      `}
    >
      <div className="flex justify-between items-center">
        <span className="font-medium text-gray-800">
          {category.name}
        </span>
        <div 
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: category.color }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1">
        {category.description}
      </p>
    </div>
  );
};

export default DraggableCategory;