import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Loader2, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { authService } from '../../services/auth/auth.service';
import { useAuth } from '../../context/AuthContext';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // <--- ESTADO PARA EL OJITO
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data = await authService.login(email, password);
      await login(data.access_token);
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Credenciales incorrectas. Verifica tu email y contraseña.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 font-sans selection:bg-zentra-100 selection:text-zentra-900">
      <div className="max-w-[420px] w-full bg-white rounded-3xl shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95 duration-500">
        
        {/* --- CABECERA Y LOGO VECTORIAL (SVG) --- */}
        <div className="pt-12 pb-6 px-8 text-center flex flex-col items-center">
          
          {/* Logo SVG Hecho con Código */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Parte Verde (Arriba-Derecha) */}
              <path d="M20 25H75C80.5228 25 85 29.4772 85 35V45L40 90H20L60 50H20C14.4772 50 10 45.5228 10 40V30C10 27.2386 12.2386 25 15 25H20Z" fill="#16a34a"/>
              {/* Parte Azul Oscuro (Abajo-Izquierda) */}
              <path d="M80 75H25C19.4772 75 15 70.5228 15 65V55L60 10H80L40 50H80C85.5228 50 90 54.4772 90 60V70C90 72.7614 87.7614 75 85 75H80Z" fill="#1e3a8a"/>
            </svg>
            
            <div className="text-left flex flex-col justify-center">
              <h1 className="text-3xl font-extrabold text-[#1e3a8a] tracking-tight leading-none mb-1">
                ZENTRA
              </h1>
              <p className="text-[11px] font-bold text-[#16a34a] tracking-widest uppercase">
                Finanzas en equilibrio
              </p>
            </div>
          </div>
          
          <h2 className="text-xl font-bold text-gray-900">Bienvenido de nuevo</h2>
          <p className="text-sm text-gray-500 mt-1">Ingresa tus credenciales para acceder</p>
        </div>

        {/* --- FORMULARIO --- */}
        <div className="px-8 pb-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Mensaje de Error */}
            {error && (
              <div className="bg-red-50 text-red-600 p-3.5 rounded-xl text-sm flex items-start gap-3 animate-in fade-in slide-in-from-top-2 border border-red-100/50">
                <span className="font-bold shrink-0 mt-0.5">⚠️</span> 
                <p className="font-medium leading-relaxed">{error}</p>
              </div>
            )}

            {/* Input Email */}
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 ml-1">
                Correo Electrónico
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-zentra-600">
                  <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-zentra-600 transition-colors" />
                </div>
                <input
                  type="email" 
                  required
                  autoFocus
                  className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-zentra-500/20 focus:border-zentra-500 sm:text-sm font-medium transition-all"
                  placeholder="ejemplo@zentra.com"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Input Password con Ojito */}
            <div>
              <div className="flex justify-between items-end mb-2 ml-1 pr-1">
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Contraseña
                </label>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-zentra-600 transition-colors" />
                </div>
                <input
                  type={showPassword ? "text" : "password"} // <--- LÓGICA DEL OJITO
                  required
                  className="block w-full pl-11 pr-12 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-zentra-500/20 focus:border-zentra-500 sm:text-sm font-medium transition-all"
                  placeholder="••••••••"
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                />
                
                {/* Botón del Ojito */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Botón de Submit */}
            <button
              type="submit" 
              disabled={loading}
              className="w-full mt-2 flex justify-center items-center py-3.5 px-4 rounded-xl shadow-lg shadow-zentra-600/20 text-sm font-bold text-white bg-zentra-600 hover:bg-zentra-700 hover:shadow-xl hover:shadow-zentra-600/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zentra-500 disabled:opacity-70 disabled:shadow-none disabled:cursor-not-allowed transition-all transform active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                  Iniciando sesión...
                </>
              ) : (
                <>
                  Ingresar a mi cuenta
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </button>
          </form>

          {/* Footer del Login */}
          <div className="mt-8 pt-6 text-center">
            <p className="text-[11px] text-gray-400 font-medium">
              Protegido con cifrado de extremo a extremo.<br/>
              © 2026 Zentra Inc. v1.0.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};