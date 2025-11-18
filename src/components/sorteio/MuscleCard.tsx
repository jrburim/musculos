import React, { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { Muscle } from '../../types/muscle';
import { QuestionSection } from './QuestionSection';

interface MuscleCardProps {
  muscle: Muscle;
  onBack: () => void;
  onExclude: () => void;
}

export const MuscleCard: React.FC<MuscleCardProps> = ({
  muscle,
  onBack,
  onExclude,
}) => {
  const [expandedSections, setExpandedSections] = useState({
    funcoes: false,
    exercicios: false,
  });
  const [showLocation, setShowLocation] = useState(false);

  const toggleSection = (section: 'funcoes' | 'exercicios') => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="animate-slide-right">
      <div className="bg-white rounded-xl shadow-xl p-6 mb-6">
        <h2 className="text-3xl font-bold text-blue-600 text-center mb-4">
          {muscle.nome}
        </h2>
        <div className="flex flex-wrap gap-2 justify-center items-center">
          {!showLocation ? (
            <button
              onClick={() => setShowLocation(true)}
              className="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-full text-sm font-semibold transition-colors shadow-sm"
              title="Mostrar localização"
            >
              Onde?
            </button>
          ) : (
            <div className="flex flex-wrap gap-2 justify-center animate-fade-in">
              {muscle.localizacao.map((local, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full"
                >
                  {local}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <QuestionSection
        id="funcoes-section"
        question="Quais são suas funções?"
        isExpanded={expandedSections.funcoes}
        onToggle={() => toggleSection('funcoes')}
      >
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            As funções do músculo {muscle.nome} são:
          </h3>
          <ul className="space-y-2 mb-4">
            {muscle.funcoes.map((funcao, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span className="text-gray-700">{funcao}</span>
              </li>
            ))}
          </ul>
          {muscle.obs && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Observação:</h4>
              <p className="text-gray-700 text-sm">{muscle.obs}</p>
            </div>
          )}
        </div>
      </QuestionSection>

      <QuestionSection
        id="exercicios-section"
        question="Quais exercícios para fortalecimento?"
        isExpanded={expandedSections.exercicios}
        onToggle={() => toggleSection('exercicios')}
      >
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Para fortalecer o músculo {muscle.nome}, podemos fazer os exercícios:
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-green-700 mb-2">Ativo:</h4>
              <p className="text-gray-700">{muscle.exercicio_ativo}</p>
            </div>
            <div>
              <h4 className="font-semibold text-purple-700 mb-2">Passivo:</h4>
              <p className="text-gray-700">{muscle.exercicio_passivo}</p>
            </div>
          </div>
        </div>
      </QuestionSection>

      <div className="flex gap-3 mt-6">
        <button
          onClick={onBack}
          className="flex-1 bg-white border-2 border-blue-500 text-blue-500 hover:bg-blue-50 font-semibold py-3 px-6 rounded-lg transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
        >
          <RotateCcw size={20} />
          Voltar
        </button>
        <button
          onClick={onExclude}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 shadow-md"
        >
          <X size={20} />
          Não vai cair na prova
        </button>
      </div>
    </div>
  );
};
