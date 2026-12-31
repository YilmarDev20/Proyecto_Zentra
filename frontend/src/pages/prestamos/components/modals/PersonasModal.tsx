import { useState } from 'react';
import { Trash2, UserPlus, Phone, User, Edit2, Save } from 'lucide-react'; // Import Edit2, Save
import type { Persona, PersonaCreate } from '../../../../types/prestamo/prestamo.types';
import { Loader2 } from 'lucide-react';

interface PersonasModalProps {
  personas: Persona[];
  onAdd: (data: PersonaCreate) => Promise<void>;
  onEdit: (id: number, data: Partial<PersonaCreate>) => Promise<void>; // NUEVO PROP
  onDelete: (id: number) => Promise<void>;
  onClose: () => void;
}

export const PersonasModal = ({ personas, onAdd, onEdit, onDelete, onClose }: PersonasModalProps) => {
  const [formData, setFormData] = useState<PersonaCreate>({ nombre: '', telefono: '', tipo: 'CLIENTE' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null); // ID del contacto en edición

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre.trim()) return;
    setIsSubmitting(true);
    
    if (editingId) {
      await onEdit(editingId, formData);
      setEditingId(null); // Salir de modo edición
    } else {
      await onAdd(formData);
    }
    
    setFormData({ nombre: '', telefono: '', tipo: 'CLIENTE' }); // Limpiar
    setIsSubmitting(false);
  };

  const handleStartEdit = (persona: Persona) => {
    setFormData({
      nombre: persona.nombre,
      telefono: persona.telefono || '',
      tipo: persona.tipo
    });
    setEditingId(persona.id);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ nombre: '', telefono: '', tipo: 'CLIENTE' });
  };

  return (
    <div className="space-y-6">
      {/* Formulario Agregar / Editar */}
      <form onSubmit={handleSubmit} className={`p-4 rounded-xl border space-y-3 transition-colors ${editingId ? 'bg-orange-50 border-orange-200' : 'bg-gray-50 border-gray-200'}`}>
        <div className="flex justify-between items-center">
          <h3 className={`text-sm font-bold ${editingId ? 'text-orange-700' : 'text-gray-700'}`}>
            {editingId ? 'Editar Contacto' : 'Agregar Nuevo Contacto'}
          </h3>
          {editingId && (
            <button type="button" onClick={handleCancelEdit} className="text-xs text-gray-500 hover:text-gray-700 underline">Cancelar Edición</button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input 
            type="text" placeholder="Nombre (Ej: Bodega Don Pepe)" required
            className="w-full p-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-zentra-500"
            value={formData.nombre}
            onChange={e => setFormData({...formData, nombre: e.target.value})}
          />
          <input 
            type="text" placeholder="Teléfono (Opcional)"
            className="w-full p-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-zentra-500"
            value={formData.telefono}
            onChange={e => setFormData({...formData, telefono: e.target.value})}
          />
        </div>
        <button disabled={isSubmitting} className={`w-full py-2 text-white rounded-lg text-sm font-medium transition flex justify-center items-center gap-2 ${editingId ? 'bg-orange-600 hover:bg-orange-700' : 'bg-zentra-600 hover:bg-zentra-700'}`}>
          {isSubmitting ? <Loader2 className="animate-spin h-4 w-4" /> : editingId ? <Save className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
          {editingId ? 'Guardar Cambios' : 'Guardar Contacto'}
        </button>
      </form>

      {/* Lista */}
      <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
        {personas.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-4">No tienes contactos guardados.</p>
        ) : (
          personas.map(p => (
            <div key={p.id} className={`flex justify-between items-center p-3 border rounded-lg shadow-sm transition-all ${editingId === p.id ? 'bg-orange-50 border-orange-300 ring-1 ring-orange-200' : 'bg-white border-gray-100'}`}>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${editingId === p.id ? 'bg-orange-100 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">{p.nombre}</p>
                  {p.telefono && <p className="text-xs text-gray-500 flex items-center gap-1"><Phone className="h-3 w-3" /> {p.telefono}</p>}
                </div>
              </div>
              
              <div className="flex gap-1">
                <button onClick={() => handleStartEdit(p)} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" title="Editar">
                  <Edit2 className="h-4 w-4" />
                </button>
                <button onClick={() => onDelete(p.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Eliminar">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="text-right pt-2 border-t border-gray-100">
        <button onClick={onClose} className="px-4 py-2 text-gray-500 hover:text-gray-700 font-medium text-sm">Cerrar</button>
      </div>
    </div>
  );
};