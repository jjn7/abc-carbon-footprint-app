import React from 'react';
import { carbonCategories, getScoreMessage } from '../data/carbonData';

interface Assignment {
  segmentId: string;
  categoryId: string;
}

interface ScoreDisplayProps {
  assignments: Assignment[];
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ assignments }) => {
  // Calculate score based on how well the user matched categories to appropriately sized segments
  const calculateScore = (): number => {
    let totalScore = 0;
    let maxPossibleScore = 0;

    // Define ideal segment sizes (approximate percentages based on visual size)
    const segmentSizes: { [key: string]: number } = {
      'main-foot': 35,
      'big-toe': 12,
      'second-toe': 8,
      'third-toe': 7,
      'fourth-toe': 6,
      'little-toe': 5,
      'upper-foot': 10,
      'arch': 8,
      'heel-upper': 5,
      'heel-lower': 3,
      'ankle': 1
    };

    assignments.forEach(assignment => {
      const category = carbonCategories.find(cat => cat.id === assignment.categoryId);
      const segmentSize = segmentSizes[assignment.segmentId] || 5;
      
      if (category) {
        // Calculate how close the match is (lower difference = higher score)
        const difference = Math.abs(category.percentage - segmentSize);
        const matchScore = Math.max(0, 100 - (difference * 10)); // Scale factor of 10
        totalScore += matchScore;
        maxPossibleScore += 100;
      }
    });

    return maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;
  };

  const score = calculateScore();
  const message = getScoreMessage(score);

  // Get assignment details for display
  const assignmentDetails = assignments.map(assignment => {
    const category = carbonCategories.find(cat => cat.id === assignment.categoryId);
    const segmentSizes: { [key: string]: number } = {
      'main-foot': 35, 'big-toe': 12, 'second-toe': 8, 'third-toe': 7,
      'fourth-toe': 6, 'little-toe': 5, 'upper-foot': 10, 'arch': 8,
      'heel-upper': 5, 'heel-lower': 3, 'ankle': 1
    };
    const segmentSize = segmentSizes[assignment.segmentId] || 5;
    const difference = category ? Math.abs(category.percentage - segmentSize) : 0;
    
    return {
      category,
      segmentId: assignment.segmentId,
      segmentSize,
      difference,
      isGoodMatch: difference <= 3
    };
  }).sort((a, b) => a.difference - b.difference);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="text-center mb-6">
        <div className="mb-4">
          <div className="text-4xl font-bold text-gray-800 mb-2">
            {score}%
          </div>
          <div 
            className={`text-lg font-medium ${
              score >= 80 ? 'text-green-600' : 
              score >= 60 ? 'text-yellow-600' : 
              'text-red-600'
            }`}
          >
            {message}
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
          <div 
            className={`h-4 rounded-full transition-all duration-1000 ${
              score >= 80 ? 'bg-green-500' : 
              score >= 60 ? 'bg-yellow-500' : 
              'bg-red-500'
            }`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-bold text-gray-800 mb-3">Your Matches:</h3>
        {assignmentDetails.map((detail, index) => (
          <div 
            key={index}
            className={`p-3 rounded-lg border-2 ${
              detail.isGoodMatch ? 'border-green-200 bg-green-50' : 'border-yellow-200 bg-yellow-50'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="font-medium text-gray-800">
                  {detail.category?.name}
                </div>
                <div className="text-sm text-gray-600">
                  Actual: {detail.category?.percentage}% | 
                  Segment size: ~{detail.segmentSize}%
                </div>
              </div>
              <div className={`font-bold ${detail.isGoodMatch ? 'text-green-600' : 'text-yellow-600'}`}>
                {detail.isGoodMatch ? '✓ Great!' : '~ Close'}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-bold text-blue-800 mb-2">Did you know?</h4>
        <p className="text-sm text-blue-700">
          Industry ({carbonCategories.find(c => c.id === 'industry')?.percentage}%) and 
          Electricity & Heat ({carbonCategories.find(c => c.id === 'electricity-heat')?.percentage}%) 
          are Australia's largest emission sources, together accounting for over 37% of total emissions!
        </p>
      </div>
    </div>
  );
};

export default ScoreDisplay;