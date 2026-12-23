"use client";
import { useCallback } from "react";
import { repos } from "@/data";
import type { Category } from "@/domain/types";
import { useLiveQuery } from "./useLiveQuery";

const EMPTY: Category[] = [];

/** カテゴリ一覧（非表示にしたものは除く） */
export function useCategories() {
  const query = useCallback(
    async () => (await repos.categories.list()).filter((c) => !c.isArchived),
    [],
  );
  return useLiveQuery(query, EMPTY).data;
}
