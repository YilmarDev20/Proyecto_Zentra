import { Search, Filter, CheckCircle2, Power, ChevronDown } from 'lucide-react';
import type { Categoria } from '../../../../types/categoria/categoria.types';

interface RecurrenteFiltersProps {
  busqueda: string;
  setBusqueda: (val: string) => void;
  filtroCat: number;
  setFiltroCat: (id: number) => void;
  filtroEstado: 'TODOS' | 'PAGADO' | 'PENDIENTE';
  setFiltroEstado: (val: 'TODOS' | 'PAGADO' | 'PENDIENTE') => void;
  filtroActivo: 'ACTIVOS' | 'INACTIVOS';
  setFiltroActivo: (val: 'ACTIVOS' | 'INACTIVOS') => void;
  categorias: Categoria[];
}

export const RecurrenteFilters = ({ 
  busqueda, setBusqueda, 
  filtroCat, setFiltroCat,
  filtroEstado, setFiltroEstado,
  filtroActivo, setFiltroActivo,
  categorias 
}: RecurrenteFiltersProps) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-4">
      
      {/* 1. Buscador Principal */}
      <div className="relative group">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400 group-focus-within:text-zentra-600 transition-colors" />
        <input 
          type="text" placeholder="Buscar suscripción..." 
          className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-zentra-500/20 transition-all outline-none"
          value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* 2. Cuadrícula de Selectores (Compacta para móvil) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        
        {/* Categoría */}
        <div className="relative">
          <Filter className="absolute left-3 top-2.5 h-4 w-4 text-zentra-600" />
          <select
            className="w-full pl-10 pr-8 py-2 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 focus:border-zentra-500 outline-none appearance-none bg-white"
            value={filtroCat} onChange={(e) => setFiltroCat(Number(e.target.value))}
          >
            <option value={0}>Categorías</option>
            {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-3 h-3 w-3 text-gray-400 pointer-events-none" />
        </div>

        {/* Estado de Pago */}
        <div className="relative">
          <CheckCircle2 className="absolute left-3 top-2.5 h-4 w-4 text-zentra-600" />
          <select
            className={`w-full pl-10 pr-8 py-2 rounded-xl border text-sm font-bold bg-white appearance-none outline-none ${
              filtroEstado === 'PAGADO' ? 'text-green-600 border-green-200' : 
              filtroEstado === 'PENDIENTE' ? 'text-orange-600 border-orange-200' : 
              'text-gray-700 border-gray-200'
            }`}
            value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value as any)}
          >
            <option value="TODOS">Todos (Pagos)</option>
            <option value="PAGADO">Pagados</option>
            <option value="PENDIENTE">Pendientes</option>
          </select>
          <ChevronDown className="absolute right-3 top-3 h-3 w-3 text-gray-400 pointer-events-none" />
        </div>

        {/* Estado Activo (Tabs responsivos) */}
        <div className="bg-gray-100 p-1 rounded-xl flex text-[11px] font-black uppercase tracking-tighter">
          <button
            onClick={() => setFiltroActivo('ACTIVOS')}
            className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 ${
              filtroActivo === 'ACTIVOS' ? 'bg-white text-zentra-600 shadow-sm' : 'text-gray-400'
            }`}
          >
            <Power className="h-3 w-3" /> Activos
          </button>
          <button
            onClick={() => setFiltroActivo('INACTIVOS')}
            className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 ${
              filtroActivo === 'INACTIVOS' ? 'bg-white text-gray-600 shadow-sm' : 'text-gray-400'
            }`}
          >
            <Power className="h-3 w-3" /> Pausados
          </button>
        </div>

      </div>
    </div>
  );
};