"use client";
import { useCallback } from "react";
import { repos } from "@/data";
import type { AppSettings } from "@/domain/types";
import { useLiveQuery } from "./useLiveQuery";

const INITIAL: AppSettings = { openingBalance: null };

/** アプリの設定と、その更新 */
export function useSettings() {
  const query = useCallback(() => repos.settings.get(), []);
  const { data: settings, loading } = useLiveQuery(query, INITIAL);
  const update = useCallback((patch: Partial<AppSettings>) => repos.settings.update(patch), []);
  return { settings, loading, update };
}
