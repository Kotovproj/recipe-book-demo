import type { ButtonHTMLAttributes, ReactNode } from "react";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  tone?: "primary" | "green" | "gold" | "cream";
  icon?: ReactNode;
  notification?: boolean;
}

const toneClasses = {
  primary: "from-red-500 to-orange-500 text-white shadow-red-900/30",
  green: "from-emerald-500 to-lime-500 text-white shadow-emerald-900/25",
  gold: "from-amber-300 to-yellow-500 text-amber-950 shadow-amber-900/25",
  cream: "from-amber-50 to-orange-100 text-red-900 shadow-orange-900/15",
};

export function GameButton({
  children,
  tone = "primary",
  icon,
  notification = false,
  className = "",
  ...props
}: GameButtonProps) {
  return (
    <button
      type="button"
      className={`relative inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-white/70 bg-gradient-to-b px-5 py-3 text-sm font-black uppercase tracking-wide shadow-xl transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${toneClasses[tone]} ${className}`}
      {...props}
    >
      {icon}
      <span>{children}</span>
      {notification ? (
        <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white bg-red-600 shadow-lg shadow-red-900/40 animate-pulse" />
      ) : null}
    </button>
  );
}
