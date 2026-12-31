import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Menu } from 'lucide-react'; // Ícono del Sandwich

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      
      {/* 1. HEADER MÓVIL (Solo visible en md y sm) */}
      <header className="lg:hidden h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sticky top-0 z-30 w-full">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="h-6 w-6" />
          </button>
          {/* Logo pequeño para el header móvil */}
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 bg-zentra-600 rounded-lg flex items-center justify-center text-white text-[10px] font-bold">Z</div>
            <span className="font-bold text-gray-800 tracking-tight">ZENTRA</span>
          </div>
        </div>
        
        {/* Espacio para una notificación o perfil rápido a la derecha si quisieras */}
        <div className="w-10 h-10 rounded-full bg-gray-100" /> 
      </header>

      {/* 2. SIDEBAR (Con lógica de apertura) */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      {/* 3. CONTENIDO PRINCIPAL */}
      <main className="flex-1 transition-all duration-300 w-full lg:ml-64 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};