import api from '../api';
import type { Meta, MetaCreate, MetaOperacion, MetaUpdate, MetaHistorial } from '../../types/meta/meta.types';

export const metaService = {
  getAll: async () => {
    const response = await api.get<Meta[]>('/metas/');
    return response.data;
  },

  create: async (data: MetaCreate) => {
    const response = await api.post<Meta>('/metas/', data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete<{ mensaje: string }>(`/metas/${id}`);
    return response.data;
  },

  update: async (id: number, data: MetaUpdate) => {
    const response = await api.put<Meta>(`/metas/${id}`, data);
    return response.data;
  },

  // --- OPERACIONES (ACID) ---
  abonar: async (metaId: number, data: MetaOperacion) => {
    const response = await api.post<Meta>(`/metas/${metaId}/abonar`, data);
    return response.data;
  },

  retirar: async (metaId: number, data: MetaOperacion) => {
    const response = await api.post<Meta>(`/metas/${metaId}/retirar`, data);
    return response.data;
  },

  // --- NUEVO: Obtener Historial ---
  getHistorial: async (metaId: number) => {
    const response = await api.get<MetaHistorial[]>(`/metas/${metaId}/historial`);
    return response.data;
  }
};