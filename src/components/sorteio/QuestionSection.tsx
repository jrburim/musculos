import React, { useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface QuestionSectionProps {
  question: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  id: string;
}

export const QuestionSection: React.FC<QuestionSectionProps> = ({
  question,
  isExpanded,
  onToggle,
  children,
  id,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isExpanded && sectionRef.current) {
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  }, [isExpanded]);

  return (
    <div ref={sectionRef} id={id} className="mb-4">
      <button
        onClick={onToggle}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 active:scale-95 flex items-center justify-between shadow-md"
      >
        <span>{question}</span>
        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      <div
        className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${isExpanded ? 'max-h-[1000px] opacity-100 mt-4' : 'max-h-0 opacity-0'}
        `}
      >
        <div className="bg-white rounded-lg shadow-md p-6">{children}</div>
      </div>
    </div>
  );
};
