import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { carbonCategories } from '../data/carbonData';

interface Assignment {
  segmentId: string;
  categoryId: string;
}

interface FootDiagramProps {
  assignments: Assignment[];
  onRemoveAssignment: (segmentId: string) => void;
  showResults: boolean;
}

// Define segments based on the new separated SVG file
interface FootSegment {
  segmentId: string;
  svgId: string;
  labelPosition: { x: number; y: number };
}

const footSegments: FootSegment[] = [
  // 5 Toes - using paths from Footprint-Solid.svg
  { segmentId: 'little-toe', svgId: 'little-toe-drop', labelPosition: { x: 26, y: 157 } },
  { segmentId: 'fourth-toe', svgId: 'fourth-toe-drop', labelPosition: { x: 46, y: 115 } },
  { segmentId: 'third-toe', svgId: 'third-toe-drop', labelPosition: { x: 85, y: 77 } },
  { segmentId: 'second-toe', svgId: 'second-toe-drop', labelPosition: { x: 135, y: 46 } },
  { segmentId: 'big-toe', svgId: 'big-toe-drop', labelPosition: { x: 194, y: 46 } },
  
  // 6 Foot Body Sections - using the separated paths from Footprint-Solid.svg
  { segmentId: 'outer-foot', svgId: 'outer-foot-drop', labelPosition: { x: 53, y: 260 } },
  { segmentId: 'upper-heel', svgId: 'upper-heel-drop', labelPosition: { x: 178, y: 432 } },
  { segmentId: 'lower-foot', svgId: 'lower-foot-drop', labelPosition: { x: 135, y: 380 } },
  { segmentId: 'mid-foot', svgId: 'mid-foot-drop', labelPosition: { x: 178, y: 193 } },
  { segmentId: 'heel-area', svgId: 'heel-area-drop', labelPosition: { x: 195, y: 350 } },
  { segmentId: 'upper-foot', svgId: 'upper-foot-drop', labelPosition: { x: 83, y: 131 } }
];

interface SVGDropZoneProps {
  segment: FootSegment;
  assignment?: Assignment;
  onRemove: () => void;
  showResults: boolean;
  children: React.ReactNode;
}

const SVGDropZone: React.FC<SVGDropZoneProps> = ({
  segment,
  assignment,
  onRemove,
  children
}) => {
  const { isOver, setNodeRef } = useDroppable({
    id: segment.segmentId,
  });

  const assignedCategory = assignment ? 
    carbonCategories.find(cat => cat.id === assignment.categoryId) : null;

  return (
    <g 
      ref={setNodeRef as any}
      onClick={assignment ? onRemove : undefined}
      style={{ cursor: assignment ? 'pointer' : 'default' }}
    >
      {/* The actual SVG path/shape */}
      {children}
      
      {/* Overlay for visual states */}
      {isOver && (
        <g>
          {React.cloneElement(children as React.ReactElement<any>, {
            fill: 'rgba(59, 130, 246, 0.4)',
            stroke: '#3B82F6',
            strokeWidth: '2',
            strokeDasharray: '5,5'
          })}
          <text
            x={segment.labelPosition.x}
            y={segment.labelPosition.y}
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="#3B82F6"
            className="pointer-events-none"
          >
            Drop Here
          </text>
        </g>
      )}
      
      {/* Assignment fill */}
      {assignedCategory && !isOver && (
        React.cloneElement(children as React.ReactElement<any>, {
          fill: assignedCategory.color + '40',
          stroke: 'none'
        })
      )}
    </g>
  );
};

const FootDiagram: React.FC<FootDiagramProps> = ({ 
  assignments, 
  onRemoveAssignment, 
  showResults 
}) => {
  const getAssignment = (segmentId: string) => 
    assignments.find(a => a.segmentId === segmentId);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
        Australia's Carbon Footprint
      </h2>
      <p className="text-sm text-gray-600 mb-6 text-center">
        {showResults 
          ? "Here's how your guesses compare to the actual data:"
          : "Drop categories onto different parts of the foot:"
        }
      </p>
      
      <div className="flex justify-center">
        <div className="relative max-w-md w-full">
          <svg 
            viewBox="0 0 243.11 515.74" 
            className="w-full h-auto"
            style={{ maxHeight: '600px' }}
          >
            <defs>
              <style>
                {`
                  .foot-outline {
                    fill: none;
                    stroke: #231f20;
                    stroke-miterlimit: 10;
                    stroke-width: 1.5px;
                  }
                `}
              </style>
            </defs>
            
            <g opacity="0.8">
              {/* Using ALL 11 paths from your Footprint-Solid.svg file */}
              
              {/* Little Toe - Line 11 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'little-toe')!}
                assignment={getAssignment('little-toe')}
                onRemove={() => onRemoveAssignment('little-toe')}
                showResults={showResults}
              >
                <path 
                  d="M36.16,152.36c3.52,12.95-1.3,25.58-10.74,28.15-1.15.32-2.32.47-3.5.47-3.57,0-7.23-1.41-10.58-4.13-4.39-3.55-7.74-8.95-9.43-15.18-1.7-6.23-1.53-12.58.45-17.87,2.01-5.37,5.67-9.02,10.29-10.28,4.62-1.25,9.62.04,14.08,3.66,4.39,3.55,7.74,8.95,9.43,15.18Z"
                  fill="rgba(249, 115, 22, 0.2)"
                  stroke="#F97316"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Fourth Toe - Line 12 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'fourth-toe')!}
                assignment={getAssignment('fourth-toe')}
                onRemove={() => onRemoveAssignment('fourth-toe')}
                showResults={showResults}
              >
                <path 
                  d="M61.86,110c3.78,13.92-1.39,27.48-11.53,30.23-1.23.33-2.47.49-3.71.49-9.05,0-18.21-8.49-21.53-20.73-3.78-13.91,1.39-27.48,11.53-30.23s21.46,6.33,25.24,20.24Z"
                  fill="rgba(239, 68, 68, 0.2)"
                  stroke="#EF4444"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Third Toe - Line 13 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'third-toe')!}
                assignment={getAssignment('third-toe')}
                onRemove={() => onRemoveAssignment('third-toe')}
                showResults={showResults}
              >
                <path 
                  d="M103.94,77.74c4.5,16.58-1.64,32.73-13.69,36-1.45.39-2.93.58-4.4.58h.01c-10.77.01-21.67-10.12-25.63-24.7-2.17-7.99-1.96-16.12.58-22.89,2.57-6.85,7.23-11.51,13.11-13.11,12.05-3.28,25.52,7.54,30.02,24.12Z"
                  fill="rgba(168, 85, 247, 0.2)"
                  stroke="#A855F7"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Second Toe - Line 14 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'second-toe')!}
                assignment={getAssignment('second-toe')}
                onRemove={() => onRemoveAssignment('second-toe')}
                showResults={showResults}
              >
                <path 
                  d="M155.67,52.13c4.98,18.33-1.81,36.19-15.14,39.81-1.6.44-3.23.65-4.86.65h0c-11.91-.01-23.96-11.21-28.34-27.33-2.4-8.83-2.18-17.83.64-25.32,2.85-7.58,8-12.72,14.5-14.49,6.51-1.77,13.55.07,19.84,5.16,6.22,5.04,10.97,12.68,13.37,21.52Z"
                  fill="rgba(34, 197, 94, 0.2)"
                  stroke="#22C55E"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Big Toe - Line 15 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'big-toe')!}
                assignment={getAssignment('big-toe')}
                onRemove={() => onRemoveAssignment('big-toe')}
                showResults={showResults}
              >
                <path 
                  d="M196.52,92.59c-.54.05-1.08.07-1.62.07h.01c-15.65.01-29.73-19.01-31.78-43.47-2.13-25.3,9.4-47,25.69-48.37.54-.05,1.08-.07,1.62-.07,15.67,0,29.72,19.01,31.77,43.47,2.13,25.3-9.4,47-25.69,48.37Z"
                  fill="rgba(59, 130, 246, 0.2)"
                  stroke="#3B82F6"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Outer Foot - Line 16 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'outer-foot')!}
                assignment={getAssignment('outer-foot')}
                onRemove={() => onRemoveAssignment('outer-foot')}
                showResults={showResults}
              >
                <path 
                  d="M53.5,260.39c5.73-4.43,31.3-22.45,50.02-7.09.26-4.75,1.82-19.49,10.93-37.05,7.93-15.29,19.6-24.51,23.46-27.29-12.4-2.87-23.03-7.46-32.43-14.05-20.47-14.26-23.05-36.94-23.37-42.19-.11.08-.22.16-.32.25-23.67,19.67-40.66,49.54-41.33,72.64h.01c-.6,19.43,5.38,38.23,13.03,54.78Z"
                  fill="rgba(6, 182, 212, 0.2)"
                  stroke="#06B6D4"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Upper Heel - Line 17 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'upper-heel')!}
                assignment={getAssignment('upper-heel')}
                onRemove={() => onRemoveAssignment('upper-heel')}
                showResults={showResults}
              >
                <path 
                  d="M238.7,432.54c-3.56-10.9-11.25-22.98-20.16-36.97-1.13-1.77-2.27-3.57-3.43-5.4-1.57,2.92-7.97,14.06-19.04,22.63-8.2,6.32-15.97,10.24-22.08,12.63-6.1,2.4-10.55,3.28-12.09,3.54l-.32.04c-.17.03-.28.04-.28.04-.27.03-2.96.39-7.81.39-4.27,0-10.23-.28-17.68-1.3-11.62-1.59-19.33-4.47-22.86-6.03,4.75,24.55,7.14,42.24,7.2,42.69,8.07,30.1,34.83,50.19,63.67,50.19,5.33,0,10.72-.69,16.09-2.12,15.27-4.12,27.73-13.88,35.1-27.48h.01c4.87-8.99,7.34-19.36,7.34-30.1,0-7.51-1.21-15.21-3.66-22.75Z"
                  fill="rgba(236, 72, 153, 0.2)"
                  stroke="#EC4899"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Lower Foot - Line 18 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'lower-foot')!}
                assignment={getAssignment('lower-foot')}
                onRemove={() => onRemoveAssignment('lower-foot')}
                showResults={showResults}
              >
                <path 
                  d="M135.99,426.66c13.54,1.85,22.25,1.2,24.51.97.53-6.27,4.31-60.16-15.7-110.15-14.46-36.22-40.95-61.79-41.22-62.04l.05-.05c-18.25-16.58-44.47,2.45-49.49,6.39,5.71,12.12,12.24,22.98,17.63,31.93h-.02s1.08,1.81,1.08,1.81c18.98,31.69,32.19,86.19,39.74,124.78,2.81,1.31,10.87,4.64,23.42,6.36Z"
                  fill="rgba(132, 204, 22, 0.2)"
                  stroke="#84CC16"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Mid Foot - Line 19 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'mid-foot')!}
                assignment={getAssignment('mid-foot')}
                onRemove={() => onRemoveAssignment('mid-foot')}
                showResults={showResults}
              >
                <path 
                  d="M178.25,193.74l-.88-.05c-12.1-.7-24.61-1.42-37.5-4.28-1.44.95-15.17,10.31-24.1,27.52-10.22,19.72-10.78,35.77-10.81,37.74,1.98,1.96,12.55,12.69,23.52,29.06,2.69-1.77,11.99-7.24,26.16-8.69,15.18-1.55,26.11.83,27.9,1.26,4.91-21.21,17.08-45.29,26.49-63.89h-.02c3.9-7.71,7.34-14.51,9.44-19.54-2.72.47-9.78,1.42-22.35,1.42-5.04,0-10.97-.15-17.85-.55Z"
                  fill="rgba(245, 158, 11, 0.2)"
                  stroke="#F59E0B"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Heel Area - Line 20 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'heel-area')!}
                assignment={getAssignment('heel-area')}
                onRemove={() => onRemoveAssignment('heel-area')}
                showResults={showResults}
              >
                <path 
                  d="M195.16,411.59c12.5-9.67,18.92-22.7,18.98-22.83l.13.07c-16.65-26.39-35.08-58.55-33.91-97.06h.01c.14-4.45.8-9.16,1.85-14.02-1.6-.39-12.36-2.77-27.42-1.23-13.66,1.4-22.88,6.77-25.48,8.45,6.03,9.15,12.12,19.96,16.9,31.93,19.81,49.49,16.45,102.73,15.83,110.49,3.62-.65,17.57-3.8,33.11-15.8Z"
                  fill="rgba(99, 102, 241, 0.2)"
                  stroke="#6366F1"
                  strokeWidth="2"
                />
              </SVGDropZone>
              
              {/* Upper Foot - Line 21 */}
              <SVGDropZone
                segment={footSegments.find(s => s.segmentId === 'upper-foot')!}
                assignment={getAssignment('upper-foot')}
                onRemove={() => onRemoveAssignment('upper-foot')}
                showResults={showResults}
              >
                <path 
                  d="M83.55,131.61c0,.27.28,26.41,22.78,42.09,9.62,6.74,20.56,11.38,33.43,14.18,12.93,2.91,25.52,3.63,37.7,4.33l.89.05c26.26,1.53,38.75-.62,40.78-1.02.13-.34.26-.67.37-.99,8.71-24.22,9.42-43.93,2.11-58.59-6.48-12.99-17.53-18.11-23.62-20.01l-.2-.03c-10.8-3.3-23.41-4.99-36.32-4.99-6.66,0-13.39.45-19.99,1.36h0c-22.38,3.11-42.36,11.26-57.97,23.62h.04Z"
                  fill="rgba(16, 185, 129, 0.2)"
                  stroke="#10B981"
                  strokeWidth="2"
                />
              </SVGDropZone>
            </g>
            
            {/* Labels */}
            {assignments.map((assignment) => {
              const category = carbonCategories.find(cat => cat.id === assignment.categoryId);
              const segment = footSegments.find(seg => seg.segmentId === assignment.segmentId);
              if (!category || !segment) return null;

              return (
                <g key={assignment.segmentId}>
                  <rect
                    x={segment.labelPosition.x - 25}
                    y={segment.labelPosition.y - 8}
                    width="50"
                    height="16"
                    fill="white"
                    fillOpacity="0.9"
                    stroke={category.color}
                    strokeWidth="1"
                    rx="8"
                  />
                  <text
                    x={segment.labelPosition.x}
                    y={segment.labelPosition.y + 2}
                    textAnchor="middle"
                    fontSize="8"
                    fontWeight="bold"
                    fill={category.color}
                    onClick={() => onRemoveAssignment(assignment.segmentId)}
                    style={{ cursor: 'pointer' }}
                  >
                    {showResults ? `${category.percentage}%` : category.name.length > 8 ? category.name.substring(0, 8) + '...' : category.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          {showResults ? (
            "Click on any segment to see details"
          ) : assignments.length === 0 ? (
            "Start by dragging a category from the right to any part of the foot"
          ) : (
            `${assignments.length}/${carbonCategories.length} categories assigned. Click to remove assignments.`
          )}
        </p>
      </div>
    </div>
  );
};

export default FootDiagram;