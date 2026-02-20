import { Layout } from "../components/layout/Layout";
import { mockData } from "../mock/data";

export function Forecast() {
  const usagePercentage = mockData.forecast > 0 ? (mockData.totalSpend / mockData.forecast) * 100 : 0;
  const remaining = Math.max(mockData.forecast - mockData.totalSpend, 0);

  return (
    <Layout>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Forecast</h1>
        <p className="text-slate-400">Acompanhamento do orçamento projetado.</p>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Gasto atual</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-100">US$ {mockData.totalSpend.toFixed(2)}</h3>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Forecast</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-100">US$ {mockData.forecast.toFixed(2)}</h3>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Saldo restante</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-100">US$ {remaining.toFixed(2)}</h3>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
          <span>Uso do orçamento</span>
          <span>{usagePercentage.toFixed(1)}%</span>
        </div>
        <div className="h-3 w-full rounded bg-slate-800">
          <div className="h-3 rounded bg-blue-500" style={{ width: `${Math.min(usagePercentage, 100)}%` }} />
        </div>
      </section>
    </Layout>
  );
}