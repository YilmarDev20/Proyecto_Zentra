import { Search, Calendar, Filter, Wallet } from 'lucide-react';
import type { Cuenta } from '../../../../types/cuenta/cuenta.types';

interface MovimientoFiltersProps {
  filtroMes: string;
  setFiltroMes: (mes: string) => void;
  busqueda: string;
  setBusqueda: (texto: string) => void;
  filtroTipo: string;
  setFiltroTipo: (tipo: string) => void;
  filtroCuenta: number;
  setFiltroCuenta: (id: number) => void;
  cuentas: Cuenta[]; 
}

export const MovimientoFilters = ({ 
  filtroMes, setFiltroMes, 
  busqueda, setBusqueda, 
  filtroTipo, setFiltroTipo,
  filtroCuenta, setFiltroCuenta,
  cuentas
}: MovimientoFiltersProps) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-4">
      
      {/* 1. BUSCADOR PRINCIPAL (Línea delgada y limpia) */}
      <div className="relative group">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400 group-focus-within:text-zentra-600 transition-colors" />
        <input 
          type="text" 
          placeholder="Buscar concepto o categoría..." 
          className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-zentra-500/20 transition-all outline-none"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* 2. FILA DE SELECTORES (Adaptable y compacta) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        
        {/* Filtro de Mes */}
        <div className="relative">
          <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-zentra-600" />
          <input 
            type="month"
            className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 focus:border-zentra-500 outline-none transition-colors"
            value={filtroMes}
            onChange={(e) => setFiltroMes(e.target.value)}
          />
        </div>

        {/* Filtro de Tipo */}
        <div className="relative">
          <Filter className="absolute left-3 top-2.5 h-4 w-4 text-zentra-600" />
          <select
            className="w-full pl-10 pr-8 py-2 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 focus:border-zentra-500 outline-none appearance-none bg-white"
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
          >
            <option value="TODOS">Todos los Tipos</option>
            <option value="INGRESO">Solo Ingresos</option>
            <option value="GASTO">Solo Gastos</option>
          </select>
          <div className="absolute right-3 top-3 pointer-events-none text-gray-400">
            <Filter className="h-3 w-3" />
          </div>
        </div>

        {/* Filtro de Cuenta */}
        <div className="relative">
          <Wallet className="absolute left-3 top-2.5 h-4 w-4 text-zentra-600" />
          <select
            className="w-full pl-10 pr-8 py-2 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 focus:border-zentra-500 outline-none appearance-none bg-white truncate"
            value={filtroCuenta}
            onChange={(e) => setFiltroCuenta(Number(e.target.value))}
          >
            <option value={0}>Todas las Cuentas</option>
            {cuentas.filter(c => c.estado).map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </div>

      </div>
    </div>
  );
};