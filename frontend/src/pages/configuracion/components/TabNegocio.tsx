import { useState, useRef, useEffect } from 'react';
import { Camera, Save, Loader2, UploadCloud } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../../context/AuthContext';
import { configuracionService } from '../../../services/configuracion/configuracion.service';

export const TabNegocio = () => {
  const { user, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [nombreNegocio, setNombreNegocio] = useState(user?.configuracion?.nombre_negocio || '');
  const [moneda, setMoneda] = useState(user?.configuracion?.moneda_simbolo || 'S/');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- TRUCO ANTI-CACHÉ ---
  // Usamos esto para engañar al navegador y obligarlo a recargar la imagen
  const [imgVersion, setImgVersion] = useState(Date.now());

  // Actualizar formulario si cambian los datos del usuario
  useEffect(() => {
    if (user?.configuracion) {
        setNombreNegocio(user.configuracion.nombre_negocio);
        setMoneda(user.configuracion.moneda_simbolo);
    }
  }, [user]);

  const handleUpdateNegocio = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await configuracionService.updateConfig({ nombre_negocio: nombreNegocio, moneda_simbolo: moneda });
      await refreshUser();
      toast.success("Información del negocio actualizada");
    } catch { toast.error("Error al actualizar negocio"); } 
    finally { setLoading(false); }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast.error("La imagen es muy pesada (Máx 2MB)"); return; }

    const toastId = toast.loading("Subiendo logo...");
    try {
      await configuracionService.uploadLogo(file);
      
      // 1. Refrescamos datos del usuario
      await refreshUser();
      
      // 2. CAMBIAMOS LA VERSIÓN PARA QUE EL NAVEGADOR DESCARGUE LA NUEVA FOTO
      setImgVersion(Date.now());
      
      toast.success("Logo actualizado", { id: toastId });
    } catch { toast.error("Error al subir imagen", { id: toastId }); }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-8 animate-in fade-in slide-in-from-bottom-2">
      <div>
        <h2 className="text-lg font-bold text-gray-800 mb-1">Identidad del Negocio</h2>
        <p className="text-sm text-gray-500">Cómo se ve tu empresa en el sistema y reportes.</p>
      </div>

      {/* Subida de Logo */}
      <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
        <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border-2 border-dashed border-gray-300 group-hover:border-zentra-500 transition-colors">
            {user?.configuracion?.logo_url ? (
              // AQUÍ ESTÁ LA MAGIA: ?v={imgVersion}
              <img 
                src={`http://localhost:8000${user.configuracion.logo_url}?v=${imgVersion}`} 
                alt="Logo" 
                className="w-full h-full object-cover" 
              />
            ) : (
              <UploadCloud className="h-8 w-8 text-gray-400 group-hover:text-zentra-500" />
            )}
          </div>
          <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="h-6 w-6 text-white" />
          </div>
        </div>
        <div>
          <h3 className="font-medium text-gray-900">Logo del Sistema</h3>
          <p className="text-xs text-gray-500 mb-2">Se recomienda formato PNG o JPG. Máx 2MB.</p>
          <button onClick={() => fileInputRef.current?.click()} className="text-sm text-zentra-600 font-bold hover:underline">Subir nueva imagen</button>
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
        </div>
      </div>

      {/* Formulario Datos */}
      <form onSubmit={handleUpdateNegocio} className="space-y-4 max-w-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Negocio / Familia</label>
          <input type="text" required className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-zentra-500" value={nombreNegocio} onChange={(e) => setNombreNegocio(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Símbolo de Moneda</label>
          <select className="w-full p-2.5 rounded-lg border border-gray-300" value={moneda} onChange={(e) => setMoneda(e.target.value)}>
            <option value="S/">S/ (Soles)</option>
            <option value="$">$ (Dólares)</option>
            <option value="€">€ (Euros)</option>
          </select>
        </div>
        <div className="pt-2">
          <button disabled={loading} className="px-6 py-2 bg-zentra-600 text-white rounded-lg font-medium hover:bg-zentra-700 flex items-center gap-2">
            {loading ? <Loader2 className="animate-spin h-4 w-4" /> : <Save className="h-4 w-4" />} Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  );
};