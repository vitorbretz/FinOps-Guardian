import type { DashboardData } from "../types/dashboard";

export const mockData: DashboardData = {
  totalSpend: 1284.32,
  forecast: 1500,
  percentageChange: 12.5,
  dailyCosts: [
    { date: "2026-02-01", amount: 45 },
    { date: "2026-02-02", amount: 52 },
    { date: "2026-02-03", amount: 60 },
    { date: "2026-02-04", amount: 64 },
    { date: "2026-02-05", amount: 58 },
    { date: "2026-02-06", amount: 67 },
    { date: "2026-02-07", amount: 72 },
  ],
  serviceBreakdown: [
    { service: "EC2", amount: 540 },
    { service: "S3", amount: 200 },
    { service: "RDS", amount: 300 },
    { service: "Lambda", amount: 95 },
    { service: "CloudFront", amount: 149.32 },
  ],
};