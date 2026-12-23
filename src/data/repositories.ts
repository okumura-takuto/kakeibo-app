// ============================================================
// データ操作の「窓口」の約束ごと（インターフェース）
// 画面側はこの約束だけを知っていればOK。
// 中身が localStorage でも、将来のデータベースでも、画面のコードは変えずに済む。
// ============================================================
import type {
  AppSettings,
  BaseEntity,
  Category,
  ID,
  NewEntity,
  Transaction,
  YearMonth,
} from "@/domain/types";

export interface Repository<T extends BaseEntity> {
  list(): Promise<T[]>;
  get(id: ID): Promise<T | null>;
  create(input: NewEntity<T>): Promise<T>;
  update(id: ID, patch: Partial<NewEntity<T>>): Promise<T>;
  remove(id: ID): Promise<void>;
}

export type CategoryRepository = Repository<Category>;

export interface TransactionRepository extends Repository<Transaction> {
  /** 指定した月の明細を新しい順で取得 */
  listByMonth(month: YearMonth): Promise<Transaction[]>;
  /** 指定した月より前の「収入 − 支出」の合計（繰越の計算に使う） */
  netTotalBefore(month: YearMonth): Promise<number>;
}

export interface Repositories {
  categories: CategoryRepository;
  transactions: TransactionRepository;
  settings: SettingsRepository;
}

/** データが変わったときに通知を受け取る仕組み（画面の自動更新に使う） */
export type Unsubscribe = () => void;

export interface SettingsRepository {
  get(): Promise<AppSettings>;
  update(patch: Partial<AppSettings>): Promise<AppSettings>;
}
