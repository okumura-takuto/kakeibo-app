"use client";

/** 右下に浮かぶ丸い「＋」ボタン（親指で押しやすい位置） */
export function Fab({ onClick, label = "追加" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-[max(1.25rem,calc(50vw-14rem+1.25rem))] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-3xl text-zinc-950 shadow-lg shadow-emerald-500/30 active:scale-95"
    >
      ＋
    </button>
  );
}
