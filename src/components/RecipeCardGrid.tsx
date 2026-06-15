import type { Recipe } from "../types";
import { CardFrame } from "./CardFrame";

interface RecipeCardGridProps {
  recipe: Recipe;
  openedCards: Set<string>;
  newCardIds: Set<string>;
  onViewCard: (cardId: string) => void;
}

export function RecipeCardGrid({ recipe, openedCards, newCardIds, onViewCard }: RecipeCardGridProps) {
  return (
    <section className="grid flex-1 grid-cols-2 gap-2 overflow-y-auto pl-1">
      {recipe.cards.map((card) => (
        <button
          key={card.id}
          type="button"
          className="text-left"
          onClick={() => {
            if (openedCards.has(card.id)) {
              onViewCard(card.id);
            }
          }}
        >
          <CardFrame card={card} opened={openedCards.has(card.id)} isNew={newCardIds.has(card.id)} />
        </button>
      ))}
    </section>
  );
}
