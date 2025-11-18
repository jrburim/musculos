import React, { useState, useMemo } from 'react';
import type { Muscle } from '../../types/muscle';
import { filterMuscles, sortMusclesAlphabetically } from '../../utils/muscleUtils';
import { SearchBar } from './SearchBar';
import { MuscleList } from './MuscleList';
import { CategorySection } from './CategorySection';
import { MuscleDetailModal } from './MuscleDetailModal';
import { EmptySearchState } from './EmptySearchState';

interface ListaTabProps {
  muscles: Muscle[];
  excludedMuscles: Set<string>;
  onToggleExclusion: (muscleName: string) => void;
  onShowToast: (message: string) => void;
}

export const ListaTab: React.FC<ListaTabProps> = ({
  muscles,
  excludedMuscles,
  onToggleExclusion,
  onShowToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<Muscle | null>(null);

  const sortedMuscles = useMemo(
    () => sortMusclesAlphabetically(muscles),
    [muscles]
  );

  const filteredMuscles = useMemo(
    () => filterMuscles(sortedMuscles, searchQuery),
    [sortedMuscles, searchQuery]
  );

  // Group muscles by primary location (first location in the array)
  const categorizedMuscles = useMemo(() => {
    const grouped = new Map<string, Muscle[]>();

    sortedMuscles.forEach((muscle) => {
      const primaryLocation = muscle.localizacao[0] || 'Outros';
      if (!grouped.has(primaryLocation)) {
        grouped.set(primaryLocation, []);
      }
      grouped.get(primaryLocation)!.push(muscle);
    });

    // Sort categories alphabetically
    return new Map([...grouped.entries()].sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')));
  }, [sortedMuscles]);

  const handleToggleExclusion = (muscleName: string) => {
    onToggleExclusion(muscleName);
    const isExcluded = excludedMuscles.has(muscleName);
    onShowToast(
      isExcluded
        ? 'Músculo adicionado ao sorteio'
        : 'Músculo removido do sorteio'
    );
  };

  const hasSearch = searchQuery.trim().length > 0;

  return (
    <div className="max-w-2xl mx-auto">
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {filteredMuscles.length === 0 && hasSearch ? (
        <EmptySearchState searchQuery={searchQuery} />
      ) : (
        <>
          {!hasSearch && (
            <div className="mb-4 text-sm text-gray-600">
              {categorizedMuscles.size} {categorizedMuscles.size === 1 ? 'categoria' : 'categorias'} • {muscles.length} músculos
            </div>
          )}

          {hasSearch && (
            <div className="mb-4 text-sm text-gray-600">
              {filteredMuscles.length} {filteredMuscles.length === 1 ? 'músculo' : 'músculos'} encontrado(s)
            </div>
          )}

          {hasSearch ? (
            <MuscleList
              muscles={filteredMuscles}
              excludedMuscles={excludedMuscles}
              onToggleExclusion={handleToggleExclusion}
              onMuscleClick={setSelectedMuscle}
            />
          ) : (
            <div className="space-y-4">
              {Array.from(categorizedMuscles.entries()).map(([category, categoryMuscles]) => (
                <CategorySection
                  key={category}
                  category={category}
                  muscles={categoryMuscles}
                  excludedMuscles={excludedMuscles}
                  onToggleExclusion={handleToggleExclusion}
                  onMuscleClick={setSelectedMuscle}
                />
              ))}
            </div>
          )}
        </>
      )}

      {selectedMuscle && (
        <MuscleDetailModal
          muscle={selectedMuscle}
          isOpen={!!selectedMuscle}
          onClose={() => setSelectedMuscle(null)}
        />
      )}
    </div>
  );
};
