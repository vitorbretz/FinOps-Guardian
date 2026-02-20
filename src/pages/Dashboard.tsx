import { useMemo, useState } from "react";
import { CostLineChart } from "../components/charts/CostLineChart";
import { Layout } from "../components/layout/Layout";
import { KpiCard } from "../components/ui/KpiCard";
import { ServiceBreakdown } from "../components/ui/ServiceBreakdown";
import { useDashboard } from "../hooks/useDashboard";

type PeriodFilter = "7d" | "30d" | "month";

const PERIOD_OPTIONS: { value: PeriodFilter; label: string }[] = [
  { value: "7d", label: "7 dias" },
  { value: "30d", label: "30 dias" },
  { value: "month", label: "Mês atual" },
];

function formatPeriodLabel(value: PeriodFilter): string {
  const item = PERIOD_OPTIONS.find((option) => option.value === value);
  return item?.label ?? value;
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function Dashboard() {
  const { data, loading, error } = useDashboard();
  const [period, setPeriod] = useState<PeriodFilter>("7d");

  const dashboardData = data ?? {
    totalSpend: 0,
    forecast: 0,
    percentageChange: 0,
    dailyCosts: [],
    serviceBreakdown: [],
  };

  const filteredDailyCosts = useMemo(() => {
    if (dashboardData.dailyCosts.length === 0) {
      return [];
    }

    const latestDate = new Date(dashboardData.dailyCosts[dashboardData.dailyCosts.length - 1].date);

    return dashboardData.dailyCosts.filter((item) => {
      const current = new Date(item.date);

      if (period === "7d") {
        return current >= addDays(latestDate, -6);
      }

      if (period === "30d") {
        return current >= addDays(latestDate, -29);
      }

      return (
        current.getFullYear() === latestDate.getFullYear() &&
        current.getMonth() === latestDate.getMonth()
      );
    });
  }, [dashboardData.dailyCosts, period]);

  const periodSpend = useMemo(
    () => filteredDailyCosts.reduce((sum, item) => sum + item.amount, 0),
    [filteredDailyCosts],
  );

  const usagePercentage = dashboardData.forecast > 0 ? (periodSpend / dashboardData.forecast) * 100 : 0;

  const alert = usagePercentage >= 100
    ? { label: "Crítico", text: "Limite ultrapassado", classes: "border-red-500/40 bg-red-500/10 text-red-300" }
    : usagePercentage >= 80
      ? { label: "Atenção", text: "Próximo do limite", classes: "border-amber-500/40 bg-amber-500/10 text-amber-300" }
      : { label: "OK", text: "Dentro do orçamento", classes: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" };

  if (loading) {
    return (
      <Layout>
        <p className="text-slate-300">Carregando dashboard...</p>
      </Layout>
    );
  }

  if (error || !data) {
    return (
      <Layout>
        <p className="text-red-400">{error ?? "Não foi possível carregar os dados."}</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">AWS Cost Dashboard</h1>
        <p className="text-slate-400">Visão de gastos e previsão da sua conta AWS.</p>
      </header>

      <section className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 p-1">
          {PERIOD_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => setPeriod(option.value)}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                period === option.value
                  ? "bg-blue-500 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className={`rounded-xl border px-3 py-2 text-sm ${alert.classes}`}>
          <strong>{alert.label}</strong> · {alert.text} ({usagePercentage.toFixed(1)}% do forecast)
        </div>
      </section>

      <section className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <KpiCard title={`Spend (${formatPeriodLabel(period)})`} value={`US$ ${periodSpend.toFixed(2)}`} />
        <KpiCard title="Forecast" value={`US$ ${dashboardData.forecast.toFixed(2)}`} />
        <KpiCard title="Change" value={`${dashboardData.percentageChange.toFixed(1)}%`} />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <CostLineChart data={filteredDailyCosts} />
        </div>
        <ServiceBreakdown data={dashboardData.serviceBreakdown} />
      </section>
    </Layout>
  );
}