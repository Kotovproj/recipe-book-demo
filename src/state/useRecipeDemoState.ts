import { useMemo, useState } from "react";
import { allRecipeCards, recipes } from "../data/recipes";
import type { NotificationState, Recipe, RecipeCard, RecipeRewardStatus, WalletState } from "../types";

type ModalState =
  | { type: "none" }
  | { type: "chest" }
  | { type: "cardReward"; card: RecipeCard }
  | { type: "recipeComplete"; recipe: Recipe }
  | { type: "recipeReward"; recipe: Recipe }
  | { type: "finalReward" };

const initialOpenedCards = new Set<string>([
  "pepperoni-dough",
  "pepperoni-sauce",
  "pepperoni-mozzarella",
  "margherita-dough",
  "margherita-sauce",
  "hawaiian-dough",
]);

const initialRewards = Object.fromEntries(
  recipes.map((recipe) => [recipe.id, "locked" as RecipeRewardStatus]),
) as Record<string, RecipeRewardStatus>;

export function useRecipeDemoState() {
  const [wallet, setWallet] = useState<WalletState>({ coins: 1240, soft: 86, energy: 5 });
  const [openedCards, setOpenedCards] = useState<Set<string>>(initialOpenedCards);
  const [newCardIds, setNewCardIds] = useState<Set<string>>(new Set());
  const [selectedRecipeId, setSelectedRecipeId] = useState(recipes[0].id);
  const [recipeRewards, setRecipeRewards] = useState<Record<string, RecipeRewardStatus>>(initialRewards);
  const [modal, setModal] = useState<ModalState>({ type: "none" });
  const [notificationDismissed, setNotificationDismissed] = useState(false);

  const selectedRecipe = recipes.find((recipe) => recipe.id === selectedRecipeId) ?? recipes[0];

  const recipeProgress = useMemo(
    () =>
      Object.fromEntries(
        recipes.map((recipe) => [
          recipe.id,
          recipe.cards.filter((card) => openedCards.has(card.id)).length,
        ]),
      ),
    [openedCards],
  );

  const notification: NotificationState = {
    hasNewCard: newCardIds.size > 0,
    hasRecipeReward: Object.values(recipeRewards).includes("available"),
    hasChapterReward: false,
  };

  const totalOpened = openedCards.size;
  const demoTotalCards = 280;
  const notificationVisible =
    !notificationDismissed &&
    (notification.hasNewCard || notification.hasRecipeReward || notification.hasChapterReward);

  function openChest() {
    setModal({ type: "chest" });
  }

  function revealRandomCard() {
    const unopened = allRecipeCards.filter((card) => !openedCards.has(card.id));
    const pool = unopened.length > 0 ? unopened : allRecipeCards;
    const card = pool[Math.floor(Math.random() * pool.length)];
    setModal({ type: "cardReward", card });
  }

  function acceptCard(card: RecipeCard) {
    setOpenedCards((current) => {
      const next = new Set(current);
      next.add(card.id);
      return next;
    });
    setNewCardIds((current) => new Set(current).add(card.id));
    setSelectedRecipeId(card.recipeId);
    setRecipeRewards((current) => markRewardAvailability(current, card.recipeId, openedCards, card.id));
    setNotificationDismissed(false);
    setModal({ type: "none" });
  }

  function openRecipeBook() {
    setNotificationDismissed(true);
  }

  function selectRecipe(recipeId: string) {
    setSelectedRecipeId(recipeId);
  }

  function markCardViewed(cardId: string) {
    setNewCardIds((current) => {
      const next = new Set(current);
      next.delete(cardId);
      return next;
    });
  }

  function unlockMissingForSelected() {
    const recipe = selectedRecipe;
    setOpenedCards((current) => {
      const next = new Set(current);
      recipe.cards.forEach((card) => next.add(card.id));
      return next;
    });
    setNewCardIds((current) => {
      const next = new Set(current);
      recipe.cards.forEach((card) => next.add(card.id));
      return next;
    });
    setRecipeRewards((current) => ({ ...current, [recipe.id]: "available" }));
    setNotificationDismissed(false);
    setModal({ type: "recipeComplete", recipe });
  }

  function showRecipeReward(recipe: Recipe) {
    setModal({ type: "recipeReward", recipe });
  }

  function claimRecipeReward(recipe: Recipe) {
    setWallet((current) => ({
      ...current,
      coins: current.coins + 100,
      energy: current.energy + 1,
    }));
    setRecipeRewards((current) => ({ ...current, [recipe.id]: "claimed" }));
    setModal({ type: "none" });
  }

  function finishCollection() {
    setWallet((current) => ({ ...current, soft: current.soft + 1000 }));
    setModal({ type: "finalReward" });
  }

  return {
    recipes,
    wallet,
    openedCards,
    newCardIds,
    recipeRewards,
    selectedRecipe,
    selectedRecipeId,
    recipeProgress,
    modal,
    totalOpened,
    demoTotalCards,
    notificationVisible,
    openChest,
    revealRandomCard,
    acceptCard,
    openRecipeBook,
    selectRecipe,
    markCardViewed,
    unlockMissingForSelected,
    showRecipeReward,
    claimRecipeReward,
    finishCollection,
    closeModal: () => setModal({ type: "none" }),
  };
}

function markRewardAvailability(
  rewards: Record<string, RecipeRewardStatus>,
  recipeId: string,
  openedCards: Set<string>,
  incomingCardId: string,
): Record<string, RecipeRewardStatus> {
  const recipe = recipes.find((item) => item.id === recipeId);
  if (!recipe || rewards[recipeId] === "claimed") {
    return rewards;
  }

  const isComplete = recipe.cards.every((card) => openedCards.has(card.id) || card.id === incomingCardId);
  return isComplete ? { ...rewards, [recipeId]: "available" } : rewards;
}
