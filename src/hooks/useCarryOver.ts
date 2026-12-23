"use client";
import { useCallback } from "react";
import { repos } from "@/data";
import type { YearMonth } from "@/domain/types";
import { useLiveQuery } from "./useLiveQuery";

/**
 * その月の「繰越」＝ 月初の時点で持っているお金
 *   = 記録を始める前の貯金 + 先月までの収支の合計
 */
export function useCarryOver(month: YearMonth) {
  const query = useCallback(async () => {
    const [settings, netBefore] = await Promise.all([
      repos.settings.get(),
      repos.transactions.netTotalBefore(month),
    ]);
    return (settings.openingBalance ?? 0) + netBefore;
  }, [month]);
  return useLiveQuery(query, 0).data;
}
