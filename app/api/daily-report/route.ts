import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdminToken } from "../../../lib/admin";
import { buildDailyReport, dailyReportSubject, dailyReportText } from "../../../lib/dailyReport";
import { mailConfigured, sendMail } from "../../../lib/mail";
import { daysBetween, todayJST } from "../../../lib/days";
import { viewsConfigured } from "../../../lib/views";

/* 「前日のまとめ」メール（lib/dailyReport.ts）。
   - POST … まとめを作って運営（CONTACT_TO）へ送る。毎朝6時（JST）に amplify/backend.ts の Lambda が叩く。
            認証は Authorization: Bearer <NOTIFY_API_TOKEN>（掲載通知 API と同じトークン）。
            body（省略可）: { day?: "YYYY-MM-DD", send?: boolean, to?: string }。send: false なら文面だけ返す
   - GET  … 運営ログイン中（/admin のクッキー）のブラウザで文面を確認する。?day=YYYY-MM-DD で日を選べる。送らない */

export const dynamic = "force-dynamic";

function authorized(req: Request): boolean {
  const want = process.env.NOTIFY_API_TOKEN || "";
  const got = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!want || !got) return false;
  const a = Buffer.from(want);
  const b = Buffer.from(got);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** "YYYY-MM-DD" を「何日前か」に直す。無指定なら昨日（1）。不正・未来・400日より前なら null */
function daysAgoOf(day: unknown): number | null {
  if (day == null || day === "") return 1;
  if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const n = daysBetween(day, todayJST());
  return n >= 0 && n <= 400 ? n : null;
}

export async function GET(req: Request) {
  if (!isAdminToken((await cookies()).get(ADMIN_COOKIE)?.value)) {
    return new Response("unauthorized", { status: 401 });
  }
  const daysAgo = daysAgoOf(new URL(req.url).searchParams.get("day"));
  if (daysAgo === null) return new Response("day は YYYY-MM-DD（今日以前）", { status: 400 });
  const r = await buildDailyReport(daysAgo);
  return new Response(`${dailyReportSubject(r)}\n\n${dailyReportText(r)}`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

export async function POST(req: Request) {
  if (!authorized(req)) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!viewsConfigured()) return Response.json({ error: "閲覧数テーブルか AWS キーが未設定" }, { status: 503 });

  let body: { day?: unknown; send?: unknown; to?: unknown } = {};
  const raw = await req.text();
  if (raw.trim()) {
    try {
      body = JSON.parse(raw);
    } catch {
      return Response.json({ error: "bad json" }, { status: 400 });
    }
  }
  const daysAgo = daysAgoOf(body.day);
  if (daysAgo === null) return Response.json({ error: "day は YYYY-MM-DD（今日以前）" }, { status: 400 });
  const send = body.send !== false;
  const to = typeof body.to === "string" && body.to.includes("@") ? body.to : undefined;

  const r = await buildDailyReport(daysAgo);
  const subject = dailyReportSubject(r);
  const text = dailyReportText(r);
  if (!send) return Response.json({ day: r.day, sent: false, subject, text, report: r });
  if (!mailConfigured()) return Response.json({ error: "メール送信が未設定", day: r.day, subject, text }, { status: 503 });

  try {
    await sendMail(subject, text, to);
  } catch (err) {
    console.error("[daily-report] 送信に失敗", r.day, err);
    return Response.json({ error: "送信に失敗", day: r.day, detail: String(err).slice(0, 300) }, { status: 502 });
  }
  console.info("[daily-report] 送信", r.day, subject);
  return Response.json({ day: r.day, sent: true, subject });
}
