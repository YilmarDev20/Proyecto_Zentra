import api from '../api'; // Ajusta la ruta según tu estructura
import type { Recurrente, RecurrenteCreate, RecurrenteEstadoPago } from '../../types/recurrente/recurrente.types';

export const recurrenteService = {
  getAll: async () => {
    const response = await api.get<Recurrente[]>('/recurrentes/');
    return response.data;
  },

  create: async (data: RecurrenteCreate) => {
    const response = await api.post<Recurrente>('/recurrentes/', data);
    return response.data;
  },

  update: async (id: number, data: Partial<RecurrenteCreate>) => {
    const response = await api.put<Recurrente>(`/recurrentes/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete<{ mensaje: string }>(`/recurrentes/${id}`);
    return response.data;
  },

  // --- NUEVO: Verificar si ya se pagó este mes ---
  verificarPagoMes: async (id: number) => {
    const response = await api.get<RecurrenteEstadoPago>(`/recurrentes/${id}/estado_mes`);
    return response.data;
  }
};