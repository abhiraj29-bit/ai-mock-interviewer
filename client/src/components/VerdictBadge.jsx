const getVerdictStyles = (verdict) => {
  switch (verdict) {
    case "Accepted":
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    case "Wrong Answer":
      return "bg-rose-500/15 text-rose-400 border-rose-500/30";
    case "Time Limit Exceeded":
      return "bg-amber-500/15 text-amber-400 border-amber-500/30";
    case "Memory Limit Exceeded":
      return "bg-purple-500/15 text-purple-400 border-purple-500/30";
    case "Compilation Error":
      return "bg-yellow-500/15 text-yellow-300 border-yellow-500/30";
    case "Runtime Error":
      return "bg-red-500/15 text-red-400 border-red-500/30";
    default:
      return "bg-slate-700/40 text-slate-300 border-slate-600/40";
  }
};

const VerdictBadge = ({ verdict, className = "" }) => {
  if (!verdict) return null;
  const style = getVerdictStyles(verdict);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tracking-wide uppercase ${style} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {verdict}
    </span>
  );
};

export default VerdictBadge;
