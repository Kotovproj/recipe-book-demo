import { BookOpen, Gift, Sparkles } from "lucide-react";
import kitchenBg from "../assets/pizzeria-kitchen.png";
import type { WalletState } from "../types";
import { GameButton } from "./GameButton";
import { TopCurrencyBar } from "./TopCurrencyBar";

interface KitchenScreenProps {
  wallet: WalletState;
  openedCards: number;
  notificationVisible: boolean;
  onOpenChest: () => void;
  onOpenBook: () => void;
}

export function KitchenScreen({
  wallet,
  openedCards,
  notificationVisible,
  onOpenChest,
  onOpenBook,
}: KitchenScreenProps) {
  return (
    <main className="relative min-h-full overflow-hidden">
      <img src={kitchenBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950/10 via-transparent to-red-950/35" />

      <div className="relative z-10 flex min-h-full flex-col justify-between p-4">
        <div className="space-y-4">
          <TopCurrencyBar wallet={wallet} openedCards={openedCards} />
          <section className="rounded-[2rem] border-2 border-white/70 bg-white/80 p-4 text-center shadow-2xl shadow-orange-950/20 backdrop-blur">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-red-500">Recipe Book Demo</p>
            <h1 className="mt-1 text-4xl font-black leading-none text-stone-900 drop-shadow-sm">Книга рецептов</h1>
            <p className="mx-auto mt-2 max-w-[280px] text-sm font-bold leading-snug text-stone-600">
              Открывай карточки, закрывай пицца-рецепты и забирай награды коллекции.
            </p>
          </section>
        </div>

        <div className="mx-auto mb-8 grid w-full max-w-[320px] gap-4">
          <div className="relative mx-auto grid h-36 w-48 place-items-center">
            <div className="absolute inset-x-8 bottom-0 h-16 rounded-full bg-amber-950/30 blur-xl" />
            <div className="relative grid h-28 w-40 place-items-center rounded-[2rem] border-4 border-yellow-200 bg-gradient-to-b from-amber-300 via-orange-500 to-red-700 text-6xl shadow-2xl shadow-red-950/35 animate-float">
              🎁
              <Sparkles className="absolute right-5 top-4 h-6 w-6 text-yellow-100" />
            </div>
          </div>
          <GameButton tone="gold" icon={<Gift className="h-5 w-5" />} onClick={onOpenChest}>
            Открыть сундук
          </GameButton>
          <GameButton tone="primary" icon={<BookOpen className="h-5 w-5" />} notification={notificationVisible} onClick={onOpenBook}>
            Книга рецептов
          </GameButton>
        </div>
      </div>
    </main>
  );
}
