"use client";
import { useState } from "react";
import { AmountField } from "@/components/ui/AmountField";
import type { Category, DateStr, NewEntity, Transaction, TxType } from "@/domain/types";
import { addDays, formatDayLong, today } from "@/lib/date";

/**
 * 収入・支出の入力フォーム（ボトムシートの中身）。
 * initial を渡すと「修正」モードになり、中身入りで開いて削除ボタンも出る。
 */
export function TransactionForm({
  categories,
  initial,
  defaultDate,
  onSubmit,
  onDelete,
}: {
  categories: Category[];
  initial?: Transaction;
  defaultDate?: DateStr;
  onSubmit: (input: NewEntity<Transaction>) => void;
  onDelete?: () => void;
}) {
  const [date, setDate] = useState(initial?.date ?? defaultDate ?? today());
  const [type, setType] = useState<TxType>(initial?.type ?? "expense");
  const [amount, setAmount] = useState(initial?.amount ?? 0);
  const [categoryId, setCategoryId] = useState<string | null>(initial?.categoryId ?? null);
  const [memo, setMemo] = useState(initial?.memo ?? "");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isEdit = initial !== undefined;
  // 選択肢：非表示のカテゴリは出さない（ただし修正中の記録が使っているものは残す）
  const visibleCategories = categories.filter(
    (c) => c.type === type && (!c.isArchived || c.id === initial?.categoryId),
  );
  // 未選択なら、その種類の先頭カテゴリを使う
  const selectedCategoryId =
    visibleCategories.find((c) => c.id === categoryId)?.id ?? visibleCategories[0]?.id ?? null;
  const canSubmit = amount > 0 && selectedCategoryId !== null && date !== "";
  const todayStr = today();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit || !selectedCategoryId) return;
    onSubmit({ type, amount, categoryId: selectedCategoryId, date, memo: memo.trim() || null });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* 日付（一番上に大きく）。‹ › で1日ずつ、真ん中をタップでカレンダーから選択 */}
      <div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setDate(addDays(date || todayStr, -1))} className="h-12 w-12 shrink-0 rounded-2xl bg-zinc-800 text-2xl text-zinc-300 active:bg-zinc-700" aria-label="前の日">
            ‹
          </button>
          <label className="relative flex h-12 flex-1 items-center justify-center rounded-2xl bg-zinc-800 text-lg font-bold active:bg-zinc-700">
            {date ? formatDayLong(date) : "日付を選択"}
            {date === todayStr && <span className="ml-2 rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-semibold text-emerald-400">今日</span>}
            {/* 見えない日付入力を重ねて、タップでOSのカレンダーを出す */}
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0 [color-scheme:dark]"
              aria-label="日付"
            />
          </label>
          <button type="button" onClick={() => setDate(addDays(date || todayStr, 1))} className="h-12 w-12 shrink-0 rounded-2xl bg-zinc-800 text-2xl text-zinc-300 active:bg-zinc-700" aria-label="次の日">
            ›
          </button>
        </div>
        <div className="mt-2 flex gap-2">
          {[
            { label: "今日", value: todayStr },
            { label: "昨日", value: addDays(todayStr, -1) },
          ].map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={() => setDate(q.value)}
              className={`rounded-full px-3 py-1 text-xs ${date === q.value ? "bg-zinc-100 text-zinc-950" : "bg-zinc-800 text-zinc-400"}`}
            >
              {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* 支出 / 収入 の切り替え */}
      <div className="grid grid-cols-2 rounded-full bg-zinc-800 p-1">
        {(["expense", "income"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`rounded-full py-2 text-sm font-semibold ${
              type === t ? (t === "expense" ? "bg-rose-500 text-white" : "bg-emerald-500 text-zinc-950") : "text-zinc-400"
            }`}
          >
            {t === "expense" ? "支出" : "収入"}
          </button>
        ))}
      </div>

      <AmountField value={amount} onChange={setAmount} autoFocus={!isEdit} />

      {/* カテゴリ */}
      <div>
        <span className="text-xs text-zinc-500">カテゴリ</span>
        <div className="mt-1 flex flex-wrap gap-2">
          {visibleCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategoryId(c.id)}
              className={`rounded-full border px-3 py-1.5 text-sm ${
                selectedCategoryId === c.id ? "border-transparent text-zinc-950" : "border-zinc-700 text-zinc-300"
              }`}
              style={selectedCategoryId === c.id ? { backgroundColor: c.color } : undefined}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* メモ */}
      <label className="block">
        <span className="text-xs text-zinc-500">メモ（任意）</span>
        <input
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="ランチ など"
          className="mt-1 block w-full rounded-xl bg-zinc-800 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-600"
        />
      </label>

      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full rounded-2xl bg-emerald-500 py-4 text-base font-bold text-zinc-950 disabled:bg-zinc-800 disabled:text-zinc-600"
      >
        {isEdit ? "保存する" : "登録する"}
      </button>

      {/* 削除（修正モードのときだけ）。誤タップ防止に2回押し */}
      {onDelete && (
        <button
          type="button"
          onClick={() => (confirmDelete ? onDelete() : setConfirmDelete(true))}
          className={`w-full rounded-2xl py-3 text-sm font-semibold ${confirmDelete ? "bg-rose-500 text-white" : "text-rose-400"}`}
        >
          {confirmDelete ? "本当に削除する（もう一度タップ）" : "この記録を削除"}
        </button>
      )}
    </form>
  );
}
