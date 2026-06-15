import { BadgeCheck, Gem, Home, Image, Signpost, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { GameButton } from "./GameButton";

interface FinalCollectionRewardProps {
  onBack: () => void;
}

export function FinalCollectionReward({ onBack }: FinalCollectionRewardProps) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-gradient-to-b from-red-600 via-orange-400 to-yellow-200 p-5">
      <div className="absolute inset-0 celebration-confetti opacity-70" />
      <section className="relative w-full max-w-sm rounded-[2rem] border-4 border-yellow-100 bg-white/92 p-6 text-center shadow-2xl shadow-red-950/40 animate-reward-pop">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-4 border-yellow-200 bg-gradient-to-br from-yellow-200 to-orange-500 shadow-xl">
          <BadgeCheck className="h-14 w-14 text-white drop-shadow" />
        </div>
        <p className="mt-4 text-xs font-black uppercase tracking-[0.24em] text-red-500">Достижение получено</p>
        <h2 className="mt-1 text-4xl font-black leading-none text-stone-900">Легендарный Пиццалионер</h2>
        <div className="mt-5 grid gap-3">
          <RewardRow icon={<Gem className="h-6 w-6 text-sky-600" />} title="1000 софты" />
          <RewardRow icon={<Signpost className="h-6 w-6 text-red-600" />} title="Уникальная вывеска" />
          <RewardRow icon={<Image className="h-6 w-6 text-emerald-600" />} title="Иконка профиля" />
        </div>
        <GameButton className="mt-6 w-full" tone="primary" icon={<Home className="h-5 w-5" />} onClick={onBack}>
          Вернуться на кухню
        </GameButton>
        <Sparkles className="absolute -right-3 -top-3 h-12 w-12 text-yellow-300 animate-ping" />
      </section>
    </div>
  );
}

function RewardRow({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-orange-50 p-3 text-left shadow-inner">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white shadow">{icon}</div>
      <p className="text-lg font-black text-stone-800">{title}</p>
    </div>
  );
}
