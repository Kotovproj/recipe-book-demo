import { CircleDollarSign, Gift, Zap } from "lucide-react";
import type { Recipe } from "../types";
import { GameButton } from "./GameButton";

interface RecipeRewardModalProps {
  recipe: Recipe;
  onClaim: () => void;
}

export function RecipeRewardModal({ recipe, onClaim }: RecipeRewardModalProps) {
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-stone-950/70 p-5 backdrop-blur-sm">
      <section className="w-full max-w-sm rounded-[2rem] border-4 border-yellow-200 bg-gradient-to-b from-amber-100 via-white to-orange-100 p-6 text-center shadow-2xl animate-reward-pop">
        <Gift className="mx-auto h-12 w-12 text-red-500" />
        <h2 className="mt-2 text-3xl font-black text-stone-900">Рецепт завершен</h2>
        <p className="mt-1 text-sm font-bold text-stone-600">{recipe.name}</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-yellow-100 p-4 text-yellow-900 shadow-inner">
            <CircleDollarSign className="mx-auto h-8 w-8" />
            <p className="mt-1 text-xl font-black">100</p>
            <p className="text-xs font-black uppercase">монет</p>
          </div>
          <div className="rounded-2xl bg-orange-100 p-4 text-orange-900 shadow-inner">
            <Zap className="mx-auto h-8 w-8" />
            <p className="mt-1 text-xl font-black">1</p>
            <p className="text-xs font-black uppercase">энергия</p>
          </div>
        </div>
        <GameButton className="mt-6 w-full" tone="green" onClick={onClaim}>
          Забрать награду
        </GameButton>
      </section>
    </div>
  );
}
