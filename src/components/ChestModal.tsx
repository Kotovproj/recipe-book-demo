import { Gift, Sparkles } from "lucide-react";
import { GameButton } from "./GameButton";

interface ChestModalProps {
  onReveal: () => void;
}

export function ChestModal({ onReveal }: ChestModalProps) {
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-stone-950/65 p-5 backdrop-blur-sm">
      <section className="w-full max-w-sm rounded-[2rem] border-4 border-yellow-200 bg-gradient-to-b from-orange-100 via-amber-100 to-red-100 p-6 text-center shadow-2xl shadow-red-950/50">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-red-500">Сундук с картами</p>
        <div className="relative mx-auto my-7 grid h-44 w-56 place-items-center">
          <div className="absolute h-28 w-56 rounded-full bg-red-950/25 blur-2xl" />
          <div className="relative grid h-36 w-48 place-items-center rounded-[2rem] border-4 border-yellow-200 bg-gradient-to-b from-yellow-300 via-orange-500 to-red-700 text-7xl shadow-2xl animate-chest-open">
            🎁
            <Sparkles className="absolute left-6 top-5 h-7 w-7 text-yellow-100 animate-ping" />
            <Gift className="absolute bottom-5 right-6 h-8 w-8 text-yellow-100" />
          </div>
        </div>
        <h2 className="text-3xl font-black text-stone-900">Сундук открыт!</h2>
        <p className="mt-2 text-sm font-bold text-stone-600">Внутри новая карточка для книги рецептов.</p>
        <GameButton className="mt-6 w-full" tone="gold" onClick={onReveal}>
          Показать карточку
        </GameButton>
      </section>
    </div>
  );
}
