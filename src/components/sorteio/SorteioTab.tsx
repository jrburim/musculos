import React, { useState, useEffect } from 'react';
import type { Muscle } from '../../types/muscle';
import { getRandomMuscle } from '../../utils/muscleUtils';
import { DiceButton } from './DiceButton';
import { MuscleCard } from './MuscleCard';
import { ExcludedEmptyState } from './ExcludedEmptyState';

interface SorteioTabProps {
  muscles: Muscle[];
  excludedMuscles: Set<string>;
  onToggleExclusion: (muscleName: string) => void;
  onClearExclusions: () => void;
  onShowToast: (message: string) => void;
}

export const SorteioTab: React.FC<SorteioTabProps> = ({
  muscles,
  excludedMuscles,
  onToggleExclusion,
  onClearExclusions,
  onShowToast,
}) => {
  const [currentMuscle, setCurrentMuscle] = useState<Muscle | null>(null);

  const availableMuscles = muscles.filter((m) => !excludedMuscles.has(m.nome));
  const allExcluded = availableMuscles.length === 0;

  const drawRandomMuscle = () => {
    const muscle = getRandomMuscle(muscles, excludedMuscles);
    setCurrentMuscle(muscle);
    // Scroll to top when drawing a new muscle
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  };

  const handleBack = () => {
    setCurrentMuscle(null);
    // Scroll to top when going back
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExclude = () => {
    if (!currentMuscle) return;

    onToggleExclusion(currentMuscle.nome);
    onShowToast('Músculo removido');

    // Auto-draw next muscle
    const newExcluded = new Set(excludedMuscles).add(currentMuscle.nome);
    const newAvailable = muscles.filter((m) => !newExcluded.has(m.nome));

    if (newAvailable.length > 0) {
      const nextMuscle = getRandomMuscle(muscles, newExcluded);
      setCurrentMuscle(nextMuscle);
      // Scroll to top for the new muscle
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else {
      setCurrentMuscle(null);
    }
  };

  const handleReset = () => {
    onClearExclusions();
    setCurrentMuscle(null);
    onShowToast('Lista resetada! Todos os músculos disponíveis novamente');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Reset muscle if it becomes excluded externally (from Lista tab)
    if (currentMuscle && excludedMuscles.has(currentMuscle.nome)) {
      setCurrentMuscle(null);
    }
  }, [excludedMuscles, currentMuscle]);

  if (allExcluded) {
    return <ExcludedEmptyState onReset={handleReset} />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      {!currentMuscle ? (
        <DiceButton onClick={drawRandomMuscle} disabled={allExcluded} />
      ) : (
        <MuscleCard
          muscle={currentMuscle}
          onBack={handleBack}
          onExclude={handleExclude}
        />
      )}
    </div>
  );
};
