export interface Meta {
  id: number;
  nombre: string;
  monto_objetivo: number;
  monto_ahorrado: number;
  fecha_limite: string | null;
  bloqueado: boolean;
  usuario_id: number;
}

// --- NUEVO: Interfaz para el Historial ---
export interface MetaHistorial {
  id: number;
  tipo: 'ABONO' | 'RETIRO';
  monto: number;
  fecha: string; // ISO string
  nota?: string;
  usuario_id: number;
}

export interface MetaCreate {
  nombre: string;
  monto_objetivo: number;
  fecha_limite?: string;
  bloqueado: boolean;
}

export interface MetaOperacion {
  cuenta_id: number;
  monto: number;
}

export interface MetaUpdate {
  nombre?: string;
  monto_objetivo?: number;
  fecha_limite?: string;
}