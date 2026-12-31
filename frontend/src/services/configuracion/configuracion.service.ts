import api from '../api';
import type { ConfiguracionNegocio, ConfiguracionUpdate, PasswordUpdate } from '../../types/auth/auth.types';

export const configuracionService = {
  // Obtener config
  getConfig: async () => {
    const response = await api.get<ConfiguracionNegocio>('/configuracion/');
    return response.data;
  },

  // Actualizar Textos (Nombre negocio, moneda)
  updateConfig: async (data: ConfiguracionUpdate) => {
    const response = await api.put<ConfiguracionNegocio>('/configuracion/', data);
    return response.data;
  },

  // Subir Logo (Manejo especial de FormData)
  uploadLogo: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file); // 'file' debe coincidir con el backend
    
    const response = await api.post<ConfiguracionNegocio>('/configuracion/logo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Cambiar Password
  changePassword: async (data: PasswordUpdate) => {
    const response = await api.put<{ mensaje: string }>('/configuracion/password', data);
    return response.data;
  }
};