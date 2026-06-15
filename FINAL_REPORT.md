# Recipe Book Demo Final Report

## What Is Implemented

- Standalone React + Vite + TypeScript + Tailwind demo app.
- Pizzeria kitchen home screen with coin, soft currency, energy, and opened-card counters.
- Chest opening flow with animated chest popup and card reward popup.
- Recipe book screen with four mock recipes: Пепперони, Маргарита, Гавайская, Четыре сыра.
- Recipe progress, locked/opened/new card states, and red notification dot behavior.
- Demo button to unlock all missing cards for the selected recipe.
- Recipe completion animation and claimable reward: 100 coins and 1 energy.
- Final collection reward screen for `Легендарный Пиццалионер`.
- Local generated pizzeria kitchen background asset in `src/assets/pizzeria-kitchen.png`.

## Project Structure

- `src/App.tsx` - app shell, screen switching, modal orchestration.
- `src/data/recipes.ts` - mock recipe and card data.
- `src/state/useRecipeDemoState.ts` - local React state and demo actions.
- `src/components/` - kitchen, recipe book, cards, progress, buttons, modals, and final reward UI.
- `src/types.ts` - shared TypeScript types.
- `PROJECT_PLAN.md` - architecture and component plan.

## How To Run

```bash
cd /Users/kotov/Documents/recipe-book-demo
npm install
npm run dev -- --host 127.0.0.1 --port 5174
```

Demo URL:

```text
Local: http://localhost:5174/
Production: https://kotovproj.github.io/recipe-book-demo/
```

## Presentation Scenarios

1. Start on the kitchen screen and show currencies plus opened-card count.
2. Click `Открыть сундук`.
3. Click `Показать карточку`.
4. Review card art, rarity, recipe name, and progress.
5. Click `Получить` and show the red notification dot on `Книга рецептов`.
6. Open `Книга рецептов` and show the dot disappearing.
7. Show recipe list, selected recipe progress, locked/opened cards, and `NEW` badges.
8. Click `Получить недостающие карточки`.
9. Show recipe completion popup.
10. Claim the recipe reward with `Забрать награду`.
11. Confirm recipe status changes to completed and wallet updates.
12. Click `Завершить коллекцию`.
13. Show final reward screen: `Легендарный Пиццалионер`.

## Verification

- `npm run build` passes.
- `npm run lint` passes.
- Full user flow was verified in Chromium at `http://localhost:5174/`.
- Verified path: Kitchen -> Chest -> Card -> Recipe Book -> NEW card view -> Recipe completion -> Recipe reward -> Final collection reward.

## Deployment

- GitHub repository: `https://github.com/Kotovproj/recipe-book-demo`
- Production URL: `https://kotovproj.github.io/recipe-book-demo/`
- Deployment is published from the `gh-pages` branch.
