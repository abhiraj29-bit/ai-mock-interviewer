const getDifficultyColor = (difficulty) => {
  switch (difficulty) {
    case "Easy":
      return "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
    case "Medium":
      return "text-amber-400 bg-amber-500/10 border-amber-500/30";
    case "Hard":
      return "text-rose-400 bg-rose-500/10 border-rose-500/30";
    default:
      return "text-slate-300 bg-slate-700/30 border-slate-600";
  }
};

const ProblemDescription = ({ problem }) => {
  if (!problem) {
    return (
      <div className="card-surface p-6 text-slate-400">
        No problem details available.
      </div>
    );
  }

  return (
    <div className="card-surface flex flex-col gap-6 p-6 overflow-y-auto max-h-[850px]">
      {/* Title & Metadata */}
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getDifficultyColor(
              problem.difficulty
            )}`}
          >
            {problem.difficulty || "Medium"}
          </span>
          {problem.tags &&
            problem.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
        </div>
        <h1 className="text-2xl font-bold text-white">{problem.title}</h1>
      </div>

      {/* Description Body */}
      <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
        {problem.description ? (
          <div className="whitespace-pre-wrap font-sans space-y-3">
            {problem.description}
          </div>
        ) : (
          <p>No description provided.</p>
        )}
      </div>

      {/* Constraints */}
      {problem.constraints && problem.constraints.length > 0 && (
        <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Constraints
          </h3>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 font-mono">
            {problem.constraints.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Sample Cases Preview */}
      {problem.sampleTestCases && problem.sampleTestCases.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Visible Sample Cases ({problem.sampleTestCases.length})
          </h3>
          <div className="space-y-2">
            {problem.sampleTestCases.map((tc, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-white/5 bg-slate-950/70 p-3 text-xs font-mono"
              >
                <div className="flex items-center justify-between text-slate-400 mb-1 font-sans text-[11px]">
                  <span>Sample #{idx + 1}</span>
                  {tc.explanation && <span>{tc.explanation}</span>}
                </div>
                <div className="text-slate-300">
                  <span className="text-slate-500">Input: </span>
                  {tc.input.replace(/\n/g, " \\n ")}
                </div>
                <div className="text-slate-300">
                  <span className="text-slate-500">Expected: </span>
                  {tc.expectedOutput}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProblemDescription;
