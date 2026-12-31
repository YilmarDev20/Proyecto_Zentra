import { Calendar, ArrowUpRight, ArrowDownLeft, Trash2, Ban, RotateCcw } from 'lucide-react';
import type { Prestamo } from '../../../types/prestamo/prestamo.types';

interface PrestamoItemProps {
  prestamo: Prestamo;
  onAmortizar: (prestamo: Prestamo) => void;
  onDelete: (id: number) => void;
  onToggleEstado: (prestamo: Prestamo) => void;
}

export const PrestamoItem = ({ prestamo, onAmortizar, onDelete, onToggleEstado }: PrestamoItemProps) => {
  const pagado = Number(prestamo.monto_pagado);
  const total = Number(prestamo.monto_total);
  const porcentaje = Math.min(100, (pagado / total) * 100);
  const esPorCobrar = prestamo.tipo === 'POR_COBRAR';
  const isAnulado = prestamo.estado === 'ANULADO';
  const isPagado = prestamo.estado === 'PAGADO';

  return (
    <div className={`p-4 rounded-xl border shadow-sm transition-all relative group ${
      isAnulado 
        ? 'bg-gray-50 border-gray-200 opacity-75 grayscale-[0.8]' 
        : 'bg-white border-gray-100 hover:shadow-md'
    }`}>
      
      {/* Botones Flotantes (Solo visibles en Hover) */}
      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20 bg-white/80 backdrop-blur-sm p-1 rounded-lg border border-gray-100 shadow-sm">
        
        {/* Botón Anular / Reactivar */}
        {!isPagado && (
          <button 
            onClick={() => onToggleEstado(prestamo)} 
            className={`p-1.5 rounded-md transition-colors ${isAnulado ? 'text-green-600 hover:bg-green-50' : 'text-orange-400 hover:text-orange-600 hover:bg-orange-50'}`}
            title={isAnulado ? "Reactivar Deuda" : "Anular Deuda"}
          >
            {isAnulado ? <RotateCcw className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
          </button>
        )}

        {/* Botón Eliminar */}
        <button onClick={() => onDelete(prestamo.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors" title="Eliminar Definitivamente">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Cinta de Anulado (Ahora a la izquierda para no estorbar) */}
      {isAnulado && (
        <div className="absolute top-0 left-0 bg-gray-200 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-br-lg z-10">
          ANULADO
        </div>
      )}

      {/* ENCABEZADO: Agregamos 'pr-16' para dejar espacio a los botones */}
      <div className="flex justify-between items-start mb-2 pr-16">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className={`p-2 rounded-lg shrink-0 ${esPorCobrar ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
            {esPorCobrar ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownLeft className="h-5 w-5" />}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-gray-900 leading-tight truncate">{prestamo.persona?.nombre}</h3>
            <p className="text-xs text-gray-500 truncate">{prestamo.descripcion}</p>
          </div>
        </div>
      </div>

      {/* PRECIO: Ahora abajo del título para darle aire, o a la derecha pero controlado */}
      <div className="flex justify-end mb-3">
         <p className={`font-bold text-xl ${esPorCobrar ? 'text-blue-600' : 'text-red-600'} ${isAnulado && 'line-through text-gray-400'}`}>
            S/ {total.toFixed(2)}
         </p>
      </div>

      {/* Barra de Progreso */}
      <div className="mt-1">
        <div className="flex justify-between text-xs mb-1 font-medium text-gray-500">
          <span>Pagado: S/ {pagado.toFixed(2)}</span>
          <span>{isAnulado ? '---' : `${porcentaje.toFixed(0)}%`}</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${isAnulado ? 'bg-gray-300' : esPorCobrar ? 'bg-blue-500' : 'bg-red-500'}`} 
            style={{ width: isAnulado ? '0%' : `${porcentaje}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-50">
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Calendar className="h-3 w-3" />
          {new Date(prestamo.fecha_creacion).toLocaleDateString()}
        </div>
        
        {isPagado ? (
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
            COMPLETADO
          </span>
        ) : isAnulado ? (
          <span className="text-xs font-medium text-gray-400 italic">
            Cancelado
          </span>
        ) : (
          <button 
            onClick={() => onAmortizar(prestamo)}
            className="px-4 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-colors"
          >
            Amortizar / Pagar
          </button>
        )}
      </div>
    </div>
  );
};