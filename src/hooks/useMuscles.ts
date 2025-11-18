import { useState, useEffect } from 'react';
import type { Muscle } from '../types/muscle';
import musculosData from '../assets/musculos.json';

export const useMuscles = () => {
  const [muscles, setMuscles] = useState<Muscle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate async load with a small delay for UX
    setTimeout(() => {
      setMuscles(musculosData.musculos);
      setLoading(false);
    }, 300);
  }, []);

  return { muscles, loading };
};
