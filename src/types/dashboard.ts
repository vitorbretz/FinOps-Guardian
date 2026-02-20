export interface DailyCost {
  date: string;
  amount: number;
}

export interface ServiceCost {
  service: string;
  amount: number;
}

export interface DashboardData {
  totalSpend: number;
  forecast: number;
  percentageChange: number;
  dailyCosts: DailyCost[];
  serviceBreakdown: ServiceCost[];
}