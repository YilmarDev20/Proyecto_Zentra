import api from '../api'; // Ajusta la ruta si tu api.ts está en otro nivel
import type { Categoria, CategoriaCreate } from '../../types/categoria/categoria.types';

export const categoriaService = {
  getAll: async () => {
    const response = await api.get<Categoria[]>('/categorias/');
    return response.data;
  },

  create: async (data: CategoriaCreate) => {
    const response = await api.post<Categoria>('/categorias/', data);
    return response.data;
  },

  update: async (id: number, data: CategoriaCreate) => {
    const response = await api.put<Categoria>(`/categorias/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    // Devuelve { mensaje: "...", tipo: "SOFT" | "HARD" }
    const response = await api.delete<{ mensaje: string, tipo: string }>(`/categorias/${id}`);
    return response.data;
  },

  reactivar: async (id: number) => {
    const response = await api.patch<Categoria>(`/categorias/${id}/reactivar`);
    return response.data;
  }
};