import { ArrowLeft, CheckCircle2, Gift, Sparkles, Wand2 } from "lucide-react";
import type { Recipe, RecipeRewardStatus } from "../types";
import { CollectionProgress } from "./CollectionProgress";
import { GameButton } from "./GameButton";
import { RecipeCardGrid } from "./RecipeCardGrid";
import { RecipeList } from "./RecipeList";

interface RecipeBookScreenProps {
  recipes: Recipe[];
  selectedRecipe: Recipe;
  selectedRecipeId: string;
  progress: Record<string, number>;
  rewards: Record<string, RecipeRewardStatus>;
  openedCards: Set<string>;
  newCardIds: Set<string>;
  totalOpened: number;
  demoTotalCards: number;
  onBack: () => void;
  onSelectRecipe: (recipeId: string) => void;
  onViewCard: (cardId: string) => void;
  onUnlockMissing: () => void;
  onClaimRecipe: (recipe: Recipe) => void;
  onFinishCollection: () => void;
}

export function RecipeBookScreen({
  recipes,
  selectedRecipe,
  selectedRecipeId,
  progress,
  rewards,
  openedCards,
  newCardIds,
  totalOpened,
  demoTotalCards,
  onBack,
  onSelectRecipe,
  onViewCard,
  onUnlockMissing,
  onClaimRecipe,
  onFinishCollection,
}: RecipeBookScreenProps) {
  const selectedProgress = progress[selectedRecipe.id];
  const selectedRewardStatus = rewards[selectedRecipe.id];

  return (
    <main className="min-h-full bg-gradient-to-b from-red-500 via-orange-300 to-amber-100 p-4 text-stone-900">
      <div className="flex min-h-full flex-col gap-3">
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-white/70 bg-white/85 text-red-600 shadow-lg transition hover:scale-105 active:scale-95"
            aria-label="Назад на кухню"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/90">Recipe Book Demo</p>
            <h1 className="truncate text-3xl font-black leading-none text-white drop-shadow">Книга рецептов</h1>
          </div>
        </header>

        <CollectionProgress opened={totalOpened} total={demoTotalCards} />

        <section className="flex min-h-[430px] flex-1 gap-2 rounded-[2rem] border-2 border-white/75 bg-amber-50/90 p-3 shadow-2xl shadow-red-950/20 backdrop-blur">
          <RecipeList
            recipes={recipes}
            selectedRecipeId={selectedRecipeId}
            progress={progress}
            rewards={rewards}
            onSelect={onSelectRecipe}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div
              className={`rounded-2xl border-2 border-white/80 bg-white/85 p-3 shadow-lg ${
                selectedRewardStatus === "available" ? "animate-complete-glow" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-widest text-red-500">Выбран рецепт</p>
                  <h2 className="truncate text-xl font-black">{selectedRecipe.name}</h2>
                </div>
                {selectedRewardStatus === "claimed" ? <CheckCircle2 className="h-7 w-7 shrink-0 text-lime-500" /> : null}
              </div>
              <p className="mt-1 text-xs font-bold text-stone-600">{selectedProgress} / 10 карточек собрано</p>
            </div>
            <RecipeCardGrid recipe={selectedRecipe} openedCards={openedCards} newCardIds={newCardIds} onViewCard={onViewCard} />
          </div>
        </section>

        <section className="grid grid-cols-2 gap-2">
          <GameButton tone="cream" icon={<Wand2 className="h-4 w-4" />} onClick={onUnlockMissing}>
            Получить недостающие карточки
          </GameButton>
          {selectedRewardStatus === "available" ? (
            <GameButton tone="gold" icon={<Gift className="h-4 w-4" />} onClick={() => onClaimRecipe(selectedRecipe)}>
              Забрать награду
            </GameButton>
          ) : (
            <GameButton tone="green" icon={<Sparkles className="h-4 w-4" />} onClick={onFinishCollection}>
              Завершить коллекцию
            </GameButton>
          )}
        </section>
      </div>
    </main>
  );
}
