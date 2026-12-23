"use client";
import { useState } from "react";
import { AmountField } from "@/components/ui/AmountField";

/** 記録を始める前の貯金（最初の月の繰越）を入力する */
export function OpeningBalanceForm({ initial, onSubmit }: { initial: number | null; onSubmit: (n: number) => void }) {
  const [amount, setAmount] = useState(initial ?? 0);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(amount);
      }}
      className="space-y-4"
    >
      <p className="text-sm leading-relaxed text-zinc-400">
        記録をつけ始める前に持っていたお金（お財布＋銀行など）を入れてください。
        <br />
        これが最初の月の「繰越」になり、そこから毎月の収支が足し引きされます。
        <br />
        <span className="text-zinc-500">分からなければ 0 のままでOK。あとから変更できます。</span>
      </p>
      <AmountField value={amount} onChange={setAmount} label="開始時の貯金" autoFocus />
      <button type="submit" className="w-full rounded-2xl bg-emerald-500 py-4 text-base font-bold text-zinc-950">
        保存する
      </button>
    </form>
  );
}
