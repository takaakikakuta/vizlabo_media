"use server";

import { validateEmail, type SubscribeState } from "../../lib/newsletter";
import { notifySubscribe } from "../../lib/notify";
import { headers } from "next/headers";
import { guardForm } from "../../lib/ratelimit";

const MIN_TYPING_MS = 1000;

export async function subscribe(_prev: SubscribeState, fd: FormData): Promise<SubscribeState> {
  // ハニーポット: ボットが埋めたら黙って成功扱いで捨てる
  if (String(fd.get("website") ?? "").trim()) return { status: "ok" };

  const email = String(fd.get("email") ?? "").trim();
  const source = String(fd.get("source") ?? "unknown").slice(0, 40);

  const err = validateEmail(email);
  if (err) return { status: "error", error: err, email };

  /* ボット対策。t は SubscribeForm が JavaScript で入れる「画面が動き出してから入力し終えるまでのミリ秒」。
     HTML を読んで直接 POST するボットは空のまま、ブラウザを自動操作するボットは一瞬で送ってくる。
     人が早押ししただけの場合に備え、黙って捨てずにやり直せる文言を返す。 */
  const typedAfter = Number(fd.get("t") ?? "");
  if (!Number.isFinite(typedAfter) || typedAfter < MIN_TYPING_MS) {
    console.warn("[newsletter] ボット判定で不受理", JSON.stringify({ email, source, t: fd.get("t") }));
    return { status: "error", email, error: "送信を確認できませんでした。お手数ですが、もう一度「購読する」を押してください。" };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const blocked = guardForm("newsletter", ip, email);
  if (blocked) return { status: "error", error: blocked, email };

  try {
    await notifySubscribe(email, source);
  } catch (e) {
    console.error("[newsletter] 受付に失敗", e);
    return { status: "error", email, error: "登録に失敗しました。時間をおいて再度お試しください。" };
  }
  return { status: "ok" };
}
