"use client";
import type { Transaction, YearMonth } from "@/domain/types";
import { addMonths, formatMonth } from "@/lib/date";
import { yen } from "@/lib/format";

/** 画面上部：月の切り替えと、収入・支出・収支の合計 */
export function MonthSummary({
  month,
  onChangeMonth,
  transactions,
}: {
  month: YearMonth;
  onChangeMonth: (m: YearMonth) => void;
  transactions: Transaction[];
}) {
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const diff = income - expense;

  return (
    <section className="rounded-3xl bg-zinc-900 px-4 py-3">
      <div className="mb-2 flex items-center justify-between">
        <button type="button" onClick={() => onChangeMonth(addMonths(month, -1))} className="h-10 w-10 rounded-full text-2xl text-zinc-400 active:bg-zinc-800" aria-label="前の月">
          ‹
        </button>
        <h1 className="text-lg font-bold">{formatMonth(month)}</h1>
        <button type="button" onClick={() => onChangeMonth(addMonths(month, 1))} className="h-10 w-10 rounded-full text-2xl text-zinc-400 active:bg-zinc-800" aria-label="次の月">
          ›
        </button>
      </div>

      <div className="grid grid-cols-3 text-center">
        <div>
          <p className="text-xs text-zinc-500">収入</p>
          <p className="text-sm font-semibold tabular-nums text-emerald-400">{yen(income)}</p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">支出</p>
          <p className="text-sm font-semibold tabular-nums text-rose-400">{yen(expense)}</p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">収支</p>
          <p className={`text-sm font-semibold tabular-nums ${diff >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {diff >= 0 ? "+" : "−"}
            {yen(Math.abs(diff))}
          </p>
        </div>
      </div>
    </section>
  );
}
