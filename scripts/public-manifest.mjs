// public/ に置いた画像のファイル名一覧を lib/generated/public-files.json に書き出す（npm run build / dev の直前に自動で走る）。
//
// なぜ一覧にするのか：コードで fs.existsSync(path.join(process.cwd(), "public", ...)) と書くと、
// Next.js がそのフォルダを丸ごとサーバー側の荷物（Lambda）に入れてしまう。public/thumbnail と public/days だけで約40MBあり、
// Amplify の成果物の上限（220MiB）を超える原因になった（2026-12-11〜13 のデプロイ失敗）。
// 画像そのものは静的ファイルとして配信されるので、サーバーが知る必要があるのは「どのファイルがあるか」だけ。
//
// 画像を足したら dev サーバーを再起動すると反映される。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const DIRS = ["thumbnail", "days", "banner"];   // サーバー側で有無を調べるフォルダ
const TOP = ["ai_suggest.jpg"];                  // 直下で有無を調べるファイル

const files = [];
for (const d of DIRS) {
  const dir = path.join(pub, d);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) if (fs.statSync(path.join(dir, f)).isFile()) files.push(`${d}/${f}`);
}
for (const f of TOP) if (fs.existsSync(path.join(pub, f))) files.push(f);
files.sort();

const out = path.join(root, "lib", "generated", "public-files.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(files, null, 0) + "\n");
console.log(`public-manifest: ${files.length} files -> ${path.relative(root, out)}`);
