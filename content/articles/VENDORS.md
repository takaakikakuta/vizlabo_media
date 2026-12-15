# 提供元への掲載連絡の記録（2026-12-15 時点）

`node scripts/vendors/contacts.mjs` で公開中の記事から提供元を足し、この一覧を書き直す。連絡したら `node scripts/vendors/contacts.mjs --notified <記事slug|no> [日付]`。削除依頼は `data/blocked_vendors.json` に足せば自動で「削除依頼あり」に移る。
元データは `data/vendor_contacts.json`（会社名・メモ・正確な連絡日はそこに手で書く）。

- 連絡済み・削除依頼なし: 365 社（うち連絡日が推定のもの 164 社）
- 未連絡: 170 社（記事単位で未連絡のものは下の表）
- 削除依頼あり: 18 社
- 紹介元（提供元ではないので掲載連絡はしない）: 2 社
- 会社名: あり 481 社 ／ 未登録 74 社（会社名は vendor_contacts.json の company、無ければ data/vendors.json の name）

## 未連絡（これから掲載連絡する）

| 提供元 | 会社名 | サービス | 記事（導入企業） |
|---|---|---|---|
| 101s.co.jp | 株式会社ワン・オー・ワン | スキルナビ | 用語#036（（非公開））<br>用語#042（株式会社ソフテム） |
| 4on.jp | 四恩システム株式会社 | TOUGH | #033（株式会社ビサン） |
| aand.co.jp | 株式会社アクティブ アンド カンパニー | sai*reco | 用語#036（九州ペットフード株式会社） |
| abkss.jp | 株式会社エービーケーエスエス | Dropbox | 用語#041（プラグイーズ合同会社） |
| afrel-robotics.jp | 株式会社アフレル | ネコボット-F1・設備点検業務ロボット | #033（株式会社シャルマン）<br>用語#055（株式会社NTTデータ） |
| ags.co.jp | ＡＧＳ株式会社 | Neuro Watcher | 用語#069（B社） |
| ai-market.jp | BizTech株式会社 | AIエージェント型ボイスボット | 用語#056（SBIいきいき少額短期保険株式会社） |
| ainix.co.jp | アイニックス株式会社 | バーコードリーダ | 用語#050（アルバトサービス（arvato service）） |
| aisantec-geo.jp | アイサンテクノロジー株式会社 | WingEarth、Wingneo®INFINITY、ANIST | 用語#071（株式会社ツカサ測量設計） |
| aismiley.co.jp | 株式会社アイスマイリー | JAPAN AI AGENT | #054（イーモジャパン株式会社）<br>用語#051（鳥取県日南町役場） |
| alarmbox.jp | Alarmbox, Inc. | モニタリング | 用語#069（株式会社ヤギ） |
| altam-ease.jp | 株式会社Altam Ease | AI音声電話・公費システム・OCR書類管理・スマートクラーク | 用語#056（よりクリニック） |
| andpad.jp | **未登録** | ANDPAD・ANDPAD施工管理、ANDPAD引合粗利管理・ANDPAD遠隔臨場・ANDPAD請求管理 | 用語#052（株式会社玄翁、株式会社タカラベ）<br>用語#055（不動産SHOPナカジツ）<br>用語#057（佐藤工業株式会社） |
| ap-com.co.jp | エーピーコミュニケーションズ株式会社 | CrowdStrike Falconプラットフォーム | 用語#070（株式会社エイチ・アイ・エス） |
| apple-tree.co.jp | APPLE TREE株式会社 | SIMSCAN | 用語#071（有限会社ヤマモトレーシング） |
| armg.jp | 株式会社アドバンテッジリスクマネジメント | ADVANTAGE HARMONY、Career＆Baby | #068（三菱食品株式会社） |
| atsumel.jp | 株式会社atsumel | Salesforce | #066（株式会社sumarch） |
| audio-technica.co.jp | 株式会社オーディオテクニカ | ATUC Series | 用語#051（さわやか信用金庫） |
| barracuda.co.jp | バラクーダネットワークス | Barracuda SecureEdge、Barracuda Cloud-to-Cloud Backup | 用語#047（Ionbond） |
| birds.co.jp | 株式会社バーズ情報科学研究所 | FAX+ kintone 送信 帳票連携オプション | 用語#066（株式会社MSI） |
| bitstar.jp | ビットスター株式会社 | Webサイト制作・運用保守・Web出願システム | 用語#062（ヒューマンアカデミー株式会社） |
| bizmobile.co.jp | BIZMOBILE株式会社 | BizMobile Go! | 用語#029（アニコム損害保険株式会社、Keeyls株式会社） |
| biztel.jp | **未登録** | BIZTEL コールセンター・BIZTEL コールセンター / BIZTEL モバイル・BIZTEL コールセンター × Google Cloud Speech API | #031（株式会社池田模範堂、寺田倉庫株式会社）<br>用語#026（株式会社北の達人コーポレーション）<br>用語#051（株式会社野村総合研究所）<br>用語#056（株式会社アイリスプラザ、総合商研株式会社） |
| bj-soft.jp | 図研アルファテック株式会社 | BricsCAD Platinum, Communicator | 用語#044（株式会社ジャムコ） |
| bluebean365.jp | 株式会社ソフツー | BlueBean AI | 用語#056（テクマトリックス株式会社） |
| branu.jp | BRANU株式会社 | ホームページ制作 | 用語#031（日本空調メンテナンス株式会社） |
| break-smoke.jp | 株式会社コソド | BREAK・ieho | 用語#049（日清食品株式会社、ジェイアイ傷害火災保険株式会社） |
| broadline.ne.jp | TOKAIコミュニケーションズ | Marukura SEIJI's Logistics System | 用語#068（浜松倉庫株式会社） |
| buddymarketing.co.jp | バディマーケティング株式会社 | SATORI、バディコネクト | 用語#035（株式会社レコモット） |
| buildee.jp | **未登録** | Buildee調整会議、Buildee労務安全、Buildee入退場管理、BANKEN FACE、BANKENサイネージ | 用語#049（株式会社福田組） |
| bungu-navi.or.jp | 日本文紙データ交換機構 | SEDIO-VAN | 用語#072（キヤノンマーケティングジャパン株式会社） |
| businessbridge.jp | ビジネスエンジニアリング株式会社 | Business b-ridge | #032（日本ジェネリック株式会社） |
| businesscoach.co.jp | ビジネスコーチ株式会社 | クラウドコーチング・マイコ・1on1ミーティング導入プログラム・クラウドコーチング | #035（株式会社百十四銀行）<br>#036（クオリサイトテクノロジーズ株式会社）<br>#041（三谷セキサン株式会社、サンヨーエアポートサービス株式会社、藤田観光株式会社（東京ベイ有明ワシントンホテル）） |
| c-limber.co.jp | C-limber株式会社 | Webシステム開発 | 用語#064（株式会社アダル） |
| callcall.jp | ルーシッド株式会社 | CallCall-IVR | 用語#056（株式会社りらく、市役所） |
| cammacs.jp | 株式会社キャム | キャムマックス・クラウドERP キャムマックス | 用語#002（株式会社八天堂、武田レッグウェアー株式会社） |
| carebook.jp | 3 Sunny, Inc. | CAREBOOK | 用語#026（社会医療法人ジャパンメディカルアライアンス 海老名総合病院） |
| casty-app.jp | coludus Inc. | Casty | 用語#048（株式会社ワントゥワン東京） |
| catana.co.jp | 株式会社カタナコーポレーション | CVC Wave | 用語#065（（非公開）） |
| cato-cloud.jp | 株式会社フーバーブレイン | Cato Cloud | 用語#047（株式会社良品計画、早稲田大学） |
| cccbiz.jp | Vポイントマーケティング株式会社 | Vポイント | #067（（非公開）） |
| ciftr.jp | **未登録** | シフター | 用語#048（昭和シェル石油 城南営業所、株式会社ブログウォッチャー） |
| classi.jp | **未登録** | Classi | 用語#032（佐賀県立致遠館中学校・高等学校） |
| climb.co.jp | 株式会社クライム | DBMoto・Veeam Backup & Replication | 用語#035（ソフトバンク・ペイメント・サービス株式会社）<br>用語#041（株式会社日本動物高度医療センター、株式会社エスビーティー） |
| cloud-ace.jp | クラウドエース株式会社 | RAG Accelerator Kit・BigQuery、Looker Studio・Google Cloud、Looker Studio、BigQuery・Chrome Enterprise Premium、Identity-Aware Proxy、Google Workspace、Google Cloud・Vertex AI・Google Cloud | 用語#024（東邦ガス株式会社）<br>用語#033（株式会社有隣堂、株式会社MC）<br>用語#053（徳島県庁）<br>用語#057（大東建託パートナーズ株式会社）<br>用語#058（NTTデータ カスタマサービス株式会社） |
| cloudgate.jp | International Systems Research Co., Ltd. | Box / CloudGate UNO・CloudGate UNO | 用語#025（株式会社ソフィアプロモーション）<br>用語#053（株式会社ヤッホーブルーイング） |
| cloudpack.jp | KDDIアイレット株式会社 | Amazon Bedrock、GenU・Google Cloud Agent Development Kit・AWS | 用語#024（株式会社サニックスエンジニアリング）<br>用語#026（KDDIアイレット株式会社）<br>用語#033（洲本市） |
| cloudsign.jp | 株式会社Bengo4.com | クラウドサイン カンリ・クラウドサイン・クラウドサイン、クラウドサインMAKE for kintone | 用語#025（株式会社find）<br>用語#035（日鉄エンジニアリング株式会社）<br>用語#040（日鉄エンジニアリング株式会社、株式会社Fast Fitness Japan） |
| cocoo.co.jp | コクー株式会社 | Cuenote FC | #066（株式会社サイエンス） |
| cognex.com | **未登録** | コグネックス マシンビジョンシステム | #007（BorgWarner） |
| concur.co.jp | Concur Technologies, Inc. | SAP Concur Expense | 用語#028（東京建物株式会社） |
| connected-base.jp | 株式会社YOZBOSHI | Connected Base | 用語#025（ユミックス株式会社） |
| conocer.jp | 三井物産クレジットコンサルティング株式会社 | CONOCER | 用語#069（三井化学株式会社） |
| correos.co.jp | コレオス株式会社 | 債権書類管理システム | #008（多摩信用金庫）<br>用語#001（多摩信用金庫） |
| cp-info.co.jp | 株式会社協栄情報 | RagChat | 用語#024（鹿島建設株式会社） |
| crack-inc.co.jp | crack株式会社 | 魅力発掘プロジェクト・インナーブランディング支援 | #069（有限会社裕進運輸） |
| createform.jp | インフォテック株式会社 | Create!Form | #070（三守鐵鋼株式会社、パナソニック エイジフリー株式会社）<br>用語#057（株式会社デザインフィル）<br>用語#066（ヤンセンファーマ株式会社、株式会社鳥取県情報センター） |
| createwebflow.jp | インフォテック株式会社 | Create!Webフロー Cloud | 用語#046（鹿児島きもつき農業協同組合、鶴田電気株式会社） |
| creativehope.co.jp | 株式会社クリエイティブホープ | HubSpot | 用語#043（（非公開）） |
| crosshead.co.jp | クロス・ヘッド株式会社 | 情シスSAMURAI・Amazon Web Services | #068（テレビ朝日映像株式会社）<br>用語#047（株式会社サジェスタム）<br>用語#067（株式会社サジェスタム） |
| crotta.jp | 株式会社ルーツ | crotta | #067（株式会社良地良宿（渓谷に佇む宿 峡泉）） |
| crowdlog.jp | **未登録** | クラウドログ | 用語#052（株式会社サトー） |
| cstnet.co.jp | 株式会社コンピュータシステム研究所 | ROOK2・ALTA | #066（東レ建設株式会社）<br>用語#044（ジューテックホーム株式会社、株式会社四葉建装） |
| ctc-eimanager.jp | 伊藤忠テクノソリューションズ株式会社 | EIMANAGER | 用語#032（CTCひなり株式会社）<br>用語#046（PayPay銀行株式会社） |
| ctc-g.co.jp | 伊藤忠テクノソリューションズ株式会社 | Box | 用語#067（富士製薬工業株式会社） |
| cuecall.jp | 株式会社ワイドテック | 急コール | 記念日12/20（株式会社ニュージェック 地圏グループ（東京）） |
| cybozu.co.jp | サイボウズ株式会社 | kintone | #032（株式会社京都紋付、株式会社京屋染物店）<br>用語#003（株式会社京都紋付、株式会社京屋染物店）<br>用語#034（株式会社京屋染物店）<br>用語#060（株式会社京屋染物店） |
| d-berry.jp | 株式会社デジタルベリー | ホームページ制作・SEO対策サービス | 用語#031（今泉工業株式会社） |
| daiko-xtech.co.jp | DAIKO XTECH株式会社 | DD-CONNECT | 用語#040（ＩＧＲいわて銀河鉄道株式会社）<br>用語#067（ＩＧＲいわて銀河鉄道株式会社） |
| daj.jp | デジタルアーツ株式会社 | m-FILTER@Cloud、f-FILTER | 用語#067（千葉興業銀行グループ） |
| dal.co.jp | 株式会社データ・アプリケーション | ACMS Apex、RACCOON | 用語#072（ネスレ日本株式会社） |
| dental-access.jp | 株式会社ヴァンガードネットワークス | デンタルアクセス | 用語#054（みやかわデンタルクリニック） |
| digiclue.jp | 株式会社デジクル | デジクル for LINEミニアプリ / デジクル商品予約 | 用語#054（株式会社エレナ） |
| dmsjp.co.jp | 株式会社ディーエムエス | バーコード管理システム・梱包作業管理 | 用語#050（株式会社楽天野球団） |
| dropbox.jp | **未登録** | Dropbox Business | 用語#067（朝日放送株式会社） |
| dxyz.co.jp | DXYZ株式会社 | FreeiD | #067（三菱地所レジデンス株式会社） |
| dyn.co.jp | **未登録** | DYNA PMS・DYNA IBE | #022（OF HOTEL(オブホテル)）<br>用語#054（別府第一ホテル） |
| e-falcon.co.jp | 株式会社イー・ファルコン | eF-1G | #061（株式会社テクノスジャパン） |
| ebica.jp | **未登録** | ebica | 用語#054（株式会社コトブキツカサ、株式会社フレスカ）<br>用語#056（マニアプロデュース株式会社） |
| effectual.co.jp | 株式会社エフェクチュアル | HOSHITORN | 用語#031（株式会社三好不動産） |
| eightsumarketing.co.jp | eightsuマーケティング株式会社 | DWP講座 | #067（（非公開）） |
| eneres.jp | 株式会社エナリス | オフサイトPPAサービス | 記念日12/25（住友重機械モダン株式会社） |
| ev-charge-enechange.jp | Miraiz ENECHANGE Ltd. | EV充電エネチェンジ | #031（株式会社アスター（盛岡つなぎ温泉 ホテル紫苑））<br>記念日12/14（株式会社アスター（盛岡つなぎ温泉 ホテル紫苑）） |
| exawizards.com | 株式会社エクサウィザーズ | exaBase FAQ | 用語#045（住友ファーマ株式会社） |
| f-crm.jp | Fujita Electric Works,Ltd. | ライブレジ・ライブレジ DX | 用語#037（グッドコンディションクリニック、錦糸町タワーズ（株式会社 中川ワイン）） |
| fa.omron.co.jp | **未登録** | オムロン協調ロボット TMシリーズ・現場データ活用サービス i-BELT | #069（株式会社有川製作所）<br>用語#065（オムロン野洲工場） |
| factoria.jp | 株式会社タカヤ | 工場建築・建設設計施工サービス・ファクトリア | 記念日12/12（安岡蒲鉾店）<br>記念日12/22（石井食品株式会社） |
| fanbright.jp | 株式会社ファンブライト | 会議室IoT、会議室予約システムとの連携、サイネージ | 用語#049（非公開） |
| fastaccounting.co.jp | **未登録** | Remota | 用語#057（日清食品ホールディングス株式会社） |
| fastseries.jp | テクマトリックス株式会社 | FastHelp、FastAnswer・FastHelp / FastAnswer / FastGenie・FastAnswer | 用語#045（日本コープ共済生活協同組合連合会）<br>用語#061（株式会社キタック販売、慶應義塾大学病院臨床研究推進センター） |
| fcs.co.jp | 福島コンピューターシステム株式会社 | モジトリ | 用語#039（株式会社ダイオーズ四国） |
| ferret-one.com | **未登録** | SEO記事制作代行、導入事例コンテンツ制作代行・ferret One | 用語#031（伊藤忠テクノソリューションズ株式会社）<br>用語#043（アピ株式会社） |
| firstcontact.co.jp | CTCファーストコンタクト株式会社 | AI-OCR×RPA | 用語#039（大手飲料メーカー） |
| focus-cloud.jp | **未登録** | フォーカス給与明細クラウド for 奉行 | #070（株式会社ジオブレイン） |
| form.run | Basic Inc. | formrun | 用語#054（橋本燃料株式会社、株式会社TEN-PO） |
| freee.co.jp | freee株式会社 | freee人事労務、freee会計・freee人事労務・freee人事労務アウトソース・freee人事労務、チャットで勤怠・freee会計・freee会計・freee人事労務・freeeサイン・freee請求書・freee販売、freee会計、freeeカード Unlimited・freee販売・freee会計、freee人事労務・freee会計、freee人事労務、freee工数管理、freee販売、freee業務委託管理、freee IT管理・freee予約・freee申告 | #045（株式会社ファームシップ、（リンクのみ）、EMオノエ株式会社）<br>用語#026（株式会社インク）<br>用語#028（スタディプラス株式会社、株式会社山本商店）<br>用語#030（株式会社リン・クルー、株式会社おのざき）<br>#070（キンキダンボール株式会社）<br>用語#034（株式会社東通メディア、有限会社小堀加工所）<br>用語#035（factory）<br>用語#040（株式会社リン・クルー、株式会社サスケ）<br>用語#052（相互電業株式会社、株式会社LIG）<br>用語#054（salon de igaate）<br>用語#057（清水勧業株式会社、きのえね）<br>用語#062（freee株式会社、ギフトテンインダストリ株式会社） |
| fs-farm.co.jp | 株式会社フレックスシステムファーム | 検品君 | 用語#050（株式会社マキノ） |
| fuji-seiki.co.jp | 不二精機株式会社 | 飯盛り達人３ | 記念日12/24（有限会社ひらお様（株式会社ヒラオフーズ様）） |
| fujimak.co.jp | 株式会社フジマック | ニュークックチルシステム、ライスプロ、コンビオーブン、厨房管理システム「キッチンリンク」ほか・ジェットプレスト・ニュークックチルシステム | #060（福岡大学病院）<br>#063（金谷ホテル（ザ・金谷テラス））<br>記念日12/24（社会福祉法人 桜ヶ丘社会事業協会 桜ヶ丘記念病院） |
| funaisoken.co.jp | 株式会社船井総合研究所 | 月次支援 | #066（株式会社 スパーテル、（リンクのみ）） |
| funfo.jp | **未登録** | funfo | #067（ひねり蛇口ハイ 大衆酒泉テルマエ）<br>用語#037（フーデックスホールディングス（かぶら屋）） |
| furecon.jp | 北日本コンピューターサービス株式会社 | ふれあいコンシェルジュ | 用語#061（（非公開）） |
| geekplus.jp | 株式会社ギークプラス | 搬送型AMR・Geek+ Pシリーズ ピッキングロボット・ピッキングロボット | #033（トヨタ自動車、Walmart、Jointown製薬グループ）<br>用語#050（Walmart） |
| gembahub.co.jp | 現場Hub株式会社 | 現場Hub | 用語#032（株式会社オーテック） |
| gleas.jp | 株式会社JCCH・セキュリティ・ソリューション・システムズ | Gléas on IIJ GIO | 用語#047（大和ハウス工業） |
| glexa.jp | チエルネクサス株式会社 | GLEXA | 用語#014（ELICビジネス＆公務員専門学校） |
| glory.co.jp | グローリー株式会社 | つり銭機 S1000シリーズ・セルフオーダーKIOSK FGK-100シリーズ | 用語#037（株式会社ライフコーポレーション、広島平和記念資料館） |
| growth-tokyo.jp | **未登録** | GROWTH | 用語#049（株式会社ベーシック） |
| growthseed.jp | 株式会社フルスピード | MEOサービス | 用語#031（医療法人社団緑友会（らいおんハート内科整形外科リハビリクリニック）） |
| gsx.co.jp | グローバルセキュリティエキスパート株式会社 | CrowdStrike Falcon | 用語#070（株式会社西出自動車工作所） |
| hai2mail.jp | 株式会社ラクス | 配配メールBridge | 用語#043（株式会社エヌアセットBerry） |
| hakuou.co.jp | 株式会社ハクオウロボティクス | AutoFork | #033（日本トランスシティ株式会社） |
| helicam.jp | HELICAM株式会社 | Matrice 350 RTK + SABOT-3・Mavic 3 Enterprise | #031（留萌市）<br>用語#071（（非公開）） |
| hitachi-ies.co.jp | 株式会社日立産機システム | 日立産機システム・DSP-NEXT® | 記念日12/23（A社）<br>用語#055（B社（食品製造業）） |
| hitachi-solutions.co.jp | 株式会社日立ソリューションズ | GitHub Copilot、Microsoft 365 Copilot、生成AI・AIエージェント | 用語#027（株式会社日立ソリューションズ） |
| hrbrain.jp | 株式会社HRBrain | HRBrain | 用語#036（天白信用農業協同組合、株式会社ポーラ）<br>用語#042（株式会社ヒューマンアジャスト、FREEDOM株式会社） |
| hrmos.co | 株式会社ビズリーチ | ハーモス経費 | 用語#028（株式会社アイペック） |
| humanage.co.jp | 株式会社ヒューマネージ | TG-WEB | #041（株式会社DTS） |
| i-team.co.jp | アイチーム株式会社 | 生成AI | 用語#027（（非公開））<br>用語#048（（非公開）） |
| icds.co.jp | 株式会社国際協力データサービス | JICAウェブサイトヘルプポータル | 用語#061（独立行政法人国際協力機構（JICA）） |
| ielove-cloud.jp | 株式会社いえらぶGROUP | いえらぶサイン・いえらぶCLOUD | 用語#040（株式会社日本財託管理サービス）<br>用語#043（都市住建株式会社） |
| iftc-svc.co.jp | インフォテック・サービス株式会社 | SKYSEA | 用語#041（介護サービス系会社） |
| imagers.co.jp | 株式会社イメージャー | Dolphin CT30XP | #024（コーナン商事株式会社） |
| improve.co.jp | 株式会社インプルーブ | Zoho CRM、Zoho Social | 用語#010（有限会社前田鉄工所） |
| imura-js.jp | 株式会社イムラ | DM連携日程調整システム | 用語#054（（非公開）） |
| infocom-smart.jp | インフォコム株式会社 | CLOMO MDM | 用語#029（（非公開）） |
| infocom.co.jp | インフォコム株式会社 | SVF、OpenBOST、NEOSS | 用語#066（株式会社ヤクルト本社） |
| informationguard.jp | ムラテックフロンティア株式会社 | InformationGuard EX | 用語#047（社会福祉法人小金原福祉会ときわ平保育園） |
| intra-mart.jp | 株式会社イントラマート | intra-mart・imforce/経費精算ソリューション・intra-mart＋皆伝！・DPS for Sales・intra-mart、Biz∫・intra-mart Accel Platform・BeAd販売管理システム | 用語#025（伊藤超短波株式会社）<br>用語#028（ぺんてる株式会社、赤城乳業株式会社）<br>用語#032（株式会社ライフドリンク カンパニー、株式会社NTTデータMSE）<br>用語#034（アットホーム株式会社、日精機工株式会社）<br>用語#035（目黒区）<br>用語#046（Thai AirAsia Co., Ltd）<br>用語#062（中部国際空港株式会社） |
| invoice.ne.jp | 株式会社インボイス | 請求ABC | 用語#057（株式会社ゼットン） |
| iodata.jp | 株式会社アイオーデータ | ネットワークカメラ Qwatch | 用語#055（曽田園芸） |
| iot-robot.jp | 東京都中小企業振興公社（DX推進トータルサポート事業 事務局） | RPA・リコー クラウドOCR・クラウド型受発注サービス、基幹システムカスタマイズ、バーコード読み取り機、クラウド型企業間請求代行サービス | #034（社会保険労務士法人 アジア経営革新等支援機関）<br>用語#039（株式会社由紀精密）<br>用語#072（株式会社香那ホールセール） |
| ipresence.jp | アイプレゼンス | iPresence AR・デジタルツイン技術 | 用語#019（比叡山延暦寺） |
| itecs.co.jp | アイテックス株式会社 | 就労管理システム・PRO_STAFF-α就業 | 用語#030（東急プロパティマネジメント株式会社（取材当時：東急ファシリティサービス株式会社））<br>用語#048（株式会社福田屋百貨店） |
| itfit.co.jp | 株式会社アイティーフィット | 統合型ワークフロー kintoneプラグイン&アプリ | 用語#046（株式会社DDホールディングス） |
| itohdenki.co.jp | 伊東電機株式会社 | 直角・30°分岐コンベア | 記念日11/22（日本農業協同組合（JA）） |
| itto-create.co.jp | 株式会社イット | チェックイット for MEO | 用語#031（神戸牛 焼肉 Factory（KOBE BEEF FACTORY）） |
| jams.co.jp | 日本マイクロシステムズ株式会社 | チャットボット | 用語#045（（非公開）） |
| japanpost.jp | 日本郵政株式会社 | ゆうパック、ゆうパケット、指定場所ダイレクト | 記念日12/15（タワーレコード株式会社） |
| jbs.co.jp | 日本ビジネスシステムズ株式会社 | Microsoft Power Platform・文書管理・電子決裁システム・マネージドバックアップ for Microsoft 365・AWS Storage Gateway / Amazon S3・Microsoft 365 Business Premium、Cisco Meraki シリーズ・Azure Files、Azure File Sync、Azure Backup・metis fiebie | #031（西日本旅客鉄道株式会社）<br>用語#025（北海道伊達市）<br>用語#041（株式会社八十二銀行、株式会社ロキテクノ）<br>用語#046（北海道伊達市）<br>用語#053（ケーテック株式会社）<br>用語#067（日機装株式会社、三菱商事株式会社） |
| jcm-hq.co.jp | 日本金銭機械株式会社 | フレックスコム・ペイ | 用語#059（医療法人 真正会 新妻クリニック） |
| jobsuite.jp | **未登録** | ジョブスイート キャリア | 用語#042（味の素株式会社） |
| jrc.co.jp | 日本無線株式会社 | マルチラテレーションシステム | #059（ベトナム航空交通管理公社（VATM）） |
| jugaad.co.jp | VeBuIn株式会社 | Jugaad・ジュガール | 用語#026（株式会社拓工）<br>用語#046（社会福祉法人ラフト） |
| jyot.co.jp | 株式会社情通 | DiSynapse MD | 用語#032（株式会社 大玉運送） |
| k-netsuki.co.jp | 小林熱機工業株式会社 | ハイブリッドガスゆで麺機 GS-1R、ラーメンスープ釜 RS-200 | #060（手打ちラーメン万太郎 妻有ＳＣ店（合同会社麺家万太郎）） |
| kacoms.co.jp | カコムス株式会社 | Azure Data Factory、Power BI | 用語#033（パーソルビジネスプロセスデザイン株式会社） |
| kagoya.jp | KAGOYA JAPAN Inc. | Forguncyプラン・FLEX / ベアメタルサーバー | 用語#036（武田病院グループ）<br>用語#067（株式会社エス・イー・シー・ハイテック） |
| keigan-motor.com | **未登録** | KeiganALI | #033（株式会社ホリゾン） |
| keng.co.jp | 株式会社キューキエンジニアリング | EAST2 | 用語#052（（非公開）） |
| keywalker.co.jp | 株式会社キーウォーカー | Tableau | 用語#033（株式会社アダストリア） |
| keywordfinder.jp | 株式会社ディーボ | キーワードファインダー | 用語#031（株式会社ホワイト・ベアーファミリー） |
| kickflow.com | 株式会社kickflow | kickflow | 用語#026（JPロジスティクス株式会社）<br>用語#046（JPロジスティクス株式会社） |
| kiscl.co.jp | 共栄情報システム株式会社 | WMS/400 | 用語#068（サンケン ロジスティクス株式会社） |
| kitera-cloud.jp | 株式会社KiteRa | KiteRa Pro・KiteRa Biz | #034（社会保険労務士　荻生労務研究所）<br>#070（株式会社クリアックス）<br>用語#062（株式会社会喜（会喜地域薬局グループ）、株式会社クリアックス） |
| kobelcosys.co.jp | コベルコシステム株式会社 | 現場特化型MESソリューション　実績班長・mcframe原価管理 | #032（田中精密工業株式会社）<br>用語#052（白鶴酒造株式会社、サンコール株式会社）<br>用語#060（田中精密工業株式会社） |
| koden-kk.co.jp | 株式会社恒電社 | 自家消費型太陽光発電システム | 記念日12/25（サン電子工業株式会社） |
| kouei.co.jp | 光英システム株式会社 | 運行管理クラウドサービス・統合輸配送管理システム、車載端末 | #031（ENEOS株式会社）<br>#057（結城運輸倉庫株式会社）<br>用語#038（結城運輸倉庫株式会社、ENEOS株式会社） |
| kurabo.co.jp | クラボウ株式会社 | PG-4 | 用語#071（株式会社南原/株式会社DEPO） |
| kyoceradocumentsolutions.co.jp | 京セラドキュメントソリューションズ株式会社 | Scala | 用語#049（新宿ワシントンホテル（藤田観光株式会社）） |
| kyodonewsprwire.jp | 株式会社共同通信社 | 共同通信PRワイヤー | #069（ライソン株式会社） |
| kyushu-hitachi-systems.co.jp | 株式会社九州日立システムズ | 大裳エンタープライズ 販売管理、EOSオーダーシステム.NET、AI-OCR搭載コンピュータシステム | 用語#072（金属卸売業A社） |
| lanscope.jp | エムオーテックス株式会社 | LANSCOPE エンドポイントマネージャー クラウド版・LANSCOPE サイバープロテクション powered by Aurora Protect、LANSCOPE サイバープロテクション powered by A | 用語#029（岡山市役所、株式会社ユーグレナ）<br>用語#070（医療法人社団煌の会 山下湘南夢クリニック） |
| layers.co.jp | レイヤーズ・コンサルティング株式会社 | PDM | 用語#025（株式会社ヨコオ）<br>用語#044（株式会社ヨコオ） |
| liveon.ne.jp | **未登録** | LiveOn Wearable・LiveOn Wearable、LiveOn RecX | 用語#055（栄幸建設工業株式会社、株式会社大西熱学） |
| logikura.jp | 株式会社ロジクラ | ロジクラ | 用語#068（有限会社アキヤマ） |
| lsi-j.co.jp | **未登録** | J-TAC Pro | 用語#051（株式会社テレビ東京） |
| lucidsoft.jp | ルーシッド株式会社 | リサーチコム | 用語#056（株式会社メディオテック） |
| m2soft.co.jp | 日本エムツーソフト株式会社 | CROWNIX Report Designer、CROWNIX ERS・AUD Platform | 用語#066（双日マリン アンド エンジニアリング株式会社、A学校（外国語学院）） |
| magicmoment.jp | 株式会社Magic Moment | Revenue BPaaS | #064（ラクスル株式会社） |
| mars-tohken.co.jp | 株式会社マーストーケンソリューション | MTS SHOPPING | 用語#064（株式会社柴橋商会） |
| max-com.co.jp | 株式会社マックスコム | BPO | 用語#062（（非公開）） |
| megasoft.co.jp | メガソフト株式会社 | 3Dマイホームデザイナー PRO | 用語#044（エムロード環境造形研究所） |
| meikoshokai.co.jp | 株式会社明光商会 | MSボイスコールNEO Ver.2 | 用語#054（東京都 日野市役所） |
| meitetsucom.co.jp | 株式会社メイテツコム | バス事業者向け日報・収入管理システム | 用語#032（京王電鉄バス株式会社） |
| mi-chat.jp | eNet Solutions Co., Ltd. | Magic Insight for Chatbot | 用語#045（芙蓉総合リース株式会社） |
| microlab.jp | 株式会社マイクロラボ | XCute | 用語#066（株式会社安藤・間） |
| miidas.jp | MIIDAS CO., LTD. | ミイダス | 用語#018（株式会社シンニチ） |
| miitus.jp | International Sports Marketing | MiiT+ | 用語#059（筑波大学蹴球部同窓会茗友サッカークラブ） |
| milmo.jp | **未登録** | ミルモレコーダー | 用語#051（株式会社Lim） |
| mitani-corp.co.jp | 三谷商事株式会社 | Cosmo Finder・e-決裁plus・e2-movE 販売・e2-movE | #007（進工業株式会社）<br>用語#025（国立大学法人金沢大学）<br>用語#034（株式会社ジャクエツ）<br>用語#046（国立大学法人金沢大学）<br>用語#052（瀬戸建設株式会社） |
| mjs.co.jp | 株式会社ミロク情報サービス | DocuCentre-IV、DocuWorks8・Edge Tracker 年末調整申告・ACELINK NX-CE 販売・ACELINK NX-Pro・MJSセキュアストレージサービス、ミリョク！ホームページ作成サービス | 用語#025（梶税理士事務所）<br>用語#030（税理士法人青葉会計 県庁前オフィス）<br>用語#034（社会保険労務士法人 後藤労務管理事務所）<br>用語#039（税理士法人アズール）<br>用語#041（西山会計事務所）<br>用語#062（税理士法人 長谷川税理士事務所） |
| mki.co.jp | 三井情報株式会社 | AssetWatch | 用語#065（スターゼン株式会社） |
| mks.jp | **未登録** | 社労夢 | 用語#030（社会保険労務士法人 山本労務） |
| mmeg.co.jp | 三菱電機メカトロニクスエンジニアリング株式会社 | iQ Care Remote4U | 記念日12/23（株式会社三髙製作所） |
| mobilus.co.jp | モビルス株式会社 | MOBI BOT GenAI | 用語#045（株式会社ファンケル） |
| mori.co.jp | 森ビル株式会社 | 3Dプリンタ | 記念日12/21（森ビル株式会社メディア事業グループ） |
| mr-m.co.jp | 株式会社ミスターマーケティング | ミスターマーケティングのコンサルティング・こどもOffice、こどもSuite・経営コンサルティング・介護施設'丸ごと'ICT化パック | #017（三和ロボティクス株式会社）<br>#066（ゼッタリンクス株式会社、ベストプラネット株式会社）<br>#067（株式会社チュウセツシステム） |
| msd-net.co.jp | 株式会社MINUTES | Medical Web. | 用語#031（株式会社シー・エム・シー） |
| mujin.co.jp | 株式会社Mujin | 通い箱パレタイズロボット、AGV、WCS・MujinOS搭載通い箱デパレタイズロボット・MujinRobotピースピッカー | #033（トヨタ紡織株式会社、（リンクのみ））<br>#037（株式会社松田電機工業所、（リンクのみ））<br>用語#050（エレコム株式会社、（リンクのみ）） |
| musubu-consulting.jp | 株式会社結コンサルティング | 銀行・信金を自社の優秀な営業マンに変える仕組みづくり | #066（バッグメーカーA社） |
| mutumi.co.jp | 株式会社睦システム | むつみの販売、むつみのCTI、むつみの営業日報 | 用語#034（ホームケルン株式会社） |
| myquick.jp | **未登録** | MyQuickクラウド | 用語#025（コーア商事ホールディングス株式会社、株式会社スコープ） |
| n-thermo.co.jp | 株式会社日本サーモエナー | エクオス・リンクス | 記念日12/19（株式会社サンワリネン） |
| naomi.co.jp | 株式会社ナオミ | ピストン充填機 PSZD | 記念日12/22（ウルトラフーズ株式会社） |
| narikoma-group.co.jp | **未登録** | ナリコマ・クックチルサービス・ニュークックチル | #031（特別養護老人ホーム アルテイル宮町）<br>記念日12/24（京都九条病院）<br>#068（弓削病院） |
| ncdc.co.jp | NCDC株式会社 | Amazon Bedrockを用いたRAGアプリケーション | 用語#024（三菱電機株式会社） |
| nexway.co.jp | 株式会社ネクスウェイ | 本人確認・発送追跡サービス | #070（コインチェック株式会社） |
| nhs.co.jp | 日鉄日立システムソリューションズ株式会社 | Paples | 用語#066（丸紅株式会社、株式会社長野県協同電算（JA長野県グループ）） |
| nid.co.jp | 株式会社エヌアイデイ | AI FAQ OHGAI | 用語#045（北海道電力株式会社） |
| njc.co.jp | 日本事務器株式会社 | ウイルスバスタービジネスセキュリティサービス あんしんプラス Managed EDR Option | 用語#070（株式会社タニタ） |
| nskint.co.jp | 日本システム開発株式会社 | コマース21 | 用語#064（株式会社ハードオフコーポレーション） |
| nsksystem.co.jp | 日本製図器工業株式会社 | Artios CAD、Kongsberg XL44 | 用語#044（有限会社ツルミ梱包資材） |
| ntt-tx.co.jp | NTTテクノクロス株式会社 | InfoCabina Cloud BI・Yellowfin・ESB・Salesforce、SkyOnDemand・デジタルサイネージシステム・ForeSight Voice Mining・Amazon Connect / CTBASE/AgentProSMART | 用語#033（株式会社ネクスウェイ、株式会社デンソー）<br>用語#035（全日本空輸株式会社/全日空システム企画株式会社、イーデザイン損害保険株式会社）<br>用語#049（横浜市交通局）<br>用語#051（江戸川区児童相談所はあとポート、カリモク家具株式会社） |
| odyssey-net.jp | 株式会社オデッセイ | SAP SuccessFactors | 用語#042（NTTインテグレーション株式会社、株式会社近鉄百貨店） |
| officebot.jp | ネオス株式会社 | OfficeBot | 用語#045（キンコーズ・ジャパン株式会社、中国SC開発株式会社） |
| ogis-ri.co.jp | 株式会社オージス総研 | eCubenetデータフロー | 用語#035（大阪ガス株式会社） |
| okuma.co.jp | オークマ株式会社 | MULTUS | #031（株式会社しらかわ、（リンクのみ）） |
| onehr.jp | OneHR Co., Ltd. | One人事[タレントマネジメント]・One人事[Publicタレントマネジメント] | 用語#036（株式会社ハイテックシステムズ、上尾市役所）<br>用語#042（大光電機株式会社） |
| oneplat.co.jp | 株式会社Oneplat | oneplat | 用語#057（株式会社ケーユーホールディングス） |
| openpage.jp | 株式会社openpage | openpage | #066（キヤノンマーケティングジャパン株式会社、株式会社Maroo）<br>#067（株式会社SALES ASSET） |
| opt.ne.jp | 株式会社オプト | CRAIS+ | 用語#027（三井不動産商業マネジメント株式会社） |
| optex.co.jp | オプテックス株式会社 | OAM-EXPLORER J、LINK-BT2・WATER it データマネジメントサービス | #033（（非公開））<br>用語#055（某高速道路事務所） |
| optim.co.jp | **未登録** | OPTiM Biz | 用語#029（株式会社スマイルズ（Soup Stock Tokyo）、有限会社弦月商運）<br>用語#038（有限会社弦月商運） |
| orwak.co.jp | オーワックジャパン株式会社 | 圧縮減容機5070HDC | #069（東京都新島村） |
| otasukeman.jp | **未登録** | 勤務シフト作成お助けマン・お助けマン | 用語#048（株式会社麻生 飯塚病院、株式会社ジャックス） |
| p4next.co.jp | 株式会社P4NEXT | P4CLOUD | 用語#052（有限会社渋谷塗装店） |
| pa-consul.co.jp | 株式会社プラスアルファ・コンサルティング | タレントパレット | #041（株式会社松屋フーズホールディングス）<br>用語#036（ヤマト運輸株式会社）<br>用語#042（株式会社マイナビ、岐阜信用金庫） |
| palettecms.jp | 株式会社リーフワークス | Palette CMS | 用語#060（株式会社リスペクト） |
| paypay.ne.jp | PayPay株式会社 | PayPay | #067（株式会社GENDA SEGA Entertainment）<br>用語#059（株式会社GENDA SEGA Entertainment） |
| peakstate.jp | **未登録** | NEXT WAVE LABO | 用語#027（（非公開）） |
| pigeonhearts.co.jp | ピジョン株式会社 | 企業内保育所運営サービス | #068（第一三共株式会社） |
| pol-japan.co.jp | ペネトレイト・オブ・リミット株式会社 | MobiControl | 用語#029（株式会社メディセオ） |
| pranalyzer.jp | **未登録** | PR Analyzer | 用語#033（日本航空株式会社） |
| probance.jp | **未登録** | Probance | 用語#043（GMOリサーチ株式会社） |
| r-ac.co.jp | 株式会社アール・アンド・エー・シー | V-ONEクラウド・Victory-ONE/G4 | 用語#026（株式会社クラウドワークス）<br>用語#057（富士観光開発株式会社） |
| r25.jp | 株式会社CAM | TOUCH POINT BI・来客予測システム・POSレジ・IoTセンサー・BI分析ツール | 用語#033（有限会社ぼたん（神田ぼたん））<br>用語#037（ゑびや大食堂（株式会社EBILAB傘下）） |
| rakurakumeisai.jp | 株式会社ラクス | 楽楽明細 | #070（株式会社ハイパー）<br>用語#057（株式会社ハイパー） |
| rakus.co.jp | 株式会社ラクス | 楽楽勤怠 | 用語#007（株式会社文英堂）<br>用語#009（東邦流通システム株式会社、羽田空港サービス株式会社） |
| rakushifu.jp | SmartHR, Inc. | らくしふ | 用語#048（株式会社中島屋ホテルズ（焼津グランドホテル）、株式会社ラフダイニング） |
| rdsoftware.co.jp | 株式会社R&Dソフトウエア | 清掃回数・経費管理システム | 用語#028（株式会社アクションパワー） |
| regi-less.jp | 株式会社ネットスターズ | セルフレジ/セルフ券売機・レジレスプラットフォーム | 用語#037（ラーメン暖暮、富士河口湖リゾートホテル） |
| renaissance-gt.jp | 株式会社コンフォートジャパン | ルネチェア | #067（LEGLIGE SALON） |
| resource-sharing.co.jp | 株式会社リソース・シェアリング | CS-Cart 国際版 | 用語#064（Fête du Café） |
| rg-saga.co.jp | **未登録** | S-WMS | 用語#068（メーカーB社） |
| rolanddg.co.jp | ローランド ディー.ジー. 株式会社 | Roland DG Assemble | #032（合資会社菅沼製作所）<br>用語#032（モリマーコンポジット株式会社）<br>用語#060（株式会社河合光機） |
| ryobi.co.jp | 株式会社両備システムズ | ARCACLAVIS Ways | 用語#058（富士市） |
| ryogeisya.co.jp | 株式会社凌芸舎 | LINE WORKS | 用語#026（株式会社フィール・アド） |
| saeilo.co.jp | 株式会社セイロジャパン | Cimatron、Pform・Cimatron・GO2cam、NCSIMUL | 記念日12/21（株式会社伊吹機械）<br>用語#044（TKモールド&エンジニアリング社、株式会社オオツカハイテック） |
| saireco.jp | Active and Company Ltd. | sai*reco | 用語#030（おはようキッズ株式会社） |
| sales-marker.jp | 株式会社Sales Marker | Sales Marker | 用語#051（株式会社ネオキャリア） |
| salesrenovation.jp | 株式会社エムエム総研 | インサイドセールス人材派遣・育成サービス | 用語#043（キューアンドエー株式会社） |
| satori.marketing | 株式会社SATORI | SATORI | 用語#043（株式会社関東製作所、富国生命保険相互会社） |
| sbi-bs.co.jp | 株式会社SBIビジネス・ソリューションズ | 経費BANK | 用語#028（株式会社理学ボディ、株式会社tracks） |
| sbpayment.jp | SBペイメントサービス株式会社 | SBペイメントサービス 店舗向け決済サービス | 用語#059（環境省 新宿御苑管理事務所） |
| scala-com.jp | 株式会社スカラコミュニケーションズ | i-ask | 用語#061（株式会社ノーリツ、GMOサイバーセキュリティ byイエラエ株式会社） |
| science.co.jp | 株式会社ヒューマンサイエンス | sAI Search | 用語#061（UTグループ株式会社） |
| scsksecurity.co.jp | SCSKセキュリティ株式会社 | Catoクラウド | 用語#047（クレジットエンジン株式会社、岩瀬コスファ株式会社） |
| scskserviceware.co.jp | SCSKサービスウェア株式会社 | ナレッジシステム | 用語#061（パナソニック産機システムズ株式会社） |
| seagreen.co.jp | 株式会社シーグリーン | 評価ポイント・スマイル評価＋モチベーション package | 用語#036（（非公開）、株式会社SENSTYLE） |
| seikotrust.jp | セイコーソリューションズ株式会社 | かんたん雇用契約forクラウド・融資クラウドプラットフォーム・eviDaemon | 用語#030（三菱UFJモルガン・スタンレー証券株式会社）<br>用語#040（池田泉州銀行、公益財団法人医用原子力技術研究振興財団） |
| senoh.jp | セノー株式会社 | BIG ASS FANS | #031（グラン・スポール 八幡） |
| serverless.co.jp | Serverless Operations, Inc. | Make-Minutes | 用語#051（戸田建設株式会社） |
| serverworks.co.jp | 株式会社サーバーワークス | Generative AI Use Cases・AWS・AWS Transit Gateway・Amazon Web Services・Amazon Connect、クラウドコンタクトワークスペース・Amazon Connect・Amazon WorkSpaces・Amazon FSx for Windows | 用語#024（ZACROS株式会社）<br>用語#041（ササキ株式会社、公益財団法人ジャパン・スタッドブック・インターナショナル（JAIRS））<br>用語#047（株式会社全農ビジネスサポート）<br>用語#049（株式会社医療情報基盤）<br>用語#051（株式会社ヤオコー）<br>用語#056（株式会社ファミリーマート）<br>用語#058（横河電機株式会社）<br>用語#064（株式会社久原本家グループ）<br>用語#067（株式会社永谷園ホールディングス） |
| sg-systems.co.jp | SGシステム株式会社 | Biz-AI×OCR | 用語#039（新潟県村上市） |
| shanon.co.jp | **未登録** | SHANON MA | 用語#043（株式会社レイメイ藤井） |
| sheetmetal.amada.co.jp | 株式会社アマダ | HG-1003ATC | 用語#044（株式会社フジサキ、田中産業株式会社、株式会社佐藤電機製作所、株式会社内田製作所） |
| shi.co.jp | 住友重機械工業株式会社 | KeiganALI | #033（株式会社ホリゾン） |
| shinwart.co.jp | 鈴与シンワート株式会社 | S-PAYCIAL with 電子給与明細 | 用語#007（ヤマトサカナ株式会社） |
| sinclo.jp | **未登録** | sinclo | 用語#045（株式会社サガシキ） |
| sizsan.co.jp | 株式会社静岡産業社 | BellaBot | #033（株式会社五味八珍） |
| skydiv.jp | Ｓｋｙ株式会社 | SKYDIV Desktop Client | 用語#058（豊橋信用金庫） |
| smaregi.jp | 株式会社スマレジ | スマレジ | 用語#037（株式会社ザファーム、株式会社yutori） |
| smarthr.jp | SmartHR, Inc. | SmartHR | 用語#030（鴻池運輸株式会社、株式会社マッシュホールディングス） |
| smartocr.jp | **未登録** | スマートOCR | 用語#039（株式会社米澤商事、株式会社四電工） |
| smartread.jp | Cogent Labs Inc. | SmartRead | 用語#039（株式会社阪急交通社、株式会社ウェルネス） |
| smbc-cloudsign.co.jp | SMBCクラウドサイン株式会社 | SMBCクラウドサイン | #049（株式会社伊予銀行）<br>#070（株式会社武蔵野銀行）<br>用語#040（神戸市、アイナックフットボールクラブ株式会社） |
| smfl.co.jp | 三井住友ファイナンス&リース株式会社 | 売掛保証サービス「リスクマネジメントプラン」 | 用語#069（（非公開）） |
| softcreate.co.jp | 株式会社ソフトクリエイト | Safe AI Gateway・X-point Cloud・Microsoft 365、SCCloud 365・SCCloud 365・SCCloud 365 Enterprise | 用語#027（扶桑化学工業株式会社）<br>用語#046（イオンペット株式会社）<br>用語#053（公益財団法人 福島県保健衛生協会）<br>用語#067（株式会社イデラキャピタルマネジメント）<br>用語#070（株式会社S-FIT） |
| softes.co.jp | Softes Co.,Ltd. | SAP S/4HANA・SAP ERP | 用語#002（日研フード株式会社、社会福祉法人 聖隷福祉事業団） |
| soliton.co.jp | 株式会社ソリトンシステムズ | Zao ウェアラブル / Zao Cloud サービス | 用語#055（オオノ開發株式会社） |
| sparkresearch.jp | Spark Research, Inc. | Spark Research | 用語#027（アサヒビール株式会社） |
| spokes-online.jp | 株式会社Bloom Act | SPOKES | #066（日本通運株式会社） |
| sppm.jp | **未登録** | SPPM 3.0、クラウド電話帳 | 用語#029（株式会社ウエスコ） |
| ssilab.co.jp | 株式会社エスエスアイ・ラボ | SSI Ultra VDI Cloud、UC for BIMcloud | 用語#058（株式会社イチケン） |
| staple.jp | Staple LLC | Staple | 用語#028（エムエスシージャパン株式会社） |
| stjg.jp | **未登録** | IP500H、IP500G | 用語#038（佐渡国際トライアスロン大会） |
| stratasys.co.jp | Stratasys | Stratasys Fortus 380mc 3D printer | 記念日12/21（Hager Group） |
| sunjunior.co.jp | **未登録** | 自家消費型太陽光発電システム・蓄電池システム | 記念日12/25（日穀製粉株式会社 軽井沢工場） |
| sunnyltd.co.jp | サニー・トレーディング株式会社 | MSA FL500-H2 火炎検知器・サニタリードラムポンプ | 記念日12/20（（非公開））<br>記念日12/22（（非公開）） |
| sunplan.co.jp | 株式会社サンプランソフト | TRADING-SD・TRADING-EL | 用語#034（株式会社エス・ティ・ジャパン）<br>用語#066（株式会社ドギーマンハヤシ） |
| supportas.co.jp | サポータス（fmsolution.supportas.co.jp） | FileMaker、ChatGPT API連携、SuperSaas連携・Claris FileMaker | 用語#027（医療法人植谷医院）<br>用語#034（株式会社EFAラボラトリーズ） |
| takachiho-kk.co.jp | 高千穂交易株式会社 | RFIDシステム | #008（佐川グローバルロジスティクス株式会社） |
| tam-tokyo.co.jp | 株式会社東京自働機械製作所 | カートナー、段ボールケーサー | 記念日11/22（松尾製菓株式会社/チロルチョコ株式会社） |
| tdse.jp | TDSE株式会社 | 架空送電線診断システム | 用語#065（東京電力パワーグリッド株式会社） |
| teachme.jp | **未登録** | Teachme Check | 用語#065（三島食品株式会社） |
| techs-s.com | 株式会社テクノア | BtoBプラットフォーム 受発注 for 製造業 | 用語#072（アイコクアルファ株式会社） |
| techsword.co.jp | 株式会社TechSword | TechSword Vision | 記念日11/22（株式会社榮太樓總本鋪） |
| techvan.co.jp | テクバン株式会社 | VMware Workspace ONE・Cariot・Zscaler | 用語#029（アポプラスステーション株式会社）<br>用語#038（協和物産株式会社）<br>用語#053（テクバン株式会社） |
| timespay.jp | **未登録** | Times PAY | 用語#059（博多居酒屋ばかちん） |
| tinkermode.jp | MODE, Inc. | BizStack・MODE BizStack・MODE Sensor Cloud | 記念日12/20（戸田建設株式会社）<br>用語#038（JR東日本スタートアップ株式会社）<br>用語#055（戸田建設株式会社、株式会社ニチレイ・ロジスティクスエンジニアリング） |
| tohknet.co.jp | 株式会社トークネット | マネージドUTMレンタルサービス、Think VPN、TOCN、仙台中央データセンター | 用語#047（上野株式会社） |
| toma.co.jp | ＴＯＭＡコンサルタンツグループ株式会社 | 勤怠管理システム | 用語#009（宮川電気通信工業株式会社） |
| tomorui.jp | 株式会社Riparia | ともるい | #069（楯の川酒造） |
| toppan-edge.co.jp | **未登録** | AIRPOST | 用語#062（浦河町） |
| toray-acs.co.jp | 東レACS株式会社 | Pattern Magic 3D | 用語#044（国際ビジネスファッション専門学校） |
| totec-sangyo.jp | トーテックアメニティ株式会社 | Asprova APS・Forguncy・ASTERIA Warp、MotionBoard・ASTERIA Warp | #032（共和薬品工業株式会社）<br>#070（株式会社滋賀レイクスターズ）<br>用語#033（宇部エクシモ株式会社）<br>用語#035（東海模型株式会社）<br>用語#060（共和薬品工業株式会社） |
| towaeng.co.jp | 東和エンジニアリング株式会社 | リアルタイム情報発信システム | 用語#049（筑波大学） |
| trabox.ne.jp | トラボックス株式会社 | トラボックス | 用語#069（日信運輸株式会社） |
| trackers.jp | 株式会社GISupply | TR-313J | 用語#038（（非公開）） |
| tryhatch.co.jp | GMO TECH株式会社 | MEOチェキ | 用語#031（株式会社ヘッドライト） |
| uhuru.co.jp | 株式会社ウフル | Salesforce、カミレス、帳票DX | 用語#062（埼玉県庁） |
| unifinity.co.jp | 株式会社ユニフィニティー | Unifinity | 用語#032（株式会社ほくやく） |
| updata.co.jp | アップデータ株式会社 | Secure Back | 用語#041（和歌山県教育委員会） |
| upr-net.co.jp | ユーピーアール株式会社 | 遠隔監視ソリューション | #031（（非公開）） |
| upward.jp | UPWARD株式会社 | UPWARD | 用語#022（日本リカー株式会社、セントケア・ホールディング株式会社）<br>用語#032（トーソー株式会社、日本リカー株式会社）<br>用語#038（トーソー株式会社） |
| usen.com | 株式会社USEN | USENサイネージ | 用語#049（株式会社パリミキ） |
| ushio.co.jp | ウシオ電機株式会社 | NovaTru CHROMAシリーズ | 記念日12/23（S社） |
| usonar.co.jp | ユーソナー株式会社 | ユーソナー | 用語#043（AGC株式会社） |
| valueagent.co.jp | 株式会社バリューエージェント | SEOに強い集団ホームページ制作、WEBコンサルティング | 用語#031（秀英会） |
| wanbishi.co.jp | 株式会社ＮＸワンビシアーカイブズ | AI-OCR×BPO | 用語#039（日本通運株式会社） |
| wex.co.jp | 新日本ウエックス株式会社 | ベッドリネンサービス | 記念日12/19（株式会社ベストライフ） |
| winactor.com | NTT DATA JAPAN CORPORATION | つなぎAI・Dify | 用語#027（ヒューマンリソシア株式会社、みずほフィナンシャルグループ） |
| wit-inc.jp | 株式会社ウィット | BtoBウェブマーケティングコンサルティング | #064（株式会社TKC） |
| workato.jp | Workato | Workato | 用語#035（株式会社出前館） |
| works-hi.co.jp | Works Human Intelligence Co., Ltd. | COMPANY 雇用手続管理・COMPANY Talent Management | 用語#030（ヤマハ発動機ビズパートナー株式会社）<br>用語#042（トピー工業株式会社） |
| workstyling.jp | **未登録** | WORKSTYLING | #068（資生堂ジャパン株式会社） |
| wowtalk.jp | KINGSOFT JAPAN, INC. | WowTalk・WowTalk AI | 用語#026（株式会社庫や、マツハヤ・コーポレーション株式会社）<br>用語#027（株式会社NAAリテイリング） |
| xeye.jp | Y'S LAB INC. | Xeye | 用語#001（戸田建設株式会社 成田工場）<br>用語#038（株式会社タダノエステック、株式会社CSオートディーラー） |
| yco.co.jp | 株式会社ヤマシタ | 病院リネンサプライ | 記念日12/19（聖路加国際病院） |
| yotpo.jp | **未登録** | YOTPO | #063（株式会社銀座千疋屋） |
| yu-jin.co.jp | 株式会社佑人社 | 成績票Web返却サービス | #070（東山中学・高等学校） |
| zendesk.co.jp | Zendesk Japan | Zendesk AI・Zendesk | 用語#045（akippa株式会社）<br>用語#061（株式会社アンドエスティHD、NTTアドバンステクノロジ株式会社） |
| zest.jp | 株式会社ゼスト | ZEST | 用語#048（Startry株式会社（ホームケアつっち）） |
| クラウドトーマス.jp | **未登録** | クラウドトーマス | 用語#068（株式会社オーレック） |

## 連絡済み・削除依頼なし

| 提供元 | 会社名 | 連絡日 | サービス | 記事（導入企業） |
|---|---|---|---|---|
| 100inc.co.jp | 株式会社100 | 2026-11-27（推定） | HubSpot CRM | 用語#010（京都芸術大学附属高等学校、（リンクのみ）） |
| 308-al.co.jp | 株式会社サワヤ | 2026-10-23（推定） | 冷えルーフ | #020（シチズン生活協同組合ほか複数）<br>#038（シチズン生活協同組合ほか複数） |
| 3s-corp.co.jp | 株式会社スリーエスコーポレーション | 2026-10-28（推定） | 無溶剤UVコーティング | #023（株式会社日本ツクリダス） |
| aand.co.jp | 株式会社アクティブ アンド カンパニー | 2026-12-14 | 新入社員研修 | 用語#021（昭和西川株式会社） |
| ababa.co.jp | **未登録** | 2026-10-12（推定） | ABABA | #011（株式会社TYL）<br>#014（ディップ株式会社、プレミアグループ株式会社） |
| achievement-hrs.co.jp | アチーブメントHRソリューションズ株式会社 | 2026-11-02（推定） | 人材育成研修・OJT支援サービス・育成担当者向けOJT研修・若手女性営業研修 | #026（東亜電気工業株式会社）<br>用語#015（積水ハウス株式会社） |
| acuity-inc.co.jp | アキュイティー株式会社 | 2026-11-16 | OptiTrack、SKYCOM・BC-Creation、BC-Detection・OptiTrack | 記念日11/21（（非公開））<br>#043（（非公開））<br>#062（住友ゴム工業株式会社（DUNLOP）） |
| afi.co.jp | 株式会社AFIテクノロジー | 2026-11-16 | ELESTA PixeeMo・ELESTA® PixeeMo® | #043（アルプスウォーター株式会社、（リンクのみ）） |
| afrel-robotics.jp | 株式会社アフレル | 2026-11-09 | 協働ロボットアーム | #037（ウエルダー北沢） |
| agri-note.jp | **未登録** | 2026-12-01 | アグリノート | 記念日12/5（株式会社若狭の恵） |
| ags.co.jp | ＡＧＳ株式会社 | 2026-11-30 | Neuro Watcher | #055（B社） |
| ai-market.jp | BizTech株式会社 | 2026-11-18 | AIエージェント型ボイスボット | #048（SBIいきいき少額短期保険株式会社） |
| alibaba.co.jp | アリババ株式会社 | 2026-10-20（推定） | Alibaba.com | #017（株式会社香月園） |
| all-e-support.jp | 株式会社エデュテイメントプラネット | 2026-12-03 | GRONIA plus・GRONIA plus ハラスメント防止シリーズ | 用語#014（株式会社プラネット、積水樹脂株式会社） |
| amano.co.jp | アマノ株式会社 | 2026-10-02（推定） | TimeP@CK-iC・TimeP@CK-iCⅣ、サッと勤怠・TimeP@CK・TimeP@CK-iCⅣ・TimeP@CK Professional・TimePro-VG | #005（株式会社梅林）<br>#034（原口社会保険労務事務所、籏興行株式会社 シネスイッチ銀座）<br>用語#007（林総事株式会社）<br>用語#009（東京女子医科大学、森永乳業株式会社） |
| andpad.jp | **未登録** | 2026-10-01（推定） | ANDPAD請求管理・ANDPAD・ANDPAD遠隔臨場・ANDPAD施工管理、ANDPAD引合粗利管理・ANDPAD / ANDPAD BPO | #004（佐藤工業株式会社、株式会社乃一、不動産SHOPナカジツ）<br>#005（株式会社玄翁、株式会社ビーバーリフォーム）<br>#006（株式会社タカラベ）<br>#007（株式会社大勝）<br>#009（株式会社カスケホーム、東洋冷熱工業株式会社）<br>#013（株式会社ナミキ）<br>#020（株式会社親広産業）<br>用語#002（株式会社CONY JAPAN（リフォーる））<br>用語#007（株式会社CONY JAPAN（リフォーる））<br>#052（川上塗装工業株式会社）<br>用語#019（平松建築株式会社） |
| armg.jp | 株式会社アドバンテッジリスクマネジメント | 2026-10-01（推定） | アドバンテッジ スマートケア・アドバンテッジ ピディカ・アドバンテッジ ウェルビーイングDXP・アドバンテッジ タフネス｜TOUGHNESS EQ 感情マネジメント力向上研修・アドバンテッジ ウェルビーイング DXP、アドバンテッジ タフネス、アドバンテッジ 健康経営支援サービス | #004（伊藤組土建株式会社）<br>#018（トヨタコネクティッド株式会社）<br>#036（清原株式会社、日本トーター株式会社、株式会社 エフテック）<br>用語#018（トヨタコネクティッド株式会社、清原株式会社）<br>#061（住友生命保険相互会社） |
| artbrains.co.jp | 株式会社アートブレインズ | 2026-12-14 | YouTube運用代行・コンサルティング | #065（石田節子着付け呉服店） |
| ascendlogi.co.jp | アセンド株式会社 | 2026-12-01 | ロジックス | #057（有限会社 川上運輸） |
| atsumel.jp | 株式会社atsumel | 2026-12-14 | Salesforce | 用語#022（株式会社sumarch） |
| awapaper.co.jp | 阿波製紙株式会社 | 2026-11-26 | M-thermo断熱材 | 記念日11/27（日昌株式会社） |
| ba-net.co.jp | ビジネス・アソシエイツ株式会社 | 2026-11-13 | Plaza-i | 用語#004（SocioFuture株式会社） |
| basesystem.co.jp | 株式会社ベースシステム | 2026-10-22（推定） | MOTORJIM | #019（株式会社アキヅキ） |
| bcp-kke.jp | 株式会社構造計画研究所 | 2026-10-14（推定） | 建物被害モニタリングシステム・制震補強設計・シミュレーション・動的解析による耐震補強設計コンサルティング | #013（株式会社豊田自動織機）<br>#044（株式会社豊田自動織機）<br>用語#013（株式会社豊田自動織機）<br>記念日12/18（三菱電機株式会社） |
| betterbound.jp | **未登録** | 2026-11-26 | YARIKIRI | #049（株式会社大林組） |
| biztel.jp | **未登録** | 2026-11-19 | BIZTEL コールセンター・BIZTEL コールセンター アウトソーシングオプション・BIZTEL コールセンター / BIZTEL モバイル | 用語#004（フィブロ製薬株式会社）<br>用語#005（ピー・シー・エー株式会社、株式会社きちり）<br>用語#006（株式会社リンクアカデミー、三菱鉛筆株式会社）<br>用語#010（株式会社ニデック）<br>#064（アイチケット株式会社） |
| bluebean365.jp | 株式会社ソフツー | 2026-10-19（推定） | BlueBean | #016（株式会社チェスコムコールセンターソリューションズ）<br>用語#005（株式会社チェスコムコールセンターソリューションズ）<br>用語#006（株式会社バトン、株式会社SIMPLATT） |
| bluememe.jp | 株式会社BlueMeme | 2026-12-11 | OutSystems | 用語#019（株式会社AOI Pro.） |
| border.co.jp | ボーダー株式会社 | 2026-11-05（推定） | BORDER | #029（株式会社Gengo） |
| break-smoke.jp | 株式会社コソド | 2026-12-11 | BREAK | #064（フロンティア株式会社） |
| buddymarketing.co.jp | バディマーケティング株式会社 | 2026-11-27 | SATORI、バディコネクト | 用語#010（株式会社レコモット） |
| buildee.jp | **未登録** | 2026-10-01（推定） | Buildee・Buildee3サービス | #004（鹿島建設株式会社、株式会社桑原組） |
| businessbridge.jp | ビジネスエンジニアリング株式会社 | 2026-10-19（推定） | Business b-ridge | #016（村田機械株式会社） |
| businesscoach.co.jp | ビジネスコーチ株式会社 | 2026-12-14 | イネーブラー | 用語#021（ソニーネットワークコミュニケーションズ株式会社） |
| canon-its.co.jp | キヤノンITソリューションズ株式会社 | 2026-12-03 | Moodle2.0系 | 用語#014（東京理科大学） |
| cashmo.jp | **未登録** | 2026-10-19（推定） | Cashmo | #016（株式会社アウローラ、アップシードビーンズ株式会社）<br>用語#004（テージー株式会社）<br>#055（株式会社立花工業） |
| casio-human-sys.co.jp | カシオヒューマンシステムズ株式会社 | 2026-11-20 | 人事統合システム ADPS・ADPS 勤怠システム | 用語#007（株式会社西松屋チェーン）<br>用語#009（東京センチュリー株式会社） |
| casting-one.jp | CastingONE Inc. | 2026-11-27 | CastingONE | 用語#010（ライクワークス株式会社（現：ライクスタッフィング株式会社））<br>#051（GAライフケア株式会社、ライクワークス株式会社（現：ライクスタッフィング株式会社））<br>用語#020（GAライフケア株式会社、株式会社H4） |
| casty-app.jp | coludus Inc. | 2026-10-15（推定） | Casty | #014（株式会社ワントゥワン東京） |
| cccbiz.jp | Vポイントマーケティング株式会社 | 2026-12-08 | 応援型Vポイントカード | #062（トライフープ岡山） |
| ccinnovation.co.jp | 株式会社CCイノベーション | 2026-11-16 | デジタルマーケティングコンサルティング・採用特化型ホームページ制作・Indeedの新規整備・M&Aアドバイザリー・サイボウズoffice | #042（城西運輸機工株式会社）<br>#051（株式会社髙田鉄工）<br>記念日12/10（A社（譲渡会社））<br>用語#016（YAMAZAKIグループ（株式会社山﨑組、山﨑商事株式会社）） |
| ccs1981.jp | 中央コンピューターサービス株式会社 | 2026-10-26（推定） | 大学の時間割編成ソリューション・大学の時間割 | #021（創価大学） |
| ciftr.jp | **未登録** | 2026-11-09 | シフター | #035（溶岩焼肉 牛楽 鶴田町店） |
| ckd.co.jp | CKD Corporation | 2026-10-29（推定） | パワフルアーム PAW・パワフルアーム | #024（髙藏工業株式会社）<br>#056（因幡電機産業）<br>#060（岐阜キャビネット株式会社） |
| classi.jp | **未登録** | 2026-10-26（推定） | Classi | #021（東海大学付属高輪台高等学校・中等部） |
| cloud-ace.jp | クラウドエース株式会社 | 2026-11-30 | BigQuery、Looker Studio・Google Cloud・Vertex AI | 用語#011（株式会社有隣堂、関西エアポート株式会社）<br>#058（大東建託パートナーズ株式会社）<br>#062（株式会社mediba） |
| cloudgate.jp | International Systems Research Co., Ltd. | 2026-11-26 | CloudGate UNO | 用語#008（株式会社AOB慧央グループ（現：株式会社アルソア慧央グループ）） |
| cloudpack.jp | KDDIアイレット株式会社 | 2026-11-18 | AWS・Gemini Enterprise Agent Platform・Google Cloud Agent Development Kit / Vertex AI / Cloud Run・Google Cloud | #047（洲本市）<br>#048（KDDIアイレット株式会社）<br>用語#013（トヨタ自動車株式会社）<br>#054（KDDIアイレット株式会社）<br>#058（株式会社ラクト・ジャパン、KDDIアイレット株式会社、株式会社メトロアドエージェンシー） |
| cloudpark.jp | 京都電子計算株式会社 | 2026-12-14 | 自治体向けRPA配信サービス | 用語#023（愛知県岡崎市） |
| cloudsign.jp | 株式会社Bengo4.com | 2026-09-30（推定） | CloudSign by CloudSign・CloudSign・クラウドサイン カンリ・クラウドサイン・クラウドサイン、MAKE for kintone・クラウドサイン、クラウドサインMAKE for kintone | #003（株式会社find、フィードバイエックス株式会社、ディーブイエックス株式会社）<br>#004（株式会社J.フロントプライムスペース）<br>#006（Fast Fitness Japan、株式会社Fast Fitness Japan）<br>用語#003（Fast Fitness Japan、株式会社Fast Fitness Japan） |
| cognex.com | **未登録** | 2026-11-17 | In-Sight 5000シリーズ ビジョンシステム・In-Sight 8000・VisionPro・In-Sight マシンビジョンシステム | 記念日11/21（JST）<br>#046（Drache Umwelttechnik GmbH）<br>記念日11/30（Laser Cheval）<br>記念日12/4（Eli Lilly and Company） |
| conct.jp | CO-NECT株式会社 | 2026-10-13（推定） | CO-NECT | #012（多生堂、（リンクのみ）） |
| connecty.co.jp | 株式会社コネクティ | 2026-12-01 | CMS on Demand | 用語#012（株式会社パリミキホールディングス） |
| coolex.jp | 株式会社鎌倉製作所 | 2026-10-29（推定） | COOLEX-Pro | #024（日本フルハーフ株式会社 厚木工場）<br>#038（日本フルハーフ株式会社 厚木工場） |
| coteam.jp | 株式会社FAZOM | 2026-10-05（推定） | コチーム・1on1・マネジメント研修 | #006（株式会社ジョン）<br>#022（全日本空輸株式会社（ANA））<br>用語#021（株式会社Merone） |
| crack-inc.co.jp | crack株式会社 | 2026-11-27 | 魅力発掘プロジェクト・インナーブランディング支援・魅力発掘プロジェクト | #051（有限会社裕進運輸）<br>用語#021（有限会社裕進運輸、株式会社トラストファーマシー） |
| creativehope.co.jp | 株式会社クリエイティブホープ | 2026-12-14 | HubSpot | 用語#022（（非公開）） |
| crotta.jp | 株式会社ルーツ | 2026-11-20 | crotta | 用語#005（株式会社 池の平ホテル&リゾーツ（白樺リゾート池の平ホテル））<br>#052（株式会社アクアイグニス淡路島（AQUAIGNIS Trailer Park）） |
| cstnet.co.jp | 株式会社コンピュータシステム研究所 | 2026-12-07 | ALTA | 用語#015（株式会社中村建設、株式会社四葉建装）<br>用語#019（アイランド株式会社） |
| cybersolutions.co.jp | サイバーソリューションズ株式会社 | 2026-11-18 | CYBERMAIL Σ ST | #047（茨城県五霞町） |
| daiko-xtech.co.jp | DAIKO XTECH株式会社 | 2026-11-20 | Fujitsu テレフォニーソリューション「ソフトウェアPBX」 | 用語#005（株式会社シャルレ） |
| datawise.co.jp | 株式会社データワイズ | 2026-11-18 | Datawise Area Marketer | #047（徳島市） |
| dexi.jp | **未登録** | 2026-12-14 | オフィスデザイン・空間設計サービス | 用語#021（テガラ株式会社） |
| dga.co.jp | 株式会社ディジタルグロースアカデミア | 2026-10-22（推定） | 実践型DX研修プログラム、動画学習プラットフォーム「みんなデ」 | #019（大日精化工業株式会社） |
| dpsj.co.jp | 日本デジタル・プロセシング・システムズ株式会社 | 2026-10-22（推定） | Wowza ClearCaster | #019（株式会社ブルーノート・ジャパン（BLUE NOTE TOKYO）） |
| dsk-ec.jp | 株式会社電算システム | 2026-11-30 | コンビニ収納代行サービス、ゆうちょ振替MT代行サービス | #055（株式会社日本生物科学） |
| dts.co.jp | 株式会社ＤＴＳ | 2026-11-20 | SAP SuccessFactors | 用語#007（ホシザキ株式会社） |
| duplo-seiko.co.jp | デュプロ精工株式会社 | 2026-12-11 | RECOTiO PM-1000 | 記念日12/16（テルモ株式会社） |
| ecomeeting.jp | 株式会社STEC | 2026-10-08（推定） | ECO Meeting CLOUD・ECO Meeting PRO・ECO Meeting | #009（学校法人東北学院）<br>#010（日本赤十字社 大津赤十字病院）<br>#020（本庄市役所）<br>#021（京都府立医科大学） |
| effectual.co.jp | 株式会社エフェクチュアル | 2026-12-14 | Googleマイビジネス | #065（株式会社ヤンサンド） |
| emotion-tech.co.jp | 株式会社エモーションテック | 2026-09-29（推定） | TopicScan・EmotionTech | #002（株式会社インターネットイニシアティブ）<br>#036（株式会社北國銀行（株式会社CCIグループ傘下））<br>用語#018（株式会社北國銀行（株式会社CCIグループ傘下）） |
| endingcareer.co.jp | 株式会社エンディングキャリア | 2026-11-02（推定） | 組織開発コンサルティング | #026（（非公開））<br>#041（T社（情報通信サービス会社）） |
| enecloud.co.jp | エネクラウド株式会社 | 2026-11-27 | 電気管理クラウド | 記念日12/1（株式会社相良製作所） |
| energia.co.jp | 中国電力株式会社 | 2026-10-23（推定） | オンサイト太陽光発電PPAサービス・前川製作所製 空気・水両熱源エコキュート・エネルギー診断・エアリークビューアー | #020（ベルシステクロスプロペラ株式会社ほま、ナカシマプロペラ株式会社）<br>記念日11/26（ミツワデイリー株式会社）<br>記念日12/1（住野工業株式会社）<br>記念日12/3（広島イーグル株式会社）<br>#059（広島イーグル株式会社） |
| erecta.co.jp | エレクター株式会社 | 2026-11-04（推定） | マルチサーブ | #028（医療法人慈風会 あつち葛飾クリニック） |
| exawizards.com | 株式会社エクサウィザーズ | 2026-09-29（推定） | exaBase FAQ・AIを活用した水力発電計画最適化システム | #002（住友ファーマ株式会社）<br>#020（中国電力株式会社） |
| expoline.jp | DIGITAL EXPERIENCE, INC. | 2026-11-03（推定） | EXPOLINE | #027（株式会社大塚商会）<br>用語#017（株式会社大塚商会） |
| fa.omron.co.jp | **未登録** | 2026-11-10 | 現場データ活用サービス i-BELT、マシンオートメーションコントローラ・i-BELT・高速CT型X線自動検査装置・オムロン協調ロボット TMシリーズ・現場データ活用サービス i-BELT・VT-S730・溶接工程向け近接センサ E2EW-Q・工程管理トレーサビリティシステム | #040（オムロン株式会社）<br>記念日11/20（YKK AP株式会社）<br>記念日11/21（株式会社ホックス）<br>記念日11/24（株式会社有川製作所）<br>#046（オムロン野洲工場）<br>記念日11/30（ジャパン・イーエム・ソリューションズ株式会社）<br>記念日12/1（株式会社アルバック）<br>記念日12/3（オムロン株式会社）<br>記念日12/6（Omron Microscan Systems（オムロン マイクロスキャンシステムズ、OCR））<br>用語#013（株式会社アルバック）<br>#053（（非公開））<br>記念日12/11（オムロンヘルスケア）<br>用語#017（オムロン綾部工場）<br>#059（株式会社ホックス）<br>#061（Omron Microscan Systems（オムロン マイクロスキャンシステムズ、OCR）） |
| fastaccounting.co.jp | **未登録** | 2026-09-28（推定） | Remota・Remota、Robota | #001（日清食品ホールディングス株式会社）<br>#003（味の素フィナンシャル・ソリューションズ株式会社、株式会社阪急アクトフォー（エイチ・ツー・オー リテイリングのグループ企業向けシェアードサービス提供）、BIPROGY株式会社）<br>用語#004（味の素フィナンシャル・ソリューションズ株式会社） |
| fastaccounting.jp | **未登録** | 2026-09-28（推定） | 領収書Robota | #001（株式会社エフアンドエム） |
| fastseries.jp | テクマトリックス株式会社 | 2026-09-29（推定） | FastHelp、FastAnswer・FastHelp, FastAnswer・FastHelp・FastHelp / FastAnswer / FastGenie | #002（日本コープ共済生活協同組合連合会、株式会社日立システムズ）<br>用語#006（株式会社ジェイエイシーリクルートメント、セック株式会社）<br>用語#010（株式会社日立システムズ）<br>#058（株式会社キタック販売） |
| fcs.co.jp | 福島コンピューターシステム株式会社 | 2026-11-19 | kintone × モジトリ | 用語#003（ISS山崎機械） |
| ferret-one.com | **未登録** | 2026-10-05（推定） | ferret One | #006（株式会社エルテス）<br>#015（株式会社 識学、株式会社新菱）<br>#016（株式会社ネクスウェイ）<br>#017（株式会社キトー）<br>#064（株式会社リンクアンドモチベーション） |
| fielding.co.jp | NECフィールディング株式会社 | 2026-11-18 | NECデータセンターサービス・NEC北海道データセンター | #044（道路工業株式会社） |
| flywheel.jp | 株式会社フライウィール | 2026-12-02 | Conata®・Conata™️ Discovery Recommend | #058（株式会社デンソーテン）<br>#061（塩野義製薬株式会社、株式会社集英社） |
| focus-cloud.jp | **未登録** | 2026-10-02（推定） | フォーカス給与明細クラウド | #005（株式会社山下商会）<br>#034（税理士法人フィデス会計社） |
| forbis.jp | 株式会社フォービス | 2026-11-13 | Vegas | 用語#005（株式会社DECENCIA）<br>用語#002（株式会社DECENCIA） |
| forecastflow.jp | **未登録** | 2026-11-30 | yomiuri ONE | 用語#011（読売新聞社） |
| form.run | Basic Inc. | 2026-11-03（推定） | formrun | #027（株式会社トモダ企画）<br>用語#020（株式会社うるる）<br>#062（有限会社雅興産）<br>#064（株式会社Hubble） |
| freee.co.jp | freee株式会社 | 2026-09-30（推定） | freee会計、freee人事労務、freeeカー Unlimited、freee-mcp・freee会計、freee人事労務、freeeカード Unlimited・freee人事労務・freee会計、freee給与、freee税務申告・freee会計、freee人事労務、freee申告・freee会計、freee人事労務、freee業務委託管理、freee販売、freee工数管理、freeeIT管理・freee人事労務、freee勤怠管理Plus・freee人事評価、freeeサーベイ、freee Eラーニング・freee請求書・freee会計、freee人事労務、freeeカード | #003（レンジャーシステムズ株式会社、（リンクのみ））<br>#006（斐紋中央建工株式会社、（リンクのみ）、札幌中野冷機株式会社）<br>#034（西老資税理士事務所、（リンクのみ）、西村賀彦税理士事務所）<br>用語#004（株式会社LIG、（リンクのみ））<br>用語#009（社会福祉法人ハマノ愛生会）<br>#054（レンジャーシステムズ株式会社）<br>用語#018（株式会社ダイナモアミューズメント）<br>記念日12/16（キンキダンボール株式会社）<br>#063（株式会社小善本店） |
| fs-farm.co.jp | 株式会社フレックスシステムファーム | 2026-10-02（推定） | 検品君 | #005（株式会社マキノ）<br>#024（株式会社マキノ）<br>用語#017（株式会社久慈食品） |
| fujimak.co.jp | 株式会社フジマック | 2026-10-28（推定） | コンビオーブン iCombi Pro・ニュークックチルシステム | #023（株式会社タケエイ）<br>#028（社会福祉法人 桜ヶ丘社会事業協会 桜ヶ丘記念病院） |
| fukudaco.co.jp | 福田交易株式会社 | 2026-11-27 | イージス® SGR | #053（（非公開）） |
| funaisoken.co.jp | 株式会社船井総合研究所 | 2026-11-16 | 経営コンサルティング | #042（ケアシステム株式会社、（リンクのみ）） |
| funfo.jp | **未登録** | 2026-12-07 | funfo | 用語#017（ELLE WORLD） |
| future-shop.jp | 株式会社フューチャーショップ | 2026-12-01 | futureshop omni-channel | 用語#012（株式会社ソラオブトウキョウ） |
| geekplus.jp | 株式会社ギークプラス | 2026-10-07（推定） | ピッキングロボット・PopPick・skylaa | #008（Bosideng、アズワン株式会社）<br>用語#012（プーマ ジャパン株式会社） |
| gembahub.co.jp | 現場Hub株式会社 | 2026-10-01（推定） | 現場Hub | #004（株式会社オーテック）<br>#026（株式会社Forward） |
| gleas.jp | 株式会社JCCH・セキュリティ・ソリューション・システムズ | 2026-10-21（推定） | プライベート認証局 Gléas | #018（豊田自動織機） |
| glory.co.jp | グローリー株式会社 | 2026-10-09（推定） | 離院事故予防システム | #010（公立羽咋病院） |
| good-work-life-toyama.jp | 富山県 | 2026-10-21（推定） | Microsoft365、LINEワークス、グループウェア、クラウドシステム | #018（株式会社アイペック） |
| goriki.jp | 株式会社ゴーリキ | 2026-12-01 | ポストパレット | #056（ナイス（株）相模原市場・相模原営業所） |
| growthseed.jp | 株式会社フルスピード | 2026-11-27 | TikTok運用代行・GrowthDX・Instagramコンサルティングサービス・Webサイト改善サービス「デフォイキ」 | #051（株式会社BONDSグループ、イノデン株式会社）<br>#063（株式会社西川（日本橋西川））<br>#064（日建設計コンストラクション・マネジメント株式会社） |
| gsx.co.jp | グローバルセキュリティエキスパート株式会社 | 2026-12-03 | Mina Secure for Medical | 用語#014（独立行政法人地域医療機能推進機構（JCHO）） |
| guidablejobs.jp | ガイダブル株式会社 | 2026-11-02（推定） | ガイダブル | #026（林土木建設株式会社） |
| hammock.jp | 株式会社ハンモック | 2026-10-14（推定） | AssetView | #013（市原市） |
| handbook.jp | アステリア株式会社 | 2026-10-27（推定） | Handbook | #022（F・O・インターナショナル）<br>用語#015（三和シヤッター工業株式会社、日本ミシュランタイヤ） |
| helicam.jp | HELICAM株式会社 | 2026-12-02 | DJI Dock 3、DJI Matrice 4TD | #059（滝野スズラン公園） |
| hitachi-ies.co.jp | 株式会社日立産機システム | 2026-10-23（推定） | DSP-NEXT®・日立産機システム・HISCREW Gシリーズ | #020（B社（食品製造業））<br>#046（J社）<br>記念日12/11（V社） |
| hitachi-systems-es.co.jp | 株式会社日立システムズエンジニアリングサービス | 2026-11-09 | 物品管理システム | 用語#001（JCOM株式会社） |
| hr-prime.jp | 株式会社パワーエッジ | 2026-10-15（推定） | HR PRIME | #014（株式会社カスタマーリレーションテレマーケティング）<br>#051（税理士法人 総合経営サービス）<br>用語#020（日本赤十字社愛知医療センター名古屋第二病院） |
| hrbase.jp | 株式会社HRbase | 2026-11-30 | HRbase | #054（株式会社真誠） |
| hrbrain.jp | 株式会社HRBrain | 2026-10-05（推定） | HRBrain | #006（天白信用農業協同組合）<br>#036（株式会社日比谷花壇、株式会社ヒューマンアジャスト、株式会社デルタインターナショナル）<br>用語#018（JA三井リース株式会社、株式会社日比谷花壇） |
| hrmos.co | 株式会社ビズリーチ | 2026-12-11 | HRMOSシリーズ | 用語#020（株式会社豊四季不動産） |
| i-abs.co.jp | アマノビジネスソリューションズ株式会社 | 2026-11-18 | CYBER XEED | #045（オーシャル オーシャン シーピング (Japan) 株式会社、（リンクのみ）） |
| i-team.co.jp | アイチーム株式会社 | 2026-12-02 | 生成AI | #058（（非公開）） |
| ichou-system.jp | **未登録** | 2026-12-02 | IchouSystemの製品 | 記念日12/8（航空宇宙部品加工業を手掛ける企業） |
| ielove-cloud.jp | 株式会社いえらぶGROUP | 2026-11-18 | いえらぶCLOUD | #048（HKホーム株式会社）<br>用語#010（株式会社アークス、都市住建株式会社）<br>#056（都市住建株式会社）<br>用語#023（株式会社FT-ハウス） |
| ikekin.co.jp | 池田金属工業株式会社 | 2026-11-30 | ノルトロックワッシャー | 記念日12/2（キユーピー株式会社） |
| imagemagic.co.jp | 株式会社イメージ・マジック | 2026-11-26 | ODPS | 記念日11/29（株式会社和光プロセス） |
| imagers.co.jp | 株式会社イメージャー | 2026-12-07 | Dolphin CT30XP | 用語#017（コーナン商事株式会社） |
| inet.co.jp | 株式会社アイネット | 2026-11-16 | Next Generation EASY Cloud | #042（株式会社WorkVision） |
| info-con.co.jp | インフォコネクト株式会社 | 2026-10-20（推定） | ホームページ制作 | #017（有限会社丸井食品三重工場） |
| info-ligua.jp | **未登録** | 2026-11-02（推定） | Ligoo POS&CRM、EMS-indepth-、Inject Energy | #026（メディカルアース株式会社 だいふく鍼灸整骨院グループ） |
| infocom.co.jp | インフォコム株式会社 | 2026-10-23（推定） | SVF、OpenBOST、NEOSS | #020（株式会社ヤクルト本社） |
| intercom.co.jp | 株式会社インターコム | 2026-10-05（推定） | MaLion | #006（関東商事株式会社） |
| intra-mart.jp | 株式会社イントラマート | 2026-10-01（推定） | intra-mart Accel Platform、intra-mart Accel Applications、AWS・Accel-Mart・intra-mart Accel Platform / IM-BPM・BeAd販売管理システム・ECOASクレームマネジメント・intra-mart Accel Platform・imforce/経費精算ソリューション・intra-mart、Biz∫・intra-mart®・intra-mart・DPS for Sales | #004（地盤ネット株式会社）<br>#008（日本特殊陶業株式会社、大鵬薬品工業株式会社）<br>#009（日精機工株式会社、IDEC株式会社）<br>#021（学校法人 千葉工業大学）<br>#029（ぺんてる株式会社）<br>用語#004（株式会社NTTデータMSE）<br>用語#006（トヨタファイナンス株式会社）<br>用語#002（株式会社NTTデータMSE）<br>用語#007（エクシオグループ株式会社）<br>用語#003（三洋化成工業株式会社、SOMPOホールディングス株式会社（損害保険ジャパン株式会社））<br>記念日12/4（大鵬薬品工業株式会社）<br>用語#016（東レ・メディカル株式会社）<br>用語#022（株式会社ライフドリンク カンパニー、Nクレジットファイナンス株式会社（旧社名 ヤマトクレジットファイナンス株式会社）） |
| iot-robot.jp | 東京都中小企業振興公社（DX推進トータルサポート事業 事務局） | 2026-12-02 | リコー クラウドOCR・RPA | 記念日12/7（株式会社由紀精密）<br>用語#023（社会保険労務士法人 アジア経営革新等支援機関） |
| ip3.co.jp | 株式会社アイピーキューブ | 2026-11-04（推定） | EntryMaster・CloudLink | #028（近畿労働金庫）<br>用語#008（近畿労働金庫、株式会社サイゼリヤ） |
| islonline.jp | **未登録** | 2026-12-14 | ISL Online | #065（日本生命保険相互会社） |
| isz.co.jp | 五十鈴株式会社 | 2026-12-01 | AIR | #057（ワーレックス株式会社） |
| itecs.co.jp | アイテックス株式会社 | 2026-11-20 | PRO_STAFF-α人事・給与・PRO_STAFF-α・COMPASS | 用語#007（日野市立病院、社会福祉法人黎明会）<br>用語#010（株式会社ジャフコ） |
| itohdenki.co.jp | 伊東電機株式会社 | 2026-11-16 | MDR | #043（シーバス・ブラザーズ社）<br>記念日12/11（シーバス・ブラザーズ社） |
| itszai.jp | **未登録** | 2026-10-12（推定） | イツザイ | #011（大立工業株式会社、有限会社コン・コース） |
| japanpost.jp | 日本郵政株式会社 | 2026-10-02（推定） | ゆうパック・ゆうパケット、ロジスティクスサービス・ゆうパケットパフ・ゆうパック・ゆうパケット、拠点受取サービス、指定場所ダイレクト・UGX | #005（株式会社ALFOR）<br>#008（有限会社ワールドアイズ）<br>#012（久米仙酒造株式会社、株式会社Rise UP）<br>#017（株式会社江戸てん） |
| jbs.co.jp | 日本ビジネスシステムズ株式会社 | 2026-11-13 | Microsoft Dynamics 365・Microsoft Power Platform・Microsoft Dynamics 365 for Finance & Operations・マネージドバックアップ for Microsoft 365・Microsoft 365 | 用語#004（パナソニック ソリューションテクノロジー株式会社）<br>記念日11/20（株式会社デンソー）<br>用語#007（株式会社NEXTAGE GROUP）<br>用語#003（西日本旅客鉄道株式会社）<br>#044（株式会社八十二銀行）<br>用語#016（UBE三菱セメント株式会社、愛媛県西予市） |
| jes.ne.jp | ジャパンＥＡＰシステムズ株式会社 | 2026-11-02（推定） | EAPサービス | #026（イーソル株式会社） |
| jfe-eng.co.jp | JFEエンジニアリング株式会社 | 2026-10-06（推定） | 橋梁配筋のAI自動検査システム | #007（（非公開）） |
| jmc-edu.co.jp | 株式会社JMC | 2026-10-26（推定） | 校務支援システム、ICT支援員・and.T学校Webライター・しずおかバーチャルスクール・タブレット端末活用支援・バーチャル・ラーニング・プラットフォーム | #021（豊島区教育委員会、湖南市教育研究所・湖南市立水戸小学校、静岡県教育委員会）<br>#024（東京学芸大学附属竹早中学校）<br>用語#019（品川区教育委員会） |
| jobsuite.jp | **未登録** | 2026-12-11 | ジョブスイート キャリア | 用語#020（味の素株式会社） |
| joqr.co.jp | **未登録** | 2026-12-14 | 文化放送ラジオ番組「#とれとれ」による広告・PR | #065（日本料理　菊屋） |
| jrc.co.jp | 日本無線株式会社 | 2026-12-03 | VTS管制官育成Eラーニングシステム・VTS System導入支援システム | 用語#014（ASEAN地域訓練センター（MATRAIN）） |
| jtekt.co.jp | 株式会社ジェイテクト | 2026-11-17 | 分割型三列複合円筒ころ軸受・コロガードプロベアリング・鉄鋼圧延機用ドライブシャフト・多段圧延機バックアップロール用軸受 | 記念日11/18（（非公開））<br>記念日11/27（（非公開））<br>#053（（非公開））<br>記念日12/13（（非公開）） |
| k-intl.co.jp | 川村インターナショナル株式会社 | 2026-10-30（推定） | みんなの自動翻訳@KI | #025（株式会社メニコン） |
| kacoms.co.jp | カコムス株式会社 | 2026-11-11 | BeSpice DecERP include iDempiere | 用語#003（港製器工業株式会社） |
| kagoya.jp | KAGOYA JAPAN Inc. | 2026-11-19 | Forguncyプラン・desknet's NEO専用サーバー | 用語#003（武田病院グループ）<br>用語#016（穴吹カレッジグループ、株式会社大垣書店） |
| kajitsudotech.co.jp | 株式会社果実堂テクノロジー | 2026-12-01 | アグリカルチャーソリューション | 記念日12/5（株式会社麻生園芸、株式会社Y.Kカンパニー） |
| karumoa.co.jp | 株式会社カルモア | 2026-12-02 | 臭気調査・侵入経路調査・臭気アセスメント | #059（（非公開）） |
| kiscl.co.jp | 共栄情報システム株式会社 | 2026-10-07（推定） | WMS/400 | #008（サンケン電気株式会社、サンケン ロジスティクス株式会社） |
| kisnet.co.jp | 関西総合システム株式会社 | 2026-11-26 | 藤原輸出自動車管理システムFACES | 記念日11/28（藤原運輸株式会社） |
| knime-infocom.jp | インフォコム株式会社 | 2026-12-08 | KNIME・KNIME Analytics Platform | #061（BGIS、Z5 Inventory、岐阜薬科大学 病院薬学研究室） |
| kobelcosys.co.jp | コベルコシステム株式会社 | 2026-11-11 | SAP S/4HANA、SAP on Azure・SAP ERP 産業用機械製造業向けテンプレート: HI-KORT for IM&C・SAP ERP プラントエンジニアリング業向けテンプレート: HI-KORT for Eng. | 用語#003（株式会社オーディオテクニカ）<br>記念日11/23（本多通信工業株式会社）<br>用語#002（株式会社オーディオテクニカ）<br>記念日12/10（株式会社神鋼エンジニアリング&メンテナンス） |
| koden-kk.co.jp | 株式会社恒電社 | 2026-10-23（推定） | 自家消費型太陽光発電システム | #020（サン電子工業株式会社）<br>#044（株式会社右川ゴム製造所） |
| kpmg.com | KPMG International Limited | 2026-10-26（推定） | UiPath | #021（学校法人 早稲田大学）<br>用語#023（学校法人 早稲田大学） |
| kumahira.co.jp | 株式会社クマヒラ | 2026-12-07 | チケット発券システム、QRリーダー、セキュリティシステムGG-2 | 用語#017（行橋市室内型子ども遊び場「あそぼっちゃ」） |
| kurabo.co.jp | クラボウ株式会社 | 2026-10-01（推定） | PG-4 | #004（株式会社南原/株式会社DEPO）<br>記念日11/18（株式会社南原/株式会社DEPO） |
| lafool.jp | **未登録** | 2026-11-02（推定） | ラフールサーベイ | #026（株式会社プログレス）<br>用語#018（株式会社共同テレビジョン、日本プラスト株式会社） |
| lancers.jp | **未登録** | 2026-10-20（推定） | ランサーズ | #017（株式会社中村製作所） |
| lanscope.jp | エムオーテックス株式会社 | 2026-10-07（推定） | LANSCOPEエンドポイントマネージャー クラウド版・LANSCOPE セキュリティオーディター・LANSCOPE エンドポイントマネージャー クラウド版・LANSCOPE サイバープロテクション powered by Aurora Protect、LANSCOPE サイバープロテクション powered by A・LANSCOPE エンドポイントマネージャー オンプレミス版、Aurora Protect、Aurora Focus | #008（株式会社カシワバラ・コーポレーション）<br>#018（株式会社MCEAホールディングス、株式会社ユーグレナ）<br>#019（医療法人社団煌の会 山下湘南夢クリニック）<br>#047（四国中央市役所） |
| lattice.co.jp | ラティス・テクノロジー株式会社 | 2026-11-09 | XVL | #040（株式会社東海理化） |
| levii.co.jp | 株式会社レヴィ | 2026-10-27（推定） | ペジテの自転車 | #022（東日本高速道路株式会社（NEXCO東日本）） |
| linkprocessing.co.jp | 株式会社リンク・プロセシング | 2026-12-08 | Anywhere L3 | #062（セントラルスポーツ株式会社） |
| linx.jp | 株式会社リンクス | 2026-11-26 | HALCON | 記念日11/30（新光電気工業） |
| liveon.ne.jp | **未登録** | 2026-10-27（推定） | LiveOn Wearable、LiveOn RecX・LiveOn Wearable | #022（株式会社大西熱学）<br>#024（三重県伊賀市 上下水道部）<br>記念日11/19（三重県伊賀市 上下水道部）<br>用語#019（三重県伊賀市 上下水道部、三菱重工冷熱株式会社） |
| logikura.jp | 株式会社ロジクラ | 2026-10-06（推定） | ロジクラ | #007（株式会社ニタス、株式会社FABRIC TOKYO）<br>#027（株式会社暁の星工芸）<br>記念日11/29（株式会社FABRIC TOKYO） |
| loglass.jp | 株式会社ログラス | 2026-11-13 | Loglass 経営管理 | 用語#007（中央日本土地建物株式会社）<br>#049（株式会社GENDA）<br>用語#011（SBペイメントサービス株式会社） |
| loogia.jp | **未登録** | 2026-12-01 | Loogia | #057（株式会社三協運輸サービス） |
| lookjob.jp | 株式会社庚伸 | 2026-10-05（推定） | Dr.オフィスLookJOB・Dr.オフィスLookJOB2 | #006（株式会社協和プランニング、株式会社協和設計事務所） |
| lucidsoft.jp | ルーシッド株式会社 | 2026-09-29（推定） | リサーチコム・天然水製造・宅配管理システム・リアルトレース | #002（株式会社メディオテック）<br>用語#002（ジェイウォーター株式会社）<br>#056（株式会社日本テレメッセージ） |
| macareux.co.jp | 株式会社マカルーデジタル | 2026-12-07 | concrete5 | 用語#016（セイコーインスツル株式会社） |
| magicmoment.jp | 株式会社Magic Moment | 2026-12-14 | Magic Moment Playbook | 用語#022（株式会社NTTデータCCS） |
| magicshields.co.jp | 株式会社Magic Shields | 2026-11-09 | ころやわマット・ころやわ®フロア | #039（医療法人社団巨樹の会 小金井リハビリテーション病院）<br>記念日12/17（もみの樹・練馬（大和ハウスグループ）） |
| makip.co.jp | 株式会社Makip | 2026-10-13（推定） | unisize | #012（株式会社ジェイアックスコーポレーション、株式会社アルペン、株式会社ジョイックスコーポレーション） |
| manebi.co.jp | 株式会社manebi | 2026-10-27（推定） | manebi eラーニング | #022（日本交通株式会社、株式会社 近鉄百貨店）<br>用語#014（日本交通株式会社、株式会社 近鉄百貨店） |
| marketvivid.co.jp | 株式会社マーケットヴィヴィッド | 2026-12-07 | 営業考動力研修 | 用語#015（株式会社ANA Cargo） |
| maru-nagoya.jp | 株式会社まる | 2026-10-09（推定） | クリニック向けホームページ制作・SEO対策サービス | #010（佐藤あつしクリニック） |
| max-com.co.jp | 株式会社マックスコム | 2026-11-18 | BPO | #047（（非公開）） |
| media-inc.co.jp | メディア株式会社 | 2026-10-09（推定） | 歯科にカルテシステム With・歯科カルテシステムWith | #010（大阪赤十字病院歯科、大津赤十字病院） |
| mediadrive.jp | 株式会社NTTデータNJK | 2026-09-28（推定） | 本人確認OCRライブラリ・WinReaderHand S v.4.0 | #001（株式会社山梨中央銀行、株式会社建設産業振興センター） |
| mediaplus.co.jp | 株式会社メディアプラス | 2026-10-14（推定） | TANDBERG Codian MCU 4220、TANDBERG Edge 75MXP・Microsoft Teams Rooms | #013（中国電力株式会社、東洋エンジニアリング株式会社） |
| medikiki.co.jp | Medikiki株式会社 | 2026-11-03（推定） | MMS | #027（伊賀市立上野総合市民病院）<br>用語#017（伊賀市立上野総合市民病院） |
| medpeer.jp | **未登録** | 2026-10-09（推定） | kakari | #010（たむら薬局） |
| meikoshokai.co.jp | 株式会社明光商会 | 2026-12-01 | MSボイスコールNEO Ver.2 | #056（神奈川県湯河原町役場） |
| meisei-web.co.jp | Meisei Machinery Ltd. | 2026-10-06（推定） | キャッピング・外観検査装置 | #007（X社） |
| microtechnica.co.jp | 株式会社マイクロ・テクニカ | 2026-12-02 | サーモグラフィ検査装置 | #059（（非公開）） |
| miidas.jp | MIIDAS CO., LTD. | 2026-10-02（推定） | ミイダス・ミイダス コンピテンシー診断 | #005（株式会社リットシティ）<br>#011（株式会社Cmatrix、株式会社ぽらりす）<br>#014（株式会社デイリースポーツ案内広告社）<br>#036（株式会社大和工務店） |
| miitus.jp | International Sports Marketing | 2026-12-08 | MiiT+ | #062（筑波大学蹴球部同窓会茗友サッカークラブ） |
| mimasa.co.jp | 三雅産業株式会社 | 2026-11-19 | M.O.S | 用語#004（ウシオ電機） |
| minagine.jp | kubell partner | 2026-11-02（推定） | みんなの人事評価・MINAGINE勤怠管理 | #026（ダイキチカバーオール株式会社）<br>用語#009（株式会社郵便局物販サービス） |
| minshoku.jp | 株式会社みんなの社食 | 2026-10-28（推定） | みんなの社食 | #023（株式会社TVer） |
| mitani-corp.co.jp | 三谷商事株式会社 | 2026-11-13 | e2-movE・SHIELDEX | 用語#005（株式会社ミヤシゲ）<br>用語#002（株式会社ミヤシゲ）<br>用語#007（瀬戸建設株式会社）<br>#047（坂戸市） |
| mitsys.co.jp | 株式会社エム・アイ・ティシステム研究所 | 2026-11-30 | QuickCRM | #055（株式会社ベルーナ） |
| mjs.co.jp | 株式会社ミロク情報サービス | 2026-11-09 | MJSお金の管理、ACELINK NX-Pro・ACELINK NX-Pro・Galileopt DX・ACELINK NX-CE・ACELINK NX-CE 給与・ACELINK NX-CE 販売 | #034（東京港税理士法人、税理士法人近代経営&Kinkei Farm）<br>用語#006（税理士法人近代経営&Kinkei Farm）<br>用語#002（福留ハム株式会社、税理士法人近代経営&Kinkei Farm）<br>#045（株式会社キムラ電機）<br>用語#007（株式会社AZU）<br>#052（株式会社中尾商会） |
| mks.jp | **未登録** | 2026-11-10 | eNEN | #034（（非公開）） |
| mmeg.co.jp | 三菱電機メカトロニクスエンジニアリング株式会社 | 2026-12-02 | TSフィルタ・個別注文復元リニューアル、高速ワイヤ、サポート契約 | 記念日12/8（ミック工業株式会社）<br>記念日12/18（株式会社ブローチ研削工業所） |
| mobilus.co.jp | モビルス株式会社 | 2026-09-29（推定） | MOBI VOICE | #002（株式会社マイアクア） |
| mr-m.co.jp | 株式会社ミスターマーケティング | 2026-11-16 | カテゴリーキラーづくりコンサルティング、展示会・新規販路開拓コンサルティング、ブランディングツール制作・ブランディング・マーケティングコンサルティング・マーケティングコンサルティング | #042（ミズタニバルブ工業株式会社）<br>記念日11/24（株式会社石崎電機製作所）<br>#065（株式会社タケノ） |
| mujin.co.jp | 株式会社Mujin | 2026-12-04 | MujinRobotデパレタイザー・MujinRCP | 記念日12/15（協和紙工株式会社、（リンクのみ））<br>#060（株式会社カインズ、株式会社PALTAC、東電物流株式会社、（リンクのみ）） |
| musashi-engineering.co.jp | 武蔵エンジニアリング株式会社 | 2026-11-27 | 自動メスアップシステム・プランジャポンプ方式ディスペンサー、スクリュー方式ディスペンサー | 記念日12/4（（非公開））<br>#053（（非公開）） |
| mutumi.co.jp | 株式会社睦システム | 2026-11-20 | むつみの販売、むつみのCTI、むつみの営業日報 | 用語#006（ホームケルン株式会社） |
| mxmobiling.co.jp | MXモバイリング株式会社 | 2026-11-19 | itsmoBPO・itsmoBPO キッティング | 用語#004（株式会社クラフティア、（リンクのみ））<br>#050（M社、（リンクのみ）） |
| myquick.jp | **未登録** | 2026-10-08（推定） | MyQuickクラウド | #009（株式会社マーキュリー） |
| mysite-ai.jp | 株式会社高電社 | 2026-10-30（推定） | Myサイト翻訳 | #025（近江鉄道株式会社） |
| n-thermo.co.jp | 株式会社日本サーモエナー | 2026-11-26 | F-nex | 記念日11/26（キリンビール株式会社 北海道千歳工場） |
| naomi.co.jp | 株式会社ナオミ | 2026-11-16 | チューブ充填機 4DTZK-T・パズル充填機 RD703+RU01 / ロータリー充填機 RX02+RU02・パズル充填機 粉体仕様 RD703+SU01・パズル充填機 RD703+RU01 粘体仕様・チューブ充填機 6DTZ-T | 記念日11/17（株式会社長岡小嶋屋）<br>#043（株式会社ベネッセパレット）<br>記念日11/26（合同会社にとん屋）<br>記念日12/2（メリーファーム梨子本）<br>#056（下呂プリン） |
| narikoma-group.co.jp | **未登録** | 2026-11-04（推定） | ニュークックチル・ナリコマ | #028（やまゆりの里）<br>#039（有隣ホーム） |
| nau.co.jp | 株式会社なうデータ研究所 | 2026-09-28（推定） | NaU Rulebook | #001（学校法人 早稲田大学 情報企画部 / 株式会社 早稲田大学アカデミックソリューション） |
| necolico.co.jp | ネコリコ合同会社 | 2026-12-01 | Airoco | 用語#013（学校法人角川ドワンゴ学園） |
| newcom07.jp | 株式会社ニューコム | 2026-11-30 | dbSheet | 記念日12/2（株式会社永谷園） |
| nicnet.co.jp | 日本インフォメーション株式会社 | 2026-11-18 | ペーパーレス会議システム Support Session・スマートセッション | #047（仙台市役所（介護保険課）、仙台市役所介護保険課） |
| nikken-totalsourcing.jp | 日研トータルソーシング株式会社 | 2026-11-11 | カスタマイズ研修・技能センター研修 | #041（株式会社デンソー山形） |
| noc-net.co.jp | 芙蓉アウトソーシング&コンサルティング株式会社 | 2026-11-19 | 給与計算・人事アウトソーシングサービス・経理アウトソーシングサービス | 用語#004（アメアスポーツジャパン株式会社、株式会社viviON） |
| nock-design.com | 株式会社ノックデザイン |  | TikTok運用代行「ニチヨウビ」 | #051（製造業の工場（社名非公開）） |
| nr1.co.jp | 株式会社ブルーエンジニアリング | 2026-11-19 | NR-1100 | 記念日11/25（株式会社メガロ静岡） |
| nsksystem.co.jp | 日本製図器工業株式会社 | 2026-12-11 | Artios CAD、Kongsberg XL44 | 記念日12/16（有限会社ツルミ梱包資材） |
| ntt-tx.co.jp | NTTテクノクロス株式会社 | 2026-10-06（推定） | BizFront/SmartUI・データブリッジ・Yellowfin・ProgOffice Enterprise・CTBASE/Connect Cloud・Salesforce、CTBASE/JointPro、DataSpider Servista・Salesforce / SkyOnDemand・Yellowfin、Amazon Redshift・BUJIDAS | #007（株式会社TMJ）<br>#010（医療法人篠原湘南クリニック　クローバーホスピタル）<br>#016（株式会社デンソー）<br>#018（日本航空株式会社）<br>#029（株式会社NTT ExCパートナー）<br>用語#005（パナソニック保険サービス株式会社、株式会社博報堂コネクト）<br>用語#006（日新火災海上保険株式会社）<br>用語#010（旭化成不動産レジデンス株式会社）<br>用語#011（株式会社NTTドコモ）<br>#056（パナソニック保険サービス株式会社）<br>#060（合同会社きたやつファーム） |
| nttdata-bizsys.co.jp | 株式会社NTTデータビジネスシステムズ | 2026-12-01 | PentaSenser® | 用語#012（株式会社ツルハホールディングス） |
| nttexc.co.jp | NTT ExCパートナー株式会社 | 2026-12-03 | ELNO・VR | 用語#014（倉敷市）<br>用語#019（台東区社会福祉協議会） |
| oaland.jp | **未登録** | 2026-10-28（推定） | オフィス移転・設計・施工サービス | #023（株式会社ジェイシーエス） |
| ociete.jp | 株式会社オシエテ | 2026-10-30（推定） | OCiETe | #025（横河電機株式会社、PROFET AI TECHNOLOGY Co. Ltd.、熊本大学） |
| odyssey-net.jp | 株式会社オデッセイ | 2026-11-02（推定） | SAP SuccessFactors | #026（日本情報通信株式会社、NTTインテグレーション株式会社） |
| officebot.jp | ネオス株式会社 | 2026-10-27（推定） | OfficeBot・OfficeAI社員 | #022（キンコーズ・ジャパン株式会社）<br>#050（商船三instituteロジスティクス株式会社、商船三井ロジスティクス株式会社） |
| ogis-ri.co.jp | 株式会社オージス総研 | 2026-11-13 | クラウド移行支援サービス・システム開発支援・ThemiStruct-WAM・保険査定AIエージェント | 用語#006（日新火災海上保険株式会社）<br>用語#008（大阪ガス株式会社）<br>#054（（非公開）） |
| ogs-consulting.co.jp | OGSコンサルティング株式会社 | 2026-11-11 | 人事評価制度構築・運用コンサルティング | #041（株式会社庄内タイヤ） |
| okuma.co.jp | オークマ株式会社 | 2026-11-09 | MULTUS B300Ⅱ ARMROID・LB3000 EX Ⅱ ARMROID・MU-8000V-L、Connect Plan、MULTUS B300II | #037（株式会社キンレイ、（リンクのみ））<br>記念日11/17（（リンクのみ））<br>#046（（リンクのみ）） |
| olta.co.jp | **未登録** | 2026-11-30 | OLTAクラウドファクタリング | #055（楓成工業） |
| onecareer.jp | ONE CAREER Inc. | 2026-10-12（推定） | ワンキャリア・ONE CAREER | #011（三信住建株式会社、株式会社トヨタ車体研究所）<br>#051（株式会社毎日放送、ロート製薬株式会社） |
| onehr.jp | OneHR Co., Ltd. | 2026-10-05（推定） | One人事[タレントマネジメント] | #006（株式会社ハイテックシステムズ） |
| openpage.jp | 株式会社openpage | 2026-12-11 | openpage | 用語#022（株式会社ジャパンコンピューターサービス）<br>#064（キヤノンマーケティングジャパン株式会社）<br>#065（株式会社内田洋行ITソリューションズ） |
| opt.ne.jp | 株式会社オプト | 2026-12-02 | CRAIS+ | #058（株式会社ワンモア） |
| optex.co.jp | オプテックス株式会社 | 2026-10-14（推定） | WATER it データマネジメントサービス・冠水クイック・モニタリング・OAM-EXPLORER J、LINK-BT2 | #013（高速道路事業者、某高速道路事務所）<br>記念日11/19（高速道路事業者、某高速道路事務所）<br>用語#013（大阪府八尾市）<br>記念日12/14（（非公開）） |
| orikane.co.jp | 株式会社折兼 | 2026-11-16 | 型替え不要の蓋かぶせ機、L型包装機・クックチル | #043（（非公開））<br>#065（名古屋大学生協） |
| orwak.co.jp | オーワックジャパン株式会社 | 2026-10-23（推定） | 小型圧縮減容機5010E・大型圧縮減容機3820 | #020（株式会社キトー）<br>#060（トラスコ中山株式会社） |
| otasukeman.jp | **未登録** | 2026-10-08（推定） | お助けマン・お助けマンDay | #009（株式会社ジャックス）<br>#057（鞆鉄道株式会社） |
| oxinst.jp | **未登録** | 2026-12-02 | Dragonfly共焦点顕微鏡システム、iXon Life 888 EMCCDカメラ、Imaris画像解析ソフトウェア | #059（医療法人社団煌の会 山下湘南夢クリニック） |
| pa-consul.co.jp | 株式会社プラスアルファ・コンサルティング | 2026-12-03 | タレントパレット | 用語#014（株式会社三越伊勢丹ホールディングス）<br>用語#020（株式会社マルハン）<br>#063（株式会社錢高組） |
| pandora-climber.jp | 株式会社NTTデータビジネスブレインズ | 2026-09-30（推定） | ClimberCloud、kintone、DX-Suite、WinActor・ClimberCloud | #003（味の素トレーディング株式会社） |
| patme.co.jp | 株式会社patme | 2026-12-07 | 営業資料制作サービス | 用語#015（一般社団法人日本礼法道協会） |
| patrolclarice.jp | 株式会社コムスクエア | 2026-11-06（推定） | robostein | #030（ALSOK株式会社）<br>用語#023（株式会社つうけんアドバンスシステムズ） |
| pcbrain.co.jp | **未登録** | 2026-10-22（推定） | ホームページ制作 | #019（株式会社根上産業） |
| photronmandesolutions.co.jp | フォトロン メディカル イメージング株式会社 | 2026-12-02 | kadaシリーズ | #059（大牟田市立病院） |
| pigeonhearts.co.jp | ピジョン株式会社 | 2026-11-02（推定） | 企業内保育所運営サービス | #026（第一三共株式会社） |
| piotec.co.jp | パイオテック株式会社 | 2026-11-26 | Mimaki TxF300-75、DTFフィルムPH100、シェイカーS200 | 記念日11/29（M社） |
| plainer.co.jp | PLAINER株式会社 | 2026-12-11 | PLAINER | #064（フリー株式会社） |
| plusline.jp | マーケティングプラス株式会社 | 2026-10-20（推定） | WordPress CMS構築・ホームページリニューアル | #017（竹下産業株式会社） |
| plusweb.co.jp | 株式会社プラスPM | 2026-10-28（推定） | コンストラクション・マネジメント | #023（日本ジッパーチュービング株式会社） |
| pol-japan.co.jp | ペネトレイト・オブ・リミット株式会社 | 2026-10-14（推定） | MobiControl・SOTI MobiControl | #013（株式会社メディセオ、姫路医療生活協同組合） |
| power-pos.jp | 株式会社タスネット | 2026-12-01 | パワクラ | 用語#012（株式会社ドリームゲート） |
| powercms.jp | **未登録** | 2026-10-22（推定） | PowerCMS 4 | #019（公立大学法人神戸市外国語大学） |
| primis.co.jp | 株式会社プリミス | 2026-10-20（推定） | 新規事業開発コンサルティング | #017（自動車内外装部品メーカー様） |
| prometex.jp | 株式会社プロメテクス | 2026-12-08 | 調査企画・実施・分析サービス | #061（東京都庁） |
| ptengine.jp | **未登録** | 2026-10-12（推定） | Ptengine | #011（セイコーエプソン株式会社） |
| quanz.co.jp | 株式会社クオンツ | 2026-12-14 | Salesforce Sales Cloud / Pardot / SVFCloud | 用語#022（（非公開）） |
| quest.co.jp | 株式会社クエスト | 2026-11-30 | Amazon Redshift、軽技Web・WinActor | 用語#011（東急テックソリューションズ株式会社）<br>#056（株式会社日本能率協会マネジメントセンター（JMAM）） |
| r-ac.co.jp | 株式会社アール・アンド・エー・シー | 2026-11-06（推定） | Victory-ONE【検収照合】 | #030（株式会社メイコー） |
| r25.jp | 株式会社CAM | 2026-12-11 | 来客予測システム・POSレジ・IoTセンサー・BI分析ツール | #063（ゑびや大食堂（株式会社EBILAB傘下）） |
| raksul.com | ラクスル株式会社 | 2026-10-02（推定） | ラクスル | #005（株式会社髙瀬ホールディングス）<br>#010（岡山医療生活協同組合 総合病院 岡山協立病院） |
| re-v.co.jp | 株式会社Revision | 2026-10-12（推定） | 採用サイト制作・リニューアルサービス | #011（株式会社オートテクニックジャパン） |
| recipe.co.jp | NJCネットコミュニケーションズ株式会社 | 2026-12-03 | recipe.learning・recipe.office | 用語#014（Peach Aviation株式会社）<br>用語#016（イフジ産業株式会社） |
| recruit-ms.co.jp | リクルートマネジメントソリューションズ株式会社 | 2026-11-09 | エンゲージメント・ドライブ | #036（京王電鉄株式会社）<br>用語#018（京王電鉄株式会社） |
| regi-less.jp | 株式会社ネットスターズ | 2026-10-29（推定） | セルフレジ/セルフ券売機 | #024（ラーメン暖暮） |
| renaissance-gt.jp | 株式会社コンフォートジャパン | 2026-10-02（推定） | ルネチェア | #005（Ellena（エレーナ）） |
| rescuenow.co.jp | 株式会社レスキューナウ | 2026-11-18 | 安否確認サービス | #044（株式会社片山化学工業研究所） |
| riveting-mcn.co.jp | 吉川鐵工株式会社 | 2026-10-29（推定） | 空圧式リベッティング・マシン US-66M | #024（川村義肢株式会社） |
| rocketsoftware.co.jp | **未登録** | 2026-10-19（推定） | Micro Focus Visual COBOL・Rocket® Visual COBOL、Rocket® COBOL Server・Micro Focus Visual COBOL / Micro Focus COBOL Server | #016（株式会社北陸電機商会）<br>用語#006（ＳＯＭＰＯひまわり生命保険株式会社）<br>用語#002（日建レンタコム株式会社） |
| rolanddg.co.jp | ローランド ディー.ジー. 株式会社 | 2026-12-01 | Roland DG Assemble | 記念日12/6（三和ロボティクス株式会社）<br>用語#013（株式会社浜松パルス） |
| rpa-technologies.com | オープン株式会社 | 2026-10-09（推定） | BizRobo! mini・BizRobo! DX Cloud | #010（浅川学園台在宅クリニック）<br>用語#023（株式会社フェリシモ、浅川学園台在宅クリニック） |
| ryobi.co.jp | 株式会社両備システムズ | 2026-11-26 | ARCACLAVIS Ways | 用語#008（共立蒲原総合病院） |
| saeilo.co.jp | 株式会社セイロジャパン | 2026-11-09 | Cimatron、Pform・GO2cam、NCSIMUL・Cimatron、GO2cam、Moldex3D | #040（株式会社伊吹機械）<br>記念日11/24（株式会社オオツカハイテック）<br>記念日12/9（株式会社シマファインプレス）<br>記念日12/10（タイコーテクニクス株式会社） |
| sagawa-exp.co.jp | 佐川急便株式会社 | 2026-12-07 | GOAL® | 記念日12/12（野見漁協協同組合） |
| salesforce-assistant.com | 株式会社NIコンサルティング | 2026-12-14 | Sales Force Assistant | 用語#022（株式会社三井三池製作所） |
| saleslab.jp | 株式会社Sales Lab | 2026-11-19 | オールインワンBPO型営業支援サービス | 用語#004（リコージャパン株式会社） |
| salesrenovation.jp | 株式会社エムエム総研 | 2026-10-16（推定） | インサイドセールス人材サービス・インサイドセールス人材派遣・育成サービス | #015（株式会社第一印刷所）<br>#042（キューアンドエー株式会社） |
| sankou-setsubi.co.jp | 株式会社サンコウ設備 | 2026-12-14 | 高架水槽更新工事 | 記念日12/18（サンライトマンション管理組合） |
| satori.marketing | 株式会社SATORI | 2026-10-16（推定） | SATORI | #015（パナソニック株式会社、マルホ発條工業株式会社）<br>#017（株式会社関東製作所、太陽パーツ株式会社）<br>#019（千葉テレビ放送株式会社）<br>#063（株式会社水野染工場）<br>#065（株式会社ジェイアール東日本企画） |
| satotekko-cfs.jp | 佐藤鉄工株式会社 | 2026-11-09 | CFS | #039（株式会社富士エコサイクル） |
| sbi-bs.co.jp | 株式会社SBIビジネス・ソリューションズ | 2026-09-28（推定） | 経費BANK | #001（株式会社ジャストヒューマンネットワーク）<br>#003（株式会社アルク、ハタ コンサルタント株式会社）<br>#006（株式会社エニーワーク）<br>#029（株式会社理学ボディ） |
| sbpayment.jp | SBペイメントサービス株式会社 | 2026-10-13（推定） | AI不正検知 | #012（株式会社ゴルフ・ドゥ） |
| science.co.jp | 株式会社ヒューマンサイエンス | 2026-09-29（推定） | sAI Search・マニュアル作成セミナー・マニュアル作成支援・Author-it・MTrans Team・機械翻訳サービス・マニュアル作成・翻訳サービス・eラーニング導入・運用支援サービス | #002（UTグループ株式会社）<br>#022（ドコモ・テクノロジ株式会社、株式会社エジソン）<br>#025（ニデック株式会社、（非公開））<br>#065（一般財団法人ＪＣＣＰ国際石油・ガス協力機関） |
| scsk-superstream.jp | SCSK Minoriソリューションズ株式会社 | 2026-11-11 | SuperStream-NX、システム連携ツール Connect、CELF | 用語#003（キヤノン電子株式会社、（リンクのみ）） |
| scskserviceware.co.jp | SCSKサービスウェア株式会社 | 2026-11-19 | SCSKサービスウェア・BPO・RPA教育サービス | 用語#004（DGファイナンシャルテクノロジー、株式会社DGフィナンシャルテクノロジー）<br>用語#023（株式会社ドコモCS） |
| seagreen.co.jp | 株式会社シーグリーン | 2026-11-11 | 評価ポイント | #041（（非公開）） |
| secom.co.jp | セコム株式会社 | 2026-10-14（推定） | 遠隔放射線診断支援サービス | #013（（非公開）） |
| seikotrust.jp | セイコーソリューションズ株式会社 | 2026-11-18 | esTIME | #047（岩手県大槌町役場）<br>用語#009（岩手県大槌町役場） |
| selects.jp | 株式会社LEMO | 2026-12-14 | SELECTS | 用語#021（株式会社i-plug） |
| serverworks.co.jp | 株式会社サーバーワークス | 2026-11-13 | AWS・Amazon Connect・Amazon Connect、Amazon Bedrock・AWS構築・移行支援・Amazon Connect CTI Adapter for Salesforce / Cloud Contact Center Package・クラウドコンタクトセンターパッケージ・OneLogin | 用語#005（株式会社千趣会）<br>用語#005（千趣会コールセンター株式会社、株式会社千趣会、千趣会コールセンター株式会社）<br>記念日11/27（日本ゼオン株式会社）<br>用語#006（株式会社G-gen、株式会社G-gen（ジージェン））<br>用語#008（株式会社ペイミー）<br>用語#011（住友重機械ビジネスアソシエイツ株式会社（住友重機械グループ）） |
| sg-systems.co.jp | SGシステム株式会社 | 2026-09-28（推定） | Biz-AI×OCR・バックオフィスサポートサービス・RockyOne | #001（株式会社インテック、ガリバー・インターナショナル株式会社、新潟県村上市）<br>#003（株式会社Beso）<br>#038（サンワサプライ株式会社） |
| sheetmetal.amada.co.jp | 株式会社アマダ | 2026-11-19 | LC-VALSTER-6225AJ・EGB-6020ATCe・HG-1003ATC・SAIWシートメタル洗浄機、SAIW再生機 | 記念日11/23（花村産業株式会社）<br>記念日11/25（株式会社誠工社）<br>記念日12/9（株式会社フジサキ、田中産業株式会社、株式会社佐藤電機製作所、株式会社内田製作所）<br>記念日12/13（（非公開））<br>用語#019（株式会社誠工社）<br>#063（花村産業株式会社） |
| shi.co.jp | 住友重機械工業株式会社 | 2026-11-11（推定） | — | — |
| shiftinc.jp | 株式会社SHIFT | 2026-12-14 | RPAワンストップサービス | 用語#023（株式会社日立ハイテクフィールディング） |
| shippio.io | 株式会社Shippio | 2026-09-28（推定） | Shippio Cargo | #001（株式会社ゴンチャ ジャパン）<br>#009（株式会社TTS）<br>記念日11/28（株式会社 前田製作所）<br>#063（株式会社共和） |
| sigma-ls.jp | **未登録** | 2026-12-02 | ANALYZER3 Φ6 | #059（（非公開）） |
| sinclo.jp | **未登録** | 2026-09-29（推定） | sinclo・チャットボットsinclo | #002（DNA先端医療株式会社）<br>#014（株式会社モード・プランニング・ジャパン） |
| sizsan.co.jp | 株式会社静岡産業社 | 2026-12-08 | 床洗浄機 | 記念日12/13（（非公開）） |
| smart-stage.jp | CREO株式会社 | 2026-10-21（推定） | SmartStage ServiceDesk | #018（株式会社アイネス） |
| smbc-cloudsign.co.jp | SMBCクラウドサイン株式会社 | 2026-12-08 | SMBCクラウドサイン | #062（アイナックフットボールクラブ株式会社） |
| smk-web.co.jp | SMK Co.,LTD. | 2026-12-02 | 精密濾過装置 MTR、FWC | 記念日12/8（有限会社 伸光製作所） |
| sonar-ats.jp | Thinkings Inc. | 2026-10-08（推定） | sonar ATS・sonar ATS by HRMOS | #009（オーエスジー株式会社）<br>#014（株式会社大創産業）<br>用語#020（オーエスジー株式会社、株式会社大創産業） |
| sony.jp | **未登録** | 2026-10-09（推定） | デジタルペーパー | #010（大阪大学 歯学部附属病院）<br>#049（立命館大学 経済学部） |
| soukei-lab.jp | 株式会社そうけいLab | 2026-11-09 | 経理アウトソーシング | #034（医療法人社団 さんごの海） |
| sparkresearch.jp | Spark Research, Inc. | 2026-12-02 | Spark Research | #058（アサヒビール株式会社） |
| spokes-online.jp | 株式会社Bloom Act | 2026-10-30（推定） | SPOKES | #025（茨城県土浦市）<br>#045（株式会社ペイロール）<br>#050（株式会社コアコンセプトテクノロジー）<br>用語#015（株式会社M&A DX）<br>#064（税理士法人ブラザシップ） |
| staple.jp | Staple LLC | 2026-11-05（推定） | Staple | #029（株式会社BANQ） |
| stratasys.co.jp | Stratasys | 2026-12-02 | Stratasys F370、Fortus 450mc | 記念日12/7（Marshall Aerospace and Defence Group） |
| subline.jp | 株式会社インターパーク | 2026-11-18 | SUBLINE | #047（常滑市役所 国勢調査事務局（企画部企画課内）） |
| sunnyltd.co.jp | サニー・トレーディング株式会社 | 2026-11-17 | 高粘度用サニタリードラムポンプ+リフター・ATI 過酸化水素水計・Dynasonics超音波流量計DXN-5P・UNIBLOC サニタリーロータリーローブポンプ・UNIBLOC QuickStrip FoodFirst ポンプ・STANDARD PUMP ハンディ型高粘度サニタリードラムポンプ | 記念日11/17（（非公開））<br>記念日11/19（（非公開））<br>記念日12/3（（非公開））<br>#053（オークリー社）<br>記念日12/14（Peco Foods社）<br>#060（大手化学メーカー） |
| sunplan.co.jp | 株式会社サンプランソフト | 2026-11-26 | 輸出管理システム「TRADING-EX」 | 記念日11/28（河田トレーディング株式会社） |
| sunplanning.co.jp | 株式会社サン・プラニング・システムズ | 2026-10-19（推定） | SAP Business Suite powered by SAP HANA・UiPath | #016（カルビー株式会社）<br>記念日11/23（カルビー株式会社）<br>用語#002（カルビー株式会社）<br>用語#023（カルビー株式会社） |
| supportas.co.jp | サポータス（fmsolution.supportas.co.jp） | 2026-11-26 | FileMaker | #049（農事組合法人ECOマッシュ） |
| swj.co.jp | システムワークスジャパン株式会社 | 2026-11-26 | LDAP Manager、Microsoft Entra ID | 用語#008（SOMPOひまわり生命保険株式会社） |
| taashie.co.jp | タアシエ株式会社 | 2026-10-06（推定） | WinActor | #007（五の橋レディスクリニック） |
| takachiho-kk.co.jp | 高千穂交易株式会社 | 2026-11-04（推定） | TrueVUE hybrid | #028（株式会社AOKIホールディングス）<br>用語#001（株式会社AOKIホールディングス） |
| tam-tokyo.co.jp | 株式会社東京自働機械製作所 | 2026-11-09 | ロボッター・段ボール詰め自動機・フィルム巻き機・ピッキング機械ほか・カートナー、段ボールケーサー | #037（放鶴製菓株式会社・プロルフェン株式会社、松尾製菓株式会社/チロルチョコ株式会社） |
| tamadic.co.jp | 株式会社タマディック | 2026-11-09 | — | #037（ガス機器メーカーA社） |
| tds-g.co.jp | 株式会社テイ・デイ・エス | 2026-12-14 | Hyper Island Japan 企業向け人材開発プログラム | 用語#021（オリンパスメディカルシステムズ株式会社） |
| tdse.jp | TDSE株式会社 | 2026-12-08 | データサイエンスコンサルティング・分析体制構築 | #061（コニカミノルタジャパン株式会社） |
| teachme.jp | **未登録** | 2026-11-18 | Teachme Check・Teachme Biz | #046（三島食品株式会社）<br>#050（ハタ コンサルタント株式会社） |
| teamdelta.jp | 株式会社DELTA | 2026-10-22（推定） | CTO booster | #019（株式会社HataLuck and Person） |
| technican.co.jp | 株式会社テクニカン | 2026-12-07 | 凍眠 | 記念日12/12（（非公開）） |
| techvan.co.jp | テクバン株式会社 | 2026-11-26 | Okta、Extic・GMOトラスト・ログイン・ソフトウェアテストサービス・Microsoft 365 -ワクコレ- | 用語#008（慶應義塾、株式会社東北新社）<br>#056（株式会社MIXI）<br>用語#016（エコー電子工業株式会社） |
| tele-nishi.co.jp | テレニシ株式会社 | 2026-10-14（推定） | IT点呼キーパー | #013（浪速運送株式会社）<br>#039（株式会社タカロジ） |
| terrasky.co.jp | 株式会社テラスカイ | 2026-10-19（推定） | Salesforce | #016（ゆこゆこホールディングス株式会社） |
| timerep.jp | 株式会社UsideU | 2026-10-30（推定） | TimeRep | #025（株式会社グレープストーン）<br>#065（クリナップ株式会社） |
| tinkermode.jp | MODE, Inc. | 2026-11-30 | MODE BizStack・MODEのIoTプラットフォーム | 用語#011（あいおいニッセイ同和損害保険株式会社）<br>用語#013（前田建設工業株式会社、JR東日本スタートアップ株式会社） |
| tisi.jp | TISI株式会社 | 2026-12-02 | 生産管理システム | 記念日12/7（株式会社IHI） |
| tks-gifu.jp | 株式会社TKS | 2026-10-23（推定） | アリアミスト・意地でも節水 | #020（扇野の里 扇芳閣） |
| tojogas.co.jp | 東上ガス株式会社 | 2026-11-27 | 太陽光発電システム | #052（株式会社奉徳はないけ） |
| tokouav.jp | 東光鉄工株式会社 | 2026-10-29（推定） | 東光鉄工製農業用ドローン | #024（髙橋 和久） |
| toma.co.jp | ＴＯＭＡコンサルタンツグループ株式会社 | 2026-12-14 | MVV策定コンサルティングサービス | 用語#021（ライフサポート株式会社） |
| top-seller.jp | **未登録** | 2026-10-13（推定） | TopSeller | #012（（非公開）） |
| totec-mlife.jp | トーテックアメニティ株式会社 | 2026-11-09 | 見守りライフ | #035（医療法人カワムラメディカル 介護老人保健施設けんこう・ふらの）<br>#052（社会福祉法人末広会 特別養護老人ホーム春香苑・第２春香苑）<br>用語#013（社会福祉法人杜の村 特別養護老人ホームかむりの里翔裕園）<br>記念日12/17（一般財団法人日本老人福祉財団　介護付有料老人ホーム佐倉<ゆうゆうの里>） |
| totec-sangyo.jp | トーテックアメニティ株式会社 | 2026-11-06（推定） | ASTERIA Warp・ASTERIA Warp、MotionBoard・ポストモダンTOTEC ERP・Asprova・i-Reporter・MotionBoard | #030（東海模型株式会社）<br>#038（宇部エクシモ株式会社）<br>用語#005（東海模型株式会社）<br>記念日11/20（芝浦機械株式会社）<br>用語#003（宇部エクシモ株式会社）<br>記念日12/6（株式会社さんわコーポレーション）<br>用語#011（芝浦機械株式会社） |
| towaeng.co.jp | 東和エンジニアリング株式会社 | 2026-10-28（推定） | 会議・同時通訳システム、音響・映像システム、ICTシステム | #023（日鉄興和不動産株式会社） |
| toyota-lf-okayama.jp | TOYOTA L&F 岡山株式会社 | 2026-11-09 | 垂直搬送機、ドックレベラー、充電式フォークリフト | #039（岡山土地倉庫株式会社） |
| transact.ne.jp | 株式会社トランザクト | 2026-11-03（推定） | TransFax | #027（株式会社セルメスタ）<br>用語#017（株式会社セルメスタ） |
| transcosmos-cotra.jp | **未登録** | 2026-11-09 | tra:lien | #035（トランスコスモス（CXスクエア名古屋）） |
| tricaster.jp | アスヒラク株式会社 | 2026-12-08 | NewTek TriCaster TC1、LiveU LU600 HEVC、LiveU LU500、LiveU LU2000ほか | #062（Thaler Media社） |
| truedata.co.jp | True Data Inc. | 2026-12-11 | Eagle Eye | #063（株式会社明色化粧品） |
| tryhatch.co.jp | GMO TECH株式会社 | 2026-10-02（推定） | MEOチェキ | #005（株式会社花菱） |
| u-s-d.co.jp | ユニバーサル・サウンドデザイン株式会社 | 2026-10-29（推定） | comuoon mobile type ML / comuoon mobile type WSG | #024（福岡空港のデイケア施設、さかい内科・内視鏡クリニック） |
| uchida.co.jp | 内田洋行株式会社 | 2026-10-21（推定） | オフィス移転・リニューアルサービス・オフィス移転・リニューアルサービス、オフィスデザイン・構築サービス、ABW/フリーアドレス・オフィス移転・リニューアルサービス、オフィスデザイン・構築サービス・Change Working・オフィスデザイン・構築サービス、ABW/フリーアドレス、SmartInfill、COMMONS TABLE SYSTEM-i、LEMNA Work Lounge・オフィス移転プロジェクトマネジメントサービス、Change Working | #018（オリックス銀行株式会社、大樹生命保険株式会社）<br>#023（株式会社日経映像、コニカミノルタ株式会社、株式会社 YSK e-com、株式会社インテージ） |
| uhuru.co.jp | 株式会社ウフル | 2026-10-13（推定） | Agentforce Service・Salesforce Experience Cloud・Amazon Connect・Salesforce、カミレス、帳票DX | #012（株式会社Mizkan）<br>#016（株式会社静岡銀行）<br>#018（株式会社ミスミグループ本社）<br>用語#005（株式会社ミスミグループ本社）<br>用語#006（株式会社Mizkan）<br>#047（埼玉県庁） |
| unifinity.co.jp | 株式会社ユニフィニティー | 2026-11-06（推定） | Unifinity | #030（株式会社エースパック）<br>#040（株式会社ジーテクト）<br>用語#003（株式会社ジーテクト、株式会社利久）<br>記念日11/25（株式会社ジーテクト）<br>#056（株式会社利久）<br>用語#017（株式会社エースパック） |
| uniform-net.jp | **未登録** | 2026-12-14 | オリジナルユニフォーム | 用語#021（神谷建設株式会社） |
| userlocal.jp | **未登録** | 2026-09-29（推定） | User Insight | #002（富士フイルムサービスクリエイティブ株式会社）<br>#012（ブックオフコーポレーション株式会社）<br>#015（株式会社I-House）<br>#019（株式会社タイトー、株式会社SUBARU） |
| usonar.co.jp | ユーソナー株式会社 | 2026-10-16（推定） | ユーソナー・プランソナー・kintone × ユーソナー | #015（レバレジーズ株式会社、株式会社コンカー、AGC株式会社）<br>用語#022（株式会社久世） |
| valueagent.co.jp | 株式会社バリューエージェント | 2026-10-12（推定） | ホームページ制作・Webコンサルティング・SEOに強い集団ホームページ制作、WEBコンサルティング | #011（秀英会） |
| videotouch.jp | **未登録** | 2026-12-07 | VideoTouch・VideoTouch AIロープレ | 用語#015（ベルシステム24（通信系企業C社）、イオンフィナンシャルサービス株式会社） |
| visioneng.jp | Vision Engineering Ltd | 2026-12-02 | Hawk非接触測定システム | 記念日12/7（STAG Group） |
| voicex.jp | **未登録** | 2026-11-20 | VoiceX | 用語#005（不二ラテックス株式会社） |
| vtv.co.jp | VTVジャパン株式会社 | 2026-10-16（推定） | VTV Care | #015（ソフトウェア・システム開発会社） |
| wanbishi.co.jp | 株式会社ＮＸワンビシアーカイブズ | 2026-11-19 | AI-OCR×BPOサービス・AI-OCR×BPO | 用語#004（日本通運株式会社） |
| wiseman.co.jp | 株式会社ワイズマン | 2026-12-14 | MeLL+ | 記念日12/17（医療法人社団 英世会 介護老人保健施設カトレア） |
| wisora.jp | **未登録** | 2026-12-02 | Wisora | #058（株式会社ミソラコネクト） |
| works-hi.co.jp | Works Human Intelligence Co., Ltd. | 2026-10-15（推定） | COMPANY 雇用手続管理・COMPANY Web Service・COMPANY・COMPANY Identity Management | #014（ヤマト運輸株式会社、パーソルホールディングス株式会社、ヤマハ発動機ビズパートナー株式会社）<br>#021（国立大学法人 神戸大学）<br>#030（菅公学生服株式会社）<br>#045（社会医療法人杏嶺会）<br>用語#007（株式会社ガスワンホールディングス、国立大学法人 神戸大学）<br>用語#008（三建設備工業株式会社）<br>用語#009（菅公学生服株式会社） |
| xaiondata.co.jp | XAION DATA, Inc. | 2026-12-08 | XAION Sales | #062（琉球アスティーダスポーツクラブ株式会社） |
| xcat.co.jp | 株式会社クロスキャット | 2026-11-30 | Oracle Cloud Infrastructure | 用語#011（ゴダイ株式会社） |
| xeye.jp | Y'S LAB INC. | 2026-11-17 | Xeye | 記念日11/18（戸田建設株式会社 成田工場）<br>用語#013（株式会社HondaCars横浜 藤沢センター）<br>用語#017（有限会社エムズ） |
| yamamoto-ss.co.jp | 株式会社山本製作所 | 2026-10-08（推定） | ラベル剥離機 PLS-5000・ペットボトルラベル分離機 PLS-5000・破袋機 RBB-240 | #009（（非公開））<br>#060（（非公開）） |
| yamanaka-eng.co.jp | 株式会社ヤマナカゴーキン | 2026-11-10 | PiezoBolt | #040（（非公開）） |
| yk-yamamoto.co.jp | 山本光学株式会社 | 2026-11-09 | LIFE SAVER・溶接伝承マスター | #038（株式会社岸本建設工業）<br>#050（川田工業株式会社（四国工場））<br>記念日12/9（川田工業株式会社（四国工場））<br>用語#019（川田工業株式会社（四国工場）） |
| yu-jin.co.jp | 株式会社佑人社 | 2026-10-26（推定） | YouMark | #021（東京都市大学付属中学校） |
| zeku.co.jp | 株式会社ゼクウ | 2026-12-11 | RPM | 用語#020（日研トータルソーシング株式会社） |
| zendesk.co.jp | Zendesk Japan | 2026-09-29（推定） | Zendesk・Zendesk AI・Zendesk AIエージェント | #002（株式会社アンドエスティHD）<br>#012（株式会社ジェイアール東日本企画）<br>#048（akippa株式会社、Qantas Loyalty） |
| クラウドトーマス.jp | **未登録** | 2026-10-06（推定） | クラウドトーマス | #007（株式会社オーレック）<br>記念日12/15（株式会社オーレック） |

## 削除依頼あり（掲載しない）

| 提供元 | 会社名 | 依頼日 | 理由 |
|---|---|---|---|
| bunshodo.co.jp | 株式会社文祥堂 | 2026-10-27 | 導入事例は顧客との確認・合意を経て内容や画像を定めて公開しているため、事前の相談なく第三者の媒体で再構成・画像を含めて掲載されることは承諾できないとして、ベンダーから掲載削除の依頼を受けた（他の導入事例も掲載しないでほしいとの要望あり） |
| canon-electec.co.jp | キヤノン電子テクノロジー株式会社（entrance Banking／kintone 導入支援など） | 2026-11-16 | 掲載内容に不適切な点が複数あるとして、ベンダーから自社に関する記事すべて（一覧・メルマガ等を含む）の削除依頼を受けた。いったんリンクのみにしたが、リンクも削除してほしいとの再依頼があった。当方のデータでも、導入企業名が出典URLの社名と食い違っているとみられる事例が複数あった（shimizubank が「渡水銀行」、nomura-re が「遠鉄不動産パートナーズ」、momoya が「枡屋」、noguchi が「関連食糧」） |
| cec-ltd.co.jp | 株式会社シーイーシー（IT Renovation／Re@nove など） | 2026-10-19 | 顧客の了承を得ていないとして、ベンダーから掲載削除の依頼を受けた（今後掲載する場合は掲載前に連絡してほしいとの要望あり） |
| ctcs.co.jp | CTCシステムマネジメント株式会社 | 2026-12-07 | 記念日ポスト（12/10 M&Aの日）の事前連絡に対し、社内で確認した結果として今回の掲載を見送りたい、今後も同社事例の掲載は控えてほしいとの回答を受けた（2026-12-07）。リンクのみも含めて掲載せず、全5事例を hidden にし、12/10 のポストは神鋼エンジニアリング&メンテナンス（コベルコシステム）の事例に差し替えた |
| eizo-system.co.jp | 株式会社映像システム | 2026-12-11 | お問い合わせフォームから、マーケティング室より同社の事例をすべて削除してほしいとの依頼を受けた（2026-12-11）。理由の記載はなし。リンクのみも含めて掲載せず、全15事例を hidden にした。#022 の 10（武蔵野大学）は OF HOTEL（DYNA PMS）の事例に差し替えて outro を直し、用語#019 の 10（リトルユニバース）は比叡山延暦寺（iPresence）の事例に差し替えた |
| fce-pat.co.jp | 株式会社FCE（Robo-Pat AI／ロボパット） | 2026-11-04 | 公開から時間が経っていることに加え、自社サイト以外への掲載には都度顧客への確認が必要として、ベンダーから事例紹介と事例ページの掲載取り下げの依頼を受けた（記事の問い合わせ取次ぎ対象からも除外してほしいとの要望あり） |
| i3handy.jp | 株式会社学研ロジスティクス（Gakken i3 Handy） | 2026-10-27 | 掲載先の企業から許可を得ていないとして、ベンダーから掲載削除の依頼を受けた |
| keyence.co.jp | 株式会社キーエンス（KI／産業用インクジェットプリンタ） | 2026-12-08 | #061 の掲載連絡に対し、第三者メディアでの導入事例の掲載はお客様との契約上の都合により許諾できないとして、#061 の同社および英進館に関する記載の至急削除と、今後の同社事例の掲載の見合わせを依頼された（2026-12-08）。リンクのみも含めて掲載せず、全6事例を hidden にした。#061 の 01 はテクノスジャパン（イー・ファルコン eF-1G）の事例に差し替え、11/2 の記念日ポストは主役を P&G India（コグネックス）に替えて Lumileds（コグネックス）を足し、福地製薬が主役のイラストは外した |
| labbase.jp | 株式会社LabBase（LabBase就職・LabBaseNow） | 2026-10-09 | 導入事例の他媒体への掲載を控えているとして、ベンダーから掲載削除の依頼を受けた |
| meal-shuttle.jp | 株式会社中島製作所（ニュークックチルシステム／meal-shuttle.jp） | 2026-11-06 | 自社公式サイトの導入事例と相違する内容が複数あり、現時点で内容の確認・修正対応が難しく、読者の誤解を招いて導入先に迷惑をかける可能性があるとして、ベンダーから記事中の自社事例部分の掲載削除の依頼を受けた |
| panasonic.co.jp | パナソニック エレクトリックワークス創研株式会社（panasonic.co.jp/ew/pewbct/ 配下のモノづくり支援・研修事例） | 2026-11-09 | 事例紹介は先方（導入企業）の許可を得て掲載しているもので、多媒体への紹介は慎重に扱う必要があり、事前許可なく掲載されているとして、ベンダーから掲載削除の依頼を受けた |
| recop.jp | 株式会社HRソリューションズ（リクオプ） | 2026-10-07 | 導入企業への事前確認なく掲載されているとして、ベンダーから掲載削除の依頼を受けた |
| salesrobotics.co.jp | SALES ROBOTICS株式会社（SALES BASE／インサイドセールス組織構築支援など） | 2026-12-11 | #064 の掲載連絡に対し、マーケティング部から、同社および導入企業との契約・情報管理方針により外部メディアへの事例の二次掲載・要約掲載は一律で控えているとして、#064 の同社関連箇所と事例ページの掲載停止・削除と、今後の同社・同社サービス（SALES BASE 等）の事例・関連情報の掲載を一切控えるよう依頼された（2026-12-11）。リンクのみも含めて掲載せず、全事例を hidden にした。#064 の 07（ジーニー）、#065 の 08（名簿への架電）、#066 の 03（既存顧客の深耕）を別の事例に差し替えた |
| sato.co.jp | 株式会社サトー | 2026-11-16 | 事例の掲載は自社運営のWebサイトに限ってお客様から許可を得ているとして、ベンダーから転載の削除依頼を受けた（今後も転載は控えてほしいとの要望あり）。いったんリンクのみにしたが、お客様から掲載取り止めの要望が出ることもあるとして、事例ページへのリンクも削除するよう再依頼があった。サトーが導入企業として他社サイトに載っている事例は対象外 |
| shachihata.co.jp | シヤチハタ株式会社 | 2026-11-25 | 掲載中の事例・紹介コンテンツをすべて取り下げ、今後の新規掲載・再掲載も控えるよう依頼を受けた（2026-11-25）。まずリンクのみにしたが、記事内に残した公式サイトの事例ページへのリンクも削除するよう重ねて依頼された（2026-11-25）。全16事例を hidden にし、#049 の 04 は伊予銀行（SMBCクラウドサイン）の事例に差し替えた |
| sustainable-switch.jp | サステナブルスイッチ（sustainable-switch.jp） | 2026-10-24 | サイトが閉鎖され、事例ページに到達できなくなったため（削除依頼ではない） |
| suzuyayoko.co.jp | 株式会社鈴弥洋行 | 2026-10-27 | エンドユーザーへの確認と許可を取っていないとして、ベンダーから同社に関わる記事すべての掲載削除の依頼を受けた（事例の掲載は本来、事前に許諾を得てから行うべきとの指摘あり） |
| xarvio-japan.jp | BASF（xarvio／ザルビオ） | 2026-12-07 | 掲載には導入企業（しみずファーム）の許可を当方で取ってほしいとの返信を受け（2026-12-03）、まず全事例をリンクのみにした。これに対し、懸念は社名の掲載有無ではなく、本人の許可なく事例を第三者サイトに掲載すること自体にあり、社名を伏せても同じ事例として載せる場合（見出し・冒頭の説明・掲載元へのリンクを含む）は本人の許可が必要、取れなければ掲載を控えてほしいと重ねて依頼された（2026-12-07）。許可取りはせず、同じ理屈が全事例に当たるため全7事例を hidden にした。12/5 の記念日ポストは Y.Kカンパニー（果実堂テクノロジー）の事例に、#059 の 10 はベトナム航空交通管理公社（日本無線）の事例に差し替え、12/5 のイラストは社名入りのコマを切り落とした |

## 紹介元（提供元ではない。事例は残し、提供元としては出さない）

| 掲載元 | 会社名 | 記事 | 理由 |
|---|---|---|---|
| cgworld.jp | CGWORLD（ボーンデジタル） | #062 用語#071 | CG・映像の専門メディアの事例記事（#062 FC町田ゼルビア）。製品の提供元ではない可能性が高いため、とりあえず紹介元として扱う |
| ehime-medicaldx.jp | 愛媛県医療DX推進協議会 | #008 #010 用語#001 #035 #041 用語#016 | 愛媛県庁医療対策課から、県（協議会）がHITO病院へツールを提供したと誤解される掲載なので修正してほしいとの連絡を受けた（#035）。協議会は県内の医療DX事例を紹介しているだけで、製品の提供元ではない |
