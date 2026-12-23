"use client";
import type { Transaction, YearMonth } from "@/domain/types";
import { addMonths, formatMonth } from "@/lib/date";
import { yen } from "@/lib/format";

const signed = (n: number) => `${n >= 0 ? "+" : "−"}${yen(Math.abs(n))}`;
const money = (n: number) => `${n < 0 ? "−" : ""}${yen(Math.abs(n))}`;

/** 画面上部：月の切り替え、収入・支出・収支、繰越・残高 */
export function MonthSummary({
  month,
  onChangeMonth,
  onOpenMonthPicker,
  onOpenBalanceSettings,
  transactions,
  carryOver,
  openingBalanceSet,
}: {
  month: YearMonth;
  onChangeMonth: (m: YearMonth) => void;
  onOpenMonthPicker: () => void;
  onOpenBalanceSettings: () => void;
  transactions: Transaction[];
  carryOver: number;
  openingBalanceSet: boolean;
}) {
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const diff = income - expense;
  const balance = carryOver + diff;

  return (
    <section className="rounded-3xl bg-zinc-900 px-4 py-3">
      <div className="mb-2 flex items-center justify-between">
        <button type="button" onClick={() => onChangeMonth(addMonths(month, -1))} className="h-10 w-10 rounded-full text-2xl text-zinc-400 active:bg-zinc-800" aria-label="前の月">
          ‹
        </button>
        <button type="button" onClick={onOpenMonthPicker} className="flex items-center gap-1 rounded-full px-3 py-1 text-lg font-bold active:bg-zinc-800">
          {formatMonth(month)}
          <span className="text-xs text-zinc-500">▼</span>
        </button>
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
          <p className={`text-sm font-semibold tabular-nums ${diff >= 0 ? "text-emerald-400" : "text-rose-400"}`}>{signed(diff)}</p>
        </div>
      </div>

      {/* 繰越と残高。タップで開始時の貯金を設定 */}
      <button type="button" onClick={onOpenBalanceSettings} className="mt-3 flex w-full items-end justify-between border-t border-zinc-800 pt-3 text-left active:opacity-70">
        <span>
          <span className="block text-xs text-zinc-500">繰越</span>
          <span className="block text-sm font-semibold tabular-nums text-zinc-300">{money(carryOver)}</span>
        </span>
        <span className="text-right">
          <span className="block text-xs text-zinc-500">残高</span>
          <span className={`block text-2xl font-bold tabular-nums ${balance >= 0 ? "text-zinc-50" : "text-rose-400"}`}>{money(balance)}</span>
        </span>
      </button>
      {!openingBalanceSet && (
        <button type="button" onClick={onOpenBalanceSettings} className="mt-2 w-full rounded-xl bg-emerald-500/10 py-2 text-xs text-emerald-400">
          💡 タップして「開始時の貯金」を設定しよう
        </button>
      )}
    </section>
  );
}
