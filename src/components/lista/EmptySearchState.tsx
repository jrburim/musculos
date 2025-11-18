import React from 'react';
import { Search } from 'lucide-react';

interface EmptySearchStateProps {
  searchQuery: string;
}

export const EmptySearchState: React.FC<EmptySearchStateProps> = ({
  searchQuery,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <Search size={48} className="mx-auto text-gray-400 mb-4" />
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          Nenhum músculo encontrado
        </h3>
        <p className="text-gray-600">
          Não encontramos nenhum músculo para "{searchQuery}".
        </p>
        <p className="text-sm text-gray-500 mt-2">Tente outro termo de busca.</p>
      </div>
    </div>
  );
};
