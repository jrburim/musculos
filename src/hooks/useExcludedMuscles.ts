import { useState } from 'react';
import { loadExcludedMuscles, saveExcludedMuscles } from '../utils/storage';

export const useExcludedMuscles = () => {
  const [excluded, setExcluded] = useState<Set<string>>(() =>
    loadExcludedMuscles()
  );

  const toggle = (muscleName: string) => {
    setExcluded((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(muscleName)) {
        newSet.delete(muscleName);
      } else {
        newSet.add(muscleName);
      }
      saveExcludedMuscles(newSet);
      return newSet;
    });
  };

  const clearAll = () => {
    setExcluded(new Set());
    saveExcludedMuscles(new Set());
  };

  return { excluded, toggle, clearAll };
};
