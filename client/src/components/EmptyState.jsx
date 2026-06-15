const EmptyState = ({ title, description, action }) => (
  <div className="card-surface p-8 text-center">
    <h2 className="text-2xl font-semibold text-white">{title}</h2>
    <p className="mt-3 text-slate-400">{description}</p>
    {action ? <div className="mt-6">{action}</div> : null}
  </div>
);

export default EmptyState;

