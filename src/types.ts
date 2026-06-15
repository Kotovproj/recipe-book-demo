export type Rarity = "Обычная" | "Редкая" | "Эпическая" | "Золотая";

export type RecipeRewardStatus = "locked" | "available" | "claimed";

export interface RecipeCard {
  id: string;
  recipeId: string;
  name: string;
  description: string;
  rarity: Rarity;
  emoji: string;
  isGolden?: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  shortName: string;
  accent: string;
  cards: RecipeCard[];
}

export interface WalletState {
  coins: number;
  soft: number;
  energy: number;
}

export interface NotificationState {
  hasNewCard: boolean;
  hasRecipeReward: boolean;
  hasChapterReward: boolean;
}
