export interface CarbonCategory {
  id: string;
  name: string;
  percentage: number;
  color: string;
  description: string;
}

export const carbonCategories: CarbonCategory[] = [
  {
    id: 'industry',
    name: 'Industry',
    percentage: 19.5,
    color: '#EF4444',
    description: 'Manufacturing, mining, and industrial processes'
  },
  {
    id: 'electricity-heat',
    name: 'Electricity and Heat',
    percentage: 18,
    color: '#F97316',
    description: 'Power generation from fossil fuels'
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    percentage: 15,
    color: '#22C55E',
    description: 'Livestock, crops, and farming practices'
  },
  {
    id: 'road-transport',
    name: 'Road Transportation',
    percentage: 10,
    color: '#3B82F6',
    description: 'Cars, trucks, buses, and motorcycles'
  },
  {
    id: 'land-use',
    name: 'Land Use Change and Forestry',
    percentage: 9,
    color: '#8B5CF6',
    description: 'Deforestation and land conversion'
  },
  {
    id: 'other-energy',
    name: 'Other Energy',
    percentage: 9.5,
    color: '#06B6D4',
    description: 'Energy not elsewhere specified'
  },
  {
    id: 'buildings',
    name: 'Buildings',
    percentage: 6.4,
    color: '#F59E0B',
    description: 'Residential and commercial buildings'
  },
  {
    id: 'fuel-production',
    name: 'Fuel Production and Transmission',
    percentage: 4.2,
    color: '#84CC16',
    description: 'Oil and gas extraction and distribution'
  },
  {
    id: 'non-road-transport',
    name: 'Non-road Transportation',
    percentage: 2.5,
    color: '#EC4899',
    description: 'Aviation, shipping, and rail transport'
  },
  {
    id: 'petroleum-refining',
    name: 'Petroleum Refining',
    percentage: 2.5,
    color: '#10B981',
    description: 'Oil refining and processing'
  },
  {
    id: 'landfill-waste',
    name: 'Landfill, Waste',
    percentage: 1.4,
    color: '#6366F1',
    description: 'Waste management and landfills'
  }
];

export interface FootSegment {
  id: string;
  name: string;
  path: string;
  assignedCategory?: string;
}

export const footSegments: FootSegment[] = [
  {
    id: 'big-toe',
    name: 'Big Toe',
    path: 'M347.3,206.5'
  },
  {
    id: 'second-toe',
    name: 'Second Toe', 
    path: 'M286.3,218.2'
  },
  {
    id: 'third-toe',
    name: 'Third Toe',
    path: 'M236.9,243.2'
  },
  {
    id: 'fourth-toe',
    name: 'Fourth Toe',
    path: 'M198.3,274.6'
  },
  {
    id: 'little-toe',
    name: 'Little Toe',
    path: 'M173.9,316.6'
  },
  {
    id: 'upper-foot',
    name: 'Upper Foot',
    path: 'M237.5,291.3'
  },
  {
    id: 'arch',
    name: 'Arch',
    path: 'M207.5,421.6'
  },
  {
    id: 'heel-upper',
    name: 'Upper Heel',
    path: 'M337.3,436.8'
  },
  {
    id: 'heel-lower',
    name: 'Lower Heel',
    path: 'M265.8,580.1'
  },
  {
    id: 'ankle',
    name: 'Ankle',
    path: 'M369.5,548.8'
  },
  {
    id: 'main-foot',
    name: 'Main Foot',
    path: 'M352.7,270.6'
  }
];

export const getScoreMessage = (accuracy: number): string => {
  if (accuracy >= 90) return "Excellent! You really know Australia's carbon footprint!";
  if (accuracy >= 80) return "Great job! You have a good understanding of emissions sources.";
  if (accuracy >= 70) return "Well done! Room for improvement but solid knowledge.";
  if (accuracy >= 60) return "Not bad! Keep learning about carbon emissions.";
  return "Keep exploring! There's much to learn about Australia's carbon footprint.";
};