import type { BaseEntity, ID, NewEntity } from "@/domain/types";
import type { Repository } from "@/data/repositories";
import { newId } from "@/lib/id";
import { readTable, writeTable } from "./storage";

/**
 * どのテーブルでも使える「追加・取得・更新・削除」のひな形。
 * テーブル名を渡すだけで、そのテーブル用の Repository ができる。
 */
export function createLocalRepository<T extends BaseEntity>(
  table: string,
): Repository<T> {
  return {
    async list() {
      return readTable<T>(table);
    },

    async get(id: ID) {
      return readTable<T>(table).find((row) => row.id === id) ?? null;
    },

    async create(input: NewEntity<T>) {
      const now = new Date().toISOString();
      const row = { ...input, id: newId(), createdAt: now, updatedAt: now } as T;
      writeTable(table, [...readTable<T>(table), row]);
      return row;
    },

    async update(id: ID, patch: Partial<NewEntity<T>>) {
      const rows = readTable<T>(table);
      const index = rows.findIndex((row) => row.id === id);
      if (index === -1) throw new Error(`${table}: id ${id} が見つかりません`);
      const updated = { ...rows[index], ...patch, updatedAt: new Date().toISOString() };
      rows[index] = updated;
      writeTable(table, rows);
      return updated;
    },

    async remove(id: ID) {
      writeTable(
        table,
        readTable<T>(table).filter((row) => row.id !== id),
      );
    },
  };
}
