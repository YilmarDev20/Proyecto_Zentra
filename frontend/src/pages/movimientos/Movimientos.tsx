import { useEffect, useState, useMemo } from 'react';
import { Plus, Loader2, ArrowRightLeft, FilterX, TrendingUp, TrendingDown, Scale } from 'lucide-react';
import { toast } from 'sonner';
import { MainLayout } from '../../components/layout/MainLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmModal } from '../../components/ui/ConfirmModal';

// Componentes Hijos
import { MovimientoItem } from './components/MovimientoItem';
import { MovimientoForm } from './components/modals/MovimientoForm';
import { MovimientoFilters } from './components/filtros/MovimientoFilters';

// Servicios y Tipos
import { movimientoService } from '../../services/movimientos/movimiento.service';
import { cuentaService } from '../../services/cuentas/cuenta.service';
import { categoriaService } from '../../services/categorias/categoria.service';
import type { Movimiento, MovimientoCreate } from '../../types/movimiento/movimiento.types';
import type { Cuenta } from '../../types/cuenta/cuenta.types';
import type { Categoria } from '../../types/categoria/categoria.types';

export const Movimientos = () => {
  const [movimientos, setMovimientos] = useState<Movimiento[]>([]);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);

  // Estados de Filtro
  const [busqueda, setBusqueda] = useState('');
  const [filtroMes, setFiltroMes] = useState(new Date().toISOString().slice(0, 7)); 
  const [filtroTipo, setFiltroTipo] = useState('TODOS'); 
  const [filtroCuenta, setFiltroCuenta] = useState(0);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => { cargarDatos(); }, []);

  const cargarDatos = async () => {
    try {
      const [movData, cueData, catData] = await Promise.all([
        movimientoService.getAll(),
        cuentaService.getAll(),
        categoriaService.getAll()
      ]);
      setMovimientos(movData);
      setCuentas(cueData);
      setCategorias(catData);
    } catch (error) {
      toast.error("Error al cargar los datos financieros");
    } finally {
      setLoading(false);
    }
  };

  const datosFiltrados = useMemo(() => {
    return movimientos.filter(mov => {
      const fechaMov = mov.fecha.slice(0, 7); 
      if (fechaMov !== filtroMes) return false;
      if (filtroTipo !== 'TODOS' && mov.tipo !== filtroTipo) return false;
      if (filtroCuenta !== 0 && mov.cuenta_id !== filtroCuenta) return false;

      if (busqueda) {
        const cat = categorias.find(c => c.id === mov.categoria_id)?.nombre.toLowerCase() || '';
        const desc = mov.descripcion?.toLowerCase() || '';
        const term = busqueda.toLowerCase();
        return cat.includes(term) || desc.includes(term);
      }
      return true;
    });
  }, [movimientos, filtroMes, busqueda, filtroTipo, filtroCuenta, categorias]);

  const kpis = useMemo(() => {
    const ingresos = datosFiltrados.filter(m => m.tipo === 'INGRESO').reduce((acc, curr) => acc + Number(curr.monto), 0);
    const gastos = datosFiltrados.filter(m => m.tipo === 'GASTO').reduce((acc, curr) => acc + Number(curr.monto), 0);
    return { ingresos, gastos, balance: ingresos - gastos };
  }, [datosFiltrados]);

  const handleCreate = async (data: MovimientoCreate) => {
    setIsSaving(true);
    try {
      const response = await movimientoService.create(data);
      if (response.alerta_presupuesto) {
        toast.warning("¡Límite alcanzado!", { description: response.alerta_presupuesto, duration: 6000 });
      } else {
        toast.success("Registro completado");
      }
      setIsFormOpen(false);
      await cargarDatos();
    } catch {
      toast.error("Error al registrar movimiento");
    } finally { setIsSaving(false); }
  };

  const handleDeleteRequest = (id: number) => {
    setDeleteId(id);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deleteId) {
      try {
        await movimientoService.delete(deleteId);
        toast.success("Movimiento eliminado", { description: "El saldo de la cuenta ha sido revertido." });
        await cargarDatos();
      } catch {
        toast.error("No se pudo eliminar el registro");
      } finally {
        setIsConfirmOpen(false);
        setDeleteId(null);
      }
    }
  };

  return (
    <MainLayout>
      {/* 1. KPIs RESPONSIVOS */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <div className="col-span-2 md:col-span-1 bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-zentra-50 text-zentra-600 rounded-lg shrink-0"> <Scale className="h-5 w-5 md:h-6 md:w-6" /> </div>
          <div className="overflow-hidden">
            <p className="text-[10px] md:text-xs text-gray-500 uppercase font-bold tracking-widest">Balance Mensual</p>
            <p className={`text-sm md:text-xl font-bold truncate ${kpis.balance >= 0 ? 'text-gray-900' : 'text-red-600'}`}>
              S/ {kpis.balance.toFixed(2)}
            </p>
          </div>
        </div>
        <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0"> <TrendingUp className="h-5 w-5" /> </div>
          <div className="overflow-hidden">
            <p className="text-[10px] md:text-xs text-gray-500 uppercase font-bold tracking-widest">Ingresos</p>
            <p className="text-sm md:text-lg font-bold text-green-700 truncate">S/ {kpis.ingresos.toFixed(2)}</p>
          </div>
        </div>
        <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-red-50 text-red-600 rounded-lg shrink-0"> <TrendingDown className="h-5 w-5" /> </div>
          <div className="overflow-hidden">
            <p className="text-[10px] md:text-xs text-gray-500 uppercase font-bold tracking-widest">Gastos</p>
            <p className="text-sm md:text-lg font-bold text-red-700 truncate">S/ {kpis.gastos.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* 2. CABECERA: Título visible en todas las resoluciones */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ArrowRightLeft className="h-7 w-7 text-zentra-600" /> Movimiento
          </h1>
          <p className="text-gray-500 text-sm">Control detallado de tus transacciones mensuales.</p>
        </div>
        
        <button 
          onClick={() => setIsFormOpen(true)}
          className="w-full md:w-auto flex items-center justify-center px-6 py-3 bg-zentra-600 text-white rounded-xl font-bold hover:bg-zentra-700 shadow-lg shadow-zentra-600/20 active:scale-95 transition-all"
        >
          <Plus className="h-5 w-5 mr-2" />
          Nueva Transacción
        </button>
      </div>

      {/* 3. FILTROS COMPACTOS */}
      <MovimientoFilters 
        filtroMes={filtroMes} setFiltroMes={setFiltroMes}
        filtroTipo={filtroTipo} setFiltroTipo={setFiltroTipo}
        filtroCuenta={filtroCuenta} setFiltroCuenta={setFiltroCuenta}
        busqueda={busqueda} setBusqueda={setBusqueda}
        cuentas={cuentas}
      />

      {/* 4. LISTADO DE MOVIMIENTOS */}
      <div className="mt-6">
        {loading ? (
          <div className="flex justify-center p-12"><Loader2 className="animate-spin text-zentra-600 h-8 w-8" /></div>
        ) : datosFiltrados.length > 0 ? (
          <div className="grid grid-cols-1 gap-2 md:gap-3">
            {datosFiltrados.map((mov) => (
              <MovimientoItem 
                key={mov.id} 
                movimiento={mov}
                cuenta={cuentas.find(c => c.id === mov.cuenta_id)}
                categoria={categorias.find(c => c.id === mov.categoria_id)}
                onDelete={handleDeleteRequest}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <FilterX className="h-10 w-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-bold">No hay movimientos en este periodo.</p>
          </div>
        )}
      </div>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Nueva Transacción">
        <MovimientoForm 
          cuentas={cuentas} categorias={categorias}
          onSubmit={handleCreate} onCancel={() => setIsFormOpen(false)}
          isSaving={isSaving}
        />
      </Modal>

      <ConfirmModal
        isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="¿Eliminar Registro?"
        message="Esta acción es irreversible y restaurará el saldo anterior en tu cuenta."
        variant="danger"
      />
    </MainLayout>
  );
};