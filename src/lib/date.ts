import type { DateStr, YearMonth } from "@/domain/types";

const pad = (n: number) => String(n).padStart(2, "0");

/** 今日の日付 'YYYY-MM-DD'（日本時間などローカル時刻基準） */
export function today(): DateStr {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** 今月 'YYYY-MM' */
export function currentMonth(): YearMonth {
  return today().slice(0, 7);
}

/** 月を前後にずらす（例: addMonths('2026-12', 1) → '2027-01'） */
export function addMonths(month: YearMonth, diff: number): YearMonth {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 1 + diff, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

/** '2026-12' → '2026年12月' */
export function formatMonth(month: YearMonth): string {
  const [y, m] = month.split("-").map(Number);
  return `${y}年${m}月`;
}

/** '2026-12-23' → '12/23(水)' */
export function formatDay(date: DateStr): string {
  const [y, m, d] = date.split("-").map(Number);
  const w = "日月火水木金土"[new Date(y, m - 1, d).getDay()];
  return `${m}/${d}(${w})`;
}

/** 日付を前後にずらす（例: addDays('2026-12-31', 1) → '2027-01-01'） */
export function addDays(date: DateStr, diff: number): DateStr {
  const [y, m, d] = date.split("-").map(Number);
  const x = new Date(y, m - 1, d + diff);
  return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
}

/** '2026-12-23' → '12月23日(水)' */
export function formatDayLong(date: DateStr): string {
  const [y, m, d] = date.split("-").map(Number);
  const w = "日月火水木金土"[new Date(y, m - 1, d).getDay()];
  return `${m}月${d}日(${w})`;
}

/** カレンダー表示用：その月のマス目（前後の空白は null）を返す。日曜はじまり */
export function calendarCells(month: YearMonth): (DateStr | null)[] {
  const [y, m] = month.split("-").map(Number);
  const firstWeekday = new Date(y, m - 1, 1).getDay();
  const daysInMonth = new Date(y, m, 0).getDate();
  const cells: (DateStr | null)[] = Array(firstWeekday).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(`${month}-${pad(d)}`);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
