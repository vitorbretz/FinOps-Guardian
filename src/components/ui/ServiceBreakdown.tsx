import type { ServiceCost } from "../../types/dashboard";

interface Props {
  data: ServiceCost[];
}

export function ServiceBreakdown({ data }: Props) {
  const rankedData = [...data].sort((first, second) => second.amount - first.amount);
  const maxAmount = rankedData[0]?.amount ?? 1;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-1 font-semibold text-slate-100">Ranking por serviço</h2>
      <p className="mb-4 text-sm text-slate-400">Top serviços por custo no período carregado.</p>
      <div className="space-y-3">
        {rankedData.map((item, index) => (
          <div key={item.service} className="rounded bg-slate-800/60 p-3">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                    index < 3 ? "bg-blue-500 text-white" : "bg-slate-700 text-slate-200"
                  }`}
                >
                  {index + 1}
                </span>
                <span className="text-slate-300">{item.service}</span>
              </div>
              <span className="font-semibold text-slate-100">US$ {item.amount.toFixed(2)}</span>
            </div>
            <div className="h-2 w-full rounded bg-slate-700">
              <div
                className="h-2 rounded bg-blue-500"
                style={{ width: `${Math.max((item.amount / maxAmount) * 100, 6)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}