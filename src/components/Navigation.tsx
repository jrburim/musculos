import React from 'react';
import { Dices, List } from 'lucide-react';
import type { TabType } from '../types/muscle';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg safe-area-bottom z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-around">
          <button
            onClick={() => onTabChange('sorteio')}
            className={`flex-1 flex flex-col items-center justify-center py-3 transition-colors duration-200 ${
              activeTab === 'sorteio'
                ? 'text-blue-600'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Dices size={24} />
            <span className="text-xs mt-1 font-medium">Sorteio</span>
          </button>
          <button
            onClick={() => onTabChange('lista')}
            className={`flex-1 flex flex-col items-center justify-center py-3 transition-colors duration-200 ${
              activeTab === 'lista'
                ? 'text-blue-600'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <List size={24} />
            <span className="text-xs mt-1 font-medium">Lista</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
