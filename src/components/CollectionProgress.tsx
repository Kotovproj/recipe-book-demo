import { ProgressBar } from "./ProgressBar";

interface CollectionProgressProps {
  opened: number;
  total: number;
}

export function CollectionProgress({ opened, total }: CollectionProgressProps) {
  const percent = Math.round((opened / total) * 100);

  return (
    <section className="rounded-3xl border-2 border-white/75 bg-white/85 p-3 shadow-xl shadow-orange-950/15 backdrop-blur">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-red-500">Общий прогресс</p>
          <h2 className="text-xl font-black text-stone-900">
            {opened} / {total}
          </h2>
        </div>
        <div className="rounded-2xl bg-red-500 px-3 py-1 text-lg font-black text-white shadow-lg">{percent}%</div>
      </div>
      <ProgressBar value={opened} max={total} />
    </section>
  );
}
