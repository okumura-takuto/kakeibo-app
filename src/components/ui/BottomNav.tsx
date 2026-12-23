"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// 画面下のタブ。icon は簡単な SVG の線画
const TABS = [
  { href: "/ledger", label: "家計簿", icon: "M4 5h16M4 12h16M4 19h10" },
  { href: "/budget", label: "予算", icon: "M12 3v18M5 8h14M5 16h14" },
  { href: "/forecast", label: "予測", icon: "M4 18l5-6 4 3 7-9" },
  { href: "/simulate", label: "資産", icon: "M5 20V10M12 20V4M19 20v-7" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-800 bg-zinc-950/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {TABS.map((tab) => {
          const active = pathname.startsWith(tab.href);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`flex h-16 flex-col items-center justify-center gap-1 text-xs ${
                  active ? "text-emerald-400" : "text-zinc-500"
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d={tab.icon} />
                </svg>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
