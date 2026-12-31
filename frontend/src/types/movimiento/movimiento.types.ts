export interface Movimiento {
  id: number;
  tipo: 'INGRESO' | 'GASTO';
  monto: number;
  descripcion: string;
  fecha: string; // Viene como ISO string del backend
  cuenta_id: number;
  categoria_id: number;
  usuario_id: number;
  
  // --- NUEVOS CAMPOS (Que vienen del backend para el Dashboard) ---
  nombre_cuenta?: string;
  nombre_categoria?: string;
}

export interface MovimientoCreate {
  tipo: 'INGRESO' | 'GASTO';
  monto: number;
  descripcion: string;
  fecha: string;
  cuenta_id: number;
  categoria_id: number;
}