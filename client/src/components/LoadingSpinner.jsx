const LoadingSpinner = ({ label = "Loading..." }) => (
  <div className="flex items-center gap-3 text-slate-300">
    <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
    <span>{label}</span>
  </div>
);

export default LoadingSpinner;

