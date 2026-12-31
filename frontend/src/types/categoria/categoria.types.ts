export interface Categoria {
  id: number;
  nombre: string;
  tipo: 'INGRESO' | 'GASTO';
  presupuesto_mensual: number;
  gasto_actual: number; // <--- AGREGADO
  color_hex: string;
  icono?: string;
  usuario_id: number;
  estado: boolean; // True = Activa, False = Archivada
}

export interface CategoriaCreate {
  nombre: string;
  tipo: 'INGRESO' | 'GASTO';
  presupuesto_mensual: number;
  color_hex: string;
  icono?: string;
}