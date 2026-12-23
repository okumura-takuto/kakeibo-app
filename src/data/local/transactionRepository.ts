import type { Transaction, YearMonth } from "@/domain/types";
import type { TransactionRepository } from "@/data/repositories";
import { createLocalRepository } from "./createLocalRepository";

const base = createLocalRepository<Transaction>("transactions");

export const localTransactionRepository: TransactionRepository = {
  ...base,
  async listByMonth(month: YearMonth) {
    const rows = await base.list();
    return rows
      .filter((t) => t.date.startsWith(month))
      .sort(
        (a, b) =>
          b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt),
      );
  },
  async netTotalBefore(month: YearMonth) {
    // '2026-12' より前 = 日付の文字列が '2026-12-01' より小さいもの
    const firstDay = `${month}-01`;
    const rows = await base.list();
    return rows
      .filter((t) => t.date < firstDay)
      .reduce((sum, t) => sum + (t.type === "income" ? t.amount : -t.amount), 0);
  },
};
