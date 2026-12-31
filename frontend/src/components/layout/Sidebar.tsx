import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Wallet, Tags, ArrowRightLeft, 
  LogOut, Target, CalendarClock, Handshake, Settings, X 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Inicio', path: '/' },
    { icon: Wallet, label: 'Cuentas', path: '/cuentas' },
    { icon: Tags, label: 'Categorías', path: '/categorias' },
    { icon: ArrowRightLeft, label: 'Movimientos', path: '/movimientos' },
    { icon: Target, label: 'Metas Ahorro', path: '/metas' },
    { icon: CalendarClock, label: 'Recurrentes', path: '/recurrentes' },
    { icon: Handshake, label: 'Préstamos', path: '/prestamos' },
    { icon: Settings, label: 'Configuración', path: '/configuracion' },
  ];

  return (
    <>
      {/* OVERLAY: Fondo oscuro que cierra el menú al tocar fuera (Solo móvil) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed left-0 top-0 h-full bg-white border-r border-gray-200 z-50 shadow-sm
        transition-transform duration-300 ease-in-out flex flex-col w-64
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        {/* CABECERA CON LOGO Y BOTÓN CERRAR */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-gray-100 shrink-0">
          {user?.configuracion?.logo_url ? (
            <div className="flex items-center gap-3">
              <img 
                src={`http://localhost:8000${user.configuracion.logo_url}`} 
                alt="Logo" 
                className="h-10 w-10 object-contain rounded-md"
              />
              <span className="font-bold text-gray-800 text-lg truncate max-w-[120px]">
                {user.configuracion.nombre_negocio}
              </span>
            </div>
          ) : (
            <h1 className="text-2xl font-bold text-zentra-600 tracking-tight flex items-center gap-2">
              <div className="h-8 w-8 bg-zentra-600 rounded-lg flex items-center justify-center text-white text-xs">Z</div>
              ZENTRA
            </h1>
          )}

          {/* Botón X para cerrar (Solo móvil) */}
          <button onClick={onClose} className="lg:hidden p-1 text-gray-400 hover:bg-gray-100 rounded-md">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* PERFIL RÁPIDO */}
        <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-zentra-100 text-zentra-700 flex items-center justify-center font-bold text-sm shrink-0 border border-zentra-200">
              {user?.nombre?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-gray-900 truncate">{user?.nombre || 'Usuario'}</p>
              <p className="text-[10px] text-gray-500 truncate uppercase font-bold tracking-wider">Plan Pro</p>
            </div>
          </div>
        </div>

        {/* MENÚ NAVEGACIÓN */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => onClose()} // Cierra el menú al navegar en móviles
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-zentra-50 text-zentra-700 shadow-sm ring-1 ring-zentra-100'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className={`h-5 w-5 mr-3 transition-colors ${isActive ? 'text-zentra-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* BOTÓN SALIR */}
        <div className="p-4 border-t border-gray-100 shrink-0 bg-gray-50/30">
          <button
            onClick={logout}
            className="flex items-center w-full px-4 py-3 text-sm font-bold text-red-600 rounded-xl hover:bg-red-50 hover:text-red-700 transition-colors"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Cerrar Sesión
          </button>
        </div>
      </aside>
    </>
  );
};