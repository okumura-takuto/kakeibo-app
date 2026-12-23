"use client";
import { useState } from "react";
import type { Category, Transaction } from "@/domain/types";
import { formatDay } from "@/lib/date";
import { yen } from "@/lib/format";

/** 明細の一覧（日付ごとにまとめて表示）。行をタップすると削除ボタンが出る */
export function TransactionList({
  transactions,
  categories,
  onDelete,
  emptyMessage = "まだ記録がありません",
}: {
  transactions: Transaction[];
  categories: Category[];
  onDelete: (id: string) => void;
  emptyMessage?: string;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (transactions.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-zinc-500">
        {emptyMessage}
        <br />
        右下の ＋ から追加してみよう
      </p>
    );
  }

  const categoryById = new Map(categories.map((c) => [c.id, c]));

  // 日付ごとにグループ分け { '2026-12-23': [...], ... }
  const groups = new Map<string, Transaction[]>();
  for (const t of transactions) {
    groups.set(t.date, [...(groups.get(t.date) ?? []), t]);
  }

  return (
    <div className="space-y-4">
      {[...groups.entries()].map(([date, items]) => {
        const dayTotal = items.reduce((s, t) => s + (t.type === "income" ? t.amount : -t.amount), 0);
        return (
          <section key={date}>
            <div className="mb-1.5 flex items-baseline justify-between px-1">
              <span className="text-sm font-semibold text-zinc-200">{formatDay(date)}</span>
              <span className="text-xs tabular-nums text-zinc-500">
                {dayTotal >= 0 ? "+" : "−"}
                {yen(Math.abs(dayTotal))}
              </span>
            </div>
            <ul className="divide-y divide-zinc-800 overflow-hidden rounded-2xl bg-zinc-900">
              {items.map((t) => {
                const cat = categoryById.get(t.categoryId);
                const selected = selectedId === t.id;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(selected ? null : t.id)}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left active:bg-zinc-800"
                    >
                      <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: cat?.color ?? "#71717a" }} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm">{cat?.name ?? "（不明なカテゴリ）"}</span>
                        {t.memo && <span className="block truncate text-xs text-zinc-500">{t.memo}</span>}
                      </span>
                      <span className={`font-semibold tabular-nums ${t.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
                        {t.type === "income" ? "+" : "−"}
                        {yen(t.amount)}
                      </span>
                    </button>
                    {selected && (
                      <div className="flex justify-end gap-2 bg-zinc-950/60 px-4 py-2">
                        <button type="button" onClick={() => setSelectedId(null)} className="rounded-full px-4 py-2 text-sm text-zinc-400">
                          キャンセル
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDelete(t.id);
                            setSelectedId(null);
                          }}
                          className="rounded-full bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-400"
                        >
                          削除する
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
