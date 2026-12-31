import { useEffect, useState, useMemo } from 'react';
import { 
  Plus, 
  Loader2, 
  Banknote, 
  Landmark, 
  CreditCard, 
  Archive, 
  CheckCircle2, 
  Wallet 
} from 'lucide-react';
import { toast } from 'sonner'; 
import { MainLayout } from '../../components/layout/MainLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { CuentaCard } from './components/cards/CuentaCard';
import { CuentaForm } from './components/modals/CuentaForm';
import { cuentaService } from '../../services/cuentas/cuenta.service';
import type { Cuenta, CuentaCreate } from '../../types/cuenta/cuenta.types';

export const Cuentas = () => {
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [loading, setLoading] = useState(true);

  // Estados de Filtro Visual
  const [filterState, setFilterState] = useState<'active' | 'archived'>('active');

  // Estados de Modales
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Selección
  const [selectedCuenta, setSelectedCuenta] = useState<Cuenta | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    cargarCuentas();
  }, []);

  const cargarCuentas = async () => {
    try {
      const data = await cuentaService.getAll();
      setCuentas(data);
    } catch (error) {
      console.error("Error cargando cuentas", error);
      toast.error("Error de conexión", { description: "No se pudieron cargar las cuentas del servidor." });
    } finally {
      setLoading(false);
    }
  };

  // --- CÁLCULO DE KPIs ---
  const kpiStats = useMemo(() => {
    const activas = cuentas.filter(c => c.estado);
    const efectivo = activas.filter(c => c.tipo_cuenta === 'EFECTIVO').reduce((acc, curr) => acc + Number(curr.saldo_actual), 0);
    const banco = activas.filter(c => ['CUENTA_BANCARIA', 'AHORRO'].includes(c.tipo_cuenta)).reduce((acc, curr) => acc + Number(curr.saldo_actual), 0);
    const credito = activas.filter(c => c.tipo_cuenta === 'TARJETA_CREDITO').reduce((acc, curr) => acc + Number(curr.saldo_actual), 0);
    
    return { efectivo, banco, credito };
  }, [cuentas]);

  // --- FILTRADO PARA RENDERIZAR ---
  const cuentasFiltradas = cuentas.filter(c => 
    filterState === 'active' ? c.estado : !c.estado
  );

  // --- ACCIONES ---

  const handleSave = async (formData: CuentaCreate) => {
    setIsSaving(true);
    try {
      if (selectedCuenta) {
        await cuentaService.update(selectedCuenta.id, formData);
        toast.success("Cuenta actualizada", { description: `${formData.nombre} se guardó correctamente.` });
      } else {
        await cuentaService.create(formData);
        toast.success("Cuenta creada", { description: `Se ha registrado ${formData.nombre} en tu billetera.` });
      }
      setIsFormOpen(false);
      cargarCuentas();
    } catch (error) {
      toast.error("Error al guardar");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteRequest = (id: number) => {
    setDeleteId(id);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deleteId) {
      try {
        const resultado = await cuentaService.delete(deleteId);
        toast.success("Operación exitosa", { description: resultado.mensaje });
        cargarCuentas();
        setIsConfirmOpen(false);
      } catch (error) {
        toast.error("Error al eliminar");
      }
    }
  };

  const handleReactivate = async (id: number) => {
    try {
      await cuentaService.reactivar(id);
      toast.success("Cuenta restaurada");
      cargarCuentas();
    } catch (error) {
      toast.error("Error al reactivar");
    }
  };

  return (
    <MainLayout>
      {/* 1. KPIs RESPONSIVOS */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0"> <Banknote className="h-5 w-5 md:h-6 md:w-6" /> </div>
          <div className="overflow-hidden"> 
            <p className="text-[10px] md:text-sm text-gray-500 uppercase font-bold tracking-wider">Efectivo</p> 
            <p className="text-sm md:text-xl font-bold text-gray-900 truncate">S/ {kpiStats.efectivo.toFixed(2)}</p> 
          </div>
        </div>
        <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0"> <Landmark className="h-5 w-5 md:h-6 md:w-6" /> </div>
          <div className="overflow-hidden"> 
            <p className="text-[10px] md:text-sm text-gray-500 uppercase font-bold tracking-wider">Bancos</p> 
            <p className="text-sm md:text-xl font-bold text-gray-900 truncate">S/ {kpiStats.banco.toFixed(2)}</p> 
          </div>
        </div>
        <div className="col-span-2 md:col-span-1 bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-purple-50 text-purple-600 rounded-lg shrink-0"> <CreditCard className="h-5 w-5 md:h-6 md:w-6" /> </div>
          <div className="overflow-hidden"> 
            <p className="text-[10px] md:text-sm text-gray-500 uppercase font-bold tracking-wider">Deuda Tarjetas</p> 
            <p className="text-sm md:text-xl font-bold text-red-600 truncate">S/ {kpiStats.credito.toFixed(2)}</p> 
          </div>
        </div>
      </div>

      {/* 2. CABECERA CON ÍCONO Y FILTROS RESTAURADOS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Wallet className="h-7 w-7 text-zentra-600" />
            Mis Cuentas
          </h1>
          <p className="text-gray-500 text-sm hidden md:block">Administra tus billeteras y tarjetas.</p>
        </div>
        
        <div className="flex items-center justify-between w-full md:w-auto gap-3">
          {/* TABS DE FILTRO CON ICONOS RESTAURADOS */}
          <div className="bg-gray-200/50 p-1 rounded-xl flex text-[13px] font-bold">
            <button
              onClick={() => setFilterState('active')}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-2 ${
                filterState === 'active' ? 'bg-white text-zentra-600 shadow-sm' : 'text-gray-500'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span className="hidden sm:inline">Activas</span>
              <span className="sm:hidden">Act.</span>
            </button>
            <button
              onClick={() => setFilterState('archived')}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-2 ${
                filterState === 'archived' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'
              }`}
            >
              <Archive className="h-4 w-4" />
              <span className="hidden sm:inline">Archivadas</span>
              <span className="sm:hidden">Arc.</span>
            </button>
          </div>

          <button 
            onClick={() => { setSelectedCuenta(null); setIsFormOpen(true); }}
            className="flex items-center justify-center p-2.5 md:px-4 md:py-2 bg-zentra-600 text-white rounded-xl hover:bg-zentra-700 shadow-lg shadow-zentra-600/20 active:scale-95 transition-all"
          >
            <Plus className="h-6 w-6 md:h-5 md:w-5 md:mr-2" />
            <span className="hidden md:inline">Nueva Cuenta</span>
          </button>
        </div>
      </div>

      {/* 3. LISTA DE TARJETAS */}
      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="animate-spin text-zentra-600 h-8 w-8" /></div>
      ) : cuentasFiltradas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {cuentasFiltradas.map((cuenta) => (
            <CuentaCard 
              key={cuenta.id} 
              cuenta={cuenta} 
              onEdit={(c) => { setSelectedCuenta(c); setIsFormOpen(true); }} 
              onDelete={handleDeleteRequest}
              onReactivate={handleReactivate}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500 font-medium">No hay cuentas para mostrar.</p>
        </div>
      )}

      {/* MODALES */}
      <Modal 
        isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} 
        title={selectedCuenta ? "Editar Cuenta" : "Nueva Cuenta"}
      >
        <CuentaForm 
          initialData={selectedCuenta} 
          onSubmit={handleSave} 
          onCancel={() => setIsFormOpen(false)}
          isSaving={isSaving}
        />
      </Modal>

      <ConfirmModal
        isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="¿Eliminar Cuenta?"
        message="Si la cuenta tiene historial, se archivará por seguridad."
        variant="danger"
      />
    </MainLayout>
  );
};