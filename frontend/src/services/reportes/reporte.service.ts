import api from '../api'; // Ajusta la ruta de tu api
import type { DashboardData } from '../../types/dashboard/dashboard.types';

export const reporteService = {
  getDashboardStats: async () => {
    // Ahora le decimos que reciba la data completa (KPIs + Movimientos)
    const response = await api.get<DashboardData>('/reportes/dashboard');
    return response.data;
  }
};