import api from '../api'; // Importamos la conexión configurada
import type { AuthResponse, User } from '../../types/auth/auth.types';
export const authService = {
  // Login (Pide token)
  login: async (email: string, password: string) => {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    // NOTA: Aquí NO ponemos localhost. Axios ya sabe a dónde ir.
    const response = await api.post<AuthResponse>('/login/access-token', formData, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return response.data;
  },

  // Perfil (¿Quién soy?)
  getMe: async () => {
    const response = await api.get<User>('/usuarios/me');
    return response.data;
  },
  
  logout: () => {
    localStorage.removeItem('token');
  }
};