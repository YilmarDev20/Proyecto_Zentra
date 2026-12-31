export interface Recurrente {
  id: number;
  descripcion: string;
  monto_estimado: number;
  dia_generacion: number; // 1 al 31
  categoria_id: number;
  cuenta_origen_id?: number | null; 
  comentario?: string | null; // <--- NUEVO CAMPO
  activo: boolean;
  usuario_id: number;
}

export interface RecurrenteCreate {
  descripcion: string;
  monto_estimado: number;
  dia_generacion: number;
  categoria_id: number;
  cuenta_origen_id?: number | null;
  comentario?: string | null; // <--- NUEVO CAMPO
  activo: boolean;
}

export interface RecurrenteEstadoPago {
  pagado: boolean;
  fecha_pago?: string | null;
}