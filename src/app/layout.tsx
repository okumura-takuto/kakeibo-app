import type { Metadata, Viewport } from "next";
import { BottomNav } from "@/components/ui/BottomNav";
import { ClientOnly } from "@/components/ui/ClientOnly";
import "./globals.css";

export const metadata: Metadata = {
  title: "家計簿",
  description: "家計簿 × 未来予測 × 資産形成シミュレーション",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // iPhoneの画面端まで使う
  themeColor: "#09090b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="dark h-full antialiased">
      <body className="min-h-full bg-zinc-950 text-zinc-100">
        <main className="mx-auto max-w-md px-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(6rem+env(safe-area-inset-bottom))]">
          <ClientOnly fallback={<p className="py-24 text-center text-sm text-zinc-600">読み込み中…</p>}>{children}</ClientOnly>
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
