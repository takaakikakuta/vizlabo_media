/* 用語の事例一覧（data/term_case_sets/*.json）を、FAQの問いの型ごとに数える。
 * 使い方: node scripts/faq/set-stats.mjs data/term_case_sets/<name>.json
 * 件数は会社単位（同じ会社の事例は1社）。キーワードで拾った型（乗り換え元・失敗・スマートフォンなど）は候補なので、
 * 回答に件数を書く前に、出てきた事例を読んで本当に当てはまるかを一件ずつ確かめ、counts に ids で書く。
 * facet で数えた型（規模・効果の種類・業種・部署）は、counts に rule で書けば yougo-check が同じ方法で数え直す。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const set = JSON.parse(fs.readFileSync(process.argv[2], "utf-8"));
const cases = JSON.parse(fs.readFileSync(path.join(root, "data/cases.json"), "utf-8"));
const F = JSON.parse(fs.readFileSync(path.join(root, "data/case_facets.json"), "utf-8"));
const byId = new Map(cases.map((c) => [c.id, c]));
const company = (id) => { if (set.companyOf?.[id]) return set.companyOf[id]; const n = byId.get(id)?.customer?.name; return n ? n.replace(/（.*|株式会社|\s/g, "") : id; };
// 会社ごとに1件（数字のある事例を優先）
const reps = new Map();
for (const id of set.cases) {
  const c = byId.get(id); if (!c) { console.log(`!! ${id} が cases.json にない`); continue; }
  const k = company(id); const p = reps.get(k);
  if (!p || (!byId.get(p).hasNumbers && c.hasNumbers)) reps.set(k, id);
}
const ids = [...reps.values()];
const name = (id) => byId.get(id).customer?.name || `(匿名) ${id.slice(0, 40)}`;
const show = (label, list, detail) => {
  console.log(`\n■ ${label}: ${list.length} 社`);
  for (const id of list) console.log(`   ${id} | ${name(id)}${detail ? " | " + detail(byId.get(id)) : ""}`);
};
const txt = (c) => [c.title, c.summary, c.challengeDetail, Array.isArray(c.actions) ? c.actions.join(" ") : c.actions].join(" ");
console.log(`${set.term}：事例 ${set.cases.length} 件・${ids.length} 社（時点 ${set.asOf}）`);
const res = (c) => (c.results || []).map((r) => r.metric + "=" + r.value).join(" / ").slice(0, 140);
show("効果を数字で示した会社 [rule: hasNumbers]", ids.filter((id) => byId.get(id).hasNumbers), res);
const facet = (key, groups) => {
  for (const [label, vals] of Object.entries(groups)) {
    const l = ids.filter((id) => { const f = F[id]; const v = key === "industry" ? byId.get(id).customer?.industry : f?.[key]; return Array.isArray(v) ? v.some((x) => vals.includes(x)) : vals.includes(v); });
    if (l.length) show(`${label} [rule: {"facet":"${key}","in":${JSON.stringify(vals)}}]`, l, (c) => c.customer?.size || "-");
  }
};
console.log("\n===== 規模（facet size）");
facet("size", { "〜99名": ["s1", "s2", "small"], "100〜299名": ["s3"], "300〜999名": ["s4"], "1,000名以上": ["s5", "large"] });
console.log("\n===== 効果の種類（facet effects）");
facet("effects", { "時間・工数": ["time"], "コスト": ["cost"], "品質・ミス": ["quality"], "人手不足": ["staffing"], "属人化": ["standard"], "見える化": ["visibility"], "売上・受注": ["sales"], "顧客満足": ["cx"], "採用・育成・定着": ["people"], "リスク・セキュリティ": ["risk"] });
console.log("\n===== 業種（customer.industry）");
const inds = [...new Set(ids.map((id) => byId.get(id).customer?.industry))];
facet("industry", Object.fromEntries(inds.map((i) => [i, [i]])));
console.log("\n===== キーワードで拾った型（候補。読んで確かめる）");
const kw = { "Excel・表計算から": /Excel|エクセル|表計算|スプレッドシート/, "紙から": /紙/, "FAX・電話から": /FAX|ファックス/, "Notesから": /Notes/, "保守終了・老朽化": /保守終了|サポート終了|EOS|老朽化/,
  "失敗・定着しなかった": /失敗|形骸化|定着しな|使われな|頓挫|浸透しな/, "スマートフォン・モバイル": /スマートフォン|スマホ|モバイル|タブレット/, "他の仕組みと連携": /連携/, "生成AI": /生成AI|ChatGPT|LLM|Gemini|Copilot/ };
for (const [label, r] of Object.entries(kw)) { const l = ids.filter((id) => r.test(txt(byId.get(id)))); if (l.length) show(label, l, (c) => (c.product || "").slice(0, 50)); }
console.log("\n===== 課題タグ（tags 上位）");
const tg = {}; for (const id of ids) for (const g of byId.get(id).tags || []) (tg[g] ||= []).push(id);
for (const [g, l] of Object.entries(tg).sort((a, b) => b[1].length - a[1].length).slice(0, 8)) console.log(`   ${g}: ${l.length} 社`);
