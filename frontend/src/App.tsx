import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ProtectedRoute } from './components/auth/ProtectedRoute'; // <--- IMPORTAR

// Páginas
import { Login } from './pages/login/Login';
import { Dashboard } from './pages/dashboard/Dashboard'; 
import { Cuentas } from './pages/cuentas/Cuentas';
import { Categorias } from './pages/categorias/Categorias';
import { Movimientos } from './pages/movimientos/Movimientos';
import { Metas } from './pages/metas/Metas';
import { Recurrentes } from './pages/recurrentes/Recurrentes';
import { Prestamos } from './pages/prestamos/Prestamos';
import { Configuracion } from './pages/configuracion/Configuracion';

function App() {
  return (
    <>
      <Toaster position="top-right" richColors expand={true} closeButton /> 
      
      <Routes>
        {/* Ruta Pública */}
        <Route path="/login" element={<Login />} />
        
        {/* --- GRUPO DE RUTAS PROTEGIDAS --- */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} /> 
          <Route path="/cuentas" element={<Cuentas />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/movimientos" element={<Movimientos />} />
          <Route path="/metas" element={<Metas />} />  
          <Route path="/recurrentes" element={<Recurrentes />} />
          <Route path="/prestamos" element={<Prestamos />} />
          <Route path="/configuracion" element={<Configuracion />} />
        </Route>

        {/* Fallback 404 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;