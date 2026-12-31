import { useState } from 'react';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { configuracionService } from '../../../services/configuracion/configuracion.service';

export const TabSeguridad = () => {
  const [loading, setLoading] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) { toast.error("Las contraseñas nuevas no coinciden"); return; }
    
    setLoading(true);
    try {
      await configuracionService.changePassword({
        current_password: passwords.current,
        new_password: passwords.new,
        confirm_password: passwords.confirm
      });
      toast.success("Contraseña actualizada. Inicia sesión de nuevo.");
      setPasswords({ current: '', new: '', confirm: '' });
    } catch { toast.error("Error: Verifica tu contraseña actual"); } 
    finally { setLoading(false); }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-in fade-in slide-in-from-bottom-2">
      <div>
        <h2 className="text-lg font-bold text-gray-800 mb-1">Cambiar Contraseña</h2>
        <p className="text-sm text-gray-500 mb-6">Asegúrate de usar una contraseña segura.</p>
      </div>

      <form onSubmit={handleChangePassword} className="space-y-4 max-w-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña Actual</label>
          <input type="password" required className="w-full p-2.5 rounded-lg border border-gray-300" value={passwords.current} onChange={e => setPasswords({...passwords, current: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nueva Contraseña</label>
          <input type="password" required className="w-full p-2.5 rounded-lg border border-gray-300" value={passwords.new} onChange={e => setPasswords({...passwords, new: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar Nueva Contraseña</label>
          <input type="password" required className="w-full p-2.5 rounded-lg border border-gray-300" value={passwords.confirm} onChange={e => setPasswords({...passwords, confirm: e.target.value})} />
        </div>
        <div className="pt-4 border-t border-gray-100">
          <button disabled={loading} className="px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 flex items-center gap-2">
            {loading ? <Loader2 className="animate-spin h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />} Actualizar Contraseña
          </button>
        </div>
      </form>
    </div>
  );
};