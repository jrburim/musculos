import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ExcludedEmptyStateProps {
  onReset: () => void;
}

export const ExcludedEmptyState: React.FC<ExcludedEmptyStateProps> = ({
  onReset,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6">
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="text-6xl mb-4">😴</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Todos os músculos foram excluídos!
        </h2>
        <p className="text-gray-600 mb-6">
          Você marcou todos os músculos como "não vai cair na prova". Clique
          abaixo para resetar a lista e voltar a estudar.
        </p>
        <button
          onClick={onReset}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 mx-auto shadow-md"
        >
          <RotateCcw size={20} />
          Resetar Lista
        </button>
      </div>
    </div>
  );
};
