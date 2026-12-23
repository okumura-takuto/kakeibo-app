import { redirect } from "next/navigation";

// トップページを開いたら家計簿タブへ移動
export default function Home() {
  redirect("/ledger");
}
