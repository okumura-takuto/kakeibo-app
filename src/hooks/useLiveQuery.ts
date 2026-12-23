"use client";
import { useEffect, useState } from "react";
import { subscribe } from "@/data";

/**
 * データを読み込んで、保存データが変わるたびに自動で読み直すフック。
 * query は useCallback で包んだ関数を渡す（中身が変わったときだけ読み直す）。
 */
export function useLiveQuery<T>(query: () => Promise<T>, initial: T) {
  const [data, setData] = useState<T>(initial);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true; // 画面を離れた後に古い結果で上書きしないための目印
    const run = () => {
      query().then((result) => {
        if (!active) return;
        setData(result);
        setLoading(false);
      });
    };
    run();
    const unsubscribe = subscribe(run);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [query]);

  return { data, loading };
}
