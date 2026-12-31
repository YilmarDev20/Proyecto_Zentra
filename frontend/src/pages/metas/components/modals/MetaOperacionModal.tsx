import { useState, useEffect } from 'react';
import { Save, Loader2, Wallet } from 'lucide-react';
import type { Meta } from '../../../../types/meta/meta.types';
import type { Cuenta } from '../../../../types/cuenta/cuenta.types'; // <--- Usamos TUS tipos

interface MetaOperacionModalProps {
  isOpen: boolean;
  onClose: () => void;
  tipo: 'ABONAR' | 'RETIRAR';
  meta: Meta | null;
  cuentas: Cuenta[]; // Recibe las cuentas disponibles
  onSubmit: (cuentaId: number, monto: number) => Promise<void>;
  isSaving: boolean;
}

export const MetaOperacionModal = ({ 
  isOpen, onClose, tipo, meta, cuentas, onSubmit, isSaving 
}: MetaOperacionModalProps) => {
  const [monto, setMonto] = useState<number>(0);
  const [cuentaId, setCuentaId] = useState<number>(0);

  // Resetear formulario al abrir
  useEffect(() => {
    if (isOpen) {
      setMonto(0);
      // Seleccionar la primera cuenta activa por defecto
      const cuentaDefault = cuentas.find(c => c.estado);
      setCuentaId(cuentaDefault ? cuentaDefault.id : 0);
    }
  }, [isOpen, cuentas]);

  if (!isOpen || !meta) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (monto <= 0) return alert("El monto debe ser mayor a 0");
    if (cuentaId === 0) return alert("Selecciona una cuenta");
    
    onSubmit(cuentaId, monto);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
        
        <h2 className="text-xl font-bold text-gray-900 mb-1">
          {tipo === 'ABONAR' ? 'Abonar a la Meta' : 'Retirar de la Meta'}
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          {tipo === 'ABONAR' 
            ? `Transfiere dinero de una cuenta a "${meta.nombre}".` 
            : `El dinero volverá a tu cuenta disponible.`}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* 1. Selección de Cuenta */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {tipo === 'ABONAR' ? 'Origen (Billetera)' : 'Destino (Billetera)'}
            </label>
            <div className="relative">
              <Wallet className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-zentra-500 focus:border-zentra-500"
                value={cuentaId}
                onChange={(e) => setCuentaId(Number(e.target.value))}
              >
                {cuentas.filter(c => c.estado).map(c => (
                  <option key={c.id} value={c.id}>
                    {c.nombre} (Saldo: S/ {c.saldo_actual})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 2. Monto */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Monto a mover</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500 font-bold">S/</span>
              <input
                type="number" step="0.01" min="0.10"
                className="w-full pl-8 pr-3 py-2.5 rounded-lg border border-gray-300 text-lg font-bold focus:ring-2 focus:ring-zentra-500 focus:border-zentra-500"
                value={monto}
                onChange={(e) => setMonto(parseFloat(e.target.value))}
                autoFocus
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
              className={`flex-1 py-2.5 text-white rounded-lg font-medium flex justify-center items-center gap-2 transition-colors ${
                tipo === 'ABONAR' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : <Save className="h-5 w-5" />}
              Confirmar
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};