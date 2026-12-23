/** 12345 → '¥12,345' */
export function yen(n: number): string {
  return `¥${n.toLocaleString("ja-JP")}`;
}

/** カレンダーのマス用の短い表記：1200 → '1,200' / 15000 → '1.5万' */
export function compactYen(n: number): string {
  if (n >= 10000) {
    const man = n / 10000;
    return `${man >= 100 ? Math.round(man) : Math.round(man * 10) / 10}万`;
  }
  return n.toLocaleString("ja-JP");
}
