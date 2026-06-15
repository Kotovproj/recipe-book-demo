import { CheckCircle2, Gift } from "lucide-react";
import type { Recipe, RecipeRewardStatus } from "../types";
import { ProgressBar } from "./ProgressBar";

interface RecipeListProps {
  recipes: Recipe[];
  selectedRecipeId: string;
  progress: Record<string, number>;
  rewards: Record<string, RecipeRewardStatus>;
  onSelect: (recipeId: string) => void;
}

export function RecipeList({ recipes, selectedRecipeId, progress, rewards, onSelect }: RecipeListProps) {
  return (
    <aside className="flex w-[38%] min-w-0 flex-col gap-2 overflow-y-auto pr-1">
      {recipes.map((recipe) => {
        const isSelected = recipe.id === selectedRecipeId;
        const rewardStatus = rewards[recipe.id];
        return (
          <button
            key={recipe.id}
            type="button"
            onClick={() => onSelect(recipe.id)}
            className={`rounded-2xl border-2 p-2 text-left shadow-lg transition ${
              isSelected
                ? "border-yellow-200 bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-red-900/25"
                : "border-white/70 bg-white/85 text-stone-800 shadow-orange-950/10"
            }`}
          >
            <div className="flex items-start justify-between gap-1">
              <h3 className="text-[12px] font-black leading-tight">{recipe.name}</h3>
              {rewardStatus === "claimed" ? <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-500" /> : null}
              {rewardStatus === "available" ? <Gift className="h-4 w-4 shrink-0 text-yellow-200 animate-pulse" /> : null}
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] font-black">
              <span>{progress[recipe.id]} / 10</span>
              <span>{rewardStatus === "claimed" ? "Выполнено" : progress[recipe.id] === 10 ? "Награда" : "В процессе"}</span>
            </div>
            <ProgressBar value={progress[recipe.id]} max={10} className="mt-1 h-2.5" />
          </button>
        );
      })}
    </aside>
  );
}
