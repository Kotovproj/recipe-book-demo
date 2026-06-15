# Recipe Book Demo Project Plan

## Architecture

Standalone React + Vite + TypeScript + Tailwind application. The demo has no backend, no API calls, and no persistence outside React local state. It is intentionally isolated from the existing simulator project and lives in `/Users/kotov/Documents/recipe-book-demo`.

## Screen Structure

- Kitchen: pizzeria kitchen home screen with currencies, opened card count, chest action, and recipe book entry.
- Chest Reward: animated chest popup followed by a card reward popup.
- Recipe Book: collection screen with total progress, recipe list, selected recipe cards, NEW states, demo completion tools, and reward claim flow.
- Final Collection: celebration screen for the completed collection reward.

## Application State

- Wallet balances: coins, soft currency, energy.
- Opened card IDs and newly opened card IDs.
- Selected recipe ID.
- Recipe reward status per recipe: locked, available, claimed.
- Notification dot state derived from new cards and available rewards.
- Modal state for chest opening, card reward, recipe completion, recipe reward, and final reward.

## Component List

- `App`
- `KitchenScreen`
- `TopCurrencyBar`
- `ChestModal`
- `CardRewardModal`
- `RecipeBookScreen`
- `RecipeList`
- `RecipeCardGrid`
- `RecipeCompletionModal`
- `RecipeRewardModal`
- `CollectionProgress`
- `FinalCollectionReward`
- Shared components: `GameButton`, `ProgressBar`, `CardFrame`
