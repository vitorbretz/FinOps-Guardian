import { mockData } from "../mock/data";
import type { DashboardData } from "../types/dashboard";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getDashboardData(): Promise<DashboardData> {
  if (!API_BASE_URL) {
    return mockData;
  }

  const response = await fetch(`${API_BASE_URL}/dashboard`);
  if (!response.ok) {
    throw new Error("Falha ao carregar dados do dashboard.");
  }

  return response.json() as Promise<DashboardData>;
}