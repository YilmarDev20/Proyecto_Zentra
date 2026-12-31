import axios from 'axios';
import { toast } from 'sonner';

// Creamos la instancia de Axios con la URL base
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// INTERCEPTOR DE SOLICITUD (Request)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Variable para evitar múltiples alertas si fallan varias peticiones a la vez
let isSessionExpired = false;

// INTERCEPTOR DE RESPUESTA (Response)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      
      // Si es la primera vez que detectamos que expiró la sesión
      if (!isSessionExpired) {
        isSessionExpired = true;
        
        // 1. Borramos el token inmediatamente por seguridad
        localStorage.removeItem('token');
        
        // 2. Mostramos la ventana/alerta al usuario
        toast.error("¡Sesión Expirada!", {
          description: "Por tu seguridad, hemos cerrado la sesión. Redirigiendo al login...",
          duration: 4000, // Durará 4 segundos en pantalla
        });

        // 3. Lo sacamos automáticamente después de 3 segundos para que alcance a leer
        setTimeout(() => {
          window.location.href = '/login'; 
        }, 3000);
      }
    }
    return Promise.reject(error);
  }
);

export default api;