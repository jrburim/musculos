const STORAGE_KEY = 'excludedMuscles';

export const loadExcludedMuscles = (): Set<string> => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return new Set(stored ? JSON.parse(stored) : []);
  } catch {
    return new Set();
  }
};

export const saveExcludedMuscles = (excluded: Set<string>): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(excluded)));
  } catch {
    // Silent fail
  }
};

export const toggleMuscleExclusion = (
  muscleName: string,
  excluded: Set<string>
): Set<string> => {
  const newSet = new Set(excluded);
  if (newSet.has(muscleName)) {
    newSet.delete(muscleName);
  } else {
    newSet.add(muscleName);
  }
  saveExcludedMuscles(newSet);
  return newSet;
};

export const clearAllExclusions = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
