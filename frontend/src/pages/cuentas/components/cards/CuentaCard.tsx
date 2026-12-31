import { Wallet, Pencil, Trash2, RefreshCw, CreditCard, Banknote, Landmark } from 'lucide-react';
import type { Cuenta } from '../../../../types/cuenta/cuenta.types';

interface CuentaCardProps {
  cuenta: Cuenta;
  onEdit: (cuenta: Cuenta) => void;
  onDelete: (id: number) => void;
  onReactivate: (id: number) => void;
}

export const CuentaCard = ({ cuenta, onEdit, onDelete, onReactivate }: CuentaCardProps) => {
  const isInactive = !cuenta.estado;

  // Elegir icono según tipo
  const getIcon = () => {
    switch(cuenta.tipo_cuenta) {
      case 'TARJETA_CREDITO': return <CreditCard className="h-5 w-5 md:h-6 md:w-6" />;
      case 'EFECTIVO': return <Banknote className="h-5 w-5 md:h-6 md:w-6" />;
      case 'CUENTA_BANCARIA': return <Landmark className="h-5 w-5 md:h-6 md:w-6" />;
      default: return <Wallet className="h-5 w-5 md:h-6 md:w-6" />;
    }
  };

  return (
    <div className={`
      relative p-4 md:p-6 rounded-2xl shadow-sm border transition-all flex flex-col justify-between
      ${isInactive ? 'bg-gray-50 border-gray-200 opacity-75 grayscale' : 'bg-white border-gray-100 hover:shadow-md'}
    `}>
      <div className="flex justify-between items-start mb-3">
        <div className={`p-2.5 rounded-xl ${isInactive ? 'bg-gray-200 text-gray-500' : 'bg-zentra-50 text-zentra-600 border border-zentra-100'}`}>
          {getIcon()}
        </div>
        <span className="text-[10px] font-extrabold px-2 py-1 bg-gray-100 text-gray-500 rounded-lg tracking-widest">
          {cuenta.moneda}
        </span>
      </div>
      
      <div className="mb-4">
        <h3 className="font-bold text-gray-900 text-base md:text-lg truncate mb-0.5" title={cuenta.nombre}>
          {cuenta.nombre}
        </h3>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{cuenta.tipo_cuenta.replace('_', ' ')}</p>
        <p className={`text-xl md:text-2xl font-black mt-2 ${isInactive ? 'text-gray-400' : 'text-zentra-600'}`}>
          {cuenta.moneda === 'USD' ? '$' : 'S/'} {Number(cuenta.saldo_actual).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
        </p>
      </div>

      <div className="flex justify-end gap-2 pt-3 border-t border-gray-50">
        {isInactive ? (
          <button 
            onClick={() => onReactivate(cuenta.id)}
            className="flex items-center text-xs font-bold text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl transition-colors"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            RESTAURAR
          </button>
        ) : (
          <>
            <button 
              onClick={() => onEdit(cuenta)}
              className="p-2.5 text-gray-400 hover:text-zentra-600 hover:bg-zentra-50 rounded-xl transition-colors"
              title="Editar"
            >
              <Pencil className="h-5 w-5" />
            </button>
            <button 
              onClick={() => onDelete(cuenta.id)}
              className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
              title="Eliminar"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};