export interface ConfiguracionNegocio {
  id: number;
  nombre_negocio: string;
  logo_url?: string;
  moneda_simbolo: string;
}

export interface User {
  id: number;
  email: string;
  nombre: string;
  rol: string;
  estado: boolean;
  // El backend ahora devuelve esto anidado gracias a la relación
  configuracion?: ConfiguracionNegocio; 
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface ApiError {
  detail: string | { loc: string[]; msg: string; type: string }[];
}

// Para los formularios de configuración
export interface ConfiguracionUpdate {
  nombre_negocio: string;
  moneda_simbolo: string;
}

export interface PasswordUpdate {
  current_password: string;
  new_password: string;
  confirm_password: string;
}