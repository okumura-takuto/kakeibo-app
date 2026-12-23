"use client";
import { useState } from "react";
import type { YearMonth } from "@/domain/types";
import { currentMonth } from "@/lib/date";

/** 年を ‹ › で切り替えて、12ヶ月のボタンから選ぶ */
export function MonthPicker({ value, onSelect }: { value: YearMonth; onSelect: (m: YearMonth) => void }) {
  const [year, setYear] = useState(Number(value.slice(0, 4)));
  const thisMonth = currentMonth();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setYear(year - 1)} className="h-12 w-12 rounded-2xl bg-zinc-800 text-2xl text-zinc-300 active:bg-zinc-700" aria-label="前の年">
          ‹
        </button>
        <span className="text-xl font-bold">{year}年</span>
        <button type="button" onClick={() => setYear(year + 1)} className="h-12 w-12 rounded-2xl bg-zinc-800 text-2xl text-zinc-300 active:bg-zinc-700" aria-label="次の年">
          ›
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: 12 }, (_, i) => {
          const m = `${year}-${String(i + 1).padStart(2, "0")}`;
          const selected = m === value;
          const isThisMonth = m === thisMonth;
          return (
            <button
              key={m}
              type="button"
              onClick={() => onSelect(m)}
              className={`h-14 rounded-2xl text-base font-semibold ${
                selected ? "bg-emerald-500 text-zinc-950" : isThisMonth ? "bg-zinc-800 text-emerald-400 ring-1 ring-emerald-500/50" : "bg-zinc-800 text-zinc-300 active:bg-zinc-700"
              }`}
            >
              {i + 1}月
            </button>
          );
        })}
      </div>

      <button type="button" onClick={() => onSelect(thisMonth)} className="w-full rounded-2xl bg-zinc-800 py-3 text-sm font-semibold text-emerald-400 active:bg-zinc-700">
        今月に戻る
      </button>
    </div>
  );
}
