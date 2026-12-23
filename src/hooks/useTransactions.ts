"use client";
import { useCallback } from "react";
import { repos } from "@/data";
import type { NewEntity, Transaction, YearMonth } from "@/domain/types";
import { useLiveQuery } from "./useLiveQuery";

const EMPTY: Transaction[] = [];

/** 指定した月の家計簿データと、追加・削除の操作をまとめたもの */
export function useTransactions(month: YearMonth) {
  const query = useCallback(() => repos.transactions.listByMonth(month), [month]);
  const { data: transactions, loading } = useLiveQuery(query, EMPTY);

  const add = useCallback(
    (input: NewEntity<Transaction>) => repos.transactions.create(input),
    [],
  );
  const update = useCallback(
    (id: string, patch: Partial<NewEntity<Transaction>>) => repos.transactions.update(id, patch),
    [],
  );
  const remove = useCallback((id: string) => repos.transactions.remove(id), []);

  return { transactions, loading, add, update, remove };
}
