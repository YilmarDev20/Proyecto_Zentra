export interface Cuenta {
  id: number;
  nombre: string;
  tipo_cuenta: string;
  saldo_actual: number;
  moneda: string;
  es_cuenta_espejo: boolean;
  icono?: string;
  estado: boolean; // <--- ¡ESTO FALTABA! ✅
}

export interface CuentaCreate {
  nombre: string;
  tipo_cuenta: string;
  saldo_actual: number;
  moneda: string;
  es_cuenta_espejo: boolean;
  icono?: string;
  // En Create no ponemos 'estado' porque el backend lo pone en True por defecto
}