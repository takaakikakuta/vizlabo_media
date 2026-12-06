import raw from "../data/vendors.json";
import { isIntroSource } from "./introSources";

/* 提供元（ベンダー）の情報。data/vendors.json は {domain: {logo, name}}。
   - logo: ロゴURL（fetch_logos.py が取得・実在確認済みのものだけ）。事例に og:image が無いときの穴埋めに使う。
   - name: 運営会社の正式な社名（fetch_vendor_names.py がトップページの手がかりから取得）。取れなかった社は無い。
   旧形式 {domain: logoUrl} の文字列も読めるようにしてある。 */
type Entry = string | { logo?: string; name?: string };
const VENDORS = raw as Record<string, Entry>;

export function vendorLogo(domain?: string): string | undefined {
  if (!domain || isIntroSource(domain)) return undefined;  // 紹介元のロゴは提供元に見えるので出さない
  const e = VENDORS[domain];
  return typeof e === "string" ? e : e?.logo;
}

/** 提供元の正式な社名（例: "freee株式会社"）。未取得なら undefined */
export function vendorName(domain?: string): string | undefined {
  if (!domain) return undefined;
  const e = VENDORS[domain];
  return typeof e === "object" ? e?.name : undefined;
}
