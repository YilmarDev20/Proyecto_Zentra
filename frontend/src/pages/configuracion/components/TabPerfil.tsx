import { useAuth } from '../../../context/AuthContext';

export const TabPerfil = () => {
  const { user } = useAuth();
  
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-in fade-in slide-in-from-bottom-2">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Información Personal</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-gray-500">Nombre Completo</label>
          <p className="text-lg text-gray-900">{user?.nombre}</p>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-500">Correo Electrónico</label>
          <p className="text-lg text-gray-900">{user?.email}</p>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-500">Rol</label>
          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm font-bold">{user?.rol}</span>
        </div>
      </div>
    </div>
  );
};