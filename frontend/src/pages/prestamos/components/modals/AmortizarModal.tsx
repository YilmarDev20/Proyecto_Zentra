import { useState } from 'react';
import { DollarSign, Wallet, Loader2, Landmark } from 'lucide-react';
import { toast } from 'sonner';
import type { Prestamo, AmortizacionCreate } from '../../../../types/prestamo/prestamo.types';
import type { Cuenta } from '../../../../types/cuenta/cuenta.types';
import type { Categoria } from '../../../../types/categoria/categoria.types';

interface AmortizarModalProps {
  prestamo: Prestamo;
  cuentas: Cuenta[];
  categorias: Categoria[];
  onSubmit: (data: AmortizacionCreate) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
}

export const AmortizarModal = ({ prestamo, cuentas, categorias, onSubmit, onClose, isSaving }: AmortizarModalProps) => {
  const [monto, setMonto] = useState<number | ''>('');
  
  const [cuentaId, setCuentaId] = useState<number>(0);
  const [categoriaId, setCategoriaId] = useState<number>(0);

  const deudaRestante = Number(prestamo.monto_total) - Number(prestamo.monto_pagado);

  const tipoCategoria = prestamo.tipo === 'POR_COBRAR' ? 'INGRESO' : 'GASTO';
  const categoriasFiltradas = categorias.filter(c => c.tipo === tipoCategoria && c.estado);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const montoNum = Number(monto);
    if (!montoNum || montoNum <= 0) {
      toast.error("Monto inválido", { description: "Ingresa un monto mayor a cero." });
      return;
    }
    if (montoNum > deudaRestante) {
      toast.error("Monto excedido", { description: "El pago no puede ser mayor a la deuda restante." });
      return;
    }
    if (cuentaId === 0 || categoriaId === 0) {
      toast.warning("Datos incompletos", { description: "Debes seleccionar una Cuenta y una Categoría." });
      return;
    }

    onSubmit({
      monto: montoNum,
      crear_movimiento: true,
      cuenta_id: cuentaId,
      categoria_id: categoriaId
    });
  };

  return (
    <div className="space-y-4">
      <div className="bg-gray-50 p-4 rounded-xl text-center border border-gray-200">
        <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Deuda Restante</p>
        <p className="text-3xl font-extrabold text-gray-900 mt-1">S/ {deudaRestante.toFixed(2)}</p>
        <p className="text-xs text-gray-500 mt-2 font-medium bg-white inline-block px-3 py-1 rounded-full border border-gray-100">
          {prestamo.persona?.nombre} • {prestamo.descripcion}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5">Monto a Amortizar</label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input 
              type="number" 
              step="0.01" 
              max={deudaRestante} 
              min="0.1" 
              required 
              autoFocus
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border-2 border-gray-200 focus:border-zentra-500 focus:ring-0 text-lg font-bold transition-colors"
              placeholder="0.00"
              value={monto} 
              onChange={e => setMonto(parseFloat(e.target.value))}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          {/* AQUÍ ESTÁ LA CORRECCIÓN CSS: Eliminamos "block" y dejamos solo "flex" */}
          <label className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
            <Landmark className="h-4 w-4 text-zentra-600" />
            Origen/Destino del Dinero
          </label>
          
          <div className="grid grid-cols-1 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-1 uppercase">Cuenta</p>
              <div className="relative">
                <Wallet className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <select 
                  className="w-full pl-9 pr-4 py-2 rounded-lg border-gray-300 text-sm font-medium focus:border-zentra-500 focus:ring-0" 
                  value={cuentaId} 
                  onChange={e => setCuentaId(Number(e.target.value))}
                >
                  <option value={0}>-- Selecciona la cuenta --</option>
                  {cuentas.filter(c => c.estado).map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 mb-1 uppercase">Categoría ({tipoCategoria})</p>
              <select 
                className="w-full px-3 py-2 rounded-lg border-gray-300 text-sm font-medium focus:border-zentra-500 focus:ring-0" 
                value={categoriaId} 
                onChange={e => setCategoriaId(Number(e.target.value))}
              >
                <option value={0}>-- Selecciona la categoría --</option>
                {categoriasFiltradas.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button 
            type="button" 
            onClick={onClose} 
            className="flex-1 py-2.5 font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            disabled={isSaving} 
            className="flex-1 py-2.5 font-bold bg-zentra-600 text-white rounded-lg flex justify-center items-center gap-2 hover:bg-zentra-700 transition-colors shadow-sm disabled:opacity-70"
          >
            {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : "Confirmar Pago"}
          </button>
        </div>
      </form>
    </div>
  );
};