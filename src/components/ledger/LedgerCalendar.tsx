"use client";
import type { DateStr, Transaction, YearMonth } from "@/domain/types";
import { calendarCells, today } from "@/lib/date";
import { compactYen } from "@/lib/format";

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

/** 月のカレンダー。各日に支出（赤）と収入（緑）の合計を表示。日付タップで選択 */
export function LedgerCalendar({
  month,
  transactions,
  selectedDate,
  onSelectDate,
}: {
  month: YearMonth;
  transactions: Transaction[];
  selectedDate: DateStr | null;
  onSelectDate: (date: DateStr | null) => void;
}) {
  // 日付ごとの合計 { '2026-12-23': { income: 0, expense: 800 } }
  const totals = new Map<DateStr, { income: number; expense: number }>();
  for (const t of transactions) {
    const v = totals.get(t.date) ?? { income: 0, expense: 0 };
    v[t.type] += t.amount;
    totals.set(t.date, v);
  }
  const todayStr = today();

  return (
    <section className="rounded-3xl bg-zinc-900 p-2">
      <div className="grid grid-cols-7 pb-1 text-center text-[11px]">
        {WEEKDAYS.map((w, i) => (
          <span key={w} className={i === 0 ? "text-rose-400/70" : i === 6 ? "text-sky-400/70" : "text-zinc-500"}>
            {w}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {calendarCells(month).map((date, i) => {
          if (!date) return <span key={`blank-${i}`} />;
          const day = Number(date.slice(8));
          const v = totals.get(date);
          const selected = selectedDate === date;
          const isToday = date === todayStr;
          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelectDate(selected ? null : date)}
              className={`flex h-14 flex-col items-center rounded-xl pt-1 ${
                selected ? "bg-emerald-500/20 ring-1 ring-emerald-400" : "active:bg-zinc-800"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                  isToday ? "bg-zinc-100 font-bold text-zinc-950" : i % 7 === 0 ? "text-rose-400/80" : i % 7 === 6 ? "text-sky-400/80" : "text-zinc-300"
                }`}
              >
                {day}
              </span>
              {v && v.expense > 0 && (
                <span className="text-[10px] leading-tight tabular-nums text-rose-400">{compactYen(v.expense)}</span>
              )}
              {v && v.income > 0 && (
                <span className="text-[10px] leading-tight tabular-nums text-emerald-400">{compactYen(v.income)}</span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
