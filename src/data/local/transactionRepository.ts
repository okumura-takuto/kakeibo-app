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
};
