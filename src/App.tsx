import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
} from '@dnd-kit/core';
import {
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import FootDiagram from './components/FootDiagram';
import CategoryList from './components/CategoryList';
import ScoreDisplay from './components/ScoreDisplay';
import Header from './components/Header';
import { carbonCategories } from './data/carbonData';

interface Assignment {
  segmentId: string;
  categoryId: string;
}

function App() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const categoryId = active.id as string;
      const segmentId = over.id as string;
      
      setAssignments(prev => {
        const filtered = prev.filter(a => a.segmentId !== segmentId && a.categoryId !== categoryId);
        return [...filtered, { segmentId, categoryId }];
      });
    }
    
    setActiveId(null);
  };

  const handleRemoveAssignment = (segmentId: string) => {
    setAssignments(prev => prev.filter(a => a.segmentId !== segmentId));
  };

  const handleShowResults = () => {
    setShowResults(true);
    setGameCompleted(true);
  };

  const handleRestart = () => {
    setAssignments([]);
    setShowResults(false);
    setGameCompleted(false);
  };

  const assignedCategories = assignments.map(a => a.categoryId);
  
  const activeCategory = activeId ? carbonCategories.find(cat => cat.id === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
        <div className="max-w-7xl mx-auto">
          <Header />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            <div className="lg:col-span-2">
              <FootDiagram 
                assignments={assignments}
                onRemoveAssignment={handleRemoveAssignment}
                showResults={showResults}
              />
            </div>
            
            <div className="space-y-6">
              <CategoryList 
                categories={carbonCategories}
                assignedCategories={assignedCategories}
                gameCompleted={gameCompleted}
              />
              
              <div className="flex flex-col gap-4">
                {assignments.length === carbonCategories.length && !showResults && (
                  <button
                    onClick={handleShowResults}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg"
                  >
                    Show Results
                  </button>
                )}
                
                {showResults && (
                  <>
                    <ScoreDisplay assignments={assignments} />
                    <button
                      onClick={handleRestart}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg"
                    >
                      Play Again
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <DragOverlay>
        {activeCategory ? (
          <div
            className="p-3 rounded-lg border-2 bg-white shadow-lg cursor-move opacity-90"
            style={{
              borderColor: activeCategory.color,
              boxShadow: `0 0 20px ${activeCategory.color}40`,
            }}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-800">
                {activeCategory.name}
              </span>
              <div 
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: activeCategory.color }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {activeCategory.description}
            </p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default App;
