import api from '../../services/api';
import type { Cuenta, CuentaCreate } from '../../types/cuenta/cuenta.types';

export const cuentaService = {
  getAll: async () => {
    const response = await api.get<Cuenta[]>('/cuentas/');
    return response.data;
  },

  create: async (data: CuentaCreate) => {
    const response = await api.post<Cuenta>('/cuentas/', data);
    return response.data;
  },

  update: async (id: number, data: CuentaCreate) => {
    const response = await api.put<Cuenta>(`/cuentas/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    // Ahora devuelve un mensaje { mensaje: string, tipo: 'SOFT' | 'HARD' }
    const response = await api.delete<{ mensaje: string, tipo: string }>(`/cuentas/${id}`);
    return response.data;
  },

  // --- NUEVO: REACTIVAR ---
  reactivar: async (id: number) => {
    const response = await api.patch<Cuenta>(`/cuentas/${id}/reactivar`);
    return response.data;
  }
};