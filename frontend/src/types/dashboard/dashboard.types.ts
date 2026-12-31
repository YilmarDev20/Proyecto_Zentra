import type { Movimiento } from '../movimiento/movimiento.types';

export interface DashboardStats {
  saldo_total: number;
  ingresos_mes: number;
  gastos_mes: number;
  ahorro_neto: number;
  // --- NUEVOS KPIs ---
  total_por_cobrar: number;
  total_por_pagar: number;
}

export interface MetaDashboard {
  id: number;
  nombre: string;
  monto_objetivo: number;
  monto_ahorrado: number;
  porcentaje: number;
}

// --- NUEVA INTERFAZ UNIFICADA ---
export interface AlertaDashboard {
  origen_id: number;
  tipo_alerta: 'RECURRENTE' | 'POR_PAGAR' | 'POR_COBRAR';
  descripcion: string;
  monto_estimado: number;
  dias_restantes: number;
  estado_pago: 'PAGADO' | 'VENCIDO' | 'HOY' | 'PENDIENTE';
}

// --- DATA COMPLETA ---
export interface DashboardData {
  kpis: DashboardStats;
  movimientos_recientes: Movimiento[];
  metas_activas: MetaDashboard[];
  alertas: AlertaDashboard[]; // <--- Reemplaza a proximos_pagos
}