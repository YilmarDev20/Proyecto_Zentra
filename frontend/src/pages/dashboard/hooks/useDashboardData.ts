import { useState, useEffect } from 'react';
import { reporteService } from '../../../services/reportes/reporte.service';
import type { DashboardData } from '../../../types/dashboard/dashboard.types';
import { toast } from 'sonner';

export const useDashboardData = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await reporteService.getDashboardStats();
        setData(response);
      } catch (err) {
        console.error("Error cargando dashboard:", err);
        setError(true);
        toast.error("Error al cargar el resumen financiero");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { data, loading, error };
};