import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Loader2 } from 'lucide-react';

export const ProtectedRoute = () => {
  const { user, loading } = useAuth(); // Usamos el estado global de autenticación

  // Mientras el sistema verifica si el token es válido
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="h-10 w-10 animate-spin text-zentra-600" />
      </div>
    );
  }

  // Si no hay usuario (token inválido o expirado), lo mandamos al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si todo está bien, dejamos que acceda a la página solicitada
  return <Outlet />;
};