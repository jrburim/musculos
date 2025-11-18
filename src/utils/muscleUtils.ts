import type { Muscle } from '../types/muscle';

export const getRandomMuscle = (
  muscles: Muscle[],
  excludedNames: Set<string>
): Muscle | null => {
  const available = muscles.filter((m) => !excludedNames.has(m.nome));
  if (available.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
};

export const filterMuscles = (muscles: Muscle[], query: string): Muscle[] => {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return muscles;

  return muscles.filter(
    (m) =>
      m.nome.toLowerCase().includes(lowerQuery) ||
      m.localizacao.some((loc) => loc.toLowerCase().includes(lowerQuery)) ||
      m.funcoes.some((f) => f.toLowerCase().includes(lowerQuery)) ||
      m.obs.toLowerCase().includes(lowerQuery)
  );
};

export const sortMusclesAlphabetically = (muscles: Muscle[]): Muscle[] => {
  return [...muscles].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
};
