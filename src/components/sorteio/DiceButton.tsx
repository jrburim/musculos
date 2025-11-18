import React from 'react';
import { Dices } from 'lucide-react';

interface DiceButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export const DiceButton: React.FC<DiceButtonProps> = ({
  onClick,
  disabled = false,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <button
        onClick={onClick}
        disabled={disabled}
        className={`
          w-24 h-24 rounded-2xl shadow-xl
          flex items-center justify-center
          transform transition-all duration-300
          ${
            disabled
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 hover:scale-110 active:scale-95 animate-pulse-slow hover:animate-bounce-slow'
          }
        `}
        aria-label="Sortear músculo"
      >
        <Dices size={48} className="text-white" />
      </button>
      <p className="mt-6 text-gray-600 text-center font-medium">
        {disabled ? 'Todos músculos excluídos' : 'Clique para sortear um músculo'}
      </p>
    </div>
  );
};
