import { useEffect, useState, useMemo } from 'react';
import { Plus, HandCoins, Users, Loader2, CheckCircle2, Archive, ListFilter } from 'lucide-react';
import { toast } from 'sonner';

// --- UI & LAYOUT ---
import { MainLayout } from '../../components/layout/MainLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmModal } from '../../components/ui/ConfirmModal';

// --- COMPONENTES DEL MÓDULO ---
import { PrestamoItem } from './components/PrestamoItem';
import { PrestamoForm } from './components/modals/PrestamoForm';
import { AmortizarModal } from './components/modals/AmortizarModal';
import { PersonasModal } from './components/modals/PersonasModal';

// --- SERVICIOS ---
import { prestamoService } from '../../services/prestamos/prestamo.service';
import { cuentaService } from '../../services/cuentas/cuenta.service';
import { categoriaService } from '../../services/categorias/categoria.service';

// --- TIPOS ---
import type { Prestamo, Persona, PrestamoCreate, PersonaCreate, AmortizacionCreate } from '../../types/prestamo/prestamo.types';
import type { Cuenta } from '../../types/cuenta/cuenta.types';
import type { Categoria } from '../../types/categoria/categoria.types';

export const Prestamos = () => {
  // --- ESTADOS DE DATOS ---
  const [prestamos, setPrestamos] = useState<Prestamo[]>([]);
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);

  // --- FILTROS ---
  const [filtroEstado, setFiltroEstado] = useState<'ACTIVOS' | 'ANULADOS' | 'TODOS'>('ACTIVOS');

  // --- UI STATES ---
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAmortizarOpen, setIsAmortizarOpen] = useState(false);
  const [isPersonasOpen, setIsPersonasOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // --- SELECCIONES ---
  const [selectedPrestamo, setSelectedPrestamo] = useState<Prestamo | null>(null);

  // --- ESTADO UNIFICADO DE CONFIRMACIÓN ---
  const [confirmConfig, setConfirmConfig] = useState<{
    isOpen: boolean;
    action: 'DELETE' | 'ANULAR' | 'REACTIVAR' | null;
    id: number | null;
    title: string;
    message: string;
    variant: 'danger' | 'warning' | 'info';
  }>({
    isOpen: false, action: null, id: null, title: '', message: '', variant: 'danger'
  });

  // --- CARGA INICIAL ---
  useEffect(() => { cargarDatos(); }, []);

  const cargarDatos = async () => {
    try {
      const [pData, perData, cueData, catData] = await Promise.all([
        prestamoService.getAll(),
        prestamoService.getPersonas(),
        cuentaService.getAll(),
        categoriaService.getAll()
      ]);
      setPrestamos(pData);
      setPersonas(perData);
      setCuentas(cueData);
      setCategorias(catData);
    } catch (error) { 
      toast.error("Error cargando datos financieros"); 
    } finally { 
      setLoading(false); 
    }
  };

  // --- HANDLERS: CREAR Y AMORTIZAR ---
  const handleCreatePrestamo = async (data: PrestamoCreate) => {
    setIsSaving(true);
    try {
      await prestamoService.create(data);
      toast.success("Préstamo registrado correctamente");
      setIsFormOpen(false);
      cargarDatos();
    } catch { 
      toast.error("Error al crear préstamo"); 
    } finally { 
      setIsSaving(false); 
    }
  };

  const handleAmortizar = async (data: AmortizacionCreate) => {
    if (!selectedPrestamo) return;
    setIsSaving(true);
    try {
      await prestamoService.amortizar(selectedPrestamo.id, data);
      toast.success("Pago registrado con éxito");
      setIsAmortizarOpen(false);
      cargarDatos();
    } catch { 
      toast.error("Error al registrar el pago"); 
    } finally { 
      setIsSaving(false); 
    }
  };

  // --- LÓGICA DE CONFIRMACIÓN ---
  const openConfirmDelete = (id: number) => {
    setConfirmConfig({
      isOpen: true,
      action: 'DELETE',
      id,
      title: '¿Eliminar Préstamo?',
      message: 'Esta acción eliminará el registro permanentemente de la base de datos. ¿Estás seguro?',
      variant: 'danger'
    });
  };

  const openConfirmToggle = (prestamo: Prestamo) => {
    const esAnular = prestamo.estado !== 'ANULADO';
    setConfirmConfig({
      isOpen: true,
      action: esAnular ? 'ANULAR' : 'REACTIVAR',
      id: prestamo.id,
      title: esAnular ? '¿Anular Deuda?' : '¿Reactivar Deuda?',
      message: esAnular 
        ? 'La deuda pasará a estado "ANULADO" y dejará de sumar en tus pendientes.' 
        : 'La deuda volverá a estar "PENDIENTE" y podrás registrar pagos nuevamente.',
      variant: esAnular ? 'warning' : 'info'
    });
  };

  const handleConfirmAction = async () => {
    const { action, id } = confirmConfig;
    if (!id) return;
    try {
      if (action === 'DELETE') await prestamoService.delete(id);
      else if (action === 'ANULAR') await prestamoService.cambiarEstado(id, 'ANULADO');
      else if (action === 'REACTIVAR') await prestamoService.cambiarEstado(id, 'PENDIENTE');
      toast.success("Operación realizada con éxito");
      cargarDatos();
    } catch { 
      toast.error("Ocurrió un error al procesar la solicitud"); 
    } finally {
      setConfirmConfig(prev => ({ ...prev, isOpen: false }));
    }
  };

  // --- GESTIÓN DE CONTACTOS (PERSONAS) ---
  const handleAddPersona = async (data: PersonaCreate) => {
    try {
      await prestamoService.createPersona(data);
      const newPersonas = await prestamoService.getPersonas();
      setPersonas(newPersonas);
      toast.success("Contacto guardado");
    } catch { toast.error("Error al guardar contacto"); }
  };

  const handleEditPersona = async (id: number, data: Partial<PersonaCreate>) => {
    try {
      await prestamoService.updatePersona(id, data);
      const newPersonas = await prestamoService.getPersonas();
      setPersonas(newPersonas);
      toast.success("Contacto actualizado");
    } catch { toast.error("Error al actualizar contacto"); }
  };

  const handleDeletePersona = async (id: number) => {
    try {
      await prestamoService.deletePersona(id);
      setPersonas(prev => prev.filter(p => p.id !== id));
      toast.success("Contacto eliminado");
    } catch { 
      toast.error("No se puede eliminar porque tiene préstamos asociados"); 
    }
  };

  // --- FILTROS Y KPIs ---
  const prestamosFiltrados = useMemo(() => {
    if (filtroEstado === 'TODOS') return prestamos;
    if (filtroEstado === 'ACTIVOS') return prestamos.filter(p => p.estado !== 'ANULADO');
    if (filtroEstado === 'ANULADOS') return prestamos.filter(p => p.estado === 'ANULADO');
    return prestamos;
  }, [prestamos, filtroEstado]);

  const kpis = useMemo(() => {
    const porCobrar = prestamos.filter(p => p.tipo === 'POR_COBRAR' && p.estado === 'PENDIENTE')
      .reduce((acc, p) => acc + (Number(p.monto_total) - Number(p.monto_pagado)), 0);
    const porPagar = prestamos.filter(p => p.tipo === 'POR_PAGAR' && p.estado === 'PENDIENTE')
      .reduce((acc, p) => acc + (Number(p.monto_total) - Number(p.monto_pagado)), 0);
    return { porCobrar, porPagar };
  }, [prestamos]);

  return (
    <MainLayout>
      {/* 1. KPIs RESPONSIVOS: Tarjetas balanceadas para móvil */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-blue-50 p-3 md:p-5 rounded-2xl border border-blue-100 shadow-sm flex flex-col justify-center">
          <p className="text-[10px] md:text-xs font-black text-blue-500 uppercase tracking-widest mb-1">Me Deben</p>
          <p className="text-lg md:text-2xl font-black text-blue-700">S/ {kpis.porCobrar.toFixed(2)}</p>
        </div>
        <div className="bg-red-50 p-3 md:p-5 rounded-2xl border border-red-100 shadow-sm flex flex-col justify-center">
          <p className="text-[10px] md:text-xs font-black text-red-500 uppercase tracking-widest mb-1">Debo</p>
          <p className="text-lg md:text-2xl font-black text-red-700">S/ {kpis.porPagar.toFixed(2)}</p>
        </div>
      </div>

      {/* 2. CABECERA: Título y descripción visibles en todas las resoluciones */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <HandCoins className="h-7 w-7 text-zentra-600" /> Préstamos y Fiados
          </h1>
          <p className="text-gray-500 text-sm">Gestiona quién te debe y a quién debes.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <button 
            onClick={() => setIsFormOpen(true)} 
            className="w-full md:w-auto flex items-center justify-center px-6 py-3 bg-zentra-600 text-white rounded-xl font-bold hover:bg-zentra-700 shadow-lg shadow-zentra-600/20 active:scale-95 transition-all order-1 md:order-2"
          >
            <Plus className="h-5 w-5 mr-2" /> Nuevo Préstamo
          </button>
          <button 
            onClick={() => setIsPersonasOpen(true)} 
            className="w-full md:w-auto flex items-center justify-center px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 active:scale-95 transition-all order-2 md:order-1"
          >
            <Users className="h-5 w-5 mr-2" /> Contactos
          </button>
        </div>
      </div>

      {/* 3. FILTROS: Con iconos para guía visual */}
      <div className="flex justify-between items-center mb-6">
        <div className="bg-gray-200/50 p-1 rounded-xl flex text-[13px] font-bold w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setFiltroEstado('ACTIVOS')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap ${filtroEstado === 'ACTIVOS' ? 'bg-white text-zentra-600 shadow-sm' : 'text-gray-500'}`}
          >
            <CheckCircle2 className="h-4 w-4" /> Activos
          </button>
          <button
            onClick={() => setFiltroEstado('ANULADOS')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap ${filtroEstado === 'ANULADOS' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
          >
            <Archive className="h-4 w-4" /> Anulados
          </button>
          <button
            onClick={() => setFiltroEstado('TODOS')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap ${filtroEstado === 'TODOS' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
          >
            <ListFilter className="h-4 w-4" /> Todos
          </button>
        </div>
      </div>

      {/* 4. LISTADO DE DEUDAS */}
      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="animate-spin text-zentra-600 h-8 w-8" /></div>
      ) : prestamosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {prestamosFiltrados.map(p => (
            <PrestamoItem 
              key={p.id} 
              prestamo={p} 
              onAmortizar={(item) => { setSelectedPrestamo(item); setIsAmortizarOpen(true); }} 
              onToggleEstado={() => openConfirmToggle(p)} 
              onDelete={() => openConfirmDelete(p.id)} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          {/* CORRECCIÓN: Eliminado font-medium para evitar conflicto con font-bold */}
          <p className="text-gray-500 font-bold">No hay préstamos para mostrar.</p>
        </div>
      )}

      {/* MODALES */}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Nuevo Préstamo / Fiado">
        <PrestamoForm 
          personas={personas} cuentas={cuentas} categorias={categorias} 
          onSubmit={handleCreatePrestamo} onCancel={() => setIsFormOpen(false)} isSaving={isSaving} 
        />
      </Modal>

      <Modal isOpen={isAmortizarOpen} onClose={() => setIsAmortizarOpen(false)} title="Registrar Pago">
        {selectedPrestamo && (
          <AmortizarModal 
            prestamo={selectedPrestamo} cuentas={cuentas} categorias={categorias} 
            onSubmit={handleAmortizar} onClose={() => setIsAmortizarOpen(false)} isSaving={isSaving} 
          />
        )}
      </Modal>

      <Modal isOpen={isPersonasOpen} onClose={() => setIsPersonasOpen(false)} title="Gestionar Contactos">
        <PersonasModal 
          personas={personas} onAdd={handleAddPersona} onEdit={handleEditPersona} 
          onDelete={handleDeletePersona} onClose={() => setIsPersonasOpen(false)} 
        />
      </Modal>

      <ConfirmModal 
        isOpen={confirmConfig.isOpen} 
        onClose={() => setConfirmConfig(prev => ({ ...prev, isOpen: false }))} 
        onConfirm={handleConfirmAction} 
        title={confirmConfig.title} 
        message={confirmConfig.message} 
        variant={confirmConfig.variant}
        confirmText="Confirmar Acción"
      />
    </MainLayout>
  );
};