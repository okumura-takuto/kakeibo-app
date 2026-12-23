// ============================================================
// ブラウザの localStorage に「表（テーブル）」を保存・読み込みする土台
// localStorage は文字列しか保存できないので、JSON に変換して保存する。
// ============================================================

const PREFIX = "kakeibo:v1:"; // 保存キーの頭につける（形式を変えたら v2 にする）

type Listener = () => void;
const listeners = new Set<Listener>();

/** テーブル（配列）を読み込む */
export function readTable<T>(table: string): T[] {
  if (typeof window === "undefined") return []; // サーバー側では何もしない
  try {
    const raw = window.localStorage.getItem(PREFIX + table);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

/** テーブル（配列）を丸ごと保存して、変更を通知する */
export function writeTable<T>(table: string, rows: T[]): void {
  window.localStorage.setItem(PREFIX + table, JSON.stringify(rows));
  listeners.forEach((fn) => fn());
}

export function readFlag(key: string): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(PREFIX + "flag:" + key) === "1";
}

export function writeFlag(key: string): void {
  window.localStorage.setItem(PREFIX + "flag:" + key, "1");
}

/** データが変わったら呼んでほしい関数を登録する */
export function subscribe(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** 1つのまとまり（設定など）を読み込む。なければ fallback を返す */
export function readObject<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw ? { ...fallback, ...(JSON.parse(raw) as T) } : fallback;
  } catch {
    return fallback;
  }
}

/** 1つのまとまり（設定など）を保存して、変更を通知する */
export function writeObject<T>(key: string, value: T): void {
  window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  listeners.forEach((fn) => fn());
}
