#!/usr/bin/env node
/* 提供元（ベンダー）への掲載連絡の記録。記事に出した提供元のうち、連絡済みで削除依頼がなかった先を残す。
 *
 *   node scripts/vendors/contacts.mjs                       → 公開中の記事（hidden・draft 以外）から提供元と記事を拾い、data/vendor_contacts.json に足す。
 *                                                              新しい提供元は「未連絡」、既存の提供元の新しい記事は notified: false で入る。手で書いた値は上書きしない。
 *                                                              あわせて content/articles/VENDORS.md（状態別の一覧）を書き出す
 *   node scripts/vendors/contacts.mjs --notified <記事slug|no> [YYYY-MM-DD]  → その記事の提供元すべてを連絡済みにする（日付省略時は今日）
 *       --skip a,b      その記事で送らなかった提供元（以前の記事で連絡済みのため省略など）。連絡済み扱いにするが連絡日は付けない
 *       --hold a,b [--memo 理由]  その記事で送れなかった提供元（サイト・フォーム停止など）。未連絡のまま残し、memo に理由を書く。
 *                         保留は記録に残り、あとで --notified を流し直しても保留のまま
 *       --only a,b      その記事のうち、この提供元だけを連絡済みにする（保留していた先を後から送ったとき）
 *   記念日ポスト（content/days。scripts/vendors/days.mjs の DAYS_FROM 以降）も記事と同じく記録する。指定は「記念日11/20」「11/20」「2026-11-20」
 *   node scripts/vendors/contacts.mjs --pending <記事slug|no>                → その記事の提供元を未連絡に戻す
 *   node scripts/vendors/contacts.mjs --list                                 → 未連絡の提供元と記事を表示する
 *   node scripts/vendors/contacts.mjs --init-assume-notified                 → 初回だけ。今ある記事をすべて連絡済み（日付は記事の公開日・推定）にして作る
 *
 * 状態（status）: pending＝未連絡 / no-objection＝連絡済みで削除依頼なし / removed＝削除依頼あり（data/blocked_vendors.json から自動）
 *               / intro＝紹介元で提供元ではない（data/intro_sources.json から自動。掲載連絡はしない）
 * 削除依頼を受けたら blocked_vendors.json に足す（この記録は自動で removed になる）。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadDayPosts, resolveDayKey, dayLabel } from "./days.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const FILE = "data/vendor_contacts.json";
const MD = "content/articles/VENDORS.md";
const today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

const args = process.argv.slice(2);
const flag = (k) => { const i = args.indexOf(k); return i >= 0 ? (args[i + 1] ?? true) : undefined; };
const flagArg2 = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 2] : undefined; };
const list = (k) => (typeof flag(k) === "string" ? flag(k).split(",").map((s) => s.trim()).filter(Boolean) : []);

const blocked = read("data/blocked_vendors.json").vendors;
const intro = new Map(read("data/intro_sources.json").sources.map((s) => [s.domain, s]));
const blockedMap = new Map(blocked.map((v) => [v.domain, v]));
/* リンクのみベンダー（data/link_only_vendors.json）の事例は、cases.json に linkOnly が無くてもリンクのみとして扱う（lib/cases.ts と同じ） */
const linkOnlyVendorSet = new Set(read("data/link_only_vendors.json").vendors.map((v) => v.domain));
const cases = read("data/cases.json").map((c) => (!c.linkOnly && linkOnlyVendorSet.has(c.vendor) ? { ...c, linkOnly: true } : c));
const byId = new Map(cases.map((c) => [c.id, c]));
/* 会社名：vendor_contacts.json の company（手で書いたもの）を優先し、無ければ data/vendors.json の name（各社トップページから取得）。
   どちらも無い提供元は一覧で「未登録」と出す。掲載通知の文面には使わない（一覧と notify の見出しだけ） */
const vendorNames = new Map(Object.entries(read("data/vendors.json")).map(([d, e]) => [d, typeof e === "object" ? e?.name : undefined]));
const companyOf = (v) => v.company?.trim() || vendorNames.get(v.domain) || "";

/* 記事→事例ID（lib/articles.ts の articleCaseIds と同じ範囲） */
function caseIds(a) {
  switch (a.format) {
    case "sen": case "yougo": return (a.items ?? []).map((x) => x.caseId);
    case "wakaremichi": return [a.caseA?.id, a.caseB?.id, a.verification?.caseId];
    case "genba": return [a.axisId, ...(a.paths ?? []).flatMap((p) => p.caseIds ?? [])];
    case "dounyumae": return [...(a.types ?? []).flatMap((t) => (t.quotes ?? []).map((q) => q.caseId)), ...(a.exits ?? []).flatMap((x) => x.caseIds ?? [])];
    case "chizu": return (a.routes ?? []).flatMap((r) => r.caseIds ?? []);
    case "ekkyou": return [a.caseA?.id, a.caseB?.id];
    case "butaiura": return [...(a.walls ?? []).flatMap((w) => w.caseIds ?? []), ...(a.approaches ?? []).flatMap((x) => x.caseIds ?? [])];
    case "day": return (a.items ?? []).map((x) => x.caseId);  // 記念日ポスト（scripts/vendors/days.mjs）
    default: return [];
  }
}
const seriesTag = (a) => a.format === "day" ? dayLabel(a.date) : (a.format === "yougo" ? "用語" : "") + "#" + String(a.no).padStart(3, "0");

const articles = fs.readdirSync(path.join(ROOT, "content/articles")).filter((f) => f.endsWith(".json"))
  .map((f) => ({ f, a: read("content/articles/" + f) }))
  .filter(({ a }) => !a.hidden && !a.draft)
  .concat(loadDayPosts(ROOT).map((a) => ({ f: `days/${a.date}.json`, a })))  // 記念日ポスト（DAYS_FROM 以降）も記事と同じように記録する
  .sort((x, y) => x.a.publishedAt.localeCompare(y.a.publishedAt) || String(x.a.no).localeCompare(String(y.a.no), undefined, { numeric: true }));

const data = fs.existsSync(path.join(ROOT, FILE)) ? read(FILE) : { note: "", vendors: [] };
data.note = "提供元への掲載連絡の記録。scripts/vendors/contacts.mjs が公開中の記事から提供元と記事を足す（手で書いた status・notifiedAt・company・memo は上書きしない）。status: pending＝未連絡 / no-objection＝連絡済みで削除依頼なし / removed＝削除依頼あり（blocked_vendors.json から自動）。notifiedAtEstimated が true の日付は記事の公開日からの推定なので、分かれば直す。";
const vmap = new Map(data.vendors.map((v) => [v.domain, v]));
const init = args.includes("--init-assume-notified");
const assumeNotified = (a) => init && a.publishedAt <= today;  // 予約公開（公開日が未来）の記事は初回でも未連絡のまま

/* 1. 公開中の記事から提供元と記事を足す */
for (const { a } of articles) {
  const perVendor = new Map();
  for (const id of new Set(caseIds(a).filter(Boolean))) {
    const c = byId.get(id);
    if (!c || c.hidden) continue;
    if (!perVendor.has(c.vendor)) perVendor.set(c.vendor, { products: new Set(), customers: [] });
    const e = perVendor.get(c.vendor);
    if (c.product) e.products.add(c.product.split(/[（(]/)[0].trim());
    e.customers.push(c.linkOnly ? "（リンクのみ）" : c.customer?.name || "（非公開）");
  }
  for (const [domain, e] of perVendor) {
    let v = vmap.get(domain);
    if (!v) {
      v = { domain, company: "", status: assumeNotified(a) ? "no-objection" : "pending", notifiedAt: assumeNotified(a) ? a.publishedAt : "", notifiedAtEstimated: assumeNotified(a), products: [], articles: [], memo: "" };
      vmap.set(domain, v);
      data.vendors.push(v);
    }
    for (const p of e.products) if (!v.products.includes(p)) v.products.push(p);
    let art = v.articles.find((x) => x.slug === a.slug);
    if (!art) {
      art = { slug: a.slug, label: seriesTag(a), title: a.title.join(""), publishedAt: a.publishedAt, customers: [], products: [], notified: assumeNotified(a) };
      v.articles.push(art);
    }
    art.label = seriesTag(a); art.title = a.title.join(""); art.publishedAt = a.publishedAt;
    for (const c of e.customers) if (!art.customers.includes(c)) art.customers.push(c);
    art.products ??= [];
    for (const p of e.products) if (!art.products.includes(p)) art.products.push(p);
  }
}

/* 2. 連絡済み／未連絡の切り替え */
/** その記事でこの提供元の事例がすべてリンクのみ（取り下げ依頼を受けた事例）か。今の cases.json で判定する */
const linkOnlyOnly = (a, domain) => {
  const cs = [...new Set(caseIds(a).filter(Boolean))].map((id) => byId.get(id)).filter((c) => c && !c.hidden && c.vendor === domain);
  return cs.length > 0 && cs.every((c) => c.linkOnly);
};
const findArticle = (key) => articles.find(({ a }) => a.slug === key || (a.format !== "day" && String(a.no) === String(key)))?.a
  ?? resolveDayKey(key, articles.filter(({ a }) => a.format === "day").map(({ a }) => a), today);  // 記念日ポストは「記念日11/20」「11/20」「2026-11-20」
if (flag("--notified")) {
  const a = findArticle(flag("--notified"));
  if (!a) { console.error("記事が見つからない:", flag("--notified")); process.exit(1); }
  const date = flagArg2("--notified") && /^\d{4}-\d{2}-\d{2}$/.test(flagArg2("--notified")) ? flagArg2("--notified") : today;
  const skip = new Set(list("--skip")), hold = new Set(list("--hold")), only = new Set(list("--only"));
  const memo = typeof flag("--memo") === "string" ? flag("--memo") : "";
  for (const d of [...skip, ...hold, ...only]) if (!data.vendors.some((v) => v.domain === d && v.articles.some((x) => x.slug === a.slug))) { console.error(`この記事の提供元にない: ${d}`); process.exit(1); }
  for (const v of data.vendors) {
    const art = v.articles.find((x) => x.slug === a.slug);
    if (!art) continue;
    if (only.size && !only.has(v.domain)) continue;
    if (hold.has(v.domain)) {
      art.notified = false; delete art.notifiedAt; delete art.skipped; art.held = true;
      if (memo) v.memo = `${date} ${seriesTag(a)}: ${memo}${v.memo ? ` ／ ${v.memo}` : ""}`;
      continue;
    }
    if (skip.has(v.domain)) {
      art.notified = true; delete art.notifiedAt; art.skipped = "以前の記事で連絡済みの提供元のため、この記事の通知は省略";
      continue;
    }
    if (intro.has(v.domain)) continue;  // 紹介元には送らないので連絡済みにしない
    if (art.held && !only.has(v.domain)) continue;
    if (linkOnlyOnly(a, v.domain)) {  // リンクのみの事例（取り下げ依頼を受けた事例）だけの先には通知しないので、送ったことにしない
      if (!art.notified) { art.notified = true; delete art.notifiedAt; art.skipped = "リンクのみの事例（取り下げ依頼を受けた事例）なので通知しない"; }
      continue;
    }  // 保留中の先は --only で名指ししたときだけ連絡済みにする
    if (art.notified) continue;  // 連絡済み・省略済みの先はそのまま（記事の残りを後から送ったときに日付や省略を書き換えない）
    art.notified = true; art.notifiedAt = date; delete art.skipped; delete art.held;
    if (v.status === "pending") { v.status = "no-objection"; v.notifiedAt = date; v.notifiedAtEstimated = false; }
    if (!v.notifiedAt) { v.notifiedAt = date; v.notifiedAtEstimated = false; }
  }
  console.log(`${seriesTag(a)} の提供元を連絡済み（${date}）にした`);
}
if (flag("--pending")) {
  const a = findArticle(flag("--pending"));
  if (!a) { console.error("記事が見つからない:", flag("--pending")); process.exit(1); }
  for (const v of data.vendors) {
    const art = v.articles.find((x) => x.slug === a.slug);
    if (!art) continue;
    art.notified = false; delete art.notifiedAt;
    if (!v.articles.some((x) => x.notified)) { v.status = "pending"; v.notifiedAt = ""; v.notifiedAtEstimated = false; }
  }
  console.log(`${seriesTag(a)} の提供元を未連絡に戻した`);
}

/* 2b. もう公開していない記事（統合・削除した記事）の未連絡分は消す。送る先がないので「未連絡」に残さない。
       連絡済み・省略済みの分は連絡の履歴なので残す。記事が残らず未連絡のままの提供元も消す（メモがあれば残す） */
{
  const live = new Set(articles.map(({ a }) => a.slug));
  for (const v of data.vendors) v.articles = v.articles.filter((x) => live.has(x.slug) || x.notified);
  data.vendors = data.vendors.filter((v) => v.articles.length || v.status !== "pending" || v.memo || blockedMap.has(v.domain) || intro.has(v.domain));
  vmap.clear(); for (const v of data.vendors) vmap.set(v.domain, v);
}

/* 3a. 紹介元（intro_sources.json）は提供元ではないので掲載連絡の対象から外す */
for (const v of data.vendors) {
  const s = intro.get(v.domain);
  if (s) { v.status = "intro"; if (!v.company) v.company = s.name; v.introReason = s.reason; }
}

/* 3. 削除依頼（blocked_vendors.json）は自動で removed */
for (const v of data.vendors) {
  const b = blockedMap.get(v.domain);
  if (b) { v.status = "removed"; v.removedAt = b.blockedAt; v.removedReason = b.reason; }
}
for (const b of blocked) {
  if (!vmap.has(b.domain)) {
    const v = { domain: b.domain, company: b.name, status: "removed", notifiedAt: "", notifiedAtEstimated: false, products: [], articles: [], memo: "", removedAt: b.blockedAt, removedReason: b.reason };
    vmap.set(b.domain, v); data.vendors.push(v);
  } else if (!vmap.get(b.domain).company) vmap.get(b.domain).company = b.name;
}

data.vendors.sort((x, y) => x.domain.localeCompare(y.domain));
for (const v of data.vendors) v.articles.sort((x, y) => x.publishedAt.localeCompare(y.publishedAt));
fs.writeFileSync(path.join(ROOT, FILE), JSON.stringify(data, null, 2) + "\n");

/* 4. 一覧（md） */
const by = (s) => data.vendors.filter((v) => v.status === s);
const pendingArticles = (v) => v.articles.filter((x) => !x.notified);
const prods = (arts) => [...new Set(arts.flatMap((x) => x.products ?? []))].join("・") || "—";
const nameCell = (v) => `${v.domain} | ${companyOf(v) || "**未登録**"}`;
const row = (v, arts) => `| ${nameCell(v)} | ${prods(arts)} | ${arts.map((x) => `${x.label}（${x.customers.join("、")}）`).join("<br>") || "—"} |`;
const md = [
  `# 提供元への掲載連絡の記録（${today} 時点）`, "",
  "`node scripts/vendors/contacts.mjs` で公開中の記事から提供元を足し、この一覧を書き直す。連絡したら `node scripts/vendors/contacts.mjs --notified <記事slug|no> [日付]`。削除依頼は `data/blocked_vendors.json` に足せば自動で「削除依頼あり」に移る。",
  "元データは `data/vendor_contacts.json`（会社名・メモ・正確な連絡日はそこに手で書く）。", "",
  `- 連絡済み・削除依頼なし: ${by("no-objection").length} 社（うち連絡日が推定のもの ${by("no-objection").filter((v) => v.notifiedAtEstimated).length} 社）`,
  `- 未連絡: ${by("pending").length} 社（記事単位で未連絡のものは下の表）`,
  `- 削除依頼あり: ${by("removed").length} 社`,
  `- 紹介元（提供元ではないので掲載連絡はしない）: ${by("intro").length} 社`,
  `- 会社名: あり ${data.vendors.filter(companyOf).length} 社 ／ 未登録 ${data.vendors.filter((v) => !companyOf(v)).length} 社（会社名は vendor_contacts.json の company、無ければ data/vendors.json の name）`, "",
  "## 未連絡（これから掲載連絡する）", "",
  "| 提供元 | 会社名 | サービス | 記事（導入企業） |", "|---|---|---|---|",
  ...data.vendors.filter((v) => !["removed", "intro"].includes(v.status) && pendingArticles(v).length).map((v) => row(v, pendingArticles(v))),
  "", "## 連絡済み・削除依頼なし", "",
  "| 提供元 | 会社名 | 連絡日 | サービス | 記事（導入企業） |", "|---|---|---|---|---|",
  ...by("no-objection").map((v) => `| ${nameCell(v)} | ${v.notifiedAt}${v.notifiedAtEstimated ? "（推定）" : ""} | ${prods(v.articles.filter((x) => x.notified))} | ${v.articles.filter((x) => x.notified).map((x) => `${x.label}（${x.customers.join("、")}）`).join("<br>") || "—"} |`),
  "", "## 削除依頼あり（掲載しない）", "",
  "| 提供元 | 会社名 | 依頼日 | 理由 |", "|---|---|---|---|",
  ...by("removed").map((v) => `| ${nameCell(v)} | ${v.removedAt ?? ""} | ${v.removedReason ?? ""} |`),
  "", "## 紹介元（提供元ではない。事例は残し、提供元としては出さない）", "",
  "| 掲載元 | 会社名 | 記事 | 理由 |", "|---|---|---|---|",
  ...by("intro").map((v) => `| ${nameCell(v)} | ${v.articles.map((x) => x.label).join(" ") || "—"} | ${v.introReason ?? ""} |`),
  "",
];
fs.writeFileSync(path.join(ROOT, MD), md.join("\n"));

if (args.includes("--list")) {
  for (const v of data.vendors) {
    const p = pendingArticles(v);
    if (!["removed", "intro"].includes(v.status) && p.length) console.log(`${v.domain}: ${p.map((x) => x.label).join(" ")}`);
  }
}
console.log(`${FILE} と ${MD} を書き出した（提供元 ${data.vendors.length}：連絡済み ${by("no-objection").length}、未連絡 ${by("pending").length}、削除依頼 ${by("removed").length}、紹介元 ${by("intro").length}）`);
