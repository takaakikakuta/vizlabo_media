/* 用語の事例一覧（data/term_case_sets/*.json）を作るための候補探し。
 * 使い方: node scripts/faq/find-cases.mjs "<正規表現>" [--exclude "<正規表現>"] [--dept sales]
 * タイトル・要約・製品名・課題・取り組みを正規表現で探し、非表示・リンクのみ・掲載禁止の事例を除いて1行ずつ出す。
 * 出てくるのは候補。その用語の仕組みを入れた事例かどうかは、要約を読んで一件ずつ確かめる。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const re = new RegExp(args[0]);
const ex = opt("--exclude") ? new RegExp(opt("--exclude")) : null;
const dept = opt("--dept");
const cases = JSON.parse(fs.readFileSync(path.join(root, "data/cases.json"), "utf-8"));
const F = JSON.parse(fs.readFileSync(path.join(root, "data/case_facets.json"), "utf-8"));
const loS = fs.readFileSync(path.join(root, "data/link_only_vendors.json"), "utf-8");
const blS = JSON.stringify(JSON.parse(fs.readFileSync(path.join(root, "data/blocked_vendors.json"), "utf-8")).vendors);
const txt = (c) => [c.title, c.summary, c.product, c.challengeDetail, Array.isArray(c.actions) ? c.actions.join(" ") : c.actions].join(" ");
let n = 0;
for (const c of cases) {
  const t = txt(c);
  if (!re.test(t) || (ex && ex.test(t))) continue;
  if (dept && !(F[c.id]?.dept || []).includes(dept)) continue;
  const v = c.vendor.replace(/^www\./, "").split(".")[0];
  if (c.hidden || c.linkOnly || loS.includes(v) || blS.includes(v)) continue;
  n++;
  console.log(`${c.id} | ${c.customer?.name || "(匿名)"} | ${c.customer?.industry} | ${F[c.id]?.size || "-"} | ${(c.product || "").slice(0, 40)} | ${c.summary.slice(0, 120)}`);
}
console.error(`候補 ${n} 件`);
