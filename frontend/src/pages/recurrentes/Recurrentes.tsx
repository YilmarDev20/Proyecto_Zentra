import { useEffect, useState, useMemo } from 'react';
import { Plus, Loader2, CalendarClock, CheckCircle2, AlertCircle, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

import { MainLayout } from '../../components/layout/MainLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { RecurrenteItem } from './components/RecurrenteItem';
import { RecurrenteForm } from './components/modals/RecurrenteForm';
import { RecurrentePagoModal } from './components/modals/RecurrentePagoModal';
import { RecurrenteFilters } from './components/filtros/RecurrenteFilters';

import { recurrenteService } from '../../services/recurrentes/recurrente.service';
import { categoriaService } from '../../services/categorias/categoria.service';
import { cuentaService } from '../../services/cuentas/cuenta.service';
import { movimientoService } from '../../services/movimientos/movimiento.service';

import type { Recurrente, RecurrenteCreate } from '../../types/recurrente/recurrente.types';
import type { Categoria } from '../../types/categoria/categoria.types';
import type { Cuenta } from '../../types/cuenta/cuenta.types'; // <--- CORREGIDO: Cuenta

export const Recurrentes = () => {
  const [recurrentes, setRecurrentes] = useState<Recurrente[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]); // <--- CORREGIDO: Cuenta
  const [estadosPago, setEstadosPago] = useState<Record<number, { pagado: boolean, fecha?: string | null }>>({});
  const [loading, setLoading] = useState(true);

  // --- FILTROS ---
  const [busqueda, setBusqueda] = useState('');
  const [filtroCat, setFiltroCat] = useState(0);
  const [filtroEstado, setFiltroEstado] = useState<'TODOS' | 'PAGADO' | 'PENDIENTE'>('TODOS');
  const [filtroActivo, setFiltroActivo] = useState<'ACTIVOS' | 'INACTIVOS'>('ACTIVOS'); 

  // --- UI STATES ---
  const [isSaving, setIsSaving] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPagoOpen, setIsPagoOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Recurrente | null>(null);
  const [payingItem, setPayingItem] = useState<Recurrente | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => { cargarDatos(); }, []);
  useEffect(() => { if (recurrentes.length > 0) cargarEstadosPago(); }, [recurrentes, refreshTrigger]);

  const cargarDatos = async () => {
    try {
      const [recData, catData, cueData] = await Promise.all([
        recurrenteService.getAll(),
        categoriaService.getAll(),
        cuentaService.getAll()
      ]);
      setRecurrentes(recData);
      setCategorias(catData);
      setCuentas(cueData);
    } catch { 
      toast.error("Error al cargar datos"); 
    } finally { 
      setLoading(false); 
    }
  };

  const cargarEstadosPago = async () => {
    const promesas = recurrentes.map(r => recurrenteService.verificarPagoMes(r.id).then(res => ({ id: r.id, ...res })));
    const resultados = await Promise.all(promesas);
    const nuevoMapa: Record<number, { pagado: boolean, fecha?: string | null }> = {};
    resultados.forEach(res => { nuevoMapa[res.id] = { pagado: res.pagado, fecha: res.fecha_pago }; });
    setEstadosPago(nuevoMapa);
  };

  const datosFiltrados = useMemo(() => {
    return recurrentes.filter(item => {
      const coincideTexto = item.descripcion.toLowerCase().includes(busqueda.toLowerCase());
      const coincideCat = filtroCat === 0 || item.categoria_id === filtroCat;
      const infoPago = estadosPago[item.id];
      const esPagado = infoPago?.pagado || false;
      let coincidePago = true;
      if (filtroEstado === 'PAGADO') coincidePago = esPagado;
      if (filtroEstado === 'PENDIENTE') coincidePago = !esPagado;
      let coincideActivo = true;
      if (filtroActivo === 'ACTIVOS') coincideActivo = item.activo;
      if (filtroActivo === 'INACTIVOS') coincideActivo = !item.activo;

      return coincideTexto && coincideCat && coincidePago && coincideActivo;
    });
  }, [recurrentes, busqueda, filtroCat, filtroEstado, filtroActivo, estadosPago]);

  const kpis = useMemo(() => {
    const activosList = recurrentes.filter(i => i.activo);
    const totalMensual = activosList.reduce((acc, item) => acc + Number(item.monto_estimado), 0);
    const pagadosMes = activosList.filter(item => estadosPago[item.id]?.pagado).length;
    return { totalMensual, activos: activosList.length, totalItems: recurrentes.length, pagadosMes };
  }, [recurrentes, estadosPago]);

  // --- HANDLERS ---
  const handleSave = async (data: RecurrenteCreate) => {
    setIsSaving(true);
    try {
      if (editingItem) { 
        await recurrenteService.update(editingItem.id, data); 
        toast.success("Actualizado"); 
      } else { 
        await recurrenteService.create(data); 
        toast.success("Creado"); 
      }
      setIsFormOpen(false); 
      setEditingItem(null); 
      cargarDatos();
    } catch { 
      toast.error("Error al guardar"); 
    } finally { 
      setIsSaving(false); 
    }
  };

  const handleToggle = async (item: Recurrente) => {
    try {
      await recurrenteService.update(item.id, { activo: !item.activo });
      toast.success(item.activo ? "Recordatorio desactivado" : "Recordatorio reactivado");
      cargarDatos(); 
    } catch { 
      toast.error("Error al cambiar estado"); 
    }
  };

  const handlePagar = async (data: { cuenta_id: number; monto: number; fecha: string }) => {
    if (!payingItem) return;
    setIsSaving(true);
    try {
      const catReal = categorias.find(c => c.id === payingItem.categoria_id);
      await movimientoService.create({
        descripcion: payingItem.descripcion, 
        monto: data.monto, 
        fecha: data.fecha,
        tipo: catReal ? catReal.tipo : 'GASTO', 
        cuenta_id: data.cuenta_id, 
        categoria_id: payingItem.categoria_id,
      });
      toast.success("Pago registrado");
      setIsPagoOpen(false); 
      setPayingItem(null);
      const cueData = await cuentaService.getAll(); 
      setCuentas(cueData);
      setRefreshTrigger(prev => prev + 1);
    } catch { 
      toast.error("Error al pagar"); 
    } finally { 
      setIsSaving(false); 
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try { 
        await recurrenteService.delete(deleteId); 
        toast.success("Eliminado"); 
        cargarDatos(); 
        setIsDeleteOpen(false); 
      } catch { 
        toast.error("Error al eliminar"); 
      }
    }
  };

  return (
    <MainLayout>
      {/* 1. KPIs RESPONSIVOS */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <div className="col-span-2 md:col-span-1 bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-zentra-50 text-zentra-600 rounded-lg shrink-0"> <CreditCard className="h-5 w-5 md:h-6 md:w-6" /> </div>
          <div className="overflow-hidden">
            <p className="text-[10px] md:text-xs text-gray-500 uppercase font-bold tracking-widest">Estimado (Activos)</p>
            <p className="text-sm md:text-xl font-bold text-zentra-600 truncate">S/ {kpis.totalMensual.toFixed(2)}</p>
          </div>
        </div>
        <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-green-50 text-green-600 rounded-lg shrink-0"> <CheckCircle2 className="h-5 w-5" /> </div>
          <div>
            <p className="text-[10px] md:text-xs text-gray-500 uppercase font-bold tracking-widest">Pagados</p>
            <p className="text-sm md:text-lg font-bold text-green-700">{kpis.pagadosMes} <span className="text-[10px] font-normal text-gray-400">/ {kpis.activos}</span></p>
          </div>
        </div>
        <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-orange-50 text-orange-600 rounded-lg shrink-0"> <AlertCircle className="h-5 w-5" /> </div>
          <div>
            <p className="text-[10px] md:text-xs text-gray-500 uppercase font-bold tracking-widest">Pendientes</p>
            <p className="text-sm md:text-lg font-bold text-orange-700">{kpis.activos - kpis.pagadosMes}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        {/* Título y descripción visibles en todas las resoluciones */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <CalendarClock className="h-7 w-7 text-zentra-600" /> Pagos Recurrentes
          </h1>
          <p className="text-gray-500 text-sm">Automatiza tus gastos fijos y evita moras.</p>
        </div>
        <button 
          onClick={() => { setEditingItem(null); setIsFormOpen(true); }} 
          className="w-full md:w-auto flex items-center justify-center px-6 py-3 bg-zentra-600 text-white rounded-xl font-bold hover:bg-zentra-700 shadow-lg shadow-zentra-600/20 active:scale-95 transition-all"
        >
          <Plus className="h-5 w-5 mr-2" />
          Nuevo Recordatorio
        </button>
      </div>

      <RecurrenteFilters 
        busqueda={busqueda} setBusqueda={setBusqueda}
        filtroCat={filtroCat} setFiltroCat={setFiltroCat}
        filtroEstado={filtroEstado} setFiltroEstado={setFiltroEstado}
        filtroActivo={filtroActivo} setFiltroActivo={setFiltroActivo}
        categorias={categorias}
      />

      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="animate-spin text-zentra-600 h-8 w-8" /></div>
      ) : datosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-6">
          {datosFiltrados.map((item) => (
            <RecurrenteItem 
              key={item.id} recurrente={item}
              categoria={categorias.find(c => c.id === item.categoria_id)}
              cuenta={cuentas.find(c => c.id === item.cuenta_origen_id)}
              pagadoInfo={estadosPago[item.id]}
              onEdit={(it) => { setEditingItem(it); setIsFormOpen(true); }}
              onDelete={(id) => { setDeleteId(id); setIsDeleteOpen(true); }}
              onPagar={(it) => { setPayingItem(it); setIsPagoOpen(true); }}
              onToggle={handleToggle}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 mt-6">
          <p className="text-gray-500 font-medium">No hay recordatorios que coincidan con la búsqueda.</p>
        </div>
      )}

      {/* MODALES */}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editingItem ? "Editar" : "Nuevo"}>
        <RecurrenteForm initialData={editingItem} categorias={categorias} cuentas={cuentas} onSubmit={handleSave} onCancel={() => setIsFormOpen(false)} isSaving={isSaving} />
      </Modal>

      {payingItem && (
        <RecurrentePagoModal isOpen={isPagoOpen} onClose={() => setIsPagoOpen(false)} recurrente={payingItem} cuentas={cuentas} onSubmit={handlePagar} isSaving={isSaving} />
      )}

      <ConfirmModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} onConfirm={handleDelete} title="¿Eliminar?" message="Dejarás de recibir alertas." variant="danger" />
    </MainLayout>
  );
};