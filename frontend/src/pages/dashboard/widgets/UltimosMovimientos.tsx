import { ArrowRight, TrendingDown, TrendingUp, Wallet, Receipt } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Link } from 'react-router-dom';
import type { Movimiento } from '../../../types/movimiento/movimiento.types';

interface UltimosMovimientosProps {
  movimientos: Movimiento[];
}

export const UltimosMovimientos = ({ movimientos }: UltimosMovimientosProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
      {/* Cabecera del Widget */}
      <div className="p-5 border-b border-gray-50 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Últimos Movimientos</h2>
          <p className="text-xs text-gray-500">Tus transacciones más recientes</p>
        </div>
        <Link 
          to="/movimientos" 
          className="text-sm font-medium text-zentra-600 hover:text-zentra-700 flex items-center gap-1 transition-colors"
        >
          Ver todos <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Lista de Movimientos */}
      <div className="p-5 flex-1 flex flex-col gap-4">
        {movimientos.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-8">
            <Receipt className="h-10 w-10 mb-2 opacity-20" />
            <p className="text-sm">No hay movimientos recientes</p>
          </div>
        ) : (
          movimientos.map((mov) => {
            const isIngreso = mov.tipo === 'INGRESO';
            
            return (
              <div key={mov.id} className="flex items-center justify-between group">
                
                {/* Lado Izquierdo: Icono + Textos */}
                <div className="flex items-center gap-4">
                  {/* Icono circular */}
                  <div className={`p-2.5 rounded-full transition-colors ${
                    isIngreso 
                      ? 'bg-green-50 text-green-600 group-hover:bg-green-100' 
                      : 'bg-red-50 text-red-600 group-hover:bg-red-100'
                  }`}>
                    {isIngreso ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                  </div>
                  
                  {/* Detalles */}
                  <div>
                    <p className="text-sm font-bold text-gray-900 line-clamp-1">
                      {mov.descripcion || mov.nombre_categoria || 'Transferencia'}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                      <span className="capitalize">
                        {format(new Date(mov.fecha), "dd MMM, h:mm a", { locale: es })}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                      <span className="flex items-center gap-1 font-medium text-gray-600">
                        <Wallet className="h-3 w-3" /> {mov.nombre_cuenta}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Lado Derecho: Monto */}
                <div className="text-right">
                  <p className={`font-bold ${isIngreso ? 'text-green-600' : 'text-gray-900'}`}>
                    {isIngreso ? '+' : '-'} S/ {Number(mov.monto).toFixed(2)}
                  </p>
                </div>

              </div>
            );
          })
        )}
      </div>
    </div>
  );
};