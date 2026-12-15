#!/usr/bin/env node
/* 記事の提供元（ベンダー）に送る「掲載通知文」を、提供元ごとに1通ずつ作る。
 *
 *   node scripts/vendors/notify.mjs <記事slug|no|用語no|記念日の日付>   例: notify.mjs 8 / notify.mjs 用語1 / notify.mjs b4f52a79-… / notify.mjs 11/20
 *     記念日ポスト（content/days）は日付で指定する（「記念日11/20」「11/20」「2026-11-20」）。公開前に送る事前連絡の文面になる
 *     --short          各社600字以内の短縮版も出す（追加掲載の案内と「SNSで使って大歓迎」の一文を削る）
 *     --no-url         記事URLの行を「記事URLはご返信いただければお送りします。」に替える（フォームがURLを弾く場合用）
 *     --tieup          追加掲載の段落の末尾にタイアップ制作の一文を足す
 *     --exclude a,b    ドメインで除外（例: --exclude sato.co.jp）
 *     --all            連絡済み（この記事で notified: true）の提供元も出す（既定では未連絡だけ）
 *     --offline        サイトの API を呼ばない（招待の段落を入れず、会員へのメールも送らない）
 *
 * ベンダー会員（vizlabo.com/vendor）との連携。サイトの API（app/api/vendor-notify）を呼び、提供元ごとに
 *   - 会員が未登録 → 招待（60日有効。使い回せる有効な招待があればそれ）を文面に差し込む
 *   - 会員が登録済み → 文面は作らず、記事が公開済みなら会員全員にサイトから掲載通知メールを送る（記事ごとに1回だけ）
 * API の場所とトークンは環境変数 NOTIFY_API_BASE（既定 https://vizlabo.com）と NOTIFY_API_TOKEN。
 * Claude のクラウド環境ではトークンをプロキシが差し込むので、NODE_USE_ENV_PROXY=1 を付けて実行する。
 * API を呼べなかったときは招待なしの文面を出し、「要確認」に理由を出す。
 *
 * 文面はテンプレート固定。差し込むのは記事タイトル・記事URL・提供元の事例（導入企業名）だけで、数字や事例は記事データから足さない。
 * 提供元の会社名は data/vendor_contacts.json の company、無ければ data/vendors.json の name を使う（見出しと「会社名」の行だけ。文面には入れない。
 * どちらも無ければドメインで見出しを作り、末尾の「要確認」に出す）。
 * 連絡済みの提供元には、これまでの記事ごとの連絡日と前回からの日数を出す（60日以上空いていたら再送の目安として印を付ける）。
 * 出力は標準出力と content/articles/notify/<記事ラベル>.md（git には入れない）。
 * 送ったら node scripts/vendors/contacts.mjs --notified <記事slug|no> [日付] で連絡済みにする。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadDayPosts, resolveDayKey, dayLabel } from "./days.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const SITE = "https://vizlabo.com";

const args = process.argv.slice(2);
const key = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--exclude");
if (!key) { console.error("使い方: node scripts/vendors/notify.mjs <記事slug|no|用語no> [--short] [--no-url] [--tieup] [--exclude a,b] [--all]"); process.exit(1); }
const opt = { short: args.includes("--short"), noUrl: args.includes("--no-url"), tieup: args.includes("--tieup"), all: args.includes("--all"), offline: args.includes("--offline") };
const exclude = new Set((args[args.indexOf("--exclude") + 1] ?? "").split(",").map((s) => s.trim()).filter((s) => args.includes("--exclude") && s));

/* 記事を探す：slug / 事例セレクションの no / 「用語」+no */
const articles = fs.readdirSync(path.join(ROOT, "content/articles")).filter((f) => f.endsWith(".json")).map((f) => read("content/articles/" + f)).filter((a) => !a.hidden);
const m = key.match(/^(用語|yougo)#?(\d+)$/i);
let a = articles.find((x) => x.slug === key)
  ?? (m ? articles.find((x) => x.format === "yougo" && String(x.no) === m[2]) : articles.find((x) => x.format !== "yougo" && String(x.no) === key));
const todayKey = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
const dayPost = a ? undefined : resolveDayKey(key, loadDayPosts(ROOT), todayKey);
if (!a && !dayPost) { console.error("記事・記念日ポストが見つからない:", key); process.exit(1); }
if (dayPost) a = dayPost;
const isDay = a.format === "day";
if (a.draft) console.error("※ この記事は draft です（公開前）。");

function caseIds(a) {
  switch (a.format) {
    case "sen": case "yougo": return (a.items ?? []).map((x) => x.caseId);
    case "wakaremichi": return [a.caseA?.id, a.caseB?.id, a.verification?.caseId];
    case "genba": return [a.axisId, ...(a.paths ?? []).flatMap((p) => p.caseIds ?? [])];
    case "dounyumae": return [...(a.types ?? []).flatMap((t) => (t.quotes ?? []).map((q) => q.caseId)), ...(a.exits ?? []).flatMap((x) => x.caseIds ?? [])];
    case "chizu": return (a.routes ?? []).flatMap((r) => r.caseIds ?? []);
    case "ekkyou": return [a.caseA?.id, a.caseB?.id];
    case "butaiura": return [...(a.walls ?? []).flatMap((w) => w.caseIds ?? []), ...(a.approaches ?? []).flatMap((x) => x.caseIds ?? [])];
    case "day": return (a.items ?? []).map((x) => x.caseId);
    default: return [];
  }
}
const label = isDay ? dayLabel(a.date) : (a.format === "yougo" ? "用語" : "") + "#" + String(a.no).padStart(3, "0");
const title = isDay ? a.name : a.title.join("");
const url = isDay ? `${SITE}/days/${a.date}` : `${SITE}${a.format === "yougo" ? "/terms/" : "/articles/"}${a.slug}`;
/* 提供元ごとの記事URL。事例セレクションは ?v=<提供元ドメイン> を付けると、題字の下にその提供元の事例を集めたピックアップ枠が出る
   （components/articles/VendorPick.tsx）。枠があるのは事例セレクションだけなので、技術用語・記念日ポストは記事URLのまま */
const vendorUrl = (domain) => a.format === "sen" ? `${url}?v=${encodeURIComponent(domain)}` : url;
const dayJa = isDay ? `${Number(a.date.slice(5, 7))}月${Number(a.date.slice(8, 10))}日` : "";

const vendorNames = new Map(Object.entries(read("data/vendors.json")).map(([d, e]) => [d, typeof e === "object" ? e?.name : undefined]));  // 社名（見出し用）
const blocked = new Set(read("data/blocked_vendors.json").vendors.map((v) => v.domain));
const intro = new Map(read("data/intro_sources.json").sources.map((s) => [s.domain, s.name]));  // 紹介元（提供元ではない）には送らない
/* リンクのみベンダー（data/link_only_vendors.json）の事例は、cases.json に linkOnly が無くてもリンクのみとして扱う（lib/cases.ts と同じ） */
const linkOnlyVendors = new Map(read("data/link_only_vendors.json").vendors.map((v) => [v.domain, v]));
const cases = new Map(read("data/cases.json").map((c) => [c.id, !c.linkOnly && linkOnlyVendors.has(c.vendor) ? { ...c, linkOnly: true, linkOnlyVendor: true } : c]));
const contacts = fs.existsSync(path.join(ROOT, "data/vendor_contacts.json")) ? read("data/vendor_contacts.json").vendors : [];
const contact = (domain) => contacts.find((v) => v.domain === domain);
const RESEND_DAYS = 60;  // 前回の連絡からこれだけ空いたら再送の目安
const todayJst = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
const daysBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86400000);
/* これまでの連絡履歴（この記事以外）。省略した記事は連絡に数えない。連絡日が記録にない記事は公開日で推定する */
function history(v, slug) {
  const arts = (v?.articles ?? []).filter((x) => x.slug !== slug && x.notified);
  const sent = arts.filter((x) => !x.skipped).map((x) => ({ label: x.label, date: x.notifiedAt || x.publishedAt, est: !x.notifiedAt }));
  const skipped = arts.filter((x) => x.skipped).map((x) => x.label);
  const last = sent.reduce((m, x) => (!m || x.date > m.date ? x : m), null);
  return { sent, skipped, last };
}

/* 法人格を外す（記事の表記に合わせ、敬称は「様」） */
const strip = (name) => name.replace(/(株式会社|有限会社|合同会社|合資会社|一般社団法人|一般財団法人|公益社団法人|公益財団法人|社会福祉法人|社会医療法人|医療法人社団|医療法人財団|医療法人|学校法人|特定非営利活動法人|NPO法人|農事組合法人|独立行政法人|国立大学法人)/g, "").replace(/^[\s・]+|[\s・]+$/g, "").trim() || name;

/* 提供元ごとに事例をまとめる */
const groups = new Map();
const unknown = [];
for (const id of new Set(caseIds(a).filter(Boolean))) {
  const c = cases.get(id);
  if (!c) { unknown.push(`${id}（事例データが見つからない）`); continue; }
  if (c.hidden || blocked.has(c.vendor)) continue;  // 削除依頼を受けた先には送らない
  if (c.linkOnly) {
    unknown.push(c.linkOnlyVendor
      ? `${c.vendor}（${linkOnlyVendors.get(c.vendor).name}）：リンクのみの提供元（${linkOnlyVendors.get(c.vendor).since} から・data/link_only_vendors.json）。${strip(c.customer?.name || "") || id} の事例はリンクのみで載せているので連絡は不要（文面を作っていない）`
      : `${c.vendor}：${id} はリンクのみ（取り下げ依頼を受けた事例）なので文面に含めていない`);
    continue;
  }
  if (!c.vendor) { unknown.push(`${id}（提供元不明）`); continue; }
  const g = groups.get(c.vendor) ?? { domain: c.vendor, customers: [], anonymous: 0 };
  if (c.customer?.name && !/非公開/.test(c.customer.name)) {  // 「社名非公開」などは名前として出さない
    const n = strip(c.customer.name);
    if (!g.customers.includes(n)) g.customers.push(n);
  } else g.anonymous++;
  groups.set(c.vendor, g);
}

const needCheck = [...unknown];
const noCompany = [];
const out = [];
let n = 0;

/* 企業名ありだけ → 「導入事例（A様）」「導入事例2件（A様、B様）」
   非公開だけ     → 「導入事例」「導入事例2件」
   混在           → 「導入事例3件（A様ほか）」 */
function custText(g) {
  const total = g.customers.length + g.anonymous;
  const names = g.customers.map((c) => c + "様").join("、");
  return g.anonymous === 0
    ? (total === 1 ? `導入事例（${names}）` : `導入事例${total}件（${names}）`)
    : g.customers.length === 0
      ? (total === 1 ? "導入事例" : `導入事例${total}件`)
      : `導入事例${total}件（${names}ほか）`;
}

const targets = [];
for (const g of [...groups.values()].sort((x, y) => x.domain.localeCompare(y.domain))) {
  if (exclude.has(g.domain)) continue;
  if (intro.has(g.domain)) { needCheck.push(`${g.domain}：紹介元（${intro.get(g.domain)}）で提供元ではないので文面を作っていない`); continue; }
  const v = contact(g.domain);
  const art = v?.articles.find((x) => x.slug === a.slug);
  if (!opt.all && art?.notified) continue;
  targets.push({ g, v, cust: custText(g) });
}

/* サイトの API で、未登録の提供元には招待を、登録済みの提供元には会員へのメールを。
   公開前の記事は会員へのメールを送らない（記事が開けないため）。公開後に再実行すると送る */
const published = !isDay && !a.draft && (!a.publishedAt || a.publishedAt <= todayJst);  // 記念日ポストは事前連絡なので、会員へのサイトからのメール（記事の掲載通知）は送らない
const site = new Map();
let siteError = "";
if (opt.offline) siteError = "--offline のため";
else if (targets.length) {
  try {
    const res = await fetch(`${process.env.NOTIFY_API_BASE || SITE}/api/vendor-notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.NOTIFY_API_TOKEN || "via-proxy"}` },
      body: JSON.stringify({ article: { slug: a.slug, label, title, url }, vendors: targets.map((t) => ({ domain: t.g.domain, cust: t.cust, url: vendorUrl(t.g.domain) })), send: published }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
    for (const x of json.results) site.set(x.domain, x);
  } catch (err) {
    siteError = String(err?.cause?.code || err?.message || err);
  }
}
if (siteError && targets.length) needCheck.push(`サイトの API を呼べなかった（${siteError}）。招待の段落なしで出した。会員登録済みかどうかも確かめていない。招待は vizlabo.com/admin/vendors で発行できる`);

for (const { g, v, cust } of targets) {
  const company = v?.company?.trim() || vendorNames.get(g.domain);  // 見出しと「会社名」の行だけに使う。文面には入れない
  if (!company) noCompany.push(g.domain);
  const st = site.get(g.domain);

  /* 会員登録済み：文面は作らず、サイトからのメールの結果だけ出す */
  if (st?.status === "registered" && !isDay) {
    n++;
    out.push(`### ${n}. ${company || g.domain}（会員登録済み・文面なし）`);
    out.push(`会社名: ${company || "未登録"}`);
    out.push(`会員: ${st.emails.join(", ")}`);
    out.push(`掲載通知メール: ${{
      sent: `送った（${st.sentAt?.slice(0, 16).replace("T", " ")} UTC）`,
      already: `この記事では送信済み（${st.sentAt?.slice(0, 10)}）`,
      "not-sent": published ? "送っていない（サイトのメール設定を確認）" : `公開前（${a.publishedAt ?? "draft"}）のため未送信。公開日以降に notify を再実行すると送る`,
      failed: "送信に失敗（サイトのログを確認）",
    }[st.mail]}`);
    if (st.mail !== "sent" && st.mail !== "already") needCheck.push(`${g.domain}：会員への掲載通知メールが未送信`);
    out.push("");
    continue;
  }
  if (st?.status === "error") needCheck.push(`${g.domain}：招待を発行できなかった（${st.error}）`);
  const inv = st?.status === "invite" ? st : null;
  if (g.anonymous) needCheck.push(`${g.domain}：導入企業名が非公開の事例が${g.anonymous}件（文面では企業名を出さず件数に含めた）`);

  const full = (isDay ? dayBody : body)({ cust, title, url: vendorUrl(g.domain), short: false, noUrl: opt.noUrl, tieup: opt.tieup, inv });
  n++;
  out.push(`### ${n}. ${company || g.domain}`);
  out.push(`会社名: ${company || "未登録"}`);
  out.push(`掲載事例: ${[...g.customers, ...(g.anonymous ? [`導入企業名非公開${g.anonymous > 1 ? `（${g.anonymous}件）` : ""}`] : [])].join(" / ")}`);
  out.push(`提供元: ${g.domain}${v?.status === "no-objection" ? "（連絡済み・削除依頼なし）" : "（初めて連絡する先）"}`);
  if (inv) out.push(`招待: ${inv.code}（${inv.reused ? "前に発行した招待を使い回し" : "新しく発行"}・${inv.expires} まで有効）`);
  const h = history(v, a.slug);
  if (h.last) {
    const days = daysBetween(h.last.date, todayJst);
    const list = h.sent.sort((x, y) => x.date.localeCompare(y.date)).map((x) => `${x.label} ${x.date}${x.est ? "（推定）" : ""}`).join(" / ");
    out.push(`連絡日: ${list}${h.skipped.length ? `（省略: ${h.skipped.join(" ")}）` : ""}`);
    out.push(`前回の連絡: ${h.last.date}${h.last.est ? "（推定）" : ""}・${days}日前${days >= RESEND_DAYS ? `　★${RESEND_DAYS}日以上空いている（再送の目安）` : ""}`);
  }
  if (a.format === "sen") out.push(`記事URL（通常）: ${url}`, `記事URL（ピックアップ付き）: ${vendorUrl(g.domain)}`);  // 文面は ?v= 付き。フォームや相手に合わせて差し替えられるよう両方出す
  out.push("```", full, "```");
  if (opt.short) {
    const s = (isDay ? dayBody : body)({ cust, title, url: vendorUrl(g.domain), short: true, noUrl: opt.noUrl, tieup: false, inv });
    out.push(`短縮版（${[...s].length}字）`, "```", s, "```");
  }
  out.push("");
}
if (noCompany.length) needCheck.push(`会社名が未登録（data/vendors.json にも無い。見出しはドメイン。data/vendor_contacts.json の company に書くと次から出る）: ${noCompany.join(", ")}`);
out.push(`要確認: ${needCheck.length ? needCheck.join(" ／ ") : "なし"}`);

function body({ cust, title, url, short, noUrl, tieup, inv }) {
  const urlLine = noUrl ? "記事URLはご返信いただければお送りします。" : `▼記事はこちら\n${url}`;
  const lines = [
    "突然のご連絡失礼いたします。BtoB導入事例の検索メディア「事例マニア」を運営しております、角田崇明と申します。",
    "",
    `このたび、編集記事にて貴社の${cust}を紹介させていただきました。`,
    "",
    `『${title}』`,
    urlLine,
    "",
    "当メディアは、各社が公開されている導入事例を「課題から探せる」形で整理したデータベース（現在10,000件超を収録）です。掲載は公開情報の要約と出典リンクのみで行い、本文の転載はしておりません。記事から貴社の事例ページへ直接リンクしています。",
    "",
    short
      ? "掲載内容に誤りやご不都合がございましたら、すぐに修正・削除いたしますのでお知らせください。"
      : "掲載内容に誤りやご不都合がございましたら、すぐに修正・削除いたしますのでお知らせください。もちろん、記事を貴社のSNSやお客様へのご案内にお使いいただくのは大歓迎です。",
    policyLine(noUrl),
  ];
  if (!short) {
    lines.push("", "また、貴社の他の導入事例の追加掲載も承っております（無償）。ご興味があればお気軽にご返信ください。" + (tieup ? "比較検討層に届く事例記事のタイアップ制作も承っております。" : ""));
  }
  pushInvite(lines, { inv, short, noUrl });
  lines.push("", ...signature(noUrl));
  return lines.join("\n");
}

/* 署名。URLなし版（URL を受け付けないフォーム用）はサイトの URL も外す */
function signature(noUrl) {
  return noUrl ? ["事例マニア 運営：角田崇明", "kakuta@vizlabo.net"] : ["事例マニア 運営：角田崇明", "https://vizlabo.com", "kakuta@vizlabo.net"];
}

/* 掲載ポリシー（vizlabo.com/policy）への案内。修正・削除の段落の直後に置く。URLなし版はページ名だけ */
function policyLine(noUrl) {
  return noUrl
    ? "掲載の考え方や修正・削除のご依頼方法は、事例マニアのサイトの「掲載ポリシー」にまとめています。"
    : `▼掲載ポリシー（掲載の考え方・修正や削除のご依頼方法）\n${SITE}/policy`;
}

/* 会員登録の招待（サイトの API で発行できたときだけ）。URLなし版はコードの入力で案内する */
function pushInvite(lines, { inv, short, noUrl }) {
  if (!inv) return;
  const how = noUrl
    ? `ご登録は、事例マニアの「ベンダー向けページ」で招待コード「${inv.code}」をご入力ください（${inv.expires}まで有効）。`
    : `▼ご登録はこちら（${inv.expires}まで有効）\n${inv.url}`;
  lines.push("", short
    ? `掲載事例の閲覧数をご覧いただけるページもご用意しています（無料）。\n${how}`
    : `なお、掲載した貴社の事例がどれだけ読まれ、貴社サイトへ何人を送ったかをご覧いただけるページをご用意しました（直近14日分は無料）。\n${how}`);
}

/* 記念日ポストの事前連絡（公開日より前に送る）。紹介の予定日と、申し出があれば公開の前後にかかわらず差し替える旨を伝える。
   送る日が公開の直前になることもあるので、「◯日までに」のような締め切りは書かない */
function dayBody({ cust, title, url, short, noUrl, tieup, inv }) {
  const urlLine = noUrl ? "紹介ページのURLはご返信いただければお送りします。" : `▼紹介ページ（${dayJa}公開予定）\n${url}`;
  const lines = [
    "突然のご連絡失礼いたします。BtoB導入事例の検索メディア「事例マニア」を運営しております、角田崇明と申します。",
    "",
    `${dayJa}の「${title}」にあわせ、当メディアのSNSと記念日ページで、貴社の${cust}を紹介させていただく予定です。`,
    urlLine,
    "",
    "当メディアは、各社が公開されている導入事例を「課題から探せる」形で整理したデータベース（現在10,000件超を収録）です。掲載は公開情報の要約と出典リンクのみで行い、本文の転載はしておりません。紹介ページから貴社の事例ページへ直接リンクしています。",
    "",
    "紹介をお控えになりたい場合や、内容に誤りがございましたら、お知らせいただければ、公開の前後にかかわらずすぐに差し替え・修正・削除いたします。",
    policyLine(noUrl),
  ];
  if (!short) {
    lines.push("", "公開後は、貴社のSNSやお客様へのご案内でご紹介いただくのも大歓迎です。また、貴社の他の導入事例の追加掲載も承っております（無償）。ご興味があればお気軽にご返信ください。" + (tieup ? "比較検討層に届く事例記事のタイアップ制作も承っております。" : ""));
  }
  pushInvite(lines, { inv, short, noUrl });
  lines.push("", ...signature(noUrl));
  return lines.join("\n");
}

const head = [`# ${label} ${title}${isDay ? `（${a.date}公開・事前連絡）` : ""}`, url, `提供元 ${groups.size} 社のうち ${n} 社（${opt.all ? "連絡済みも含む" : "未連絡のみ"}${opt.short ? "・短縮版つき" : ""}${opt.noUrl ? "・URLなし版" : ""}${opt.tieup ? "・タイアップあり" : ""}）`, ""];
const text = [...head, ...out].join("\n");
const dir = path.join(ROOT, "content/articles/notify");
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `${isDay ? `記念日${a.date}` : label.replace("#", "")}.md`);
fs.writeFileSync(file, text + "\n");
console.log(text);
console.log(`\n→ ${path.relative(ROOT, file)} に書き出した。送ったら: node scripts/vendors/contacts.mjs --notified ${isDay ? label : a.format === "yougo" ? a.slug : a.no} [YYYY-MM-DD]`);
