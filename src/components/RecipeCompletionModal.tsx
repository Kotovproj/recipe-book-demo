import { Sparkles } from "lucide-react";
import type { Recipe } from "../types";
import { GameButton } from "./GameButton";

interface RecipeCompletionModalProps {
  recipe: Recipe;
  onContinue: () => void;
}

export function RecipeCompletionModal({ recipe, onContinue }: RecipeCompletionModalProps) {
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-stone-950/70 p-5 backdrop-blur-sm">
      <section className="w-full max-w-sm rounded-[2rem] border-4 border-yellow-200 bg-gradient-to-b from-yellow-100 via-orange-100 to-white p-6 text-center shadow-2xl animate-reward-pop">
        <Sparkles className="mx-auto h-12 w-12 text-yellow-500" />
        <h2 className="mt-2 text-4xl font-black text-stone-900">Поздравляем!</h2>
        <p className="mt-2 text-lg font-black text-red-600">{recipe.name}</p>
        <p className="mt-1 text-sm font-bold text-stone-600">Рецепт завершен. Награда готова к получению.</p>
        <GameButton className="mt-6 w-full" tone="gold" onClick={onContinue}>
          К награде
        </GameButton>
      </section>
    </div>
  );
}
