import { useEffect, useState, useMemo } from 'react';
import { 
  Plus, 
  Loader2, 
  Tags, 
  Archive, 
  CheckCircle2, 
  Calculator, 
  TrendingDown, 
  TrendingUp 
} from 'lucide-react';
import { toast } from 'sonner'; // <--- SONNER GLOBAL
import { MainLayout } from '../../components/layout/MainLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { CategoriaCard } from './components/cards/CategoriaCard';
import { CategoriaForm } from './components/modals/CategoriaForm';
import { categoriaService } from '../../services/categorias/categoria.service';
import type { Categoria, CategoriaCreate } from '../../types/categoria/categoria.types';

export const Categorias = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterState, setFilterState] = useState<'active' | 'archived'>('active');

  // Modales
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCat, setSelectedCat] = useState<Categoria | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      const data = await categoriaService.getAll();
      setCategorias(data);
    } catch (error) {
      console.error("Error al cargar categorías", error);
      toast.error("Error de conexión", { description: "No se pudieron obtener las categorías." });
    } finally {
      setLoading(false);
    }
  };

  // --- KPIs (Cálculos en tiempo real) ---
  const stats = useMemo(() => {
    const activas = categorias.filter(c => c.estado);
    const totalPresupuesto = activas
      .filter(c => c.tipo === 'GASTO')
      .reduce((acc, curr) => acc + Number(curr.presupuesto_mensual || 0), 0);
    
    const countGastos = activas.filter(c => c.tipo === 'GASTO').length;
    const countIngresos = activas.filter(c => c.tipo === 'INGRESO').length;

    return { totalPresupuesto, countGastos, countIngresos };
  }, [categorias]);

  // Filtrado
  const categoriasFiltradas = categorias.filter(c => 
    filterState === 'active' ? c.estado : !c.estado
  );

  // --- HANDLERS CON SONNER ---
  const handleSave = async (formData: CategoriaCreate) => {
    setIsSaving(true);
    try {
      if (selectedCat) {
        await categoriaService.update(selectedCat.id, formData);
        toast.success("Categoría actualizada", { description: `Cambios guardados en ${formData.nombre}.` });
      } else {
        await categoriaService.create(formData);
        toast.success("Categoría creada", { description: `${formData.nombre} ya está disponible.` });
      }
      setIsFormOpen(false);
      cargarCategorias();
    } catch (error) {
      toast.error("Error al guardar categoría");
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
        await categoriaService.delete(deleteId);
        toast.success("Categoría eliminada/archivada");
        cargarCategorias();
        setIsConfirmOpen(false);
      } catch (error) {
        toast.error("Error al eliminar");
      }
    }
  };

  const handleReactivate = async (id: number) => {
    try {
      await categoriaService.reactivar(id);
      toast.success("Categoría restaurada");
      cargarCategorias();
    } catch (error) {
      toast.error("Error al reactivar");
    }
  };

  return (
    <MainLayout>
      {/* 1. KPIs RESPONSIVOS: Cuadrícula inteligente */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {/* Presupuesto: Ocupa 2 columnas en móvil para resaltar */}
        <div className="col-span-2 md:col-span-1 bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0"> <Calculator className="h-5 w-5 md:h-6 md:w-6" /> </div>
          <div className="overflow-hidden"> 
            <p className="text-[10px] md:text-sm text-gray-500 uppercase font-bold tracking-wider">Presupuesto</p> 
            <p className="text-sm md:text-xl font-bold text-gray-900 truncate">S/ {stats.totalPresupuesto.toFixed(2)}</p> 
          </div>
        </div>
        
        <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-red-50 text-red-600 rounded-lg shrink-0"> <TrendingDown className="h-5 w-5 md:h-6 md:w-6" /> </div>
          <div className="overflow-hidden"> 
            <p className="text-[10px] md:text-sm text-gray-500 uppercase font-bold tracking-wider">Gastos</p> 
            <p className="text-sm md:text-xl font-bold text-gray-900">{stats.countGastos} <span className="text-[10px] font-normal text-gray-400 hidden sm:inline">activas</span></p> 
          </div>
        </div>

        <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0"> <TrendingUp className="h-5 w-5 md:h-6 md:w-6" /> </div>
          <div className="overflow-hidden"> 
            <p className="text-[10px] md:text-sm text-gray-500 uppercase font-bold tracking-wider">Ingresos</p> 
            <p className="text-sm md:text-xl font-bold text-gray-900">{stats.countIngresos} <span className="text-[10px] font-normal text-gray-400 hidden sm:inline">activas</span></p> 
          </div>
        </div>
      </div>

      {/* 2. CABECERA CON ÍCONO Y FILTROS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Tags className="h-7 w-7 text-zentra-600" /> Mis Categorías
          </h1>
          <p className="text-gray-500 text-sm hidden md:block">Clasifica tus movimientos financieros.</p>
        </div>

        <div className="flex items-center justify-between w-full md:w-auto gap-3">
          {/* TABS CON ICONOS RESTAURADOS */}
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
            onClick={() => { setSelectedCat(null); setIsFormOpen(true); }}
            className="flex items-center justify-center p-2.5 md:px-4 md:py-2 bg-zentra-600 text-white rounded-xl hover:bg-zentra-700 shadow-lg shadow-zentra-600/20 active:scale-95 transition-all"
          >
            <Plus className="h-6 w-6 md:h-5 md:w-5 md:mr-2" />
            <span className="hidden md:inline">Nueva Categoría</span>
          </button>
        </div>
      </div>

      {/* 3. LISTA DE TARJETAS RESPONSIVA */}
      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="animate-spin text-zentra-600 h-8 w-8" /></div>
      ) : categoriasFiltradas.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {categoriasFiltradas.map((cat) => (
            <CategoriaCard 
              key={cat.id} 
              categoria={cat} 
              onEdit={(c) => { setSelectedCat(c); setIsFormOpen(true); }} 
              onDelete={handleDeleteRequest}
              onReactivate={handleReactivate}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500 font-medium">No hay categorías para mostrar.</p>
        </div>
      )}

      {/* Modales */}
      <Modal 
        isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} 
        title={selectedCat ? "Editar Categoría" : "Nueva Categoría"}
      >
        <CategoriaForm 
          initialData={selectedCat} 
          onSubmit={handleSave} 
          onCancel={() => setIsFormOpen(false)}
          isSaving={isSaving}
        />
      </Modal>

      <ConfirmModal
        isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="¿Eliminar Categoría?"
        message="Se archivará si tiene historial de movimientos."
        confirmText="Confirmar"
        variant="danger"
      />
    </MainLayout>
  );
};