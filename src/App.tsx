import { useState } from 'react';
import type { TabType } from './types/muscle';
import { useMuscles } from './hooks/useMuscles';
import { useExcludedMuscles } from './hooks/useExcludedMuscles';
import { useToast } from './hooks/useToast';
import { Layout } from './components/Layout';
import { Navigation } from './components/Navigation';
import { Toast } from './components/shared/Toast';
import { SorteioTab } from './components/sorteio/SorteioTab';
import { ListaTab } from './components/lista/ListaTab';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('sorteio');
  const { muscles, loading } = useMuscles();
  const { excluded, toggle, clearAll } = useExcludedMuscles();
  const { toast, showToast } = useToast();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando músculos...</p>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <div className="relative">
        <div
          className={`transition-all duration-300 ${
            activeTab === 'sorteio'
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-full absolute inset-0 pointer-events-none'
          }`}
        >
          <SorteioTab
            muscles={muscles}
            excludedMuscles={excluded}
            onToggleExclusion={toggle}
            onClearExclusions={clearAll}
            onShowToast={showToast}
          />
        </div>

        <div
          className={`transition-all duration-300 ${
            activeTab === 'lista'
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-full absolute inset-0 pointer-events-none'
          }`}
        >
          <ListaTab
            muscles={muscles}
            excludedMuscles={excluded}
            onToggleExclusion={toggle}
            onShowToast={showToast}
          />
        </div>
      </div>

      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <Toast toast={toast} />
    </Layout>
  );
}

export default App;
