"use client";
import { useCallback } from "react";
import { repos } from "@/data";
import type { Category } from "@/domain/types";
import { useLiveQuery } from "./useLiveQuery";

const EMPTY: Category[] = [];

/**
 * カテゴリ一覧（非表示にしたものも含む）。
 * 過去の記録の表示には全部必要。入力の選択肢では isArchived を除いて使う。
 */
export function useCategories() {
  const query = useCallback(() => repos.categories.list(), []);
  return useLiveQuery(query, EMPTY).data;
}
