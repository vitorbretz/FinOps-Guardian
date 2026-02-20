import { Layout } from "../components/layout/Layout";
import { mockData } from "../mock/data";

export function Services() {
  const rankedServices = [...mockData.serviceBreakdown].sort((first, second) => second.amount - first.amount);

  return (
    <Layout>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Services</h1>
        <p className="text-slate-400">Detalhamento dos custos por serviço AWS.</p>
      </header>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-100">Ranking de custos</h2>
          <span className="text-sm text-slate-400">{rankedServices.length} serviços</span>
        </div>

        <div className="space-y-3">
          {rankedServices.map((item, index) => (
            <div key={item.service} className="flex items-center justify-between rounded bg-slate-800/70 p-3">
              <span className="text-slate-200">#{index + 1} {item.service}</span>
              <span className="font-semibold text-slate-100">US$ {item.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}