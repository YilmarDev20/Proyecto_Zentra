import { Target, Calendar, TrendingUp, TrendingDown, Trash2, Pencil, CheckCircle2, History } from 'lucide-react'; // <--- IMPORTAR History
import type { Meta } from '../../../types/meta/meta.types';

interface MetaItemProps {
  meta: Meta;
  onAbonar: (meta: Meta) => void;
  onRetirar: (meta: Meta) => void;
  onEdit: (meta: Meta) => void;
  onDelete: (id: number) => void;
  onViewHistory: (meta: Meta) => void; // <--- NUEVA PROP
}

export const MetaItem = ({ meta, onAbonar, onRetirar, onEdit, onDelete, onViewHistory }: MetaItemProps) => {
  const porcentaje = Math.min(100, (meta.monto_ahorrado / meta.monto_objetivo) * 100);
  const isCompleted = porcentaje >= 100;
  
  const fechaFormateada = meta.fecha_limite 
    ? new Date(meta.fecha_limite).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })
    : 'Sin fecha límite';

  return (
    <div className={`p-5 rounded-xl border shadow-sm transition-all relative group bg-white ${isCompleted ? 'border-green-200 ring-1 ring-green-100' : 'border-gray-100 hover:shadow-md'}`}>
      
      {/* Botones Flotantes */}
      <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 backdrop-blur-sm p-1 rounded-lg shadow-sm border border-gray-100">
        {/* NUEVO: Botón Historial */}
        <button 
          onClick={() => onViewHistory(meta)}
          className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
          title="Ver Historial"
        >
          <History className="h-4 w-4" />
        </button>
        
        <div className="w-px h-4 bg-gray-200 mx-1 self-center"></div>

        {/* Editar */}
        <button 
          onClick={() => onEdit(meta)}
          className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          title="Editar Meta"
        >
          <Pencil className="h-4 w-4" />
        </button>
        {/* Eliminar */}
        <button 
          onClick={() => onDelete(meta.id)}
          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Eliminar Meta"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Cabecera */}
      <div className="flex items-start gap-4 mb-4">
        <div className={`p-3 rounded-lg transition-colors ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
          {isCompleted ? <CheckCircle2 className="h-6 w-6" /> : <Target className="h-6 w-6" />}
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-lg">{meta.nombre}</h3>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <Calendar className="h-3 w-3" /> {fechaFormateada}
          </p>
        </div>
      </div>

      {/* Números */}
      <div className="flex justify-between items-end mb-2">
        <div>
          <span className="text-xs text-gray-400 uppercase font-bold">Ahorrado</span>
          <p className={`text-2xl font-bold ${isCompleted ? 'text-green-600' : 'text-gray-900'}`}>
            S/ {Number(meta.monto_ahorrado).toFixed(2)}
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-400 uppercase font-bold">Objetivo</span>
          <p className="text-sm font-medium text-gray-600">S/ {Number(meta.monto_objetivo).toFixed(2)}</p>
        </div>
      </div>

      {/* Barra de Progreso */}
      <div className="w-full bg-gray-100 rounded-full h-2.5 mb-6 overflow-hidden">
        <div 
          className={`h-2.5 rounded-full transition-all duration-1000 ${isCompleted ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-blue-500'}`} 
          style={{ width: `${porcentaje}%` }}
        ></div>
      </div>

      {/* Botones de Acción */}
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => onAbonar(meta)}
          disabled={isCompleted} 
          className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-colors text-sm font-medium ${
            isCompleted 
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
            : 'bg-zentra-50 text-zentra-700 hover:bg-zentra-100'
          }`}
        >
          <TrendingUp className="h-4 w-4" /> {isCompleted ? '¡Logrado!' : 'Abonar'}
        </button>
        
        <button 
          onClick={() => onRetirar(meta)}
          disabled={meta.monto_ahorrado <= 0}
          className="flex items-center justify-center gap-2 py-2 px-3 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <TrendingDown className="h-4 w-4" /> Retirar
        </button>
      </div>
    </div>
  );
};