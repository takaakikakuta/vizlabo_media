import "server-only";
import raw from "../data/vendor_contacts.json";

/* 提供元（掲載元）の会社名。data/vendor_contacts.json の company（掲載通知を送るときに埋める）から引く。
   このファイルには連絡のメモも入っているので、画面側（"use client"）からは読み込まない。渡すのは会社名の文字列だけ。 */
const NAMES = new Map<string, string>(
  (raw as { vendors: { domain: string; company?: string }[] }).vendors
    .filter((v) => v.company)
    .map((v) => [v.domain, v.company as string]),
);

export function vendorCompany(domain?: string): string | undefined {
  return domain ? NAMES.get(domain) : undefined;
}
