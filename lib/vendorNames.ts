import "server-only";
import raw from "../data/vendor_contacts.json";
import { vendorName } from "./vendors";

/* 提供元（掲載元）の会社名。まず data/vendors.json の name（各社トップページから取った正式な社名）を使い、
   無ければ data/vendor_contacts.json の company（掲載通知を送るときに埋める）で補う。
   company には「（Robo-Pat AI／ロボパット）」のような製品名・メモが括弧で付いていることがあるので、括弧以降は落とす。
   vendor_contacts.json には連絡のメモも入っているので、画面側（"use client"）からは読み込まない。渡すのは会社名の文字列だけ。 */
const CONTACT_NAMES = new Map<string, string>(
  (raw as { vendors: { domain: string; company?: string }[] }).vendors
    .map((v) => [v.domain, (v.company ?? "").replace(/[（(].*$/, "").trim()] as [string, string])
    .filter(([, name]) => name),
);

export function vendorCompany(domain?: string): string | undefined {
  if (!domain) return undefined;
  return vendorName(domain) ?? CONTACT_NAMES.get(domain);
}
