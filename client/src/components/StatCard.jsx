const StatCard = ({ label, value, hint }) => (
  <div className="card-surface p-5">
    <p className="text-sm uppercase tracking-wide text-slate-400">{label}</p>
    <p className="mt-3 text-3xl font-bold text-white">{value}</p>
    {hint ? <p className="mt-2 text-sm text-slate-400">{hint}</p> : null}
  </div>
);

export default StatCard;

