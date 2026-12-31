import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Calendar, Loader2, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from 'sonner'; // <--- IMPORTAMOS SONNER

import { Modal } from '../../../../components/ui/Modal'; 
import { metaService } from '../../../../services/metas/meta.service';
import type { Meta, MetaHistorial } from '../../../../types/meta/meta.types';

interface HistorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  meta: Meta | null;
}

export const HistorialModal = ({ isOpen, onClose, meta }: HistorialModalProps) => {
  const [historial, setHistorial] = useState<MetaHistorial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen && meta) {
      setLoading(true);
      metaService.getHistorial(meta.id)
        .then(data => setHistorial(data))
        .catch(err => {
          console.error(err);
          // --- NOTIFICACIÓN DE ERROR ---
          toast.error("Error al cargar el historial", {
            description: "Por favor, intenta nuevamente más tarde.",
            icon: <AlertCircle className="h-5 w-5 text-red-500" />
          });
        })
        .finally(() => setLoading(false));
    } else {
      setHistorial([]);
    }
  }, [isOpen, meta]);

  if (!meta) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Historial: ${meta.nombre}`}>
      <div className="min-h-[300px] max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin h-8 w-8 text-zentra-600" />
          </div>
        ) : historial.length === 0 ? (
          <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
            <p>No hay movimientos registrados aún.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {historial.map((item) => (
              <div 
                key={item.id} 
                className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg hover:shadow-sm transition-shadow"
              >
                {/* Lado Izquierdo */}
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${item.tipo === 'ABONO' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {item.tipo === 'ABONO' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {item.tipo === 'ABONO' ? 'Abono realizado' : 'Retiro de fondos'}
                    </p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(item.fecha), "d MMM yyyy - h:mm a", { locale: es })}
                    </p>
                    {item.nota && (
                      <p className="text-xs text-gray-400 mt-0.5 italic max-w-[200px] truncate">"{item.nota}"</p>
                    )}
                  </div>
                </div>

                {/* Lado Derecho */}
                <div className="text-right">
                  <p className={`font-bold ${item.tipo === 'ABONO' ? 'text-green-600' : 'text-red-600'}`}>
                    {item.tipo === 'ABONO' ? '+' : '-'} S/ {Number(item.monto).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Footer Informativo */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-xs text-gray-500">
        <span>Total Movimientos: {historial.length}</span>
        <span>Saldo Actual: S/ {Number(meta.monto_ahorrado).toFixed(2)}</span>
      </div>
    </Modal>
  );
};