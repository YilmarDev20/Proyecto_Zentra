import { Bell, AlertCircle, Clock, Calendar, CheckCircle, Receipt, TrendingDown, TrendingUp, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { AlertaDashboard, DashboardStats } from '../../../types/dashboard/dashboard.types';

interface AlertasPagosProps {
  alertas: AlertaDashboard[];
  kpis: DashboardStats; // <--- NUEVO: Para mostrar los totales de deudas arriba
}

export const AlertasPagos = ({ alertas, kpis }: AlertasPagosProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
      
      {/* --- CABECERA MEJORADA CON ESTADO DE DEUDAS --- */}
      <div className="p-5 border-b border-gray-50">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Bell className="h-5 w-5 text-yellow-500" /> Próximos Vencimientos
            </h2>
            <p className="text-xs text-gray-500">Recibos y Cuotas de Préstamos</p>
          </div>
        </div>
        
        {/* Mini-Tarjetas de Deuda */}
        <div className="flex gap-3">
          <div className="flex-1 bg-green-50 rounded-lg p-3 border border-green-100/50">
            <p className="text-[10px] text-green-600 font-bold uppercase mb-0.5 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3"/> Me Deben
            </p>
            <p className="text-base font-bold text-green-700">S/ {Number(kpis.total_por_cobrar).toFixed(2)}</p>
          </div>
          <div className="flex-1 bg-red-50 rounded-lg p-3 border border-red-100/50">
            <p className="text-[10px] text-red-600 font-bold uppercase mb-0.5 flex items-center gap-1">
              <ArrowDownRight className="w-3 h-3"/> Debo
            </p>
            <p className="text-base font-bold text-red-700">S/ {Number(kpis.total_por_pagar).toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* --- LISTA DE ALERTAS --- */}
      <div className="p-5 flex-1 flex flex-col gap-3">
        {alertas.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-6">
            <CheckCircle className="h-10 w-10 mb-2 opacity-20 text-green-500" />
            <p className="text-sm">¡Todo al día! No hay pendientes.</p>
          </div>
        ) : (
          alertas.map((alerta, index) => {
            
            // 1. Lógica del Icono (De dónde viene la deuda)
            let Icono = Calendar;
            let bgIcono = "bg-gray-100 text-gray-500";
            
            if (alerta.tipo_alerta === 'RECURRENTE') {
              Icono = Receipt;
              bgIcono = "bg-blue-50 text-blue-500";
            } else if (alerta.tipo_alerta === 'POR_PAGAR') {
              Icono = TrendingDown;
              bgIcono = "bg-red-50 text-red-500";
            } else if (alerta.tipo_alerta === 'POR_COBRAR') {
              Icono = TrendingUp;
              bgIcono = "bg-green-50 text-green-500";
            }

            // 2. Lógica del Estado (Urgencia)
            let colorBorde = "border-gray-100";
            let textoEstado = "";
            let colorTextoEstado = "text-gray-500";

            if (alerta.estado_pago === 'VENCIDO') {
              colorBorde = "border-red-200 bg-red-50/30";
              textoEstado = `Vencido hace ${Math.abs(alerta.dias_restantes)} días`;
              colorTextoEstado = "text-red-500 font-bold";
            } else if (alerta.estado_pago === 'HOY') {
              colorBorde = "border-yellow-300 bg-yellow-50/30";
              textoEstado = "Vence HOY";
              colorTextoEstado = "text-yellow-600 font-bold";
            } else {
              textoEstado = `Vence en ${alerta.dias_restantes} días`;
            }

            return (
              <div key={`${alerta.tipo_alerta}-${alerta.origen_id}-${index}`} className={`flex items-center justify-between p-3 rounded-xl border ${colorBorde} transition-all hover:shadow-sm`}>
                <div className="flex items-center gap-3">
                  {/* Icono Dinámico */}
                  <div className={`p-2 rounded-full ${bgIcono}`}>
                    <Icono className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 line-clamp-1">{alerta.descripcion}</p>
                    <p className={`text-xs ${colorTextoEstado} flex items-center gap-1 mt-0.5`}>
                      {alerta.estado_pago === 'VENCIDO' && <AlertCircle className="w-3 h-3" />}
                      {alerta.estado_pago === 'HOY' && <Clock className="w-3 h-3" />}
                      {textoEstado}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  {/* Si es POR_COBRAR, lo pintamos de verde, si es gasto/pago en gris o rojo */}
                  <p className={`font-bold text-sm ${alerta.tipo_alerta === 'POR_COBRAR' ? 'text-green-600' : 'text-gray-900'}`}>
                    {alerta.tipo_alerta === 'POR_COBRAR' ? '+' : ''}S/ {Number(alerta.monto_estimado).toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};