import { useState, useEffect } from 'react';
import { Save, Loader2, Wallet, Calendar, DollarSign } from 'lucide-react';
import type { Recurrente } from '../../../../types/recurrente/recurrente.types';
import type { Cuenta } from '../../../../types/cuenta/cuenta.types';

interface RecurrentePagoModalProps {
  isOpen: boolean;
  onClose: () => void;
  recurrente: Recurrente | null;
  cuentas: Cuenta[];
  onSubmit: (data: { cuenta_id: number; monto: number; fecha: string }) => Promise<void>;
  isSaving: boolean;
}

export const RecurrentePagoModal = ({ 
  isOpen, onClose, recurrente, cuentas, onSubmit, isSaving 
}: RecurrentePagoModalProps) => {
  
  const [monto, setMonto] = useState<number>(0);
  const [cuentaId, setCuentaId] = useState<number>(0);
  const [fecha, setFecha] = useState<string>('');

  useEffect(() => {
    if (isOpen && recurrente) {
      setMonto(Number(recurrente.monto_estimado)); // Pre-llenamos con el estimado
      // Si tiene cuenta asignada, la usamos. Si no, buscamos la primera activa
      if (recurrente.cuenta_origen_id) {
        setCuentaId(recurrente.cuenta_origen_id);
      } else if (cuentas.length > 0) {
        const ctaDefault = cuentas.find(c => c.estado) || cuentas[0];
        setCuentaId(ctaDefault.id);
      }
      // Fecha de hoy por defecto
      setFecha(new Date().toISOString().split('T')[0]);
    }
  }, [isOpen, recurrente, cuentas]);

  if (!isOpen || !recurrente) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (monto <= 0) return alert("El monto debe ser mayor a 0");
    if (cuentaId === 0) return alert("Selecciona una cuenta de pago");
    
    onSubmit({ cuenta_id: cuentaId, monto, fecha });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
        
        <h2 className="text-xl font-bold text-gray-900 mb-1">Registrar Pago</h2>
        <p className="text-sm text-gray-500 mb-6">
          Estás pagando: <span className="font-bold text-gray-700">{recurrente.descripcion}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Monto Real */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Monto Real a Pagar</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="number" step="0.01" min="0.10"
                className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 text-lg font-bold focus:ring-2 focus:ring-zentra-500 focus:border-zentra-500"
                value={monto}
                onChange={(e) => setMonto(parseFloat(e.target.value))}
                autoFocus
              />
            </div>
          </div>

          {/* Cuenta */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cuenta de Origen</label>
            <div className="relative">
              <Wallet className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 bg-white"
                value={cuentaId}
                onChange={(e) => setCuentaId(Number(e.target.value))}
              >
                {cuentas.filter(c => c.estado).map(c => (
                  <option key={c.id} value={c.id}>
                    {c.nombre} (Saldo: {c.moneda} {c.saldo_actual})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Fecha */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fecha del Pago</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input 
                type="date"
                className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 py-2.5 bg-green-600 text-white rounded-lg font-medium flex justify-center items-center gap-2 hover:bg-green-700 transition-colors"
            >
              {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : <Save className="h-5 w-5" />}
              Confirmar Pago
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};