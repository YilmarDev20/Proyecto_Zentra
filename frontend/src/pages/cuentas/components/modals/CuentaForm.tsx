import { useState, useEffect } from 'react';
import { Save, Loader2 } from 'lucide-react';
import type { CuentaCreate, Cuenta } from '../../../../types/cuenta/cuenta.types';

interface CuentaFormProps {
  initialData?: Cuenta | null;
  onSubmit: (data: CuentaCreate) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
}

export const CuentaForm = ({ initialData, onSubmit, onCancel, isSaving }: CuentaFormProps) => {
  const [formData, setFormData] = useState<CuentaCreate>({
    nombre: '',
    tipo_cuenta: 'EFECTIVO',
    saldo_actual: 0,
    moneda: 'PEN',
    es_cuenta_espejo: true,
    icono: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nombre: initialData.nombre,
        tipo_cuenta: initialData.tipo_cuenta,
        saldo_actual: initialData.saldo_actual,
        moneda: initialData.moneda,
        es_cuenta_espejo: initialData.es_cuenta_espejo,
        icono: initialData.icono || ''
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Nombre de la cuenta</label>
        <input 
          type="text" required placeholder="Ej: BCP Ahorros"
          className="w-full rounded-xl border-gray-200 border p-3 text-sm focus:ring-zentra-500 focus:border-zentra-500 bg-gray-50/50"
          value={formData.nombre}
          onChange={(e) => setFormData({...formData, nombre: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Tipo</label>
          <select 
            className="w-full rounded-xl border-gray-200 border p-3 text-sm bg-white"
            value={formData.tipo_cuenta}
            onChange={(e) => setFormData({...formData, tipo_cuenta: e.target.value})}
          >
            <option value="EFECTIVO">Efectivo</option>
            <option value="CUENTA_BANCARIA">Banco</option>
            <option value="TARJETA_CREDITO">Tarjeta Crédito</option>
            <option value="AHORRO">Ahorro</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Moneda</label>
          <select 
            className="w-full rounded-xl border-gray-200 border p-3 text-sm bg-white"
            value={formData.moneda}
            onChange={(e) => setFormData({...formData, moneda: e.target.value})}
          >
            <option value="PEN">Soles (S/)</option>
            <option value="USD">Dólares ($)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Saldo Inicial</label>
        <div className="relative">
           <span className="absolute left-4 top-3 text-gray-400 font-bold">{formData.moneda === 'USD' ? '$' : 'S/'}</span>
           <input 
            type="number" required step="0.01"
            className="w-full rounded-xl border-gray-200 border p-3 pl-10 text-lg font-bold focus:ring-zentra-500 focus:border-zentra-500 bg-gray-50/50"
            value={formData.saldo_actual}
            onChange={(e) => setFormData({...formData, saldo_actual: parseFloat(e.target.value)})}
          />
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-row gap-3 pt-4">
        <button 
          type="button" onClick={onCancel}
          className="w-full py-3.5 font-bold text-gray-500 rounded-xl hover:bg-gray-100 transition-colors"
        >
          Cancelar
        </button>
        <button 
          type="submit" disabled={isSaving}
          className="w-full flex justify-center items-center py-3.5 bg-zentra-600 text-white font-bold rounded-xl hover:bg-zentra-700 shadow-lg shadow-zentra-600/20 active:scale-95 transition-all disabled:opacity-50"
        >
          {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : <><Save className="h-5 w-5 mr-2" /> Guardar Cuenta</>}
        </button>
      </div>
    </form>
  );
};