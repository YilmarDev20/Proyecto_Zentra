import { useState, useEffect } from 'react';
import { Loader2, Calendar, FileText } from 'lucide-react';
import type { Recurrente, RecurrenteCreate } from '../../../../types/recurrente/recurrente.types';
import type { Categoria } from '../../../../types/categoria/categoria.types';
import type { Cuenta } from '../../../../types/cuenta/cuenta.types';

interface RecurrenteFormProps {
  initialData?: Recurrente | null;
  categorias: Categoria[]; 
  cuentas: Cuenta[];
  onSubmit: (data: RecurrenteCreate) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
}

export const RecurrenteForm = ({ initialData, categorias, cuentas, onSubmit, onCancel, isSaving }: RecurrenteFormProps) => {
  const [formData, setFormData] = useState<RecurrenteCreate>({
    descripcion: '',
    monto_estimado: 0,
    dia_generacion: 1,
    categoria_id: 0,
    cuenta_origen_id: null,
    comentario: '',
    activo: true
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        descripcion: initialData.descripcion,
        monto_estimado: Number(initialData.monto_estimado),
        dia_generacion: initialData.dia_generacion,
        categoria_id: initialData.categoria_id,
        cuenta_origen_id: initialData.cuenta_origen_id || null, 
        comentario: initialData.comentario || '', 
        activo: initialData.activo
      });
    } else {
      if (categorias.length > 0) {
        setFormData(prev => ({ ...prev, categoria_id: categorias[0].id }));
      }
    }
  }, [initialData, categorias]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.descripcion.trim()) return alert("Descripción requerida");
    if (formData.monto_estimado <= 0) return alert("El monto debe ser mayor a 0");
    if (formData.dia_generacion < 1 || formData.dia_generacion > 31) return alert("Día inválido (1-31)");
    if (formData.categoria_id === 0) return alert("Debes seleccionar una categoría");

    const payload = {
      ...formData,
      cuenta_origen_id: formData.cuenta_origen_id ? Number(formData.cuenta_origen_id) : null,
      comentario: formData.comentario?.trim() || null
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      
      {/* Descripción */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Descripción del Pago</label>
        <input 
          type="text" required placeholder="Ej: Internet Fibra, Netflix, Luz..."
          className="w-full rounded-lg border-gray-300 border p-2.5 focus:border-zentra-500 focus:ring-0"
          value={formData.descripcion}
          onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Monto */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Monto Aprox (S/)</label>
          <input 
            type="number" required min="0.1" step="0.01"
            className="w-full rounded-lg border-gray-300 border p-2.5 font-bold focus:border-zentra-500 focus:ring-0"
            value={formData.monto_estimado || ''}
            onChange={(e) => setFormData({...formData, monto_estimado: parseFloat(e.target.value)})}
          />
        </div>
        
        {/* Día del Mes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Día de Pago (1-31)</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input 
              type="number" required min="1" max="31"
              className="w-full rounded-lg border-gray-300 border p-2.5 pl-9 focus:border-zentra-500 focus:ring-0"
              value={formData.dia_generacion}
              onChange={(e) => setFormData({...formData, dia_generacion: parseInt(e.target.value)})}
            />
          </div>
        </div>
      </div>

      {/* Categoría */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Categoría (Gasto)</label>
        <select
          className="w-full rounded-lg border-gray-300 border p-2.5 bg-white focus:border-zentra-500 focus:ring-0"
          value={formData.categoria_id}
          onChange={(e) => setFormData({...formData, categoria_id: Number(e.target.value)})}
        >
          <option value={0} disabled>Selecciona una categoría</option>
          {categorias.filter(c => c.estado).map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.nombre} ({cat.tipo})
            </option>
          ))}
        </select>
      </div>

      {/* --- NUEVO CAMPO: COMENTARIO/CÓDIGO PAGO (CORREGIDO CSS) --- */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
          <FileText className="h-4 w-4 text-zentra-600" />
          Código o Referencia de Pago <span className="text-gray-400 text-xs font-normal">(Opcional)</span>
        </label>
        <input 
          type="text" placeholder="Ej: Nro de Suministro, CIP, Link de pago..."
          className="w-full rounded-lg border-gray-300 border p-2.5 text-sm focus:border-zentra-500 focus:ring-0 bg-gray-50/50"
          value={formData.comentario || ''}
          onChange={(e) => setFormData({...formData, comentario: e.target.value})}
        />
        <p className="text-xs text-gray-400 mt-1">Este código aparecerá en la tarjeta para que puedas copiarlo fácilmente al pagar.</p>
      </div>

      {/* Cuenta Origen (Opcional) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Cuenta de Pago (Opcional)</label>
        <select
          className="w-full rounded-lg border-gray-300 border p-2.5 bg-white focus:border-zentra-500 focus:ring-0"
          value={formData.cuenta_origen_id || ''}
          onChange={(e) => setFormData({...formData, cuenta_origen_id: e.target.value ? Number(e.target.value) : null})}
        >
          <option value="">-- Sin cuenta asignada --</option>
          {cuentas.filter(c => c.estado).map(cta => (
            <option key={cta.id} value={cta.id}>
              {cta.nombre} (Saldo: {cta.moneda} {cta.saldo_actual})
            </option>
          ))}
        </select>
      </div>

      {/* Checkbox Activo */}
      <div className="flex items-center gap-2 pt-2 pb-1">
        <input 
          type="checkbox" id="activo"
          className="w-4 h-4 text-zentra-600 rounded border-gray-300 focus:ring-zentra-500"
          checked={formData.activo}
          onChange={(e) => setFormData({...formData, activo: e.target.checked})}
        />
        <label htmlFor="activo" className="text-sm font-medium text-gray-700 cursor-pointer">Recordatorio Activo</label>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="flex-1 py-3 font-medium border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">Cancelar</button>
        <button type="submit" disabled={isSaving} className="flex-1 py-3 font-bold bg-zentra-600 text-white rounded-lg flex justify-center items-center hover:bg-zentra-700 transition-colors shadow-sm disabled:opacity-70">
          {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : (initialData ? 'Guardar Cambios' : 'Crear Recordatorio')}
        </button>
      </div>
    </form>
  );
};