import type { Category, NewEntity } from "@/domain/types";
import type { CategoryRepository } from "@/data/repositories";
import { createLocalRepository } from "./createLocalRepository";
import { newId } from "@/lib/id";
import { readFlag, writeFlag, writeTable } from "./storage";

// 初めて開いたときに自動で用意するカテゴリ
const DEFAULT_CATEGORIES: NewEntity<Category>[] = [
  { name: "食費", type: "expense", kind: "variable", color: "#f97316", sortOrder: 1, isArchived: false },
  { name: "日用品", type: "expense", kind: "variable", color: "#eab308", sortOrder: 2, isArchived: false },
  { name: "交際費", type: "expense", kind: "variable", color: "#ec4899", sortOrder: 3, isArchived: false },
  { name: "交通費", type: "expense", kind: "variable", color: "#06b6d4", sortOrder: 4, isArchived: false },
  { name: "趣味", type: "expense", kind: "variable", color: "#8b5cf6", sortOrder: 5, isArchived: false },
  { name: "医療", type: "expense", kind: "variable", color: "#14b8a6", sortOrder: 6, isArchived: false },
  { name: "固定費", type: "expense", kind: "fixed", color: "#64748b", sortOrder: 7, isArchived: false },
  { name: "その他", type: "expense", kind: "variable", color: "#a1a1aa", sortOrder: 8, isArchived: false },
  { name: "給与", type: "income", kind: "income", color: "#10b981", sortOrder: 1, isArchived: false },
  { name: "臨時収入", type: "income", kind: "income", color: "#22c55e", sortOrder: 2, isArchived: false },
  { name: "その他収入", type: "income", kind: "income", color: "#84cc16", sortOrder: 3, isArchived: false },
];

const base = createLocalRepository<Category>("categories");

export const localCategoryRepository: CategoryRepository = {
  ...base,
  async list() {
    // 初回だけデフォルトカテゴリを登録する
    if (!readFlag("categoriesSeeded")) {
      const now = new Date().toISOString();
      writeTable<Category>(
        "categories",
        DEFAULT_CATEGORIES.map((c) => ({ ...c, id: newId(), createdAt: now, updatedAt: now })),
      );
      writeFlag("categoriesSeeded");
    }
    const rows = await base.list();
    return rows.sort((a, b) => a.sortOrder - b.sortOrder);
  },
};
