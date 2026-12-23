"use client";
import { useState } from "react";
import { LedgerCalendar } from "@/components/ledger/LedgerCalendar";
import { MonthSummary } from "@/components/ledger/MonthSummary";
import { TransactionForm } from "@/components/ledger/TransactionForm";
import { TransactionList } from "@/components/ledger/TransactionList";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Fab } from "@/components/ui/Fab";
import type { DateStr, YearMonth } from "@/domain/types";
import { useCategories } from "@/hooks/useCategories";
import { useTransactions } from "@/hooks/useTransactions";
import { currentMonth, formatDayLong } from "@/lib/date";

// ① 家計簿タブ
export default function LedgerPage() {
  const [month, setMonth] = useState(currentMonth());
  const [selectedDate, setSelectedDate] = useState<DateStr | null>(null); // カレンダーで選んだ日
  const [sheetOpen, setSheetOpen] = useState(false);
  const categories = useCategories();
  const { transactions, loading, add, remove } = useTransactions(month);

  // 日付を選んでいたらその日だけ、選んでいなければ月全体を一覧に出す
  const listed = selectedDate ? transactions.filter((t) => t.date === selectedDate) : transactions;

  function changeMonth(m: YearMonth) {
    setMonth(m);
    setSelectedDate(null);
  }

  return (
    <div className="space-y-4">
      <MonthSummary month={month} onChangeMonth={changeMonth} transactions={transactions} />
      <LedgerCalendar month={month} transactions={transactions} selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      {selectedDate && (
        <div className="flex items-center justify-between px-1">
          <span className="text-sm font-semibold">{formatDayLong(selectedDate)} の記録</span>
          <button type="button" onClick={() => setSelectedDate(null)} className="text-xs text-emerald-400">
            月全体を表示
          </button>
        </div>
      )}

      {loading ? (
        <p className="py-16 text-center text-sm text-zinc-600">読み込み中…</p>
      ) : (
        <TransactionList
          transactions={listed}
          categories={categories}
          onDelete={remove}
          emptyMessage={selectedDate ? "この日の記録はありません" : "まだ記録がありません"}
        />
      )}

      <Fab onClick={() => setSheetOpen(true)} />

      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="記録を追加">
        <TransactionForm
          categories={categories}
          defaultDate={selectedDate ?? undefined} // カレンダーで日付を選んでいたらその日で入力開始
          onSubmit={async (input) => {
            await add(input);
            setSheetOpen(false);
            const m = input.date.slice(0, 7);
            if (m !== month) changeMonth(m); // 別の月の日付で登録したら、その月を表示
          }}
        />
      </BottomSheet>
    </div>
  );
}
