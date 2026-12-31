import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import type { DashboardStats } from '../../../types/dashboard/dashboard.types';

interface ResumenSaldosProps {
  kpis: DashboardStats;
}

export const ResumenSaldos = ({ kpis }: ResumenSaldosProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <KpiCard 
        title="Saldo Total" 
        value={`S/ ${Number(kpis.saldo_total).toFixed(2)}`} 
        icon={Wallet} 
        color="blue" 
      />
      <KpiCard 
        title="Ingresos del Mes" 
        value={`S/ ${Number(kpis.ingresos_mes).toFixed(2)}`} 
        icon={TrendingUp} 
        color="green" 
      />
      <KpiCard 
        title="Gastos del Mes" 
        value={`S/ ${Number(kpis.gastos_mes).toFixed(2)}`} 
        icon={TrendingDown} 
        color="red" 
      />
      <KpiCard 
        title="Ahorro Neto" 
        value={`S/ ${Number(kpis.ahorro_neto).toFixed(2)}`} 
        icon={PiggyBank} 
        color="purple" 
      />
    </div>
  );
};