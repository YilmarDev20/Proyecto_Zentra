import api from '../api';
import type { Movimiento, MovimientoCreate } from '../../types/movimiento/movimiento.types';

export interface MovimientoCreateResponse {
  movimiento: Movimiento;
  alerta_presupuesto: string | null;
}

export const movimientoService = {
  getAll: async () => {
    const response = await api.get<Movimiento[]>('/movimientos/');
    return response.data;
  },

  

  create: async (data: MovimientoCreate) => {
    // Especificamos que la respuesta es de tipo MovimientoCreateResponse
    const response = await api.post<MovimientoCreateResponse>('/movimientos', data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/movimientos/${id}`);
    return response.data;
  }
};