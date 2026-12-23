"use client";
import type { ReactNode } from "react";

/** 画面の下からせり上がってくる入力パネル */
export function BottomSheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center">
      {/* 背景の暗い部分。タップで閉じる */}
      <button type="button" aria-label="閉じる" onClick={onClose} className="absolute inset-0 bg-black/60" />
      <div className="relative w-full max-w-md animate-[sheet-up_0.2s_ease-out] max-h-[90dvh] overflow-y-auto rounded-t-3xl bg-zinc-900 px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-zinc-700" />
        <h2 className="mb-4 text-lg font-bold">{title}</h2>
        {children}
      </div>
    </div>
  );
}
