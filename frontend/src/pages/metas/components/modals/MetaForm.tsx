import { useState, useEffect } from 'react';
import {  Loader2 } from 'lucide-react';
import type { MetaCreate, Meta } from '../../../../types/meta/meta.types';

interface MetaFormProps {
  initialData?: Meta | null; // Opcional: Si viene, es edición
  onSubmit: (data: MetaCreate) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
}

export const MetaForm = ({ initialData, onSubmit, onCancel, isSaving }: MetaFormProps) => {
  const [formData, setFormData] = useState<MetaCreate>({
    nombre: '',
    monto_objetivo: 0,
    fecha_limite: '',
    bloqueado: true
  });

  // Cargar datos si estamos editando
  useEffect(() => {
    if (initialData) {
      setFormData({
        nombre: initialData.nombre,
        monto_objetivo: Number(initialData.monto_objetivo), // Asegurar número
        fecha_limite: initialData.fecha_limite || '',
        bloqueado: initialData.bloqueado
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre.trim()) return alert("El nombre es obligatorio");
    if (formData.monto_objetivo <= 0) return alert("El objetivo debe ser mayor a 0");

    const payload: MetaCreate = {
      ...formData,
      fecha_limite: formData.fecha_limite === '' ? undefined : formData.fecha_limite
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la Meta</label>
        <input 
          type="text" required
          className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-zentra-500 focus:border-zentra-500"
          value={formData.nombre}
          onChange={(e) => setFormData({...formData, nombre: e.target.value})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Objetivo (S/)</label>
        <input 
          type="number" required min="1" step="0.01"
          className="w-full rounded-lg border-gray-300 border p-2.5 text-lg font-bold focus:ring-zentra-500 focus:border-zentra-500"
          value={formData.monto_objetivo || ''}
          onChange={(e) => setFormData({...formData, monto_objetivo: parseFloat(e.target.value) || 0})}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Fecha Límite (Opcional)</label>
        <input 
          type="date"
          className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-zentra-500 focus:border-zentra-500"
          value={formData.fecha_limite || ''}
          onChange={(e) => setFormData({...formData, fecha_limite: e.target.value})}
        />
      </div>

      <div className="flex gap-3 pt-4">
        <button type="button" onClick={onCancel} className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
          Cancelar
        </button>
        <button type="submit" disabled={isSaving} className="flex-1 bg-zentra-600 text-white rounded-lg flex justify-center items-center hover:bg-zentra-700">
          {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : (initialData ? 'Guardar Cambios' : 'Crear Meta')}
        </button>
      </div>
    </form>
  );
};