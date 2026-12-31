import api from '../api';
import type { 
  Persona, PersonaCreate, 
  Prestamo, PrestamoCreate, 
  AmortizacionCreate 
} from '../../types/prestamo/prestamo.types';

export const prestamoService = {
  // --- PERSONAS ---
  getPersonas: async () => {
    const response = await api.get<Persona[]>('/prestamos/personas');
    return response.data;
  },
  
  createPersona: async (data: PersonaCreate) => {
    const response = await api.post<Persona>('/prestamos/personas', data);
    return response.data;
  },

  // NUEVO: Editar Persona
  updatePersona: async (id: number, data: Partial<PersonaCreate>) => {
    const response = await api.put<Persona>(`/prestamos/personas/${id}`, data);
    return response.data;
  },

  deletePersona: async (id: number) => {
    const response = await api.delete(`/prestamos/personas/${id}`);
    return response.data;
  },

  // --- PRÉSTAMOS ---
  getAll: async () => {
    const response = await api.get<Prestamo[]>('/prestamos/');
    return response.data;
  },

  create: async (data: PrestamoCreate) => {
    const response = await api.post<Prestamo>('/prestamos/', data);
    return response.data;
  },

  amortizar: async (id: number, data: AmortizacionCreate) => {
    const response = await api.post<Prestamo>(`/prestamos/${id}/amortizar`, data);
    return response.data;
  },

  // NUEVO: Cambiar Estado (Anular / Reactivar)
  cambiarEstado: async (id: number, estado: 'ANULADO' | 'PENDIENTE') => {
    const response = await api.patch<Prestamo>(`/prestamos/${id}/estado`, { estado });
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete<{ mensaje: string }>(`/prestamos/${id}`);
    return response.data;
  }
};