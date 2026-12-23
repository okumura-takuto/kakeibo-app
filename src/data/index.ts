// ============================================================
// どの保存先を使うかをここで決める。
// 将来データベースに移すときは、ここを差し替えるだけ。
// ============================================================
import type { Repositories } from "./repositories";
import { localCategoryRepository } from "./local/categoryRepository";
import { localSettingsRepository } from "./local/settingsRepository";
import { localTransactionRepository } from "./local/transactionRepository";
export { subscribe } from "./local/storage";

export const repos: Repositories = {
  categories: localCategoryRepository,
  transactions: localTransactionRepository,
  settings: localSettingsRepository,
};
