import { Check, Sparkles } from "lucide-react";
import { recipes } from "../data/recipes";
import type { RecipeCard } from "../types";
import { GameButton } from "./GameButton";
import { ProgressBar } from "./ProgressBar";

interface CardRewardModalProps {
  card: RecipeCard;
  currentProgress: number;
  onAccept: () => void;
}

export function CardRewardModal({ card, currentProgress, onAccept }: CardRewardModalProps) {
  const recipe = recipes.find((item) => item.id === card.recipeId);
  const shownProgress = Math.min(10, currentProgress + 1);

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-stone-950/70 p-5 backdrop-blur-sm">
      <section className="w-full max-w-sm overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-red-500 via-orange-400 to-amber-100 p-4 text-center shadow-2xl shadow-red-950/50 animate-card-reveal">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-yellow-100">Получена карточка</p>
        <div className="relative mx-auto my-4 w-52 rounded-[2rem] border-4 border-yellow-200 bg-gradient-to-br from-white via-orange-50 to-yellow-200 p-5 text-stone-900 shadow-2xl">
          {card.isGolden ? (
            <Sparkles className="absolute right-4 top-4 h-6 w-6 text-yellow-600" />
          ) : null}
          <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-white text-7xl shadow-inner">
            {card.emoji}
          </div>
          <h2 className="mt-4 text-2xl font-black leading-tight">{card.name}</h2>
          <p className="mt-1 inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-black text-red-600">{card.rarity}</p>
        </div>
        <div className="rounded-3xl bg-white/90 p-4 text-left shadow-inner">
          <p className="text-xs font-black uppercase tracking-widest text-red-500">Рецепт</p>
          <h3 className="text-xl font-black text-stone-900">{recipe?.name}</h3>
          <div className="mt-3 flex items-center justify-between text-sm font-black text-stone-700">
            <span>Прогресс</span>
            <span>{shownProgress} / 10</span>
          </div>
          <ProgressBar value={shownProgress} max={10} className="mt-2" />
        </div>
        <GameButton className="mt-5 w-full" tone="green" icon={<Check className="h-5 w-5" />} onClick={onAccept}>
          Получить
        </GameButton>
      </section>
    </div>
  );
}
