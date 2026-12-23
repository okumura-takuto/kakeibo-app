// ============================================================
// アプリで扱う「データの形」の定義（型定義）
// 将来データベースに移すとき、ここの1つの interface が
// そのまま1つのテーブルになるイメージ。
// ============================================================

export type ID = string; // ランダムなID（uuid）
export type DateStr = string; // 日付 'YYYY-MM-DD'
export type YearMonth = string; // 年月 'YYYY-MM'
export type Timestamp = string; // 日時 ISO形式 '2026-12-23T10:00:00.000Z'

export type TxType = "income" | "expense"; // 収入 or 支出

// すべてのデータが共通で持つ項目
export interface BaseEntity {
  id: ID;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// 新しく作るときに渡す値（id や日時は自動で付けるので不要）
export type NewEntity<T extends BaseEntity> = Omit<T, keyof BaseEntity>;

// カテゴリ（食費・給与など）
export interface Category extends BaseEntity {
  name: string;
  type: TxType;
  kind: "variable" | "fixed" | "income"; // 変動費 / 固定費 / 収入
  color: string; // 表示色（例 '#f97316'）
  sortOrder: number; // 並び順
  isArchived: boolean; // 使わなくなったら非表示（削除はしない）
}

// 家計簿の1件（実際に使った・入ったお金）
export interface Transaction extends BaseEntity {
  date: DateStr;
  type: TxType;
  amount: number; // 常にプラスの整数（円）。収入か支出かは type で判断
  categoryId: ID;
  memo: string | null;
}

// アプリ全体の設定（1人につき1つ。DBでは settings テーブルの1行）
export interface AppSettings {
  /** 記録を始める前に持っていたお金（最初の月の繰越になる）。未設定なら null */
  openingBalance: number | null;
}
