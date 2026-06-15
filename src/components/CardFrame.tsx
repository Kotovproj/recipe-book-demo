import { Sparkles } from "lucide-react";
import type { RecipeCard } from "../types";

interface CardFrameProps {
  card: RecipeCard;
  opened: boolean;
  isNew: boolean;
}

export function CardFrame({ card, opened, isNew }: CardFrameProps) {
  return (
    <article
      className={`relative flex min-h-[138px] flex-col justify-between overflow-hidden rounded-2xl border-2 p-2 shadow-lg transition duration-300 ${
        opened
          ? card.isGolden
            ? "border-yellow-200 bg-gradient-to-br from-yellow-100 via-amber-300 to-orange-400 text-amber-950 shadow-amber-900/30"
            : "border-white/80 bg-gradient-to-br from-white via-orange-50 to-amber-100 text-stone-800 shadow-orange-900/20"
          : "border-white/35 bg-stone-900/45 text-white shadow-stone-950/30"
      }`}
    >
      {isNew && opened ? (
        <span className="absolute left-2 top-2 z-10 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-black text-white shadow-lg animate-badge-pop">
          NEW
        </span>
      ) : null}

      {opened ? (
        <>
          <div className="flex justify-end">
            {card.isGolden ? <Sparkles className="h-4 w-4 text-yellow-700" /> : null}
          </div>
          <div className="grid place-items-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-white/75 text-4xl shadow-inner">
              {card.emoji}
            </div>
          </div>
          <div>
            <h3 className="text-center text-xs font-black leading-tight">{card.name}</h3>
            <p className="mt-1 line-clamp-2 text-center text-[10px] font-semibold leading-tight opacity-75">
              {card.description}
            </p>
          </div>
        </>
      ) : (
        <div className="grid flex-1 place-items-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-white/10 text-4xl font-black text-white/80 shadow-inner">
            ?
          </div>
          <p className="text-center text-[10px] font-black uppercase tracking-widest text-white/70">Locked</p>
        </div>
      )}
    </article>
  );
}
