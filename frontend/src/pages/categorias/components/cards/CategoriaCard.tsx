import { Pencil, Trash2, RefreshCw, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import type { Categoria } from '../../../../types/categoria/categoria.types';

interface CategoriaCardProps {
  categoria: Categoria;
  onEdit: (cat: Categoria) => void;
  onDelete: (id: number) => void;
  onReactivate: (id: number) => void;
}

export const CategoriaCard = ({ categoria, onEdit, onDelete, onReactivate }: CategoriaCardProps) => {
  const isInactive = !categoria.estado;
  const presupuesto = Number(categoria.presupuesto_mensual || 0);
  const gasto = Number(categoria.gasto_actual || 0); // En el caso de ingreso, representa lo que se ha generado
  
  // Cálculo de progreso (Solo relevante para Gastos)
  const porcentaje = presupuesto > 0 ? (gasto / presupuesto) * 100 : 0;
  const superado = gasto > presupuesto && presupuesto > 0;

  // Color de la barra según el nivel de gasto
  const getBarColor = () => {
    if (porcentaje >= 100) return 'bg-red-500';
    if (porcentaje >= 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className={`
      relative pl-5 pr-4 py-4 rounded-xl shadow-sm border transition-all group flex flex-col justify-between h-full
      ${isInactive ? 'bg-gray-50 border-gray-200 opacity-75 grayscale' : 'bg-white border-gray-100 hover:shadow-md'}
    `}>
      <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl" style={{ backgroundColor: categoria.color_hex || '#ccc' }} />

      <div className="flex flex-col gap-3">
        {/* Cabecera (Icono, Título y Botones) */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className={`shrink-0 p-2 rounded-lg mt-0.5 ${categoria.tipo === 'INGRESO' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
              {categoria.tipo === 'INGRESO' ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 truncate pr-2 text-[15px] leading-tight" title={categoria.nombre}>
                {categoria.nombre}
              </h3>
              <span className={`inline-block mt-1 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider border ${
                categoria.tipo === 'INGRESO' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'
              }`}>
                {categoria.tipo}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            {isInactive ? (
              <button onClick={() => onReactivate(categoria.id)} className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"><RefreshCw className="h-4 w-4" /></button>
            ) : (
              <>
                <button onClick={() => onEdit(categoria)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => onDelete(categoria.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="h-4 w-4" /></button>
              </>
            )}
          </div>
        </div>

        {/* --- SECCIÓN DE DATOS (Diferente según tipo) --- */}
        <div className="mt-1 pt-3 border-t border-gray-50">
          
          {/* VISTA DE GASTOS (Con Barra) */}
          {categoria.tipo === 'GASTO' && presupuesto > 0 && (
            <div>
              <div className="flex justify-between items-end mb-1.5">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Consumo Mensual</p>
                <p className={`text-xs font-bold ${superado ? 'text-red-600' : 'text-gray-700'}`}>
                  S/ {gasto.toFixed(2)} <span className="text-gray-400 font-medium text-[10px] mx-0.5">de</span> S/ {presupuesto.toFixed(2)}
                </p>
              </div>
              
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${getBarColor()}`} 
                  style={{ width: `${Math.min(porcentaje, 100)}%` }}
                />
              </div>

              {superado && (
                <p className="text-[10px] text-red-500 font-medium mt-1.5 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> Presupuesto superado
                </p>
              )}
            </div>
          )}

          {/* VISTA DE INGRESOS (Limpia, Sin Barra) */}
          {categoria.tipo === 'INGRESO' && (
             <div className="flex justify-between items-center">
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Generado el mes</p>
               <p className="text-sm font-bold text-green-600">+ S/ {gasto.toFixed(2)}</p>
             </div>
          )}

        </div>
      </div>
    </div>
  );
};