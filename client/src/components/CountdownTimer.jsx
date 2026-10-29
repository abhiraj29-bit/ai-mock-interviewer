import { useEffect, useState, useRef } from "react";

const formatTime = (totalSeconds) => {
  if (totalSeconds <= 0) return "00:00";
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

const CountdownTimer = ({ createdAt, durationMinutes = 45, onTimeUp }) => {
  const [secondsRemaining, setSecondsRemaining] = useState(() => {
    if (!createdAt) return durationMinutes * 60;
    const deadline = new Date(createdAt).getTime() + durationMinutes * 60 * 1000;
    return Math.max(0, Math.floor((deadline - Date.now()) / 1000));
  });

  const hasTriggeredTimeUp = useRef(false);

  useEffect(() => {
    if (!createdAt) return;

    const interval = setInterval(() => {
      const deadline = new Date(createdAt).getTime() + durationMinutes * 60 * 1000;
      const remaining = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      setSecondsRemaining(remaining);

      if (remaining <= 0 && !hasTriggeredTimeUp.current) {
        hasTriggeredTimeUp.current = true;
        clearInterval(interval);
        onTimeUp?.();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [createdAt, durationMinutes, onTimeUp]);

  const totalDurationSeconds = durationMinutes * 60;
  const percentage = Math.max(0, Math.min(100, (secondsRemaining / totalDurationSeconds) * 100));

  // Determine styling based on urgency
  let urgencyStyles = "border-white/10 bg-slate-900/80 text-slate-200";
  let badgeStyles = "bg-brand-500/20 text-brand-300";
  let barColor = "bg-brand-500";

  if (secondsRemaining <= 60) {
    // Under 1 minute: Urgent Red pulsing
    urgencyStyles = "border-rose-500/50 bg-rose-950/40 text-rose-300 animate-pulse";
    badgeStyles = "bg-rose-500/30 text-rose-200";
    barColor = "bg-rose-500";
  } else if (secondsRemaining <= 300) {
    // Under 5 minutes: Warning Amber
    urgencyStyles = "border-amber-500/40 bg-amber-950/30 text-amber-300";
    badgeStyles = "bg-amber-500/30 text-amber-200";
    barColor = "bg-amber-500";
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border px-3.5 py-2 shadow-lg backdrop-blur transition-all ${urgencyStyles}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-base">⏱️</span>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Time Remaining
            </span>
            {secondsRemaining <= 300 && (
              <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badgeStyles}`}>
                {secondsRemaining <= 60 ? "Final Minute" : "< 5m Left"}
              </span>
            )}
          </div>
          <span className="font-mono text-lg font-bold tracking-tight">
            {formatTime(secondsRemaining)}
          </span>
        </div>
      </div>

      {/* Subtle Progress Bar at Bottom of the Timer Box */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
        <div
          className={`h-full transition-all duration-1000 ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default CountdownTimer;
