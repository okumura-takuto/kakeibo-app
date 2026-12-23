"use client";
import { useSyncExternalStore, type ReactNode } from "react";

const noopSubscribe = () => () => {};

/**
 * 中身をブラウザ側でだけ表示する。
 * このアプリのデータはスマホのブラウザ内（localStorage）にあり、
 * 「今日の日付」も見る人の端末で決まるため、サーバーでは描かない。
 */
export function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true, // ブラウザでは true
    () => false, // サーバーでは false
  );
  return isClient ? children : fallback;
}
