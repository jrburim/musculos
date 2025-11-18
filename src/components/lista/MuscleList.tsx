import React from 'react';
import type { Muscle } from '../../types/muscle';
import { MuscleListItem } from './MuscleListItem';

interface MuscleListProps {
  muscles: Muscle[];
  excludedMuscles: Set<string>;
  onToggleExclusion: (muscleName: string) => void;
  onMuscleClick: (muscle: Muscle) => void;
}

export const MuscleList: React.FC<MuscleListProps> = ({
  muscles,
  excludedMuscles,
  onToggleExclusion,
  onMuscleClick,
}) => {
  return (
    <div className="space-y-3">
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
  );
};
