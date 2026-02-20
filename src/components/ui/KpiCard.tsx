interface Props {
  title: string;
  value: string;
}

export function KpiCard({ title, value }: Props) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-md">
      <p className="text-sm text-slate-400">{title}</p>
      <h3 className="mt-2 text-2xl font-bold text-slate-100">{value}</h3>
    </div>
  );
}