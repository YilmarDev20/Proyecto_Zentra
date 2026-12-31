import { Trash2, TrendingUp, TrendingDown, Calendar, CreditCard} from 'lucide-react';
import type { Movimiento } from '../../../types/movimiento/movimiento.types';
import type { Cuenta } from '../../../types/cuenta/cuenta.types';
import type { Categoria } from '../../../types/categoria/categoria.types';

interface MovimientoItemProps {
  movimiento: Movimiento;
  cuenta?: Cuenta;
  categoria?: Categoria;
  onDelete: (id: number) => void;
}

export const MovimientoItem = ({ movimiento, cuenta, categoria, onDelete }: MovimientoItemProps) => {
  const isGasto = movimiento.tipo === 'GASTO';
  
  // --- AHORA MUESTRA FECHA Y HORA FORMATO BANCO ---
  const fechaFormateada = new Date(movimiento.fecha).toLocaleString('es-PE', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true
  });

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 hover:shadow-md transition-all flex items-center justify-between group">
      
      {/* IZQUIERDA: Icono e Info Principal */}
      <div className="flex items-center gap-4">
        {/* Icono Categoria (con su color) */}
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm shrink-0"
          style={{ backgroundColor: categoria?.color_hex || '#94a3b8' }}
        >
          {isGasto ? <TrendingDown className="h-5 w-5" /> : <TrendingUp className="h-5 w-5" />}
        </div>

        <div>
          <h4 className="font-bold text-gray-900 text-sm md:text-base">{categoria?.nombre || 'Sin categoría'}</h4>
          <p className="text-xs md:text-sm text-gray-500 flex items-center flex-wrap gap-2 mt-0.5">
            <span className="flex items-center gap-1 font-medium text-gray-600">
              <Calendar className="h-3 w-3" /> {fechaFormateada}
            </span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center gap-1">
              <CreditCard className="h-3 w-3" /> {cuenta?.nombre || 'Cuenta eliminada'}
            </span>
          </p>
          {movimiento.descripcion && (
            <p className="text-xs text-gray-400 mt-1 italic line-clamp-1 max-w-[250px]">
              {movimiento.descripcion}
            </p>
          )}
        </div>
      </div>

      {/* DERECHA: Monto y Acciones */}
      <div className="flex items-center gap-4 shrink-0">
        <div className={`text-right font-bold ${isGasto ? 'text-red-600' : 'text-green-600'}`}>
          <p className="text-base md:text-lg">
            {isGasto ? '-' : '+'} S/ {Number(movimiento.monto).toFixed(2)}
          </p>
        </div>

        {/* Botón Eliminar (Solo aparece en Hover) */}
        <button 
          onClick={() => onDelete(movimiento.id)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors md:opacity-0 group-hover:opacity-100"
          title="Eliminar Transacción"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};