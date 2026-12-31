import { useState, useMemo, useEffect } from 'react';
import { Save, Loader2, Wallet, Tag, Calendar, PencilLine, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import type { MovimientoCreate } from '../../../../types/movimiento/movimiento.types';
import type { Cuenta } from '../../../../types/cuenta/cuenta.types';
import type { Categoria } from '../../../../types/categoria/categoria.types';

interface MovimientoFormProps {
  cuentas: Cuenta[];
  categorias: Categoria[];
  onSubmit: (data: MovimientoCreate) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
}

// Función para obtener Fecha y Hora exacta local (Formato YYYY-MM-DDThh:mm)
const getLocalDatetime = () => {
  const tzoffset = (new Date()).getTimezoneOffset() * 60000; // Offset en milisegundos
  return (new Date(Date.now() - tzoffset)).toISOString().slice(0, 16);
};

export const MovimientoForm = ({ cuentas, categorias, onSubmit, onCancel, isSaving }: MovimientoFormProps) => {
  const [formData, setFormData] = useState<MovimientoCreate>({
    tipo: 'GASTO',
    monto: 0,
    descripcion: '',
    fecha: getLocalDatetime(), // <--- INICIA CON FECHA Y HORA EXACTA
    cuenta_id: cuentas.length > 0 ? cuentas[0].id : 0,
    categoria_id: 0
  });

  const [alertaEnVivo, setAlertaEnVivo] = useState<string | null>(null);

  const categoriasFiltradas = useMemo(() => {
    return categorias.filter(c => c.tipo === formData.tipo && c.estado);
  }, [categorias, formData.tipo]);

  useEffect(() => {
    if (formData.tipo === 'GASTO' && formData.categoria_id > 0 && formData.monto > 0) {
      const catSeleccionada = categorias.find(c => c.id === formData.categoria_id);
      
      if (catSeleccionada && catSeleccionada.presupuesto_mensual > 0) {
        const gastoProyectado = Number(catSeleccionada.gasto_actual || 0) + Number(formData.monto);
        const limite = Number(catSeleccionada.presupuesto_mensual);

        if (gastoProyectado > limite) {
          const exceso = gastoProyectado - limite;
          setAlertaEnVivo(`Con este monto superarás el presupuesto de ${catSeleccionada.nombre} por S/ ${exceso.toFixed(2)}.`);
        } else {
          setAlertaEnVivo(null); 
        }
      } else {
        setAlertaEnVivo(null);
      }
    } else {
      setAlertaEnVivo(null);
    }
  }, [formData.monto, formData.categoria_id, formData.tipo, categorias]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.monto <= 0) {
      toast.error("Monto inválido", { description: "El monto debe ser mayor a S/ 0.00" });
      return;
    }
    if (!formData.cuenta_id || formData.cuenta_id === 0) {
      toast.warning("Falta cuenta", { description: "Selecciona una cuenta para el movimiento." });
      return;
    }
    if (!formData.categoria_id || formData.categoria_id === 0) {
      toast.warning("Falta categoría", { description: "Selecciona una categoría para clasificar el gasto." });
      return;
    }

    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      
      {/* Switch Tipo (Ingreso / Gasto) */}
      <div className="flex bg-gray-100 p-1.5 rounded-xl">
        <button
          type="button"
          onClick={() => setFormData({...formData, tipo: 'GASTO', categoria_id: 0})}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
            formData.tipo === 'GASTO' ? 'bg-white text-red-600 shadow-md' : 'text-gray-500'
          }`}
        >
          GASTO
        </button>
        <button
          type="button"
          onClick={() => setFormData({...formData, tipo: 'INGRESO', categoria_id: 0})}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
            formData.tipo === 'INGRESO' ? 'bg-white text-green-600 shadow-md' : 'text-gray-500'
          }`}
        >
          INGRESO
        </button>
      </div>

      {/* Monto Grande con Alerta */}
      <div className={`p-4 rounded-xl border transition-colors ${alertaEnVivo ? 'bg-red-50/50 border-red-200' : 'bg-gray-50 border-gray-100'}`}>
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Monto del Movimiento</label>
        <div className="relative">
          <span className="absolute left-0 top-1 text-2xl font-bold text-gray-400">S/</span>
          <input 
            type="number" step="0.01" required min="0.10"
            className="w-full pl-8 bg-transparent border-none focus:ring-0 text-3xl font-extrabold text-gray-900 placeholder:text-gray-200"
            placeholder="0.00"
            autoFocus
            value={formData.monto || ''}
            onChange={(e) => setFormData({...formData, monto: parseFloat(e.target.value)})}
          />
        </div>
        
        {alertaEnVivo && (
          <div className="mt-3 flex items-start gap-1.5 text-red-600 text-xs font-semibold animate-in fade-in slide-in-from-top-1">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <p>{alertaEnVivo}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Cuenta */}
        <div>
          <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5">
            <Wallet className="h-4 w-4 text-zentra-600" /> Cuenta
          </label>
          <select 
            className="w-full rounded-lg border-gray-200 border p-2.5 bg-white text-sm focus:border-zentra-500 focus:ring-0"
            value={formData.cuenta_id}
            onChange={(e) => setFormData({...formData, cuenta_id: Number(e.target.value)})}
            required
          >
            <option value={0}>Seleccionar cuenta...</option>
            {cuentas.filter(c => c.estado).map(c => (
              <option key={c.id} value={c.id}>{c.nombre} (S/ {Number(c.saldo_actual).toFixed(2)})</option>
            ))}
          </select>
        </div>

        {/* Categoría */}
        <div>
          <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5">
            <Tag className="h-4 w-4 text-zentra-600" /> Categoría
          </label>
          <select 
            className="w-full rounded-lg border-gray-200 border p-2.5 bg-white text-sm focus:border-zentra-500 focus:ring-0"
            value={formData.categoria_id}
            onChange={(e) => setFormData({...formData, categoria_id: Number(e.target.value)})}
            required
          >
            <option value={0}>Seleccionar categoría...</option>
            {categoriasFiltradas.length > 0 ? (
              categoriasFiltradas.map(c => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))
            ) : (
              <option disabled>No hay categorías de {formData.tipo}</option>
            )}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Fecha y Hora (datetime-local) */}
        <div>
          <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5">
            <Calendar className="h-4 w-4 text-zentra-600" /> Fecha y Hora
          </label>
          <input 
            type="datetime-local" required // <--- AHORA PIDE HORA EXACTA
            className="w-full rounded-lg border-gray-200 border p-2.5 text-sm focus:border-zentra-500 focus:ring-0"
            value={formData.fecha}
            onChange={(e) => setFormData({...formData, fecha: e.target.value})}
          />
        </div>

        {/* Descripción */}
        <div>
          <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-1.5">
            <PencilLine className="h-4 w-4 text-zentra-600" /> Descripción
          </label>
          <input 
            type="text" placeholder="¿En qué gastaste?"
            className="w-full rounded-lg border-gray-200 border p-2.5 text-sm focus:border-zentra-500 focus:ring-0"
            value={formData.descripcion}
            onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
          />
        </div>
      </div>

      {/* Botones */}
      <div className="flex gap-3 pt-4">
        <button 
          type="button" onClick={onCancel}
          className="flex-1 py-3 font-medium border border-gray-200 text-gray-500 rounded-xl hover:bg-gray-50 transition-colors"
        >
          Cancelar
        </button>
        <button 
          type="submit" disabled={isSaving}
          className={`flex-1 flex justify-center items-center py-3 font-bold text-white rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50 ${
            formData.tipo === 'GASTO' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
          }`}
        >
          {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : <><Save className="h-5 w-5 mr-2" /> Registrar {formData.tipo}</>}
        </button>
      </div>
    </form>
  );
};