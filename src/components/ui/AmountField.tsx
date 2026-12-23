"use client";

/** 大きな金額入力欄（¥ 付き・3桁区切りで表示・数字キーボード） */
export function AmountField({
  value,
  onChange,
  label = "金額",
  autoFocus = false,
}: {
  value: number;
  onChange: (n: number) => void;
  label?: string;
  autoFocus?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs text-zinc-500">{label}</span>
      <div className="flex items-baseline gap-1 border-b border-zinc-700 py-1">
        <span className="text-2xl text-zinc-500">¥</span>
        <input
          autoFocus={autoFocus}
          inputMode="numeric"
          placeholder="0"
          value={value ? value.toLocaleString("ja-JP") : ""}
          onChange={(e) => {
            const digits = e.target.value.replace(/[^0-9]/g, "");
            onChange(digits ? Number(digits) : 0);
          }}
          className="w-full bg-transparent text-4xl font-bold tabular-nums outline-none placeholder:text-zinc-700"
        />
      </div>
    </label>
  );
}
