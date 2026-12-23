"use client";
import { useState } from "react";
import { LedgerCalendar } from "@/components/ledger/LedgerCalendar";
import { MonthPicker } from "@/components/ledger/MonthPicker";
import { MonthSummary } from "@/components/ledger/MonthSummary";
import { OpeningBalanceForm } from "@/components/ledger/OpeningBalanceForm";
import { TransactionForm } from "@/components/ledger/TransactionForm";
import { TransactionList } from "@/components/ledger/TransactionList";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Fab } from "@/components/ui/Fab";
import type { DateStr, Transaction, YearMonth } from "@/domain/types";
import { useCarryOver } from "@/hooks/useCarryOver";
import { useCategories } from "@/hooks/useCategories";
import { useSettings } from "@/hooks/useSettings";
import { useTransactions } from "@/hooks/useTransactions";
import { currentMonth, formatDayLong } from "@/lib/date";

// 今どのボトムシートを開いているか
type Sheet =
  | { kind: "none" }
  | { kind: "add" }
  | { kind: "edit"; transaction: Transaction }
  | { kind: "month" }
  | { kind: "balance" };

// ① 家計簿タブ
export default function LedgerPage() {
  const [month, setMonth] = useState(currentMonth());
  const [selectedDate, setSelectedDate] = useState<DateStr | null>(null); // カレンダーで選んだ日
  const [sheet, setSheet] = useState<Sheet>({ kind: "none" });
  const categories = useCategories();
  const { transactions, loading, add, update, remove } = useTransactions(month);
  const carryOver = useCarryOver(month);
  const { settings, update: updateSettings } = useSettings();

  // 日付を選んでいたらその日だけ、選んでいなければ月全体を一覧に出す
  const listed = selectedDate ? transactions.filter((t) => t.date === selectedDate) : transactions;
  const close = () => setSheet({ kind: "none" });

  function changeMonth(m: YearMonth) {
    setMonth(m);
    setSelectedDate(null);
  }

  // 登録・修正した日付が別の月なら、その月を表示する
  function showMonthOf(date: DateStr) {
    const m = date.slice(0, 7);
    if (m !== month) changeMonth(m);
  }

  return (
    <div className="space-y-4">
      <MonthSummary
        month={month}
        onChangeMonth={changeMonth}
        onOpenMonthPicker={() => setSheet({ kind: "month" })}
        onOpenBalanceSettings={() => setSheet({ kind: "balance" })}
        transactions={transactions}
        carryOver={carryOver}
        openingBalanceSet={settings.openingBalance !== null}
      />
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
          onSelect={(t) => setSheet({ kind: "edit", transaction: t })}
          emptyMessage={selectedDate ? "この日の記録はありません" : "まだ記録がありません"}
        />
      )}

      <Fab onClick={() => setSheet({ kind: "add" })} />

      <BottomSheet open={sheet.kind === "add"} onClose={close} title="記録を追加">
        <TransactionForm
          categories={categories}
          defaultDate={selectedDate ?? undefined} // カレンダーで日付を選んでいたらその日で入力開始
          onSubmit={async (input) => {
            await add(input);
            close();
            showMonthOf(input.date);
          }}
        />
      </BottomSheet>

      <BottomSheet open={sheet.kind === "edit"} onClose={close} title="記録を修正">
        {sheet.kind === "edit" && (
          <TransactionForm
            key={sheet.transaction.id}
            categories={categories}
            initial={sheet.transaction}
            onSubmit={async (input) => {
              await update(sheet.transaction.id, input);
              close();
              showMonthOf(input.date);
            }}
            onDelete={async () => {
              await remove(sheet.transaction.id);
              close();
            }}
          />
        )}
      </BottomSheet>

      <BottomSheet open={sheet.kind === "month"} onClose={close} title="月を選択">
        <MonthPicker
          value={month}
          onSelect={(m) => {
            changeMonth(m);
            close();
          }}
        />
      </BottomSheet>

      <BottomSheet open={sheet.kind === "balance"} onClose={close} title="開始時の貯金">
        <OpeningBalanceForm
          initial={settings.openingBalance}
          onSubmit={async (n) => {
            await updateSettings({ openingBalance: n });
            close();
          }}
        />
      </BottomSheet>
    </div>
  );
}
