import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { Muscle } from '../../types/muscle';
import { MuscleListItem } from './MuscleListItem';

interface CategorySectionProps {
  category: string;
  muscles: Muscle[];
  excludedMuscles: Set<string>;
  onToggleExclusion: (muscleName: string) => void;
  onMuscleClick: (muscle: Muscle) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  category,
  muscles,
  excludedMuscles,
  onToggleExclusion,
  onMuscleClick,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-3 rounded-lg font-semibold text-left flex items-center justify-between hover:from-blue-600 hover:to-blue-700 transition-all shadow-md"
      >
        <div className="flex items-center gap-2">
          {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          <span>{category}</span>
        </div>
        <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
          {muscles.length}
        </span>
      </button>
      {isExpanded && (
        <div className="mt-3 space-y-3 animate-slide-down">
          {muscles.map((muscle) => (
            <MuscleListItem
              key={muscle.nome}
              muscle={muscle}
              isExcluded={excludedMuscles.has(muscle.nome)}
              onToggleExclusion={() => onToggleExclusion(muscle.nome)}
              onClick={() => onMuscleClick(muscle)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
