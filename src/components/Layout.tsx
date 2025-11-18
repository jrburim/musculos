import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm safe-area-top">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-blue-600 text-center">
            Músculos - Estudo
          </h1>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-4 py-6 pb-24">
        {children}
      </main>
    </div>
  );
};
