import { useState } from 'react';
import { User, Building2, ShieldCheck } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';

// Importamos los componentes hijos
import { TabNegocio } from './components/TabNegocio';
import { TabSeguridad } from './components/TabSeguridad';
import { TabPerfil } from './components/TabPerfil';

export const Configuracion = () => {
  const [activeTab, setActiveTab] = useState<'PERFIL' | 'NEGOCIO' | 'SEGURIDAD'>('NEGOCIO');

  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Configuración</h1>
        <p className="text-gray-500">Personaliza tu espacio de trabajo y seguridad.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* SIDEBAR DE PESTAÑAS (NAVEGACIÓN) */}
        <div className="w-full lg:w-64 flex flex-col gap-2 h-fit">
          <TabButton 
            isActive={activeTab === 'NEGOCIO'} 
            onClick={() => setActiveTab('NEGOCIO')} 
            icon={<Building2 className="h-5 w-5" />} 
            label="Mi Negocio" 
          />
          <TabButton 
            isActive={activeTab === 'PERFIL'} 
            onClick={() => setActiveTab('PERFIL')} 
            icon={<User className="h-5 w-5" />} 
            label="Mi Perfil" 
          />
          <TabButton 
            isActive={activeTab === 'SEGURIDAD'} 
            onClick={() => setActiveTab('SEGURIDAD')} 
            icon={<ShieldCheck className="h-5 w-5" />} 
            label="Seguridad" 
          />
        </div>

        {/* ÁREA DE CONTENIDO (RENDERIZADO CONDICIONAL) */}
        <div className="flex-1">
          {activeTab === 'NEGOCIO' && <TabNegocio />}
          {activeTab === 'PERFIL' && <TabPerfil />}
          {activeTab === 'SEGURIDAD' && <TabSeguridad />}
        </div>
      </div>
    </MainLayout>
  );
};

// Componente pequeño para los botones (ayuda a no repetir clases)
const TabButton = ({ isActive, onClick, icon, label }: { isActive: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors text-left ${
      isActive 
        ? 'bg-white shadow-sm text-zentra-600 ring-1 ring-gray-200' 
        : 'text-gray-600 hover:bg-gray-50'
    }`}
  >
    {icon}
    {label}
  </button>
);