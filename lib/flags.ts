/* 機能フラグ。
   SUGGEST_ENABLED: AI事例サジェスト（訪問者のメールアドレス宛に送信する機能）。
   メール送信をResend（任意宛先OK・send.vizlabo.com認証済み）に切り替えたため有効。
   falseにすると、トップのバナー・記事内フォーム・/suggestのフォームが全て消える。 */
export const SUGGEST_ENABLED = true;

/* NOTE_SERIES_ENABLED: note 連載「この事例がスゴイ」「事例コラム」へのサイト内の入口。
   false の間は、トップのヒーロー直下（最新回2枚／note バナー）とフッターのリンクを出さない。
   /sugoi・/column のページ自体は残る（noindex・sitemap 対象外）。true に戻せば入口が復活する。 */
export const NOTE_SERIES_ENABLED = false;
