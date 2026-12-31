import { Edit2, Trash2, PlayCircle, CheckCircle2, Power, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import type { Recurrente } from '../../../types/recurrente/recurrente.types';
import type { Categoria } from '../../../types/categoria/categoria.types';
import type { Cuenta } from '../../../types/cuenta/cuenta.types';

interface RecurrenteItemProps {
  recurrente: Recurrente;
  categoria?: Categoria;
  cuenta?: Cuenta;
  pagadoInfo?: { pagado: boolean; fecha?: string | null }; 
  onEdit: (recurrente: Recurrente) => void;
  onDelete: (id: number) => void;
  onPagar: (recurrente: Recurrente) => void;
  onToggle: (recurrente: Recurrente) => void;
}

export const RecurrenteItem = ({ 
  recurrente, categoria, cuenta, pagadoInfo, onEdit, onDelete, onPagar, onToggle 
}: RecurrenteItemProps) => {
  
  const isPaid = pagadoInfo?.pagado || false;
  const isActive = recurrente.activo;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (recurrente.comentario) {
      navigator.clipboard.writeText(recurrente.comentario);
      setCopied(true);
      toast.success("Código copiado");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`p-4 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between h-full ${
      isPaid 
        ? 'bg-green-50/40 border-green-200 ring-1 ring-green-100 shadow-sm' 
        : !isActive 
          ? 'bg-gray-50 border-gray-300 border-dashed opacity-80'
          : 'bg-white border-gray-100 hover:shadow-md'
    }`}>
      
      {/* Etiquetas de Estado */}
      <div className="absolute top-0 right-0 z-10">
        {isPaid ? (
          <div className="bg-green-100 text-green-700 text-[9px] font-black px-2 py-1 rounded-bl-xl uppercase tracking-tighter">Completado</div>
        ) : !isActive ? (
          <div className="bg-gray-200 text-gray-500 text-[9px] font-black px-2 py-1 rounded-bl-xl uppercase tracking-tighter">En Pausa</div>
        ) : null}
      </div>

      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            {/* Círculo de Fecha/Estado */}
            <div className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl border transition-colors shrink-0 ${
              isPaid ? 'bg-green-100 text-green-600 border-green-200' : 
              !isActive ? 'bg-gray-200 text-gray-400 border-gray-300' : 
              'bg-zentra-50 text-zentra-600 border-zentra-100 shadow-sm'
            }`}>
              {isPaid ? <CheckCircle2 className="h-6 w-6" /> : (
                <>
                  <span className="text-[10px] font-black uppercase leading-none">Día</span>
                  <span className="text-xl font-black leading-none">{recurrente.dia_generacion}</span>
                </>
              )}
            </div>
            
            <div className="overflow-hidden">
              <h3 className={`font-bold text-base truncate ${isPaid ? 'text-green-900' : !isActive ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                {recurrente.descripcion}
              </h3>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {categoria && (
                  <span className="text-[10px] px-2 py-0.5 rounded-lg font-bold border uppercase" style={{ backgroundColor: `${categoria.color_hex}10`, borderColor: `${categoria.color_hex}30`, color: categoria.color_hex }}>
                    {categoria.nombre}
                  </span>
                )}
                {cuenta && <span className="text-[10px] px-2 py-0.5 rounded-lg bg-gray-100 text-gray-500 font-bold border border-gray-200 uppercase">{cuenta.nombre}</span>}
              </div>
            </div>
          </div>

          <div className="text-right shrink-0">
            <p className={`text-lg font-black ${isPaid ? 'text-green-700' : !isActive ? 'text-gray-400' : 'text-zentra-600'}`}>
              S/ {Number(recurrente.monto_estimado).toFixed(2)}
            </p>
          </div>
        </div>

        {/* --- CÓDIGO DE PAGO: Protagonista en el celular --- */}
        {recurrente.comentario && (
          <div className={`mt-2 mb-3 flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all ${
            isPaid ? 'bg-green-100/30 border-green-100 text-green-700' : 
            !isActive ? 'bg-gray-200/50 border-gray-200 text-gray-400' : 
            'bg-gray-50 border-gray-200 text-gray-700 shadow-inner'
          }`}>
            <div className="overflow-hidden">
              <p className="text-[9px] uppercase font-black tracking-widest opacity-60 mb-0.5">Código de Suministro</p>
              <p className="font-mono font-bold text-sm truncate uppercase">{recurrente.comentario}</p>
            </div>
            <button 
              onClick={handleCopy}
              className={`p-2 rounded-lg transition-all shrink-0 active:scale-90 ${
                copied ? 'bg-green-100 text-green-600' : 'bg-white border border-gray-200 text-gray-500 shadow-sm'
              }`}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        )}
      </div>

      {/* Botones de Acción */}
      <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-100">
        {isActive ? (
            isPaid ? (
              <div className="flex items-center gap-1.5 text-green-600 font-black text-[10px] uppercase">
                <CheckCircle2 className="h-4 w-4" /> Pagado el {new Date(pagadoInfo?.fecha!).toLocaleDateString('es-PE', {day: '2-digit', month: 'short'})}
              </div>
            ) : (
              <button onClick={() => onPagar(recurrente)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all text-xs font-black shadow-lg shadow-green-600/20 active:scale-95">
                <PlayCircle className="h-4 w-4" /> PAGAR AHORA
              </button>
            )
        ) : (
            <div className="flex items-center gap-1.5 text-gray-400 font-black text-[10px] uppercase">
              <Power className="h-4 w-4" /> Recordatorio Pausado
            </div>
        )}

        <div className="flex gap-1.5">
          <button onClick={() => onToggle(recurrente)} className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition-colors"><Power className="h-4 w-4" /></button>
          <button onClick={() => onEdit(recurrente)} className="p-2 text-gray-400 hover:text-zentra-600 hover:bg-zentra-50 rounded-xl transition-colors"><Edit2 className="h-4 w-4" /></button>
          <button onClick={() => onDelete(recurrente.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"><Trash2 className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
};