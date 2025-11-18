import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Muscle } from '../../types/muscle';

interface MuscleDetailModalProps {
  muscle: Muscle;
  isOpen: boolean;
  onClose: () => void;
}

export const MuscleDetailModal: React.FC<MuscleDetailModalProps> = ({
  muscle,
  isOpen,
  onClose,
}) => {
  const [showLocation, setShowLocation] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setShowLocation(false); // Reset location visibility when modal opens
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative bg-white w-full sm:max-w-2xl sm:rounded-2xl rounded-t-2xl max-h-[85vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h2 className="text-2xl font-bold text-blue-600">{muscle.nome}</h2>
              {!showLocation && (
                <button
                  onClick={() => setShowLocation(true)}
                  className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-full text-xs font-semibold transition-colors"
                  title="Mostrar localização"
                >
                  Onde?
                </button>
              )}
            </div>
            {showLocation && (
              <div className="flex flex-wrap gap-2 animate-fade-in">
                {muscle.localizacao.map((local, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                  >
                    {local}
                  </span>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors ml-4"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">Funções:</h3>
            <ul className="space-y-2">
              {muscle.funcoes.map((funcao, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-gray-700">{funcao}</span>
                </li>
              ))}
            </ul>
          </div>

          {muscle.obs && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Observação:</h4>
              <p className="text-gray-700 text-sm">{muscle.obs}</p>
            </div>
          )}

          <div>
            <h3 className="text-lg font-bold text-green-700 mb-2">
              Exercícios Ativos:
            </h3>
            <p className="text-gray-700">{muscle.exercicio_ativo}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-purple-700 mb-2">
              Exercícios Passivos:
            </h3>
            <p className="text-gray-700">{muscle.exercicio_passivo}</p>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full btn-primary"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
