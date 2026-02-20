import { useEffect, useState } from "react";
import type { DashboardData } from "../types/dashboard";
import { getDashboardData } from "../services/api";

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const payload = await getDashboardData();
        if (active) {
          setData(payload);
        }
      } catch (err) {
        if (active) {
          const message = err instanceof Error ? err.message : "Erro inesperado";
          setError(message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      active = false;
    };
  }, []);

  return { data, loading, error };
}