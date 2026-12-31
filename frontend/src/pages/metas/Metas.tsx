import { useEffect, useState, useMemo } from 'react';
import { Plus, Loader2, Target, Trophy, PiggyBank, TrendingUp } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmModal } from '../../components/ui/ConfirmModal';

// Componentes Hijos
import { MetaItem } from './components/MetaItem';
import { MetaForm } from './components/modals/MetaForm';
import { MetaOperacionModal } from './components/modals/MetaOperacionModal';
import { HistorialModal } from './components/modals/HistorialModal'; // <--- IMPORTAR NUEVO MODAL

import { metaService } from '../../services/metas/meta.service';
import { cuentaService } from '../../services/cuentas/cuenta.service';
import type { Meta, MetaCreate } from '../../types/meta/meta.types';
import type { Cuenta } from '../../types/cuenta/cuenta.types';

export const Metas = () => {
  // --- ESTADOS ---
  const [metas, setMetas] = useState<Meta[]>([]);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [loading, setLoading] = useState(true);
  
  // UI States
  const [isSaving, setIsSaving] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingMeta, setEditingMeta] = useState<Meta | null>(null);

  // Operations States
  const [isOperacionOpen, setIsOperacionOpen] = useState(false);
  const [operacionTipo, setOperacionTipo] = useState<'ABONAR' | 'RETIRAR'>('ABONAR');
  const [selectedMeta, setSelectedMeta] = useState<Meta | null>(null);

  // Historial State (NUEVO)
  const [isHistorialOpen, setIsHistorialOpen] = useState(false);
  const [historialMeta, setHistorialMeta] = useState<Meta | null>(null);

  // Delete States
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => { cargarDatos(); }, []);

  const cargarDatos = async () => {
    try {
      const [metasData, cuentasData] = await Promise.all([
        metaService.getAll(),
        cuentaService.getAll()
      ]);
      setMetas(metasData);
      setCuentas(cuentasData);
    } catch (error) { console.error("Error cargando datos", error); } 
    finally { setLoading(false); }
  };

  // KPI Logic (Igual)
  const kpis = useMemo(() => {
    const totalAhorrado = metas.reduce((acc, m) => acc + Number(m.monto_ahorrado), 0);
    const totalObjetivo = metas.reduce((acc, m) => acc + Number(m.monto_objetivo), 0);
    const porcentajeGlobal = totalObjetivo > 0 ? (totalAhorrado / totalObjetivo) * 100 : 0;
    const metasCumplidas = metas.filter(m => Number(m.monto_ahorrado) >= Number(m.monto_objetivo)).length;
    return { totalAhorrado, totalObjetivo, porcentajeGlobal, metasCumplidas };
  }, [metas]);

  // Handlers
  const openCreateModal = () => { setEditingMeta(null); setIsCreateOpen(true); };
  const openEditModal = (meta: Meta) => { setEditingMeta(meta); setIsCreateOpen(true); };
  
  // NUEVO HANDLER
  const openHistorial = (meta: Meta) => {
    setHistorialMeta(meta);
    setIsHistorialOpen(true);
  };

  const handleSave = async (data: MetaCreate) => {
    setIsSaving(true);
    try {
      if (editingMeta) await metaService.update(editingMeta.id, data);
      else await metaService.create(data);
      setIsCreateOpen(false); setEditingMeta(null); cargarDatos();
    } catch { alert("Error al guardar la meta"); } 
    finally { setIsSaving(false); }
  };

  const abrirOperacion = (meta: Meta, tipo: 'ABONAR' | 'RETIRAR') => {
    setSelectedMeta(meta); setOperacionTipo(tipo); setIsOperacionOpen(true);
  };

  const handleOperacion = async (cuentaId: number, monto: number) => {
    if (!selectedMeta) return;
    setIsSaving(true);
    try {
      if (operacionTipo === 'ABONAR') await metaService.abonar(selectedMeta.id, { cuenta_id: cuentaId, monto });
      else await metaService.retirar(selectedMeta.id, { cuenta_id: cuentaId, monto });
      setIsOperacionOpen(false); cargarDatos();
    } catch (error: any) { alert(error.response?.data?.detail || "Error en la operación"); } 
    finally { setIsSaving(false); }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await metaService.delete(deleteId); cargarDatos(); setIsDeleteOpen(false);
      } catch (error: any) { alert(error.response?.data?.detail || "Error al eliminar"); }
    }
  };

  return (
    <MainLayout>
      {/* HEADER y KPIs (Igual que antes...) */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Target className="h-7 w-7 text-zentra-600" /> Metas de Ahorro
          </h1>
          <p className="text-gray-500">Gestiona tus fondos y cumple tus objetivos.</p>
        </div>
        <button onClick={openCreateModal} className="flex items-center px-4 py-2 bg-zentra-600 text-white rounded-lg hover:bg-zentra-700 transition-colors shadow-sm">
          <Plus className="h-5 w-5 mr-2" /> Nueva Meta
        </button>
      </div>

      {/* BARRA DE KPIs (Igual que antes) */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-full"><PiggyBank className="h-6 w-6" /></div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Ahorro Total</p>
            <p className="text-2xl font-bold text-gray-900">S/ {kpis.totalAhorrado.toFixed(2)}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full"><TrendingUp className="h-6 w-6" /></div>
          <div className="flex-1">
            <div className="flex justify-between mb-1">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Progreso Global</p>
              <span className="text-xs font-bold text-blue-600">{kpis.porcentajeGlobal.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${kpis.porcentajeGlobal}%` }}></div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-yellow-100 text-yellow-600 rounded-full"><Trophy className="h-6 w-6" /></div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Metas Cumplidas</p>
            <p className="text-2xl font-bold text-gray-900">{kpis.metasCumplidas} <span className="text-sm text-gray-400 font-normal">/ {metas.length}</span></p>
          </div>
        </div>
      </div>

      {/* LISTADO DE METAS */}
      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="animate-spin text-zentra-600 h-8 w-8" /></div>
      ) : metas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metas.map((meta) => (
            <MetaItem 
              key={meta.id} 
              meta={meta}
              onAbonar={(m) => abrirOperacion(m, 'ABONAR')}
              onRetirar={(m) => abrirOperacion(m, 'RETIRAR')}
              onEdit={openEditModal}
              onDelete={(id) => { setDeleteId(id); setIsDeleteOpen(true); }}
              onViewHistory={openHistorial} // <--- NUEVO HANDLER
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-200">
          <p className="text-gray-500">No tienes metas de ahorro activas.</p>
        </div>
      )}

      {/* MODALES */}
      <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} title={editingMeta ? "Editar Meta" : "Crear Meta de Ahorro"}>
        <MetaForm initialData={editingMeta} onSubmit={handleSave} onCancel={() => setIsCreateOpen(false)} isSaving={isSaving} />
      </Modal>

      <MetaOperacionModal isOpen={isOperacionOpen} onClose={() => setIsOperacionOpen(false)} tipo={operacionTipo} meta={selectedMeta} cuentas={cuentas} onSubmit={handleOperacion} isSaving={isSaving} />

      <ConfirmModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} onConfirm={handleDelete} title="¿Eliminar Meta?" message="Solo puedes eliminar metas que tengan saldo 0. Retira el dinero antes de borrar." variant="danger" />

      {/* NUEVO MODAL DE HISTORIAL */}
      <HistorialModal 
        isOpen={isHistorialOpen}
        onClose={() => setIsHistorialOpen(false)}
        meta={historialMeta}
      />
    </MainLayout>
  );
};