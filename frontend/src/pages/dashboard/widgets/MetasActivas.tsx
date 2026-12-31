import { Target, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { MetaDashboard } from '../../../types/dashboard/dashboard.types';

interface MetasActivasProps {
  metas: MetaDashboard[];
}

export const MetasActivas = ({ metas }: MetasActivasProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
      <div className="p-5 border-b border-gray-50 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Target className="h-5 w-5 text-zentra-600" /> Metas de Ahorro
          </h2>
          <p className="text-xs text-gray-500">Tus objetivos más cercanos</p>
        </div>
        <Link to="/metas" className="text-sm font-medium text-zentra-600 hover:text-zentra-700">
          <ChevronRight className="h-5 w-5" />
        </Link>
      </div>

      <div className="p-5 flex-1 flex flex-col gap-5">
        {metas.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-6">
            <Target className="h-10 w-10 mb-2 opacity-20" />
            <p className="text-sm">No tienes metas activas.</p>
          </div>
        ) : (
          metas.map((meta) => (
            <div key={meta.id}>
              <div className="flex justify-between items-end mb-1">
                <p className="text-sm font-bold text-gray-900">{meta.nombre}</p>
                <p className="text-xs font-bold text-zentra-600">{meta.porcentaje}%</p>
              </div>
              
              <div className="w-full bg-gray-100 rounded-full h-2 mb-1 overflow-hidden">
                <div 
                  className="bg-zentra-500 h-2 rounded-full transition-all duration-1000" 
                  style={{ width: `${meta.porcentaje}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between text-xs text-gray-500">
                <span>S/ {Number(meta.monto_ahorrado).toFixed(2)}</span>
                <span>Objetivo: S/ {Number(meta.monto_objetivo).toFixed(2)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};