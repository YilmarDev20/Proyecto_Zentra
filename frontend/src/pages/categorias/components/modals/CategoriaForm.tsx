import { useState, useEffect } from 'react';
import { Save, Loader2 } from 'lucide-react';
import type { CategoriaCreate, Categoria } from '../../../../types/categoria/categoria.types';

interface CategoriaFormProps {
  initialData?: Categoria | null;
  onSubmit: (data: CategoriaCreate) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
}

// Colores predefinidos para la UI (Evitamos input color nativo feo)
const PRESET_COLORS = [
  "#EF4444", "#F97316", "#F59E0B", "#84CC16", "#10B981", // Rojos/Verdes
  "#06B6D4", "#3B82F6", "#6366F1", "#8B5CF6", "#D946EF", // Azules/Morados
  "#64748B", "#71717A" // Grises
];

export const CategoriaForm = ({ initialData, onSubmit, onCancel, isSaving }: CategoriaFormProps) => {
  const [formData, setFormData] = useState<CategoriaCreate>({
    nombre: '',
    tipo: 'GASTO',
    presupuesto_mensual: 0,
    color_hex: '#3B82F6', // Azul por defecto
    icono: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nombre: initialData.nombre,
        tipo: initialData.tipo,
        presupuesto_mensual: initialData.presupuesto_mensual || 0,
        color_hex: initialData.color_hex,
        icono: initialData.icono || ''
      });
    } else {
      setFormData({ nombre: '', tipo: 'GASTO', presupuesto_mensual: 0, color_hex: '#3B82F6', icono: '' });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      
      {/* Nombre y Tipo */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
          <input 
            type="text" required placeholder="Ej: Comida, Transporte"
            className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-zentra-500 focus:border-zentra-500"
            value={formData.nombre}
            onChange={(e) => setFormData({...formData, nombre: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
          <select 
            className="w-full rounded-lg border-gray-300 border p-2.5"
            value={formData.tipo}
            onChange={(e) => setFormData({...formData, tipo: e.target.value as 'INGRESO' | 'GASTO'})}
          >
            <option value="GASTO">Gasto</option>
            <option value="INGRESO">Ingreso</option>
          </select>
        </div>
      </div>

      {/* Selector de Color */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Color Identificador</label>
        <div className="flex flex-wrap gap-2">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setFormData({...formData, color_hex: color})}
              className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                formData.color_hex === color ? 'border-gray-900 scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
          {/* Input color nativo opcional para colores personalizados */}
          <input 
            type="color"
            value={formData.color_hex}
            onChange={(e) => setFormData({...formData, color_hex: e.target.value})}
            className="w-8 h-8 p-0 rounded-full border-0 overflow-hidden cursor-pointer"
            title="Color personalizado"
          />
        </div>
      </div>

      {/* Presupuesto (Solo si es Gasto) */}
      {formData.tipo === 'GASTO' && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <label className="block text-sm font-medium text-blue-800 mb-1">Presupuesto Mensual (Meta)</label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-blue-400">S/</span>
            <input 
              type="number" min="0" step="0.01"
              className="w-full pl-8 rounded-lg border-blue-200 border p-2.5 focus:ring-blue-500 focus:border-blue-500 bg-white"
              value={formData.presupuesto_mensual}
              onChange={(e) => setFormData({...formData, presupuesto_mensual: parseFloat(e.target.value)})}
            />
          </div>
          <p className="text-xs text-blue-600 mt-1">Opcional. Te avisaremos si te pasas de este monto.</p>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button 
          type="button" onClick={onCancel}
          className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Cancelar
        </button>
        <button 
          type="submit" disabled={isSaving}
          className="flex-1 flex justify-center items-center py-3 bg-zentra-600 text-white rounded-lg hover:bg-zentra-700 transition-colors disabled:opacity-50"
        >
          {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : <><Save className="h-5 w-5 mr-2" /> Guardar</>}
        </button>
      </div>
    </form>
  );
};