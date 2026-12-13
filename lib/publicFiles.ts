import files from "./generated/public-files.json";

/* public/ の画像の有無。fs で public/ を直接見るとフォルダごとサーバーの荷物に入るので、
   ビルド直前に scripts/public-manifest.mjs が書き出した一覧で判定する。 */
const set = new Set<string>(files);

/** public/ からの相対パス（例: "thumbnail/001.jpg"）のファイルがあるか */
export function hasPublicFile(rel: string): boolean {
  return set.has(rel);
}
