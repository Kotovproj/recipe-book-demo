import { useState } from "react";
import { CardRewardModal } from "./components/CardRewardModal";
import { ChestModal } from "./components/ChestModal";
import { FinalCollectionReward } from "./components/FinalCollectionReward";
import { KitchenScreen } from "./components/KitchenScreen";
import { RecipeBookScreen } from "./components/RecipeBookScreen";
import { RecipeCompletionModal } from "./components/RecipeCompletionModal";
import { RecipeRewardModal } from "./components/RecipeRewardModal";
import { useRecipeDemoState } from "./state/useRecipeDemoState";

type Screen = "kitchen" | "book";

export default function App() {
  const [screen, setScreen] = useState<Screen>("kitchen");
  const demo = useRecipeDemoState();

  function openBook() {
    demo.openRecipeBook();
    setScreen("book");
  }

  function closeFinalReward() {
    demo.closeModal();
    setScreen("kitchen");
  }

  return (
    <div className="grid min-h-screen place-items-center p-0 sm:p-6">
      <div className="relative h-screen w-full overflow-hidden bg-amber-50 shadow-2xl shadow-red-950/40 sm:h-[844px] sm:max-h-[calc(100vh-48px)] sm:w-[390px] sm:rounded-[2.25rem] sm:border-[8px] sm:border-stone-900">
        {screen === "kitchen" ? (
          <KitchenScreen
            wallet={demo.wallet}
            openedCards={demo.totalOpened}
            notificationVisible={demo.notificationVisible}
            onOpenChest={demo.openChest}
            onOpenBook={openBook}
          />
        ) : (
          <RecipeBookScreen
            recipes={demo.recipes}
            selectedRecipe={demo.selectedRecipe}
            selectedRecipeId={demo.selectedRecipeId}
            progress={demo.recipeProgress}
            rewards={demo.recipeRewards}
            openedCards={demo.openedCards}
            newCardIds={demo.newCardIds}
            totalOpened={demo.totalOpened}
            demoTotalCards={demo.demoTotalCards}
            onBack={() => setScreen("kitchen")}
            onSelectRecipe={demo.selectRecipe}
            onViewCard={demo.markCardViewed}
            onUnlockMissing={demo.unlockMissingForSelected}
            onClaimRecipe={demo.showRecipeReward}
            onFinishCollection={demo.finishCollection}
          />
        )}
      </div>

      {demo.modal.type === "chest" ? <ChestModal onReveal={demo.revealRandomCard} /> : null}
      {demo.modal.type === "cardReward" ? (
        <CardRewardModal
          card={demo.modal.card}
          currentProgress={demo.recipeProgress[demo.modal.card.recipeId] ?? 0}
          onAccept={() => demo.acceptCard(demo.modal.type === "cardReward" ? demo.modal.card : demo.recipes[0].cards[0])}
        />
      ) : null}
      {demo.modal.type === "recipeComplete" ? (
        <RecipeCompletionModal recipe={demo.modal.recipe} onContinue={() => demo.showRecipeReward(demo.modal.type === "recipeComplete" ? demo.modal.recipe : demo.selectedRecipe)} />
      ) : null}
      {demo.modal.type === "recipeReward" ? (
        <RecipeRewardModal recipe={demo.modal.recipe} onClaim={() => demo.claimRecipeReward(demo.modal.type === "recipeReward" ? demo.modal.recipe : demo.selectedRecipe)} />
      ) : null}
      {demo.modal.type === "finalReward" ? <FinalCollectionReward onBack={closeFinalReward} /> : null}
    </div>
  );
}
