import { MainLayout } from '../../components/layout/MainLayout';
import { Loader2 } from 'lucide-react';

// Hooks y Widgets
import { useDashboardData } from './hooks/useDashboardData';
import { ResumenSaldos } from './widgets/ResumenSaldos';
import { UltimosMovimientos } from './widgets/UltimosMovimientos';
import { GraficoGastos } from './widgets/GraficoGastos';
import { AlertasPagos } from './widgets/AlertasPagos';
import { MetasActivas } from './widgets/MetasActivas';

export const Dashboard = () => {
  const { data, loading, error } = useDashboardData();

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Resumen Financiero</h1>
        <p className="text-gray-500">Bienvenido de nuevo a Zentra.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin h-10 w-10 text-zentra-600" />
        </div>
      ) : error || !data ? (
        <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100 text-center">
          <p className="font-bold">Error al cargar los datos.</p>
          <p className="text-sm">Por favor, verifica tu conexión o intenta más tarde.</p>
        </div>
      ) : (
        <div className="space-y-6">
          
          <ResumenSaldos kpis={data.kpis} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            <div className="lg:col-span-2">
              <GraficoGastos kpis={data.kpis} />
            </div>
            <div className="lg:col-span-1">
              <UltimosMovimientos movimientos={data.movimientos_recientes} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lg:col-span-1">
              {/* --- AQUÍ EL CAMBIO: Pasamos las alertas y los kpis --- */}
              <AlertasPagos alertas={data.alertas} kpis={data.kpis} />
            </div>
            <div className="lg:col-span-1">
              <MetasActivas metas={data.metas_activas} />
            </div>
          </div>

        </div>
      )}
    </MainLayout>
  );
};