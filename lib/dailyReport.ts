import { loadViews, jstDay, ARTICLE_PREFIX, ARTICLE_VENDOR, viewsConfigured } from "./views";
import { loadSources, sourceLabel, sourcesConfigured } from "./sources";
import { getArticle, articleLabel } from "./articles";
import { getCountableCase } from "./cases";
import { dayLabel, dayWeekday, WEEKDAYS_JA } from "./days";
import { SITE } from "./vendorAuth";

/* 毎朝の「前日のまとめ」メール。前日（JST）の閲覧数・送客・UTM 流入を1通にまとめて運営（CONTACT_TO）へ送る。
   送るのは app/api/daily-report/route.ts。毎朝6時に叩くのは amplify/backend.ts の EventBridge＋Lambda。
   数えているのはページの閲覧回数（lib/views.ts）であって人数（ユニーク訪問者）ではない。人数は GA4 側にある。 */

const TOP = 5;      // よく見られた事例・記事の件数
const TREND = 7;    // 日別推移の日数

export type DailyReport = {
  day: string;                          // 対象日 "YYYY-MM-DD"
  caseViews: number;  prevCaseViews: number;      // 事例ページの閲覧（前日比のため、その前の日も）
  articleViews: number; prevArticleViews: number; // 記事ページの閲覧
  clicks: number;     prevClicks: number;         // 送客（出典リンクのクリック）
  visits: number;     signups: number;            // UTM つきの来訪と、そこからのメルマガ登録
  bySource: { label: string; visits: number }[];  // 媒体別の来訪（多い順）
  topCases: { id: string; title: string; vendor: string; views: number; clicks: number }[];
  topArticles: { slug: string; label: string; title: string; views: number }[];
  trend: { day: string; caseViews: number; articleViews: number; clicks: number }[]; // 古い順、対象日まで
};

/** daysAgo 日前（既定は昨日）のまとめを集める。期間は推移の分も含めて daysAgo + TREND 日ぶん読む */
export async function buildDailyReport(daysAgo = 1): Promise<DailyReport> {
  const day = jstDay(daysAgo);
  const prevDay = jstDay(daysAgo + 1);
  const span = daysAgo + TREND;  // 今日を含め、対象日から TREND 日前までを覆う
  const [views, sources] = await Promise.all([
    viewsConfigured() ? loadViews(span) : Promise.resolve([]),
    sourcesConfigured() ? loadSources(span) : Promise.resolve([]),
  ]);

  const daily = new Map<string, { caseViews: number; articleViews: number; clicks: number }>();
  const tally = (d: string) => {
    let t = daily.get(d);
    if (!t) daily.set(d, (t = { caseViews: 0, articleViews: 0, clicks: 0 }));
    return t;
  };
  const byCase = new Map<string, { views: number; clicks: number }>();
  const byArticle = new Map<string, number>();
  for (const r of views) {
    const t = tally(r.day);
    if (r.vendor === ARTICLE_VENDOR) {
      t.articleViews += r.views;
      if (r.day === day) {
        const slug = r.caseId.slice(ARTICLE_PREFIX.length);
        byArticle.set(slug, (byArticle.get(slug) ?? 0) + r.views);
      }
    } else {
      t.caseViews += r.views;
      t.clicks += r.clicks;
      if (r.day === day) {
        const c = byCase.get(r.caseId) ?? { views: 0, clicks: 0 };
        c.views += r.views;
        c.clicks += r.clicks;
        byCase.set(r.caseId, c);
      }
    }
  }

  let visits = 0;
  let signups = 0;
  const bySrc = new Map<string, number>();
  for (const s of sources) {
    if (s.day !== day) continue;
    visits += s.visits;
    signups += s.signups;
    const label = sourceLabel(s.source, s.medium) || "（不明）";
    bySrc.set(label, (bySrc.get(label) ?? 0) + s.visits);
  }

  const topCases = [...byCase]
    .sort((a, b) => b[1].views - a[1].views || b[1].clicks - a[1].clicks)
    .slice(0, TOP)
    .map(([id, v]) => {
      const c = getCountableCase(id);
      return { id, title: c?.title ?? id, vendor: c?.vendor ?? "", ...v };
    });
  const topArticles = [...byArticle]
    .sort((a, b) => b[1] - a[1])
    .slice(0, TOP)
    .map(([slug, v]) => {
      const a = getArticle(slug);
      return { slug, label: a ? articleLabel(a) : "", title: a ? a.title.join("") : slug, views: v };
    });

  const today = tally(day);
  const prev = tally(prevDay);
  return {
    day,
    caseViews: today.caseViews, prevCaseViews: prev.caseViews,
    articleViews: today.articleViews, prevArticleViews: prev.articleViews,
    clicks: today.clicks, prevClicks: prev.clicks,
    visits, signups,
    bySource: [...bySrc].map(([label, n]) => ({ label, visits: n })).sort((a, b) => b.visits - a.visits),
    topCases,
    topArticles,
    trend: Array.from({ length: TREND }, (_, i) => {
      const d = jstDay(daysAgo + TREND - 1 - i);
      return { day: d, ...tally(d) };
    }),
  };
}

/* ── 文面 ── */

/** "2026-11-29" → "11月29日（土）" */
function dayWithWeekday(day: string): string {
  return `${dayLabel(day)}（${WEEKDAYS_JA[dayWeekday(day)]}）`;
}

/** "11/29（土）" のような短い表記（推移の行頭用） */
function shortDay(day: string): string {
  return `${parseInt(day.slice(5, 7), 10)}/${parseInt(day.slice(8, 10), 10)}（${WEEKDAYS_JA[dayWeekday(day)]}）`;
}

const num = (n: number) => n.toLocaleString("ja-JP");

/** 前日比。"123（前日 110、+13）" */
function withPrev(n: number, prev: number): string {
  const diff = n - prev;
  const sign = diff > 0 ? `+${num(diff)}` : diff < 0 ? `-${num(-diff)}` : "±0";
  return `${num(n)}（前日 ${num(prev)}、${sign}）`;
}

/** 長い見出しは切る（スマホで1行に収めるため） */
function clip(s: string, max = 38): string {
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}

export function dailyReportSubject(r: DailyReport): string {
  return `【事例マニア】${dayWithWeekday(r.day)}のまとめ：事例閲覧 ${num(r.caseViews)}・記事 ${num(r.articleViews)}・送客 ${num(r.clicks)}`;
}

export function dailyReportText(r: DailyReport): string {
  const lines: string[] = [
    `事例マニア ${dayLabel(r.day, true)}（${WEEKDAYS_JA[dayWeekday(r.day)]}）のまとめ`,
    "",
    "■ 閲覧（回数）",
    `事例ページ　　${withPrev(r.caseViews, r.prevCaseViews)}`,
    `記事ページ　　${withPrev(r.articleViews, r.prevArticleViews)}`,
    `送客（出典クリック）${withPrev(r.clicks, r.prevClicks)}`,
    "",
    "■ SNS・メルマガからの来訪（UTM つき）",
    `合計 ${num(r.visits)}　メルマガ登録 ${num(r.signups)}`,
  ];
  if (r.bySource.length) lines.push("　" + r.bySource.map((s) => `${s.label} ${num(s.visits)}`).join(" / "));

  lines.push("", "■ よく見られた事例（閲覧 / 送客）");
  if (r.topCases.length === 0) lines.push("　記録なし");
  for (const [i, c] of r.topCases.entries()) {
    lines.push(`${i + 1}. ${clip(c.title)}${c.vendor ? `（${c.vendor}）` : ""}　${num(c.views)} / ${num(c.clicks)}`);
  }

  lines.push("", "■ よく見られた記事");
  if (r.topArticles.length === 0) lines.push("　記録なし");
  for (const [i, a] of r.topArticles.entries()) {
    lines.push(`${i + 1}. ${a.label ? a.label + " " : ""}${clip(a.title)}　${num(a.views)}`);
  }

  lines.push("", `■ 直近${r.trend.length}日の推移（事例閲覧 / 記事閲覧 / 送客）`);
  for (const t of r.trend) lines.push(`${shortDay(t.day)}　${num(t.caseViews)} / ${num(t.articleViews)} / ${num(t.clicks)}`);

  lines.push(
    "",
    "数字はページの閲覧回数で、人数（ユニーク訪問者）ではありません。運営自身の閲覧は数えていません。",
    `詳しくは ${SITE}/admin/views ・ ${SITE}/admin/sources`,
  );
  return lines.join("\n");
}
