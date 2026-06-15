interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
}

export function ProgressBar({ value, max, className = "" }: ProgressBarProps) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div className={`h-4 overflow-hidden rounded-full border-2 border-white/70 bg-red-950/15 shadow-inner ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-lime-400 via-yellow-300 to-orange-400 shadow-[0_0_18px_rgba(250,204,21,.75)] transition-all duration-500"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
