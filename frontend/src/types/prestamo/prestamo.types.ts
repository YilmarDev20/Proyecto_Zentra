export interface Persona {
  id: number;
  nombre: string;
  telefono?: string;
  tipo: 'CLIENTE' | 'FAMILIA' | 'OTRO';
  usuario_id: number;
}

export interface PersonaCreate {
  nombre: string;
  telefono?: string;
  tipo: string;
}

export interface Prestamo {
  id: number;
  persona_id: number;
  tipo: 'POR_COBRAR' | 'POR_PAGAR'; // POR_COBRAR = Yo presté (Activo) | POR_PAGAR = Me prestaron (Pasivo)
  descripcion: string;
  monto_total: number;
  monto_pagado: number;
  estado: 'PENDIENTE' | 'PAGADO' | 'ANULADO';
  fecha_limite?: string;
  fecha_creacion: string;
  usuario_id: number;
  persona?: Persona; // El backend nos devuelve el objeto persona anidado
}

export interface PrestamoCreate {
  persona_id: number;
  tipo: 'POR_COBRAR' | 'POR_PAGAR';
  descripcion: string;
  monto_total: number;
  fecha_limite?: string;
  
  // Integración con Caja (Opcionales)
  crear_movimiento: boolean;
  cuenta_id?: number;
  categoria_id?: number;
}

export interface AmortizacionCreate {
  monto: number;
  
  // Integración con Caja (Opcionales)
  crear_movimiento: boolean;
  cuenta_id?: number;
  categoria_id?: number;
}