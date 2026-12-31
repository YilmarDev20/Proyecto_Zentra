import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { DashboardStats } from '../../../types/dashboard/dashboard.types';

interface GraficoGastosProps {
  kpis: DashboardStats;
}

export const GraficoGastos = ({ kpis }: GraficoGastosProps) => {
  // Preparamos los datos para el gráfico basados en tus KPIs del mes
  const data = [
    {
      name: 'Ingresos',
      monto: Number(kpis.ingresos_mes),
      color: '#10B981' // Verde esmeralda (Tailwind green-500)
    },
    {
      name: 'Gastos',
      monto: Number(kpis.gastos_mes),
      color: '#EF4444' // Rojo (Tailwind red-500)
    }
  ];

  // Formateador personalizado para el Tooltip (el cuadrito que sale al pasar el mouse)
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 text-white text-sm p-3 rounded-lg shadow-xl border border-gray-800">
          <p className="font-bold mb-1">{payload[0].payload.name}</p>
          <p className="text-gray-300">
            Total: <span className="font-bold text-white">S/ {payload[0].value.toFixed(2)}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">Flujo de Caja del Mes</h2>
        <p className="text-xs text-gray-500">Comparativa de ingresos vs gastos</p>
      </div>
      
      {/* Contenedor del Gráfico */}
      <div className="flex-1 w-full min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            {/* Cuadrícula de fondo discreta */}
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            
            {/* Ejes */}
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12, fontWeight: 600 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(value) => `S/${value}`} />
            
            {/* Tooltip personalizado */}
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
            
            {/* Barras (Dinámicas con colores) */}
            <Bar dataKey="monto" radius={[6, 6, 0, 0]} maxBarSize={80}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};