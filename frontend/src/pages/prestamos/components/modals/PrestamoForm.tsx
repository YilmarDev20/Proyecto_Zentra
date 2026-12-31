import { useState } from 'react';
import { Save, Loader2, Wallet, Landmark } from 'lucide-react';
import { toast } from 'sonner';
import type { PrestamoCreate, Persona } from '../../../../types/prestamo/prestamo.types';
import type { Cuenta } from '../../../../types/cuenta/cuenta.types';
import type { Categoria } from '../../../../types/categoria/categoria.types';

interface PrestamoFormProps {
  personas: Persona[];
  cuentas: Cuenta[];
  categorias: Categoria[];
  onSubmit: (data: PrestamoCreate) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
}

export const PrestamoForm = ({ personas, cuentas, categorias, onSubmit, onCancel, isSaving }: PrestamoFormProps) => {
  const [tipo, setTipo] = useState<'POR_COBRAR' | 'POR_PAGAR'>('POR_COBRAR');
  const [personaId, setPersonaId] = useState<number>(0);
  const [descripcion, setDescripcion] = useState('');
  const [monto, setMonto] = useState<number | ''>('');
  const [fechaLimite, setFechaLimite] = useState('');

  // Caja ahora es Obligatoria
  const [cuentaId, setCuentaId] = useState<number>(0);
  const [categoriaId, setCategoriaId] = useState<number>(0);

  const tipoCategoriaRequerida = tipo === 'POR_COBRAR' ? 'GASTO' : 'INGRESO';
  const categoriasFiltradas = categorias.filter(c => c.tipo === tipoCategoriaRequerida && c.estado);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // --- VALIDACIONES CON SONNER ---
    if (personaId === 0) {
      toast.warning("Falta Contacto", { description: "Por favor selecciona una persona." });
      return;
    }
    const montoNum = Number(monto);
    if (!montoNum || montoNum <= 0) {
      toast.warning("Monto Inválido", { description: "El monto debe ser mayor a cero." });
      return;
    }
    if (cuentaId === 0 || categoriaId === 0) {
      toast.warning("Datos de Caja Incompletos", { description: "Debes seleccionar una Cuenta y una Categoría." });
      return;
    }

    const payload: PrestamoCreate = {
      persona_id: personaId,
      tipo,
      descripcion,
      monto_total: montoNum,
      fecha_limite: fechaLimite || undefined,
      crear_movimiento: true, // <--- SIEMPRE TRUE AHORA
      cuenta_id: cuentaId,
      categoria_id: categoriaId
    };
    
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      
      {/* Selector de Tipo (Toggle Visual) */}
      <div className="flex p-1 bg-gray-100 rounded-lg">
        <button
          type="button"
          onClick={() => setTipo('POR_COBRAR')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${tipo === 'POR_COBRAR' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
        >
          Yo Presto (Me deben)
        </button>
        <button
          type="button"
          onClick={() => setTipo('POR_PAGAR')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${tipo === 'POR_PAGAR' ? 'bg-white shadow text-red-600' : 'text-gray-500'}`}
        >
          Me Prestan (Debo)
        </button>
      </div>

      <div className="space-y-4">
        {/* Persona */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">¿Quién?</label>
          <select 
            className="w-full p-2.5 rounded-lg border border-gray-300 bg-white focus:border-zentra-500 focus:ring-0 text-sm"
            value={personaId} onChange={e => setPersonaId(Number(e.target.value))}
          >
            <option value={0}>-- Selecciona Contacto --</option>
            {personas.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </select>
          {personas.length === 0 && <p className="text-xs text-red-500 mt-1 font-medium">Primero agrega contactos en "Gestionar Personas"</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Monto (S/)</label>
            <input 
              type="number" step="0.01" min="0.1" required 
              placeholder="0.00"
              className="w-full p-2.5 rounded-lg border border-gray-300 font-bold focus:border-zentra-500 focus:ring-0" 
              value={monto} onChange={e => setMonto(parseFloat(e.target.value))} 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Fecha Límite <span className="text-gray-400 font-normal">(Opcional)</span></label>
            <input 
              type="date" 
              className="w-full p-2.5 rounded-lg border border-gray-300 text-sm focus:border-zentra-500 focus:ring-0" 
              value={fechaLimite} onChange={e => setFechaLimite(e.target.value)} 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Descripción</label>
          <input 
            type="text" 
            placeholder="Ej: Mercadería, Préstamo personal..." 
            required 
            className="w-full p-2.5 rounded-lg border border-gray-300 text-sm focus:border-zentra-500 focus:ring-0" 
            value={descripcion} onChange={e => setDescripcion(e.target.value)} 
          />
        </div>
      </div>

      {/* --- INTEGRACIÓN CAJA OBLIGATORIA --- */}
      <div className="pt-4 border-t border-gray-100">
        <label className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
          <Landmark className="h-4 w-4 text-zentra-600" />
          {tipo === 'POR_COBRAR' ? 'De dónde sale el dinero' : 'A dónde ingresa el dinero'}
        </label>
        
        <div className="grid grid-cols-2 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-1 uppercase">Cuenta</p>
            <div className="relative">
              <Wallet className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <select 
                className="w-full pl-9 pr-2 py-2 rounded-lg border-gray-300 text-sm font-medium focus:border-zentra-500 focus:ring-0" 
                value={cuentaId} onChange={e => setCuentaId(Number(e.target.value))}
              >
                <option value={0}>Selecciona...</option>
                {cuentas.filter(c => c.estado).map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-1 uppercase">Categoría ({tipoCategoriaRequerida})</p>
            <select 
              className="w-full px-3 py-2 rounded-lg border-gray-300 text-sm font-medium focus:border-zentra-500 focus:ring-0" 
              value={categoriaId} onChange={e => setCategoriaId(Number(e.target.value))}
            >
              <option value={0}>Selecciona...</option>
              {categoriasFiltradas.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="flex-1 py-2.5 font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Cancelar</button>
        <button type="submit" disabled={isSaving} className="flex-1 py-2.5 font-bold bg-zentra-600 text-white rounded-lg flex justify-center items-center gap-2 hover:bg-zentra-700 transition-colors shadow-sm disabled:opacity-70">
          {isSaving ? <Loader2 className="animate-spin h-5 w-5" /> : <Save className="h-5 w-5" />}
          Guardar Préstamo
        </button>
      </div>
    </form>
  );
};