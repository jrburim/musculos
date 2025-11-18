import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { Muscle } from '../../types/muscle';

interface MuscleListItemProps {
  muscle: Muscle;
  isExcluded: boolean;
  onToggleExclusion: () => void;
  onClick: () => void;
}

export const MuscleListItem: React.FC<MuscleListItemProps> = ({
  muscle,
  isExcluded,
  onToggleExclusion,
  onClick,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex items-center gap-3 hover:shadow-lg transition-shadow">
      <div className="flex-1 cursor-pointer" onClick={onClick}>
        <h3 className="font-semibold text-gray-800">{muscle.nome}</h3>
        <p className="text-sm text-gray-500 mt-1">
          {muscle.funcoes.length} {muscle.funcoes.length === 1 ? 'função' : 'funções'}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={!isExcluded}
            onChange={onToggleExclusion}
            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            onClick={(e) => e.stopPropagation()}
          />
        </label>
        <button
          onClick={onClick}
          className="text-gray-400 hover:text-blue-600 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
