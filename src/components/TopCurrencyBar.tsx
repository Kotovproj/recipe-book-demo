import { CircleDollarSign, Gem, Zap, Images } from "lucide-react";
import type { ReactNode } from "react";
import type { WalletState } from "../types";

interface TopCurrencyBarProps {
  wallet: WalletState;
  openedCards: number;
}

export function TopCurrencyBar({ wallet, openedCards }: TopCurrencyBarProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      <CurrencyPill icon={<CircleDollarSign className="h-4 w-4 text-yellow-700" />} value={wallet.coins} label="Монеты" />
      <CurrencyPill icon={<Gem className="h-4 w-4 text-sky-600" />} value={wallet.soft} label="Софта" />
      <CurrencyPill icon={<Zap className="h-4 w-4 text-orange-600" />} value={wallet.energy} label="Энергия" />
      <CurrencyPill icon={<Images className="h-4 w-4 text-red-600" />} value={openedCards} label="Карты" />
    </div>
  );
}

function CurrencyPill({ icon, value, label }: { icon: ReactNode; value: number; label: string }) {
  return (
    <div className="rounded-2xl border border-white/75 bg-white/85 px-2 py-2 text-center shadow-lg shadow-orange-950/10 backdrop-blur">
      <div className="mx-auto flex items-center justify-center gap-1 text-sm font-black text-stone-900">
        {icon}
        {value}
      </div>
      <div className="mt-0.5 text-[9px] font-bold uppercase tracking-wide text-stone-500">{label}</div>
    </div>
  );
}
