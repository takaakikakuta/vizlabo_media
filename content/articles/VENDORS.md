# 提供元への掲載連絡の記録（2026-12-07 時点）

`node scripts/vendors/contacts.mjs` で公開中の記事から提供元を足し、この一覧を書き直す。連絡したら `node scripts/vendors/contacts.mjs --notified <記事slug|no> [日付]`。削除依頼は `data/blocked_vendors.json` に足せば自動で「削除依頼あり」に移る。
元データは `data/vendor_contacts.json`（会社名・メモ・正確な連絡日はそこに手で書く）。

- 連絡済み・削除依頼なし: 317 社（うち連絡日が推定のもの 165 社）
- 未連絡: 76 社（記事単位で未連絡のものは下の表）
- 削除依頼あり: 15 社
- 紹介元（提供元ではないので掲載連絡はしない）: 1 社

## 未連絡（これから掲載連絡する）

| 提供元 | サービス | 記事（導入企業） |
|---|---|---|
| 4on.jp | TOUGH | #033（株式会社ビサン） |
| aand.co.jp | 新入社員研修 | 用語#021（昭和西川株式会社） |
| achievement-hrs.co.jp | 若手女性営業研修 | 用語#015（積水ハウス株式会社） |
| acuity-inc.co.jp | OptiTrack | #062（住友ゴム工業株式会社（DUNLOP）） |
| afrel-robotics.jp | ネコボット-F1 | #033（株式会社シャルマン） |
| aismiley.co.jp | JAPAN AI AGENT | #054（イーモジャパン株式会社） |
| andpad.jp | ANDPAD遠隔臨場 | 用語#019（平松建築株式会社） |
| armg.jp | アドバンテッジ ピディカ・アドバンテッジ ウェルビーイング DXP、アドバンテッジ タフネス、アドバンテッジ 健康経営支援サービス | 用語#018（トヨタコネクティッド株式会社、清原株式会社）<br>#061（住友生命保険相互会社） |
| artbrains.co.jp | YouTube運用代行・コンサルティング | #065（石田節子着付け呉服店） |
| atsumel.jp | Salesforce | 用語#022（株式会社sumarch） |
| biztel.jp | BIZTEL コールセンター・BIZTEL コールセンター / BIZTEL モバイル | #031（株式会社池田模範堂、寺田倉庫株式会社）<br>#064（アイチケット株式会社） |
| bluememe.jp | OutSystems | 用語#019（株式会社AOI Pro.） |
| break-smoke.jp | BREAK | #064（フロンティア株式会社） |
| businessbridge.jp | Business b-ridge | #032（日本ジェネリック株式会社） |
| businesscoach.co.jp | クラウドコーチング・マイコ・1on1ミーティング導入プログラム・クラウドコーチング・イネーブラー | #035（株式会社百十四銀行）<br>#036（クオリサイトテクノロジーズ株式会社）<br>#041（三谷セキサン株式会社、サンヨーエアポートサービス株式会社、藤田観光株式会社（東京ベイ有明ワシントンホテル））<br>用語#021（ソニーネットワークコミュニケーションズ株式会社） |
| cammacs.jp | キャムマックス・クラウドERP キャムマックス | 用語#002（株式会社八天堂、武田レッグウェアー株式会社） |
| casting-one.jp | CastingONE | 用語#020（GAライフケア株式会社、株式会社H4） |
| cccbiz.jp | 応援型Vポイントカード | #062（トライフープ岡山） |
| ccinnovation.co.jp | サイボウズoffice | 用語#016（YAMAZAKIグループ（株式会社山﨑組、山﨑商事株式会社）） |
| cgworld.jp | THE AVATAR TRUCK | #062（FC町田ゼルビア） |
| cloud-ace.jp | Google Cloud・RAG Accelerator Kit | #062（株式会社mediba）<br>用語#024（東邦ガス株式会社） |
| cloudgate.jp | Box / CloudGate UNO | 用語#025（株式会社ソフィアプロモーション） |
| cloudpack.jp | Amazon Bedrock、GenU | 用語#024（株式会社サニックスエンジニアリング） |
| cloudpark.jp | 自治体向けRPA配信サービス | 用語#023（愛知県岡崎市） |
| cloudsign.jp | クラウドサイン カンリ | 用語#025（株式会社find） |
| cognex.com | コグネックス マシンビジョンシステム | #007（BorgWarner） |
| connected-base.jp | Connected Base | 用語#025（ユミックス株式会社） |
| correos.co.jp | 債権書類管理システム | #008（多摩信用金庫）<br>用語#001（多摩信用金庫） |
| coteam.jp | コチーム | 用語#021（株式会社Merone） |
| cp-info.co.jp | RagChat | 用語#024（鹿島建設株式会社） |
| crack-inc.co.jp | 魅力発掘プロジェクト・インナーブランディング支援・魅力発掘プロジェクト | 用語#021（有限会社裕進運輸、株式会社トラストファーマシー） |
| creativehope.co.jp | HubSpot | 用語#022（（非公開）） |
| cstnet.co.jp | ALTA | 用語#015（株式会社中村建設、株式会社四葉建装）<br>用語#019（アイランド株式会社） |
| cybozu.co.jp | kintone | #032（株式会社京都紋付、株式会社京屋染物店）<br>用語#003（株式会社京都紋付、株式会社京屋染物店） |
| dexi.jp | オフィスデザイン・空間設計サービス | 用語#021（テガラ株式会社） |
| effectual.co.jp | Googleマイビジネス | #065（株式会社ヤンサンド） |
| eizo-system.co.jp | プロジェクションマッピングシステム・映像音響設備 | 用語#019（株式会社リトルユニバース） |
| emotion-tech.co.jp | EmotionTech | 用語#018（株式会社北國銀行（株式会社CCIグループ傘下）） |
| ev-charge-enechange.jp | EV充電エネチェンジ | #031（株式会社アスター（盛岡つなぎ温泉 ホテル紫苑）） |
| expoline.jp | EXPOLINE | 用語#017（株式会社大塚商会） |
| fa.omron.co.jp | 工程管理トレーサビリティシステム・i-BELT | 用語#017（オムロン綾部工場）<br>#061（Omron Microscan Systems（オムロン マイクロスキャンシステムズ、OCR）） |
| factoria.jp | 工場建築・建設設計施工サービス | 記念日12/12（安岡蒲鉾店） |
| ferret-one.com | ferret One | #064（株式会社リンクアンドモチベーション） |
| flywheel.jp | Conata®・Conata™️ Discovery Recommend | #061（塩野義製薬株式会社、株式会社集英社） |
| form.run | formrun | 用語#020（株式会社うるる）<br>#062（有限会社雅興産）<br>#064（株式会社Hubble） |
| freee.co.jp | freee人事労務、freee会計・freee人事労務・freee人事労務アウトソース・freee人事評価、freeeサーベイ、freee Eラーニング・freee会計、freee人事労務、freeeカード | #045（株式会社ファームシップ、（リンクのみ）、EMオノエ株式会社）<br>用語#018（株式会社ダイナモアミューズメント）<br>#063（株式会社小善本店） |
| fs-farm.co.jp | 検品君 | 用語#017（株式会社久慈食品） |
| fujimak.co.jp | ニュークックチルシステム、ライスプロ、コンビオーブン、厨房管理システム「キッチンリンク」ほか・ジェットプレスト | #060（福岡大学病院）<br>#063（金谷ホテル（ザ・金谷テラス）） |
| funfo.jp | funfo | 用語#017（ELLE WORLD） |
| geekplus.jp | 搬送型AMR・Geek+ Pシリーズ ピッキングロボット・ピッキングロボット | #033（トヨタ自動車、Walmart、Jointown製薬グループ） |
| glexa.jp | GLEXA | 用語#014（ELICビジネス＆公務員専門学校） |
| growthseed.jp | Instagramコンサルティングサービス・Webサイト改善サービス「デフォイキ」 | #063（株式会社西川（日本橋西川））<br>#064（日建設計コンストラクション・マネジメント株式会社） |
| hakuou.co.jp | AutoFork | #033（日本トランスシティ株式会社） |
| handbook.jp | Handbook | 用語#015（三和シヤッター工業株式会社、日本ミシュランタイヤ） |
| helicam.jp | Matrice 350 RTK + SABOT-3 | #031（留萌市） |
| hr-prime.jp | HR PRIME | 用語#020（日本赤十字社愛知医療センター名古屋第二病院） |
| hrbrain.jp | HRBrain | 用語#018（JA三井リース株式会社、株式会社日比谷花壇） |
| hrmos.co | HRMOSシリーズ | 用語#020（株式会社豊四季不動産） |
| humanage.co.jp | TG-WEB | #041（株式会社DTS） |
| ielove-cloud.jp | いえらぶCLOUD | 用語#023（株式会社FT-ハウス） |
| imagers.co.jp | Dolphin CT30XP | #024（コーナン商事株式会社）<br>用語#017（コーナン商事株式会社） |
| improve.co.jp | Zoho CRM、Zoho Social | 用語#010（有限会社前田鉄工所） |
| intra-mart.jp | intra-mart・DPS for Sales | 用語#016（東レ・メディカル株式会社）<br>用語#022（株式会社ライフドリンク カンパニー、Nクレジットファイナンス株式会社（旧社名 ヤマトクレジットファイナンス株式会社））<br>用語#025（伊藤超短波株式会社） |
| iot-robot.jp（東京都中小企業振興公社（DX推進トータルサポート事業 事務局）） | RPA | #034（社会保険労務士法人 アジア経営革新等支援機関）<br>用語#023（社会保険労務士法人 アジア経営革新等支援機関） |
| islonline.jp | ISL Online | #065（日本生命保険相互会社） |
| itohdenki.co.jp | 直角・30°分岐コンベア | 記念日11/22（日本農業協同組合（JA）） |
| jbs.co.jp | Microsoft Power Platform・Microsoft 365・文書管理・電子決裁システム | #031（西日本旅客鉄道株式会社）<br>用語#016（UBE三菱セメント株式会社、愛媛県西予市）<br>用語#025（北海道伊達市） |
| jmc-edu.co.jp | バーチャル・ラーニング・プラットフォーム | 用語#019（品川区教育委員会） |
| jobsuite.jp | ジョブスイート キャリア | 用語#020（味の素株式会社） |
| joqr.co.jp | 文化放送ラジオ番組「#とれとれ」による広告・PR | #065（日本料理　菊屋） |
| jrc.co.jp | マルチラテレーションシステム | #059（ベトナム航空交通管理公社（VATM）） |
| jtekt.co.jp | 多段圧延機バックアップロール用軸受 | 記念日12/13（（非公開）） |
| k-netsuki.co.jp | ハイブリッドガスゆで麺機 GS-1R、ラーメンスープ釜 RS-200 | #060（手打ちラーメン万太郎 妻有ＳＣ店（合同会社麺家万太郎）） |
| kagoya.jp | desknet's NEO専用サーバー | 用語#016（穴吹カレッジグループ、株式会社大垣書店） |
| keigan-motor.com | KeiganALI | #033（株式会社ホリゾン） |
| keyence.co.jp | KI | #061（英進館株式会社） |
| kitera-cloud.jp | KiteRa Pro | #034（社会保険労務士　荻生労務研究所） |
| knime-infocom.jp | KNIME・KNIME Analytics Platform | #061（BGIS、Z5 Inventory、岐阜薬科大学 病院薬学研究室） |
| kobelcosys.co.jp（コベルコシステム株式会社） | 現場特化型MESソリューション　実績班長・SAP ERP プラントエンジニアリング業向けテンプレート: HI-KORT for Eng. | #032（田中精密工業株式会社）<br>記念日12/10（株式会社神鋼エンジニアリング&メンテナンス） |
| kouei.co.jp | 運行管理クラウドサービス・統合輸配送管理システム、車載端末 | #031（ENEOS株式会社）<br>#057（結城運輸倉庫株式会社） |
| kpmg.com | UiPath | 用語#023（学校法人 早稲田大学） |
| kumahira.co.jp | チケット発券システム、QRリーダー、セキュリティシステムGG-2 | 用語#017（行橋市室内型子ども遊び場「あそぼっちゃ」） |
| lafool.jp | ラフールサーベイ | 用語#018（株式会社共同テレビジョン、日本プラスト株式会社） |
| layers.co.jp | PDM | 用語#025（株式会社ヨコオ） |
| linkprocessing.co.jp | Anywhere L3 | #062（セントラルスポーツ株式会社） |
| liveon.ne.jp | LiveOn Wearable | 用語#019（三重県伊賀市 上下水道部、三菱重工冷熱株式会社） |
| macareux.co.jp | concrete5 | 用語#016（セイコーインスツル株式会社） |
| magicmoment.jp | Magic Moment Playbook | 用語#022（株式会社NTTデータCCS） |
| marketvivid.co.jp | 営業考動力研修 | 用語#015（株式会社ANA Cargo） |
| medikiki.co.jp | MMS | 用語#017（伊賀市立上野総合市民病院） |
| miidas.jp | ミイダス | 用語#018（株式会社シンニチ） |
| miitus.jp | MiiT+ | #062（筑波大学蹴球部同窓会茗友サッカークラブ） |
| mitani-corp.co.jp | Cosmo Finder・e-決裁plus | #007（進工業株式会社）<br>用語#025（国立大学法人金沢大学） |
| mjs.co.jp | DocuCentre-IV、DocuWorks8 | 用語#025（梶税理士事務所） |
| mr-m.co.jp | ミスターマーケティングのコンサルティング・マーケティングコンサルティング | #017（三和ロボティクス株式会社）<br>#065（株式会社タケノ） |
| mujin.co.jp | 通い箱パレタイズロボット、AGV、WCS・MujinOS搭載通い箱デパレタイズロボット | #033（トヨタ紡織株式会社）<br>#037（株式会社松田電機工業所） |
| myquick.jp | MyQuickクラウド | 用語#025（コーア商事ホールディングス株式会社、株式会社スコープ） |
| narikoma-group.co.jp | ナリコマ | #031（特別養護老人ホーム アルテイル宮町） |
| ncdc.co.jp | Amazon Bedrockを用いたRAGアプリケーション | 用語#024（三菱電機株式会社） |
| nttexc.co.jp | VR | 用語#019（台東区社会福祉協議会） |
| okuma.co.jp（オークマ株式会社） | MULTUS | #031（株式会社しらかわ、（リンクのみ）） |
| openpage.jp | openpage | 用語#022（株式会社ジャパンコンピューターサービス）<br>#064（キヤノンマーケティングジャパン株式会社） |
| optex.co.jp | OAM-EXPLORER J、LINK-BT2 | #033（（非公開）） |
| orikane.co.jp | クックチル | #065（名古屋大学生協） |
| pa-consul.co.jp | タレントパレット | #041（株式会社松屋フーズホールディングス）<br>用語#020（株式会社マルハン）<br>#063（株式会社錢高組） |
| patme.co.jp | 営業資料制作サービス | 用語#015（一般社団法人日本礼法道協会） |
| patrolclarice.jp | robostein | 用語#023（株式会社つうけんアドバンスシステムズ） |
| plainer.co.jp | PLAINER | #064（フリー株式会社） |
| prometex.jp | 調査企画・実施・分析サービス | #061（東京都庁） |
| quanz.co.jp | Salesforce Sales Cloud / Pardot / SVFCloud | 用語#022（（非公開）） |
| r25.jp | 来客予測システム・POSレジ・IoTセンサー・BI分析ツール | #063（ゑびや大食堂（株式会社EBILAB傘下）） |
| rakus.co.jp | 楽楽勤怠 | 用語#007（株式会社文英堂）<br>用語#009（東邦流通システム株式会社、羽田空港サービス株式会社） |
| recipe.co.jp | recipe.office | 用語#016（イフジ産業株式会社） |
| recruit-ms.co.jp | エンゲージメント・ドライブ | 用語#018（京王電鉄株式会社） |
| rolanddg.co.jp | Roland DG Assemble | #032（合資会社菅沼製作所） |
| rpa-technologies.com | BizRobo! DX Cloud・BizRobo! mini | 用語#023（株式会社フェリシモ、浅川学園台在宅クリニック） |
| salesforce-assistant.com | Sales Force Assistant | 用語#022（株式会社三井三池製作所） |
| salesrobotics.co.jp | SALES ROBOTICSのインサイドセールス組織構築支援サービス・SALES BASE | #064（株式会社ジーニー）<br>#065（トーテックアメニティ株式会社） |
| satori.marketing | SATORI | #063（株式会社水野染工場）<br>#065（株式会社ジェイアール東日本企画） |
| science.co.jp | eラーニング導入・運用支援サービス | #065（一般財団法人ＪＣＣＰ国際石油・ガス協力機関） |
| scskserviceware.co.jp | RPA教育サービス | 用語#023（株式会社ドコモCS） |
| selects.jp | SELECTS | 用語#021（株式会社i-plug） |
| senoh.jp | BIG ASS FANS | #031（グラン・スポール 八幡） |
| serverworks.co.jp | Generative AI Use Cases | 用語#024（ZACROS株式会社） |
| sheetmetal.amada.co.jp | SAIWシートメタル洗浄機、SAIW再生機・EGB-6020ATCe・LC-VALSTER-6225AJ | 記念日12/13（（非公開））<br>用語#019（株式会社誠工社）<br>#063（花村産業株式会社） |
| shi.co.jp（住友重機械工業株式会社） | KeiganALI | #033（株式会社ホリゾン） |
| shiftinc.jp | RPAワンストップサービス | 用語#023（株式会社日立ハイテクフィールディング） |
| shinwart.co.jp | S-PAYCIAL with 電子給与明細 | 用語#007（ヤマトサカナ株式会社） |
| shippio.io | Shippio Cargo | #063（株式会社共和） |
| sizsan.co.jp | BellaBot・床洗浄機 | #033（株式会社五味八珍）<br>記念日12/13（（非公開）） |
| smbc-cloudsign.co.jp | SMBCクラウドサイン | #049（株式会社伊予銀行）<br>#062（アイナックフットボールクラブ株式会社） |
| softes.co.jp | SAP S/4HANA・SAP ERP | 用語#002（日研フード株式会社、社会福祉法人 聖隷福祉事業団） |
| sonar-ats.jp | sonar ATS・sonar ATS by HRMOS | 用語#020（オーエスジー株式会社、株式会社大創産業） |
| spokes-online.jp | SPOKES | 用語#015（株式会社M&A DX）<br>#064（税理士法人ブラザシップ） |
| sunplanning.co.jp | UiPath | 用語#023（カルビー株式会社） |
| takachiho-kk.co.jp | RFIDシステム | #008（佐川グローバルロジスティクス株式会社） |
| tam-tokyo.co.jp | カートナー、段ボールケーサー | 記念日11/22（松尾製菓株式会社/チロルチョコ株式会社） |
| tds-g.co.jp | Hyper Island Japan 企業向け人材開発プログラム | 用語#021（オリンパスメディカルシステムズ株式会社） |
| tdse.jp | データサイエンスコンサルティング・分析体制構築 | #061（コニカミノルタジャパン株式会社） |
| techsword.co.jp | TechSword Vision | 記念日11/22（株式会社榮太樓總本鋪） |
| techvan.co.jp | Microsoft 365 -ワクコレ- | 用語#016（エコー電子工業株式会社） |
| timerep.jp | TimeRep | #065（クリナップ株式会社） |
| toma.co.jp | 勤怠管理システム・MVV策定コンサルティングサービス | 用語#009（宮川電気通信工業株式会社）<br>用語#021（ライフサポート株式会社） |
| totec-sangyo.jp | Asprova APS | #032（共和薬品工業株式会社） |
| transact.ne.jp | TransFax | 用語#017（株式会社セルメスタ） |
| tricaster.jp | NewTek TriCaster TC1、LiveU LU600 HEVC、LiveU LU500、LiveU LU2000ほか | #062（Thaler Media社） |
| truedata.co.jp | Eagle Eye | #063（株式会社明色化粧品） |
| unifinity.co.jp | Unifinity | 用語#017（株式会社エースパック） |
| uniform-net.jp | オリジナルユニフォーム | 用語#021（神谷建設株式会社） |
| upr-net.co.jp | 遠隔監視ソリューション | #031（（非公開）） |
| upward.jp | UPWARD | 用語#022（日本リカー株式会社） |
| usonar.co.jp | kintone × ユーソナー | 用語#022（株式会社久世） |
| videotouch.jp | VideoTouch・VideoTouch AIロープレ | 用語#015（ベルシステム24（通信系企業C社）、イオンフィナンシャルサービス株式会社） |
| wit-inc.jp | BtoBウェブマーケティングコンサルティング | #064（株式会社TKC） |
| xaiondata.co.jp | XAION Sales | #062（琉球アスティーダスポーツクラブ株式会社） |
| xeye.jp | Xeye | 用語#001（戸田建設株式会社 成田工場）<br>用語#017（有限会社エムズ） |
| yk-yamamoto.co.jp | 溶接伝承マスター | 用語#019（川田工業株式会社（四国工場）） |
| yotpo.jp | YOTPO | #063（株式会社銀座千疋屋） |
| zeku.co.jp | RPM | 用語#020（日研トータルソーシング株式会社） |

## 連絡済み・削除依頼なし

| 提供元 | 連絡日 | サービス | 記事（導入企業） |
|---|---|---|---|
| 100inc.co.jp | 2026-11-27（推定） | HubSpot CRM | 用語#010（京都芸術大学附属高等学校） |
| 308-al.co.jp | 2026-10-23（推定） | 冷えルーフ | #020（シチズン生活協同組合ほか複数）<br>#038（シチズン生活協同組合ほか複数） |
| 3s-corp.co.jp | 2026-10-28（推定） | 無溶剤UVコーティング | #023（株式会社日本ツクリダス） |
| ababa.co.jp | 2026-10-12（推定） | ABABA | #011（株式会社TYL）<br>#014（ディップ株式会社、プレミアグループ株式会社） |
| achievement-hrs.co.jp | 2026-11-02（推定） | 人材育成研修・OJT支援サービス・育成担当者向けOJT研修 | #026（東亜電気工業株式会社） |
| acuity-inc.co.jp | 2026-11-16 | OptiTrack、SKYCOM・BC-Creation、BC-Detection | 記念日11/21（（非公開））<br>#043（（非公開）） |
| afi.co.jp | 2026-11-16 | ELESTA PixeeMo・ELESTA® PixeeMo® | #043（アルプスウォーター株式会社、（リンクのみ）） |
| afrel-robotics.jp | 2026-11-09 | 協働ロボットアーム | #037（ウエルダー北沢） |
| agri-note.jp | 2026-12-01 | アグリノート | 記念日12/5（株式会社若狭の恵） |
| ags.co.jp | 2026-11-30 | Neuro Watcher | #055（B社） |
| ai-market.jp | 2026-11-18 | AIエージェント型ボイスボット | #048（SBIいきいき少額短期保険株式会社） |
| alibaba.co.jp | 2026-10-20（推定） | Alibaba.com | #017（株式会社香月園） |
| all-e-support.jp | 2026-12-03 | GRONIA plus・GRONIA plus ハラスメント防止シリーズ | 用語#014（株式会社プラネット、積水樹脂株式会社） |
| amano.co.jp | 2026-10-02（推定） | TimeP@CK-iC・TimeP@CK-iCⅣ、サッと勤怠・TimeP@CK・TimeP@CK-iCⅣ・TimeP@CK Professional・TimePro-VG | #005（株式会社梅林）<br>#034（原口社会保険労務事務所、籏興行株式会社 シネスイッチ銀座）<br>用語#007（林総事株式会社）<br>用語#009（東京女子医科大学、森永乳業株式会社） |
| andpad.jp | 2026-10-01（推定） | ANDPAD請求管理・ANDPAD・ANDPAD遠隔臨場・ANDPAD施工管理、ANDPAD引合粗利管理・ANDPAD / ANDPAD BPO | #004（佐藤工業株式会社、株式会社乃一、不動産SHOPナカジツ）<br>#005（株式会社玄翁、株式会社ビーバーリフォーム）<br>#006（株式会社タカラベ）<br>#007（株式会社大勝）<br>#009（株式会社カスケホーム、東洋冷熱工業株式会社）<br>#013（株式会社ナミキ）<br>#020（株式会社親広産業）<br>用語#002（株式会社CONY JAPAN（リフォーる））<br>用語#007（株式会社CONY JAPAN（リフォーる））<br>#052（川上塗装工業株式会社） |
| armg.jp | 2026-10-01（推定） | アドバンテッジ スマートケア・アドバンテッジ ピディカ・アドバンテッジ ウェルビーイングDXP・アドバンテッジ タフネス｜TOUGHNESS EQ 感情マネジメント力向上研修 | #004（伊藤組土建株式会社）<br>#018（トヨタコネクティッド株式会社）<br>#036（清原株式会社、日本トーター株式会社、株式会社 エフテック） |
| ascendlogi.co.jp | 2026-12-01 | ロジックス | #057（有限会社 川上運輸） |
| awapaper.co.jp | 2026-11-26 | M-thermo断熱材 | 記念日11/27（日昌株式会社） |
| ba-net.co.jp | 2026-11-13 | Plaza-i | 用語#004（SocioFuture株式会社） |
| basesystem.co.jp | 2026-10-22（推定） | MOTORJIM | #019（株式会社アキヅキ） |
| bcp-kke.jp | 2026-10-14（推定） | 建物被害モニタリングシステム・制震補強設計・シミュレーション | #013（株式会社豊田自動織機）<br>#044（株式会社豊田自動織機）<br>用語#013（株式会社豊田自動織機） |
| betterbound.jp | 2026-11-26 | YARIKIRI | #049（株式会社大林組） |
| biztel.jp | 2026-11-19 | BIZTEL コールセンター・BIZTEL コールセンター アウトソーシングオプション・BIZTEL コールセンター / BIZTEL モバイル | 用語#004（フィブロ製薬株式会社）<br>用語#005（ピー・シー・エー株式会社、株式会社きちり）<br>用語#006（株式会社リンクアカデミー、三菱鉛筆株式会社）<br>用語#010（株式会社ニデック） |
| bluebean365.jp | 2026-10-19（推定） | BlueBean | #016（株式会社チェスコムコールセンターソリューションズ）<br>用語#005（株式会社チェスコムコールセンターソリューションズ）<br>用語#006（株式会社バトン、株式会社SIMPLATT） |
| border.co.jp | 2026-11-05（推定） | BORDER | #029（株式会社Gengo） |
| buddymarketing.co.jp | 2026-11-27 | SATORI、バディコネクト | 用語#010（株式会社レコモット） |
| buildee.jp | 2026-10-01（推定） | Buildee・Buildee3サービス | #004（鹿島建設株式会社、株式会社桑原組） |
| businessbridge.jp | 2026-10-19（推定） | Business b-ridge | #016（村田機械株式会社） |
| canon-its.co.jp | 2026-12-03 | Moodle2.0系 | 用語#014（東京理科大学） |
| cashmo.jp | 2026-10-19（推定） | Cashmo | #016（株式会社アウローラ、アップシードビーンズ株式会社）<br>用語#004（テージー株式会社）<br>#055（株式会社立花工業） |
| casio-human-sys.co.jp | 2026-11-20 | 人事統合システム ADPS・ADPS 勤怠システム | 用語#007（株式会社西松屋チェーン）<br>用語#009（東京センチュリー株式会社） |
| casting-one.jp | 2026-11-27 | CastingONE | 用語#010（ライクワークス株式会社（現：ライクスタッフィング株式会社））<br>#051（GAライフケア株式会社、ライクワークス株式会社（現：ライクスタッフィング株式会社）） |
| casty-app.jp | 2026-10-15（推定） | Casty | #014（株式会社ワントゥワン東京） |
| ccinnovation.co.jp | 2026-11-16 | デジタルマーケティングコンサルティング・採用特化型ホームページ制作・Indeedの新規整備・M&Aアドバイザリー | #042（城西運輸機工株式会社）<br>#051（株式会社髙田鉄工）<br>記念日12/10（A社（譲渡会社）） |
| ccs1981.jp | 2026-10-26（推定） | 大学の時間割編成ソリューション・大学の時間割 | #021（創価大学） |
| ciftr.jp | 2026-11-09 | シフター | #035（溶岩焼肉 牛楽 鶴田町店） |
| ckd.co.jp | 2026-10-29（推定） | パワフルアーム PAW・パワフルアーム | #024（髙藏工業株式会社）<br>#056（因幡電機産業）<br>#060（岐阜キャビネット株式会社） |
| classi.jp | 2026-10-26（推定） | Classi | #021（東海大学付属高輪台高等学校・中等部） |
| cloud-ace.jp | 2026-11-30 | BigQuery、Looker Studio・Google Cloud・Vertex AI | 用語#011（株式会社有隣堂、関西エアポート株式会社）<br>#058（大東建託パートナーズ株式会社） |
| cloudgate.jp | 2026-11-26 | CloudGate UNO | 用語#008（株式会社AOB慧央グループ（現：株式会社アルソア慧央グループ）） |
| cloudpack.jp | 2026-11-18 | AWS・Gemini Enterprise Agent Platform・Google Cloud Agent Development Kit / Vertex AI / Cloud Run・Google Cloud | #047（洲本市）<br>#048（KDDIアイレット株式会社）<br>用語#013（トヨタ自動車株式会社）<br>#054（KDDIアイレット株式会社）<br>#058（株式会社ラクト・ジャパン、KDDIアイレット株式会社、株式会社メトロアドエージェンシー） |
| cloudsign.jp | 2026-09-30（推定） | CloudSign by CloudSign・CloudSign・クラウドサイン カンリ・クラウドサイン・クラウドサイン、MAKE for kintone・クラウドサイン、クラウドサインMAKE for kintone | #003（株式会社find、フィードバイエックス株式会社、ディーブイエックス株式会社）<br>#004（株式会社J.フロントプライムスペース）<br>#006（Fast Fitness Japan、株式会社Fast Fitness Japan）<br>用語#003（Fast Fitness Japan、株式会社Fast Fitness Japan） |
| cognex.com | 2026-11-17 | In-Sight 5000シリーズ ビジョンシステム・In-Sight 8000・VisionPro・In-Sight マシンビジョンシステム | 記念日11/21（JST）<br>#046（Drache Umwelttechnik GmbH）<br>記念日11/30（Laser Cheval）<br>記念日12/4（Eli Lilly and Company） |
| conct.jp | 2026-10-13（推定） | CO-NECT | #012（多生堂、（リンクのみ）） |
| connecty.co.jp | 2026-12-01 | CMS on Demand | 用語#012（株式会社パリミキホールディングス） |
| coolex.jp | 2026-10-29（推定） | COOLEX-Pro | #024（日本フルハーフ株式会社 厚木工場）<br>#038（日本フルハーフ株式会社 厚木工場） |
| coteam.jp | 2026-10-05（推定） | コチーム・1on1・マネジメント研修 | #006（株式会社ジョン）<br>#022（全日本空輸株式会社（ANA）） |
| crack-inc.co.jp | 2026-11-27 | 魅力発掘プロジェクト・インナーブランディング支援 | #051（有限会社裕進運輸） |
| crotta.jp | 2026-11-20 | crotta | 用語#005（株式会社 池の平ホテル&リゾーツ（白樺リゾート池の平ホテル））<br>#052（株式会社アクアイグニス淡路島（AQUAIGNIS Trailer Park）） |
| cybersolutions.co.jp | 2026-11-18 | CYBERMAIL Σ ST | #047（茨城県五霞町） |
| daiko-xtech.co.jp | 2026-11-20 | Fujitsu テレフォニーソリューション「ソフトウェアPBX」 | 用語#005（株式会社シャルレ） |
| datawise.co.jp | 2026-11-18 | Datawise Area Marketer | #047（徳島市） |
| dga.co.jp | 2026-10-22（推定） | 実践型DX研修プログラム、動画学習プラットフォーム「みんなデ」 | #019（大日精化工業株式会社） |
| dpsj.co.jp | 2026-10-22（推定） | Wowza ClearCaster | #019（株式会社ブルーノート・ジャパン（BLUE NOTE TOKYO）） |
| dsk-ec.jp | 2026-11-30 | コンビニ収納代行サービス、ゆうちょ振替MT代行サービス | #055（株式会社日本生物科学） |
| dts.co.jp | 2026-11-20 | SAP SuccessFactors | 用語#007（ホシザキ株式会社） |
| ecomeeting.jp | 2026-10-08（推定） | ECO Meeting CLOUD・ECO Meeting PRO・ECO Meeting | #009（学校法人東北学院）<br>#010（日本赤十字社 大津赤十字病院）<br>#020（本庄市役所）<br>#021（京都府立医科大学） |
| eizo-system.co.jp | 2026-10-27（推定） | AVシステム | #022（学校法人武蔵野大学） |
| emotion-tech.co.jp | 2026-09-29（推定） | TopicScan・EmotionTech | #002（株式会社インターネットイニシアティブ）<br>#036（株式会社北國銀行（株式会社CCIグループ傘下）） |
| endingcareer.co.jp | 2026-11-02（推定） | 組織開発コンサルティング | #026（（非公開））<br>#041（T社（情報通信サービス会社）） |
| enecloud.co.jp | 2026-11-27 | 電気管理クラウド | 記念日12/1（株式会社相良製作所） |
| energia.co.jp | 2026-10-23（推定） | オンサイト太陽光発電PPAサービス・前川製作所製 空気・水両熱源エコキュート・エネルギー診断・エアリークビューアー | #020（ベルシステクロスプロペラ株式会社ほま、ナカシマプロペラ株式会社）<br>記念日11/26（ミツワデイリー株式会社）<br>記念日12/1（住野工業株式会社）<br>記念日12/3（広島イーグル株式会社）<br>#059（広島イーグル株式会社） |
| erecta.co.jp | 2026-11-04（推定） | マルチサーブ | #028（医療法人慈風会 あつち葛飾クリニック） |
| exawizards.com | 2026-09-29（推定） | exaBase FAQ・AIを活用した水力発電計画最適化システム | #002（住友ファーマ株式会社）<br>#020（中国電力株式会社） |
| expoline.jp | 2026-11-03（推定） | EXPOLINE | #027（株式会社大塚商会） |
| fa.omron.co.jp | 2026-11-10 | 現場データ活用サービス i-BELT、マシンオートメーションコントローラ・i-BELT・高速CT型X線自動検査装置・オムロン協調ロボット TMシリーズ・現場データ活用サービス i-BELT・VT-S730・溶接工程向け近接センサ E2EW-Q | #040（オムロン株式会社）<br>記念日11/20（YKK AP株式会社）<br>記念日11/21（株式会社ホックス）<br>記念日11/24（株式会社有川製作所）<br>#046（オムロン野洲工場）<br>記念日11/30（ジャパン・イーエム・ソリューションズ株式会社）<br>記念日12/1（株式会社アルバック）<br>記念日12/3（オムロン株式会社）<br>記念日12/6（Omron Microscan Systems（オムロン マイクロスキャンシステムズ、OCR））<br>用語#013（株式会社アルバック）<br>#053（（非公開））<br>記念日12/11（オムロンヘルスケア）<br>#059（株式会社ホックス） |
| fastaccounting.co.jp | 2026-09-28（推定） | Remota・Remota、Robota | #001（日清食品ホールディングス株式会社）<br>#003（味の素フィナンシャル・ソリューションズ株式会社、株式会社阪急アクトフォー（エイチ・ツー・オー リテイリングのグループ企業向けシェアードサービス提供）、BIPROGY株式会社）<br>用語#004（味の素フィナンシャル・ソリューションズ株式会社） |
| fastaccounting.jp | 2026-09-28（推定） | 領収書Robota | #001（株式会社エフアンドエム） |
| fastseries.jp | 2026-09-29（推定） | FastHelp、FastAnswer・FastHelp, FastAnswer・FastHelp・FastHelp / FastAnswer / FastGenie | #002（日本コープ共済生活協同組合連合会、株式会社日立システムズ）<br>用語#006（株式会社ジェイエイシーリクルートメント、セック株式会社）<br>用語#010（株式会社日立システムズ）<br>#058（株式会社キタック販売） |
| fcs.co.jp | 2026-11-19 | kintone × モジトリ | 用語#003（ISS山崎機械） |
| ferret-one.com | 2026-10-05（推定） | ferret One | #006（株式会社エルテス）<br>#015（株式会社 識学、株式会社新菱）<br>#016（株式会社ネクスウェイ）<br>#017（株式会社キトー） |
| fielding.co.jp | 2026-11-18 | NECデータセンターサービス・NEC北海道データセンター | #044（道路工業株式会社） |
| flywheel.jp | 2026-12-02 | Conata® | #058（株式会社デンソーテン） |
| focus-cloud.jp | 2026-10-02（推定） | フォーカス給与明細クラウド | #005（株式会社山下商会）<br>#034（税理士法人フィデス会計社） |
| forbis.jp | 2026-11-13 | Vegas | 用語#005（株式会社DECENCIA）<br>用語#002（株式会社DECENCIA） |
| forecastflow.jp | 2026-11-30 | yomiuri ONE | 用語#011（読売新聞社） |
| form.run | 2026-11-03（推定） | formrun | #027（株式会社トモダ企画） |
| freee.co.jp | 2026-09-30（推定） | freee会計、freee人事労務、freeeカー Unlimited、freee-mcp・freee会計、freee人事労務、freeeカード Unlimited・freee人事労務・freee会計、freee給与、freee税務申告・freee会計、freee人事労務、freee申告・freee会計、freee人事労務、freee業務委託管理、freee販売、freee工数管理、freeeIT管理・freee人事労務、freee勤怠管理Plus | #003（レンジャーシステムズ株式会社、（リンクのみ））<br>#006（斐紋中央建工株式会社、（リンクのみ）、札幌中野冷機株式会社）<br>#034（西老資税理士事務所、（リンクのみ）、西村賀彦税理士事務所）<br>用語#004（株式会社LIG、（リンクのみ））<br>用語#009（社会福祉法人ハマノ愛生会）<br>#054（レンジャーシステムズ株式会社） |
| fs-farm.co.jp | 2026-10-02（推定） | 検品君 | #005（株式会社マキノ）<br>#024（株式会社マキノ） |
| fujimak.co.jp | 2026-10-28（推定） | コンビオーブン iCombi Pro・ニュークックチルシステム | #023（株式会社タケエイ）<br>#028（社会福祉法人 桜ヶ丘社会事業協会 桜ヶ丘記念病院） |
| fukudaco.co.jp | 2026-11-27 | イージス® SGR | #053（（非公開）） |
| funaisoken.co.jp | 2026-11-16 | 経営コンサルティング | #042（ケアシステム株式会社、（リンクのみ）） |
| future-shop.jp | 2026-12-01 | futureshop omni-channel | 用語#012（株式会社ソラオブトウキョウ） |
| geekplus.jp | 2026-10-07（推定） | ピッキングロボット・PopPick・skylaa | #008（Bosideng、アズワン株式会社）<br>用語#012（プーマ ジャパン株式会社） |
| gembahub.co.jp | 2026-10-01（推定） | 現場Hub | #004（株式会社オーテック）<br>#026（株式会社Forward） |
| gleas.jp | 2026-10-21（推定） | プライベート認証局 Gléas | #018（豊田自動織機） |
| glory.co.jp | 2026-10-09（推定） | 離院事故予防システム | #010（公立羽咋病院） |
| good-work-life-toyama.jp | 2026-10-21（推定） | Microsoft365、LINEワークス、グループウェア、クラウドシステム | #018（株式会社アイペック） |
| goriki.jp | 2026-12-01 | ポストパレット | #056（ナイス（株）相模原市場・相模原営業所） |
| growthseed.jp | 2026-11-27 | TikTok運用代行・GrowthDX | #051（株式会社BONDSグループ、イノデン株式会社） |
| gsx.co.jp | 2026-12-03 | Mina Secure for Medical | 用語#014（独立行政法人地域医療機能推進機構（JCHO）） |
| guidablejobs.jp | 2026-11-02（推定） | ガイダブル | #026（林土木建設株式会社） |
| hammock.jp | 2026-10-14（推定） | AssetView | #013（市原市） |
| handbook.jp | 2026-10-27（推定） | Handbook | #022（F・O・インターナショナル） |
| helicam.jp | 2026-12-02 | DJI Dock 3、DJI Matrice 4TD | #059（滝野スズラン公園） |
| hitachi-ies.co.jp | 2026-10-23（推定） | DSP-NEXT®・日立産機システム・HISCREW Gシリーズ | #020（B社（食品製造業））<br>#046（J社）<br>記念日12/11（V社） |
| hitachi-systems-es.co.jp | 2026-11-09 | 物品管理システム | 用語#001（JCOM株式会社） |
| hr-prime.jp | 2026-10-15（推定） | HR PRIME | #014（株式会社カスタマーリレーションテレマーケティング）<br>#051（税理士法人 総合経営サービス） |
| hrbase.jp | 2026-11-30 | HRbase | #054（株式会社真誠） |
| hrbrain.jp | 2026-10-05（推定） | HRBrain | #006（天白信用農業協同組合）<br>#036（株式会社日比谷花壇、株式会社ヒューマンアジャスト、株式会社デルタインターナショナル） |
| i-abs.co.jp | 2026-11-18 | CYBER XEED | #045（オーシャル オーシャン シーピング (Japan) 株式会社、（リンクのみ）） |
| i-team.co.jp | 2026-12-02 | 生成AI | #058（（非公開）） |
| ichou-system.jp | 2026-12-02 | IchouSystemの製品 | 記念日12/8（航空宇宙部品加工業を手掛ける企業） |
| ielove-cloud.jp | 2026-11-18 | いえらぶCLOUD | #048（HKホーム株式会社）<br>用語#010（株式会社アークス、都市住建株式会社）<br>#056（都市住建株式会社） |
| ikekin.co.jp | 2026-11-30 | ノルトロックワッシャー | 記念日12/2（キユーピー株式会社） |
| imagemagic.co.jp | 2026-11-26 | ODPS | 記念日11/29（株式会社和光プロセス） |
| inet.co.jp | 2026-11-16 | Next Generation EASY Cloud | #042（株式会社WorkVision） |
| info-con.co.jp | 2026-10-20（推定） | ホームページ制作 | #017（有限会社丸井食品三重工場） |
| info-ligua.jp | 2026-11-02（推定） | Ligoo POS&CRM、EMS-indepth-、Inject Energy | #026（メディカルアース株式会社 だいふく鍼灸整骨院グループ） |
| infocom.co.jp | 2026-10-23（推定） | SVF、OpenBOST、NEOSS | #020（株式会社ヤクルト本社） |
| intercom.co.jp | 2026-10-05（推定） | MaLion | #006（関東商事株式会社） |
| intra-mart.jp | 2026-10-01（推定） | intra-mart Accel Platform、intra-mart Accel Applications、AWS・Accel-Mart・intra-mart Accel Platform / IM-BPM・BeAd販売管理システム・ECOASクレームマネジメント・intra-mart Accel Platform・imforce/経費精算ソリューション・intra-mart、Biz∫・intra-mart®・intra-mart | #004（地盤ネット株式会社）<br>#008（日本特殊陶業株式会社、大鵬薬品工業株式会社）<br>#009（日精機工株式会社、IDEC株式会社）<br>#021（学校法人 千葉工業大学）<br>#029（ぺんてる株式会社）<br>用語#004（株式会社NTTデータMSE）<br>用語#006（トヨタファイナンス株式会社）<br>用語#002（株式会社NTTデータMSE）<br>用語#007（エクシオグループ株式会社）<br>用語#003（三洋化成工業株式会社、SOMPOホールディングス株式会社（損害保険ジャパン株式会社））<br>記念日12/4（大鵬薬品工業株式会社） |
| iot-robot.jp（東京都中小企業振興公社（DX推進トータルサポート事業 事務局）） | 2026-12-02 | リコー クラウドOCR | 記念日12/7（株式会社由紀精密） |
| ip3.co.jp | 2026-11-04（推定） | EntryMaster・CloudLink | #028（近畿労働金庫）<br>用語#008（近畿労働金庫、株式会社サイゼリヤ） |
| isz.co.jp | 2026-12-01 | AIR | #057（ワーレックス株式会社） |
| itecs.co.jp | 2026-11-20 | PRO_STAFF-α人事・給与・PRO_STAFF-α・COMPASS | 用語#007（日野市立病院、社会福祉法人黎明会）<br>用語#010（株式会社ジャフコ） |
| itohdenki.co.jp | 2026-11-16 | MDR | #043（シーバス・ブラザーズ社）<br>記念日12/11（シーバス・ブラザーズ社） |
| itszai.jp | 2026-10-12（推定） | イツザイ | #011（大立工業株式会社、有限会社コン・コース） |
| japanpost.jp | 2026-10-02（推定） | ゆうパック・ゆうパケット、ロジスティクスサービス・ゆうパケットパフ・ゆうパック・ゆうパケット、拠点受取サービス、指定場所ダイレクト・UGX | #005（株式会社ALFOR）<br>#008（有限会社ワールドアイズ）<br>#012（久米仙酒造株式会社、株式会社Rise UP）<br>#017（株式会社江戸てん） |
| jbs.co.jp | 2026-11-13 | Microsoft Dynamics 365・Microsoft Power Platform・Microsoft Dynamics 365 for Finance & Operations・マネージドバックアップ for Microsoft 365 | 用語#004（パナソニック ソリューションテクノロジー株式会社）<br>記念日11/20（株式会社デンソー）<br>用語#007（株式会社NEXTAGE GROUP）<br>用語#003（西日本旅客鉄道株式会社）<br>#044（株式会社八十二銀行） |
| jes.ne.jp | 2026-11-02（推定） | EAPサービス | #026（イーソル株式会社） |
| jfe-eng.co.jp | 2026-10-06（推定） | 橋梁配筋のAI自動検査システム | #007（（非公開）） |
| jmc-edu.co.jp | 2026-10-26（推定） | 校務支援システム、ICT支援員・and.T学校Webライター・しずおかバーチャルスクール・タブレット端末活用支援 | #021（豊島区教育委員会、湖南市教育研究所・湖南市立水戸小学校、静岡県教育委員会）<br>#024（東京学芸大学附属竹早中学校） |
| jrc.co.jp | 2026-12-03 | VTS管制官育成Eラーニングシステム・VTS System導入支援システム | 用語#014（ASEAN地域訓練センター（MATRAIN）） |
| jtekt.co.jp | 2026-11-17 | 分割型三列複合円筒ころ軸受・コロガードプロベアリング・鉄鋼圧延機用ドライブシャフト | 記念日11/18（（非公開））<br>記念日11/27（（非公開））<br>#053（（非公開）） |
| k-intl.co.jp | 2026-10-30（推定） | みんなの自動翻訳@KI | #025（株式会社メニコン） |
| kacoms.co.jp | 2026-11-11 | BeSpice DecERP include iDempiere | 用語#003（港製器工業株式会社） |
| kagoya.jp | 2026-11-19 | Forguncyプラン | 用語#003（武田病院グループ） |
| kajitsudotech.co.jp | 2026-12-01 | アグリカルチャーソリューション | 記念日12/5（株式会社麻生園芸、株式会社Y.Kカンパニー） |
| karumoa.co.jp | 2026-12-02 | 臭気調査・侵入経路調査・臭気アセスメント | #059（（非公開）） |
| kiscl.co.jp | 2026-10-07（推定） | WMS/400 | #008（サンケン電気株式会社、サンケン ロジスティクス株式会社） |
| kisnet.co.jp | 2026-11-26 | 藤原輸出自動車管理システムFACES | 記念日11/28（藤原運輸株式会社） |
| kobelcosys.co.jp（コベルコシステム株式会社） | 2026-11-11 | SAP S/4HANA、SAP on Azure・SAP ERP 産業用機械製造業向けテンプレート: HI-KORT for IM&C | 用語#003（株式会社オーディオテクニカ）<br>記念日11/23（本多通信工業株式会社）<br>用語#002（株式会社オーディオテクニカ） |
| koden-kk.co.jp | 2026-10-23（推定） | 自家消費型太陽光発電システム | #020（サン電子工業株式会社）<br>#044（株式会社右川ゴム製造所） |
| kpmg.com | 2026-10-26（推定） | UiPath | #021（学校法人 早稲田大学） |
| kurabo.co.jp | 2026-10-01（推定） | PG-4 | #004（株式会社南原/株式会社DEPO）<br>記念日11/18（株式会社南原/株式会社DEPO） |
| lafool.jp | 2026-11-02（推定） | ラフールサーベイ | #026（株式会社プログレス） |
| lancers.jp | 2026-10-20（推定） | ランサーズ | #017（株式会社中村製作所） |
| lanscope.jp | 2026-10-07（推定） | LANSCOPEエンドポイントマネージャー クラウド版・LANSCOPE セキュリティオーディター・LANSCOPE エンドポイントマネージャー クラウド版・LANSCOPE サイバープロテクション powered by Aurora Protect、LANSCOPE サイバープロテクション powered by A・LANSCOPE エンドポイントマネージャー オンプレミス版、Aurora Protect、Aurora Focus | #008（株式会社カシワバラ・コーポレーション）<br>#018（株式会社MCEAホールディングス、株式会社ユーグレナ）<br>#019（医療法人社団煌の会 山下湘南夢クリニック）<br>#047（四国中央市役所） |
| lattice.co.jp | 2026-11-09 | XVL | #040（株式会社東海理化） |
| levii.co.jp | 2026-10-27（推定） | ペジテの自転車 | #022（東日本高速道路株式会社（NEXCO東日本）） |
| linx.jp | 2026-11-26 | HALCON | 記念日11/30（新光電気工業） |
| liveon.ne.jp | 2026-10-27（推定） | LiveOn Wearable、LiveOn RecX・LiveOn Wearable | #022（株式会社大西熱学）<br>#024（三重県伊賀市 上下水道部）<br>記念日11/19（三重県伊賀市 上下水道部） |
| logikura.jp | 2026-10-06（推定） | ロジクラ | #007（株式会社ニタス、株式会社FABRIC TOKYO）<br>#027（株式会社暁の星工芸）<br>記念日11/29（株式会社FABRIC TOKYO） |
| loglass.jp | 2026-11-13 | Loglass 経営管理 | 用語#007（中央日本土地建物株式会社）<br>#049（株式会社GENDA）<br>用語#011（SBペイメントサービス株式会社） |
| loogia.jp | 2026-12-01 | Loogia | #057（株式会社三協運輸サービス） |
| lookjob.jp | 2026-10-05（推定） | Dr.オフィスLookJOB・Dr.オフィスLookJOB2 | #006（株式会社協和プランニング、株式会社協和設計事務所） |
| lucidsoft.jp | 2026-09-29（推定） | リサーチコム・天然水製造・宅配管理システム・リアルトレース | #002（株式会社メディオテック）<br>用語#002（ジェイウォーター株式会社）<br>#056（株式会社日本テレメッセージ） |
| magicshields.co.jp | 2026-11-09 | ころやわマット | #039（医療法人社団巨樹の会 小金井リハビリテーション病院） |
| makip.co.jp | 2026-10-13（推定） | unisize | #012（株式会社ジェイアックスコーポレーション、株式会社アルペン、株式会社ジョイックスコーポレーション） |
| manebi.co.jp | 2026-10-27（推定） | manebi eラーニング | #022（日本交通株式会社、株式会社 近鉄百貨店）<br>用語#014（日本交通株式会社、株式会社 近鉄百貨店） |
| maru-nagoya.jp | 2026-10-09（推定） | クリニック向けホームページ制作・SEO対策サービス | #010（佐藤あつしクリニック） |
| max-com.co.jp | 2026-11-18 | BPO | #047（（非公開）） |
| media-inc.co.jp | 2026-10-09（推定） | 歯科にカルテシステム With・歯科カルテシステムWith | #010（大阪赤十字病院歯科、大津赤十字病院） |
| mediadrive.jp | 2026-09-28（推定） | 本人確認OCRライブラリ・WinReaderHand S v.4.0 | #001（株式会社山梨中央銀行、株式会社建設産業振興センター） |
| mediaplus.co.jp | 2026-10-14（推定） | TANDBERG Codian MCU 4220、TANDBERG Edge 75MXP・Microsoft Teams Rooms | #013（中国電力株式会社、東洋エンジニアリング株式会社） |
| medikiki.co.jp | 2026-11-03（推定） | MMS | #027（伊賀市立上野総合市民病院） |
| medpeer.jp | 2026-10-09（推定） | kakari | #010（たむら薬局） |
| meikoshokai.co.jp | 2026-12-01 | MSボイスコールNEO Ver.2 | #056（神奈川県湯河原町役場） |
| meisei-web.co.jp | 2026-10-06（推定） | キャッピング・外観検査装置 | #007（X社） |
| microtechnica.co.jp | 2026-12-02 | サーモグラフィ検査装置 | #059（（非公開）） |
| miidas.jp | 2026-10-02（推定） | ミイダス・ミイダス コンピテンシー診断 | #005（株式会社リットシティ）<br>#011（株式会社Cmatrix、株式会社ぽらりす）<br>#014（株式会社デイリースポーツ案内広告社）<br>#036（株式会社大和工務店） |
| mimasa.co.jp | 2026-11-19 | M.O.S | 用語#004（ウシオ電機） |
| minagine.jp | 2026-11-02（推定） | みんなの人事評価・MINAGINE勤怠管理 | #026（ダイキチカバーオール株式会社）<br>用語#009（株式会社郵便局物販サービス） |
| minshoku.jp | 2026-10-28（推定） | みんなの社食 | #023（株式会社TVer） |
| mitani-corp.co.jp | 2026-11-13 | e2-movE・SHIELDEX | 用語#005（株式会社ミヤシゲ）<br>用語#002（株式会社ミヤシゲ）<br>用語#007（瀬戸建設株式会社）<br>#047（坂戸市） |
| mitsys.co.jp | 2026-11-30 | QuickCRM | #055（株式会社ベルーナ） |
| mjs.co.jp | 2026-11-09 | MJSお金の管理、ACELINK NX-Pro・ACELINK NX-Pro・Galileopt DX・ACELINK NX-CE・ACELINK NX-CE 給与・ACELINK NX-CE 販売 | #034（東京港税理士法人、税理士法人近代経営&Kinkei Farm）<br>用語#006（税理士法人近代経営&Kinkei Farm）<br>用語#002（福留ハム株式会社、税理士法人近代経営&Kinkei Farm）<br>#045（株式会社キムラ電機）<br>用語#007（株式会社AZU）<br>#052（株式会社中尾商会） |
| mks.jp | 2026-11-10 | eNEN | #034（（非公開）） |
| mmeg.co.jp | 2026-12-02 | TSフィルタ | 記念日12/8（ミック工業株式会社） |
| mobilus.co.jp | 2026-09-29（推定） | MOBI VOICE | #002（株式会社マイアクア） |
| mr-m.co.jp | 2026-11-16 | カテゴリーキラーづくりコンサルティング、展示会・新規販路開拓コンサルティング、ブランディングツール制作・ブランディング・マーケティングコンサルティング | #042（ミズタニバルブ工業株式会社）<br>記念日11/24（株式会社石崎電機製作所） |
| mujin.co.jp | 2026-12-04 | MujinRobotデパレタイザー・MujinRCP | #060（株式会社カインズ、株式会社PALTAC、東電物流株式会社） |
| musashi-engineering.co.jp | 2026-11-27 | 自動メスアップシステム・プランジャポンプ方式ディスペンサー、スクリュー方式ディスペンサー | 記念日12/4（（非公開））<br>#053（（非公開）） |
| mutumi.co.jp | 2026-11-20 | むつみの販売、むつみのCTI、むつみの営業日報 | 用語#006（ホームケルン株式会社） |
| mxmobiling.co.jp | 2026-11-19 | itsmoBPO・itsmoBPO キッティング | 用語#004（株式会社クラフティア）<br>#050（M社） |
| myquick.jp | 2026-10-08（推定） | MyQuickクラウド | #009（株式会社マーキュリー） |
| mysite-ai.jp | 2026-10-30（推定） | Myサイト翻訳 | #025（近江鉄道株式会社） |
| n-thermo.co.jp | 2026-11-26 | F-nex | 記念日11/26（キリンビール株式会社 北海道千歳工場） |
| naomi.co.jp | 2026-11-16 | チューブ充填機 4DTZK-T・パズル充填機 RD703+RU01 / ロータリー充填機 RX02+RU02・パズル充填機 粉体仕様 RD703+SU01・パズル充填機 RD703+RU01 粘体仕様・チューブ充填機 6DTZ-T | 記念日11/17（株式会社長岡小嶋屋）<br>#043（株式会社ベネッセパレット）<br>記念日11/26（合同会社にとん屋）<br>記念日12/2（メリーファーム梨子本）<br>#056（下呂プリン） |
| narikoma-group.co.jp | 2026-11-04（推定） | ニュークックチル・ナリコマ | #028（やまゆりの里）<br>#039（有隣ホーム） |
| nau.co.jp | 2026-09-28（推定） | NaU Rulebook | #001（学校法人 早稲田大学 情報企画部 / 株式会社 早稲田大学アカデミックソリューション） |
| necolico.co.jp | 2026-12-01 | Airoco | 用語#013（学校法人角川ドワンゴ学園） |
| newcom07.jp | 2026-11-30 | dbSheet | 記念日12/2（株式会社永谷園） |
| nicnet.co.jp | 2026-11-18 | ペーパーレス会議システム Support Session・スマートセッション | #047（仙台市役所（介護保険課）、仙台市役所介護保険課） |
| nikken-totalsourcing.jp | 2026-11-11 | カスタマイズ研修・技能センター研修 | #041（株式会社デンソー山形） |
| noc-net.co.jp | 2026-11-19 | 給与計算・人事アウトソーシングサービス・経理アウトソーシングサービス | 用語#004（アメアスポーツジャパン株式会社、株式会社viviON） |
| nock-design.com |  | TikTok運用代行「ニチヨウビ」 | #051（製造業の工場（社名非公開）） |
| nr1.co.jp | 2026-11-19 | NR-1100 | 記念日11/25（株式会社メガロ静岡） |
| ntt-tx.co.jp | 2026-10-06（推定） | BizFront/SmartUI・データブリッジ・Yellowfin・ProgOffice Enterprise・CTBASE/Connect Cloud・Salesforce、CTBASE/JointPro、DataSpider Servista・Salesforce / SkyOnDemand・Yellowfin、Amazon Redshift・BUJIDAS | #007（株式会社TMJ）<br>#010（医療法人篠原湘南クリニック　クローバーホスピタル）<br>#016（株式会社デンソー）<br>#018（日本航空株式会社）<br>#029（株式会社NTT ExCパートナー）<br>用語#005（パナソニック保険サービス株式会社、株式会社博報堂コネクト）<br>用語#006（日新火災海上保険株式会社）<br>用語#010（旭化成不動産レジデンス株式会社）<br>用語#011（株式会社NTTドコモ）<br>#056（パナソニック保険サービス株式会社）<br>#060（合同会社きたやつファーム） |
| nttdata-bizsys.co.jp | 2026-12-01 | PentaSenser® | 用語#012（株式会社ツルハホールディングス） |
| nttexc.co.jp | 2026-12-03 | ELNO | 用語#014（倉敷市） |
| oaland.jp | 2026-10-28（推定） | オフィス移転・設計・施工サービス | #023（株式会社ジェイシーエス） |
| ociete.jp | 2026-10-30（推定） | OCiETe | #025（横河電機株式会社、PROFET AI TECHNOLOGY Co. Ltd.、熊本大学） |
| odyssey-net.jp | 2026-11-02（推定） | SAP SuccessFactors | #026（日本情報通信株式会社、NTTインテグレーション株式会社） |
| officebot.jp | 2026-10-27（推定） | OfficeBot・OfficeAI社員 | #022（キンコーズ・ジャパン株式会社）<br>#050（商船三instituteロジスティクス株式会社、商船三井ロジスティクス株式会社） |
| ogis-ri.co.jp | 2026-11-13 | クラウド移行支援サービス・システム開発支援・ThemiStruct-WAM・保険査定AIエージェント | 用語#006（日新火災海上保険株式会社）<br>用語#008（大阪ガス株式会社）<br>#054（（非公開）） |
| ogs-consulting.co.jp | 2026-11-11 | 人事評価制度構築・運用コンサルティング | #041（株式会社庄内タイヤ） |
| okuma.co.jp（オークマ株式会社） | 2026-11-09 | MULTUS B300Ⅱ ARMROID・LB3000 EX Ⅱ ARMROID・MU-8000V-L、Connect Plan、MULTUS B300II | #037（株式会社キンレイ、（リンクのみ））<br>記念日11/17（（リンクのみ））<br>#046（（リンクのみ）） |
| olta.co.jp | 2026-11-30 | OLTAクラウドファクタリング | #055（楓成工業） |
| onecareer.jp | 2026-10-12（推定） | ワンキャリア・ONE CAREER | #011（三信住建株式会社、株式会社トヨタ車体研究所）<br>#051（株式会社毎日放送、ロート製薬株式会社） |
| onehr.jp | 2026-10-05（推定） | One人事[タレントマネジメント] | #006（株式会社ハイテックシステムズ） |
| opt.ne.jp | 2026-12-02 | CRAIS+ | #058（株式会社ワンモア） |
| optex.co.jp | 2026-10-14（推定） | WATER it データマネジメントサービス・冠水クイック・モニタリング | #013（高速道路事業者、某高速道路事務所）<br>記念日11/19（高速道路事業者、某高速道路事務所）<br>用語#013（大阪府八尾市） |
| orikane.co.jp | 2026-11-16 | 型替え不要の蓋かぶせ機、L型包装機 | #043（（非公開）） |
| orwak.co.jp | 2026-10-23（推定） | 小型圧縮減容機5010E・大型圧縮減容機3820 | #020（株式会社キトー）<br>#060（トラスコ中山株式会社） |
| otasukeman.jp | 2026-10-08（推定） | お助けマン・お助けマンDay | #009（株式会社ジャックス）<br>#057（鞆鉄道株式会社） |
| oxinst.jp | 2026-12-02 | Dragonfly共焦点顕微鏡システム、iXon Life 888 EMCCDカメラ、Imaris画像解析ソフトウェア | #059（医療法人社団煌の会 山下湘南夢クリニック） |
| pa-consul.co.jp | 2026-12-03 | タレントパレット | 用語#014（株式会社三越伊勢丹ホールディングス） |
| pandora-climber.jp | 2026-09-30（推定） | ClimberCloud、kintone、DX-Suite、WinActor・ClimberCloud | #003（味の素トレーディング株式会社） |
| patrolclarice.jp | 2026-11-06（推定） | robostein | #030（ALSOK株式会社） |
| pcbrain.co.jp | 2026-10-22（推定） | ホームページ制作 | #019（株式会社根上産業） |
| photronmandesolutions.co.jp | 2026-12-02 | kadaシリーズ | #059（大牟田市立病院） |
| pigeonhearts.co.jp | 2026-11-02（推定） | 企業内保育所運営サービス | #026（第一三共株式会社） |
| piotec.co.jp | 2026-11-26 | Mimaki TxF300-75、DTFフィルムPH100、シェイカーS200 | 記念日11/29（M社） |
| plusline.jp | 2026-10-20（推定） | WordPress CMS構築・ホームページリニューアル | #017（竹下産業株式会社） |
| plusweb.co.jp | 2026-10-28（推定） | コンストラクション・マネジメント | #023（日本ジッパーチュービング株式会社） |
| pol-japan.co.jp | 2026-10-14（推定） | MobiControl・SOTI MobiControl | #013（株式会社メディセオ、姫路医療生活協同組合） |
| power-pos.jp | 2026-12-01 | パワクラ | 用語#012（株式会社ドリームゲート） |
| powercms.jp | 2026-10-22（推定） | PowerCMS 4 | #019（公立大学法人神戸市外国語大学） |
| primis.co.jp | 2026-10-20（推定） | 新規事業開発コンサルティング | #017（自動車内外装部品メーカー様） |
| ptengine.jp | 2026-10-12（推定） | Ptengine | #011（セイコーエプソン株式会社） |
| quest.co.jp | 2026-11-30 | Amazon Redshift、軽技Web・WinActor | 用語#011（東急テックソリューションズ株式会社）<br>#056（株式会社日本能率協会マネジメントセンター（JMAM）） |
| r-ac.co.jp | 2026-11-06（推定） | Victory-ONE【検収照合】 | #030（株式会社メイコー） |
| raksul.com | 2026-10-02（推定） | ラクスル | #005（株式会社髙瀬ホールディングス）<br>#010（岡山医療生活協同組合 総合病院 岡山協立病院） |
| re-v.co.jp | 2026-10-12（推定） | 採用サイト制作・リニューアルサービス | #011（株式会社オートテクニックジャパン） |
| recipe.co.jp | 2026-12-03 | recipe.learning | 用語#014（Peach Aviation株式会社） |
| recruit-ms.co.jp | 2026-11-09 | エンゲージメント・ドライブ | #036（京王電鉄株式会社） |
| regi-less.jp | 2026-10-29（推定） | セルフレジ/セルフ券売機 | #024（ラーメン暖暮） |
| renaissance-gt.jp | 2026-10-02（推定） | ルネチェア | #005（Ellena（エレーナ）） |
| rescuenow.co.jp | 2026-11-18 | 安否確認サービス | #044（株式会社片山化学工業研究所） |
| riveting-mcn.co.jp | 2026-10-29（推定） | 空圧式リベッティング・マシン US-66M | #024（川村義肢株式会社） |
| rocketsoftware.co.jp | 2026-10-19（推定） | Micro Focus Visual COBOL・Rocket® Visual COBOL、Rocket® COBOL Server・Micro Focus Visual COBOL / Micro Focus COBOL Server | #016（株式会社北陸電機商会）<br>用語#006（ＳＯＭＰＯひまわり生命保険株式会社）<br>用語#002（日建レンタコム株式会社） |
| rolanddg.co.jp | 2026-12-01 | Roland DG Assemble | 記念日12/6（三和ロボティクス株式会社）<br>用語#013（株式会社浜松パルス） |
| rpa-technologies.com | 2026-10-09（推定） | BizRobo! mini | #010（浅川学園台在宅クリニック） |
| ryobi.co.jp | 2026-11-26 | ARCACLAVIS Ways | 用語#008（共立蒲原総合病院） |
| saeilo.co.jp | 2026-11-09 | Cimatron、Pform・GO2cam、NCSIMUL・Cimatron、GO2cam、Moldex3D | #040（株式会社伊吹機械）<br>記念日11/24（株式会社オオツカハイテック）<br>記念日12/9（株式会社シマファインプレス）<br>記念日12/10（タイコーテクニクス株式会社） |
| sagawa-exp.co.jp | 2026-12-07 | GOAL® | 記念日12/12（野見漁協協同組合） |
| saleslab.jp | 2026-11-19 | オールインワンBPO型営業支援サービス | 用語#004（リコージャパン株式会社） |
| salesrenovation.jp | 2026-10-16（推定） | インサイドセールス人材サービス・インサイドセールス人材派遣・育成サービス | #015（株式会社第一印刷所）<br>#042（キューアンドエー株式会社） |
| satori.marketing | 2026-10-16（推定） | SATORI | #015（パナソニック株式会社、マルホ発條工業株式会社）<br>#017（株式会社関東製作所、太陽パーツ株式会社）<br>#019（千葉テレビ放送株式会社） |
| satotekko-cfs.jp | 2026-11-09 | CFS | #039（株式会社富士エコサイクル） |
| sbi-bs.co.jp | 2026-09-28（推定） | 経費BANK | #001（株式会社ジャストヒューマンネットワーク）<br>#003（株式会社アルク、ハタ コンサルタント株式会社）<br>#006（株式会社エニーワーク）<br>#029（株式会社理学ボディ） |
| sbpayment.jp | 2026-10-13（推定） | AI不正検知 | #012（株式会社ゴルフ・ドゥ） |
| science.co.jp | 2026-09-29（推定） | sAI Search・マニュアル作成セミナー・マニュアル作成支援・Author-it・MTrans Team・機械翻訳サービス・マニュアル作成・翻訳サービス | #002（UTグループ株式会社）<br>#022（ドコモ・テクノロジ株式会社、株式会社エジソン）<br>#025（ニデック株式会社、（非公開）） |
| scsk-superstream.jp（SCSK Minoriソリューションズ株式会社） | 2026-11-11 | SuperStream-NX、システム連携ツール Connect、CELF | 用語#003（キヤノン電子株式会社、（リンクのみ）） |
| scskserviceware.co.jp | 2026-11-19 | SCSKサービスウェア・BPO | 用語#004（DGファイナンシャルテクノロジー、株式会社DGフィナンシャルテクノロジー） |
| seagreen.co.jp | 2026-11-11 | 評価ポイント | #041（（非公開）） |
| secom.co.jp | 2026-10-14（推定） | 遠隔放射線診断支援サービス | #013（（非公開）） |
| seikotrust.jp | 2026-11-18 | esTIME | #047（岩手県大槌町役場）<br>用語#009（岩手県大槌町役場） |
| serverworks.co.jp | 2026-11-13 | AWS・Amazon Connect・Amazon Connect、Amazon Bedrock・AWS構築・移行支援・Amazon Connect CTI Adapter for Salesforce / Cloud Contact Center Package・クラウドコンタクトセンターパッケージ・OneLogin | 用語#005（株式会社千趣会）<br>用語#005（千趣会コールセンター株式会社、株式会社千趣会、千趣会コールセンター株式会社）<br>記念日11/27（日本ゼオン株式会社）<br>用語#006（株式会社G-gen、株式会社G-gen（ジージェン））<br>用語#008（株式会社ペイミー）<br>用語#011（住友重機械ビジネスアソシエイツ株式会社（住友重機械グループ）） |
| sg-systems.co.jp | 2026-09-28（推定） | Biz-AI×OCR・バックオフィスサポートサービス・RockyOne | #001（株式会社インテック、ガリバー・インターナショナル株式会社、新潟県村上市）<br>#003（株式会社Beso）<br>#038（サンワサプライ株式会社） |
| sheetmetal.amada.co.jp | 2026-11-19 | LC-VALSTER-6225AJ・EGB-6020ATCe・HG-1003ATC | 記念日11/23（花村産業株式会社）<br>記念日11/25（株式会社誠工社）<br>記念日12/9（株式会社フジサキ、田中産業株式会社、株式会社佐藤電機製作所、株式会社内田製作所） |
| shi.co.jp（住友重機械工業株式会社） | 2026-11-11（推定） | — | — |
| shippio.io | 2026-09-28（推定） | Shippio Cargo | #001（株式会社ゴンチャ ジャパン）<br>#009（株式会社TTS）<br>記念日11/28（株式会社 前田製作所） |
| sigma-ls.jp | 2026-12-02 | ANALYZER3 Φ6 | #059（（非公開）） |
| sinclo.jp | 2026-09-29（推定） | sinclo・チャットボットsinclo | #002（DNA先端医療株式会社）<br>#014（株式会社モード・プランニング・ジャパン） |
| smart-stage.jp | 2026-10-21（推定） | SmartStage ServiceDesk | #018（株式会社アイネス） |
| smk-web.co.jp | 2026-12-02 | 精密濾過装置 MTR、FWC | 記念日12/8（有限会社 伸光製作所） |
| sonar-ats.jp | 2026-10-08（推定） | sonar ATS・sonar ATS by HRMOS | #009（オーエスジー株式会社）<br>#014（株式会社大創産業） |
| sony.jp | 2026-10-09（推定） | デジタルペーパー | #010（大阪大学 歯学部附属病院）<br>#049（立命館大学 経済学部） |
| soukei-lab.jp | 2026-11-09 | 経理アウトソーシング | #034（医療法人社団 さんごの海） |
| sparkresearch.jp | 2026-12-02 | Spark Research | #058（アサヒビール株式会社） |
| spokes-online.jp | 2026-10-30（推定） | SPOKES | #025（茨城県土浦市）<br>#045（株式会社ペイロール）<br>#050（株式会社コアコンセプトテクノロジー） |
| staple.jp | 2026-11-05（推定） | Staple | #029（株式会社BANQ） |
| stratasys.co.jp | 2026-12-02 | Stratasys F370、Fortus 450mc | 記念日12/7（Marshall Aerospace and Defence Group） |
| subline.jp | 2026-11-18 | SUBLINE | #047（常滑市役所 国勢調査事務局（企画部企画課内）） |
| sunnyltd.co.jp | 2026-11-17 | 高粘度用サニタリードラムポンプ+リフター・ATI 過酸化水素水計・Dynasonics超音波流量計DXN-5P・UNIBLOC サニタリーロータリーローブポンプ・STANDARD PUMP ハンディ型高粘度サニタリードラムポンプ | 記念日11/17（（非公開））<br>記念日11/19（（非公開））<br>記念日12/3（（非公開））<br>#053（オークリー社）<br>#060（大手化学メーカー） |
| sunplan.co.jp | 2026-11-26 | 輸出管理システム「TRADING-EX」 | 記念日11/28（河田トレーディング株式会社） |
| sunplanning.co.jp | 2026-10-19（推定） | SAP Business Suite powered by SAP HANA・UiPath | #016（カルビー株式会社）<br>記念日11/23（カルビー株式会社）<br>用語#002（カルビー株式会社） |
| supportas.co.jp（サポータス（fmsolution.supportas.co.jp）） | 2026-11-26 | FileMaker | #049（農事組合法人ECOマッシュ） |
| swj.co.jp | 2026-11-26 | LDAP Manager、Microsoft Entra ID | 用語#008（SOMPOひまわり生命保険株式会社） |
| taashie.co.jp | 2026-10-06（推定） | WinActor | #007（五の橋レディスクリニック） |
| takachiho-kk.co.jp | 2026-11-04（推定） | TrueVUE hybrid | #028（株式会社AOKIホールディングス）<br>用語#001（株式会社AOKIホールディングス） |
| tam-tokyo.co.jp | 2026-11-09 | ロボッター・段ボール詰め自動機・フィルム巻き機・ピッキング機械ほか・カートナー、段ボールケーサー | #037（放鶴製菓株式会社・プロルフェン株式会社、松尾製菓株式会社/チロルチョコ株式会社） |
| tamadic.co.jp | 2026-11-09 | — | #037（ガス機器メーカーA社） |
| teachme.jp | 2026-11-18 | Teachme Check・Teachme Biz | #046（三島食品株式会社）<br>#050（ハタ コンサルタント株式会社） |
| teamdelta.jp | 2026-10-22（推定） | CTO booster | #019（株式会社HataLuck and Person） |
| technican.co.jp | 2026-12-07 | 凍眠 | 記念日12/12（（非公開）） |
| techvan.co.jp | 2026-11-26 | Okta、Extic・GMOトラスト・ログイン・ソフトウェアテストサービス | 用語#008（慶應義塾、株式会社東北新社）<br>#056（株式会社MIXI） |
| tele-nishi.co.jp | 2026-10-14（推定） | IT点呼キーパー | #013（浪速運送株式会社）<br>#039（株式会社タカロジ） |
| terrasky.co.jp | 2026-10-19（推定） | Salesforce | #016（ゆこゆこホールディングス株式会社） |
| timerep.jp | 2026-10-30（推定） | TimeRep | #025（株式会社グレープストーン） |
| tinkermode.jp | 2026-11-30 | MODE BizStack・MODEのIoTプラットフォーム | 用語#011（あいおいニッセイ同和損害保険株式会社）<br>用語#013（前田建設工業株式会社、JR東日本スタートアップ株式会社） |
| tisi.jp | 2026-12-02 | 生産管理システム | 記念日12/7（株式会社IHI） |
| tks-gifu.jp | 2026-10-23（推定） | アリアミスト・意地でも節水 | #020（扇野の里 扇芳閣） |
| tojogas.co.jp | 2026-11-27 | 太陽光発電システム | #052（株式会社奉徳はないけ） |
| tokouav.jp | 2026-10-29（推定） | 東光鉄工製農業用ドローン | #024（髙橋 和久） |
| top-seller.jp | 2026-10-13（推定） | TopSeller | #012（（非公開）） |
| totec-mlife.jp | 2026-11-09 | 見守りライフ | #035（医療法人カワムラメディカル 介護老人保健施設けんこう・ふらの）<br>#052（社会福祉法人末広会 特別養護老人ホーム春香苑・第２春香苑）<br>用語#013（社会福祉法人杜の村 特別養護老人ホームかむりの里翔裕園） |
| totec-sangyo.jp | 2026-11-06（推定） | ASTERIA Warp・ASTERIA Warp、MotionBoard・ポストモダンTOTEC ERP・Asprova・i-Reporter・MotionBoard | #030（東海模型株式会社）<br>#038（宇部エクシモ株式会社）<br>用語#005（東海模型株式会社）<br>記念日11/20（芝浦機械株式会社）<br>用語#003（宇部エクシモ株式会社）<br>記念日12/6（株式会社さんわコーポレーション）<br>用語#011（芝浦機械株式会社） |
| towaeng.co.jp | 2026-10-28（推定） | 会議・同時通訳システム、音響・映像システム、ICTシステム | #023（日鉄興和不動産株式会社） |
| toyota-lf-okayama.jp | 2026-11-09 | 垂直搬送機、ドックレベラー、充電式フォークリフト | #039（岡山土地倉庫株式会社） |
| transact.ne.jp | 2026-11-03（推定） | TransFax | #027（株式会社セルメスタ） |
| transcosmos-cotra.jp | 2026-11-09 | tra:lien | #035（トランスコスモス（CXスクエア名古屋）） |
| tryhatch.co.jp | 2026-10-02（推定） | MEOチェキ | #005（株式会社花菱） |
| u-s-d.co.jp | 2026-10-29（推定） | comuoon mobile type ML / comuoon mobile type WSG | #024（福岡空港のデイケア施設、さかい内科・内視鏡クリニック） |
| uchida.co.jp | 2026-10-21（推定） | オフィス移転・リニューアルサービス・オフィス移転・リニューアルサービス、オフィスデザイン・構築サービス、ABW/フリーアドレス・オフィス移転・リニューアルサービス、オフィスデザイン・構築サービス・Change Working・オフィスデザイン・構築サービス、ABW/フリーアドレス、SmartInfill、COMMONS TABLE SYSTEM-i、LEMNA Work Lounge・オフィス移転プロジェクトマネジメントサービス、Change Working | #018（オリックス銀行株式会社、大樹生命保険株式会社）<br>#023（株式会社日経映像、コニカミノルタ株式会社、株式会社 YSK e-com、株式会社インテージ） |
| uhuru.co.jp | 2026-10-13（推定） | Agentforce Service・Salesforce Experience Cloud・Amazon Connect・Salesforce、カミレス、帳票DX | #012（株式会社Mizkan）<br>#016（株式会社静岡銀行）<br>#018（株式会社ミスミグループ本社）<br>用語#005（株式会社ミスミグループ本社）<br>用語#006（株式会社Mizkan）<br>#047（埼玉県庁） |
| unifinity.co.jp | 2026-11-06（推定） | Unifinity | #030（株式会社エースパック）<br>#040（株式会社ジーテクト）<br>用語#003（株式会社ジーテクト、株式会社利久）<br>記念日11/25（株式会社ジーテクト）<br>#056（株式会社利久） |
| userlocal.jp | 2026-09-29（推定） | User Insight | #002（富士フイルムサービスクリエイティブ株式会社）<br>#012（ブックオフコーポレーション株式会社）<br>#015（株式会社I-House）<br>#019（株式会社タイトー、株式会社SUBARU） |
| usonar.co.jp | 2026-10-16（推定） | ユーソナー・プランソナー | #015（レバレジーズ株式会社、株式会社コンカー、AGC株式会社） |
| valueagent.co.jp | 2026-10-12（推定） | ホームページ制作・Webコンサルティング・SEOに強い集団ホームページ制作、WEBコンサルティング | #011（秀英会） |
| visioneng.jp | 2026-12-02 | Hawk非接触測定システム | 記念日12/7（STAG Group） |
| voicex.jp | 2026-11-20 | VoiceX | 用語#005（不二ラテックス株式会社） |
| vtv.co.jp | 2026-10-16（推定） | VTV Care | #015（ソフトウェア・システム開発会社） |
| wanbishi.co.jp | 2026-11-19 | AI-OCR×BPOサービス・AI-OCR×BPO | 用語#004（日本通運株式会社） |
| wisora.jp | 2026-12-02 | Wisora | #058（株式会社ミソラコネクト） |
| works-hi.co.jp | 2026-10-15（推定） | COMPANY 雇用手続管理・COMPANY Web Service・COMPANY・COMPANY Identity Management | #014（ヤマト運輸株式会社、パーソルホールディングス株式会社、ヤマハ発動機ビズパートナー株式会社）<br>#021（国立大学法人 神戸大学）<br>#030（菅公学生服株式会社）<br>#045（社会医療法人杏嶺会）<br>用語#007（株式会社ガスワンホールディングス、国立大学法人 神戸大学）<br>用語#008（三建設備工業株式会社）<br>用語#009（菅公学生服株式会社） |
| xcat.co.jp | 2026-11-30 | Oracle Cloud Infrastructure | 用語#011（ゴダイ株式会社） |
| xeye.jp | 2026-11-17 | Xeye | 記念日11/18（戸田建設株式会社 成田工場）<br>用語#013（株式会社HondaCars横浜 藤沢センター） |
| yamamoto-ss.co.jp | 2026-10-08（推定） | ラベル剥離機 PLS-5000・ペットボトルラベル分離機 PLS-5000・破袋機 RBB-240 | #009（（非公開））<br>#060（（非公開）） |
| yamanaka-eng.co.jp | 2026-11-10 | PiezoBolt | #040（（非公開）） |
| yk-yamamoto.co.jp | 2026-11-09 | LIFE SAVER・溶接伝承マスター | #038（株式会社岸本建設工業）<br>#050（川田工業株式会社（四国工場））<br>記念日12/9（川田工業株式会社（四国工場）） |
| yu-jin.co.jp | 2026-10-26（推定） | YouMark | #021（東京都市大学付属中学校） |
| zendesk.co.jp | 2026-09-29（推定） | Zendesk・Zendesk AI・Zendesk AIエージェント | #002（株式会社アンドエスティHD）<br>#012（株式会社ジェイアール東日本企画）<br>#048（akippa株式会社、Qantas Loyalty） |
| クラウドトーマス.jp | 2026-10-06（推定） | クラウドトーマス | #007（株式会社オーレック） |

## 削除依頼あり（掲載しない）

| 提供元 | 依頼日 | 理由 |
|---|---|---|
| bunshodo.co.jp（株式会社文祥堂） | 2026-10-27 | 導入事例は顧客との確認・合意を経て内容や画像を定めて公開しているため、事前の相談なく第三者の媒体で再構成・画像を含めて掲載されることは承諾できないとして、ベンダーから掲載削除の依頼を受けた（他の導入事例も掲載しないでほしいとの要望あり） |
| canon-electec.co.jp（キヤノン電子テクノロジー株式会社（entrance Banking／kintone 導入支援など）） | 2026-11-16 | 掲載内容に不適切な点が複数あるとして、ベンダーから自社に関する記事すべて（一覧・メルマガ等を含む）の削除依頼を受けた。いったんリンクのみにしたが、リンクも削除してほしいとの再依頼があった。当方のデータでも、導入企業名が出典URLの社名と食い違っているとみられる事例が複数あった（shimizubank が「渡水銀行」、nomura-re が「遠鉄不動産パートナーズ」、momoya が「枡屋」、noguchi が「関連食糧」） |
| cec-ltd.co.jp（株式会社シーイーシー（IT Renovation／Re@nove など）） | 2026-10-19 | 顧客の了承を得ていないとして、ベンダーから掲載削除の依頼を受けた（今後掲載する場合は掲載前に連絡してほしいとの要望あり） |
| ctcs.co.jp（CTCシステムマネジメント株式会社） | 2026-12-07 | 記念日ポスト（12/10 M&Aの日）の事前連絡に対し、社内で確認した結果として今回の掲載を見送りたい、今後も同社事例の掲載は控えてほしいとの回答を受けた（2026-12-07）。リンクのみも含めて掲載せず、全5事例を hidden にし、12/10 のポストは神鋼エンジニアリング&メンテナンス（コベルコシステム）の事例に差し替えた |
| fce-pat.co.jp（株式会社FCE（Robo-Pat AI／ロボパット）） | 2026-11-04 | 公開から時間が経っていることに加え、自社サイト以外への掲載には都度顧客への確認が必要として、ベンダーから事例紹介と事例ページの掲載取り下げの依頼を受けた（記事の問い合わせ取次ぎ対象からも除外してほしいとの要望あり） |
| i3handy.jp（株式会社学研ロジスティクス（Gakken i3 Handy）） | 2026-10-27 | 掲載先の企業から許可を得ていないとして、ベンダーから掲載削除の依頼を受けた |
| labbase.jp（株式会社LabBase（LabBase就職・LabBaseNow）） | 2026-10-09 | 導入事例の他媒体への掲載を控えているとして、ベンダーから掲載削除の依頼を受けた |
| meal-shuttle.jp（株式会社中島製作所（ニュークックチルシステム／meal-shuttle.jp）） | 2026-11-06 | 自社公式サイトの導入事例と相違する内容が複数あり、現時点で内容の確認・修正対応が難しく、読者の誤解を招いて導入先に迷惑をかける可能性があるとして、ベンダーから記事中の自社事例部分の掲載削除の依頼を受けた |
| panasonic.co.jp（パナソニック エレクトリックワークス創研株式会社（panasonic.co.jp/ew/pewbct/ 配下のモノづくり支援・研修事例）） | 2026-11-09 | 事例紹介は先方（導入企業）の許可を得て掲載しているもので、多媒体への紹介は慎重に扱う必要があり、事前許可なく掲載されているとして、ベンダーから掲載削除の依頼を受けた |
| recop.jp（株式会社HRソリューションズ（リクオプ）） | 2026-10-07 | 導入企業への事前確認なく掲載されているとして、ベンダーから掲載削除の依頼を受けた |
| sato.co.jp（株式会社サトー） | 2026-11-16 | 事例の掲載は自社運営のWebサイトに限ってお客様から許可を得ているとして、ベンダーから転載の削除依頼を受けた（今後も転載は控えてほしいとの要望あり）。いったんリンクのみにしたが、お客様から掲載取り止めの要望が出ることもあるとして、事例ページへのリンクも削除するよう再依頼があった。サトーが導入企業として他社サイトに載っている事例は対象外 |
| shachihata.co.jp（シヤチハタ株式会社） | 2026-11-25 | 掲載中の事例・紹介コンテンツをすべて取り下げ、今後の新規掲載・再掲載も控えるよう依頼を受けた（2026-11-25）。まずリンクのみにしたが、記事内に残した公式サイトの事例ページへのリンクも削除するよう重ねて依頼された（2026-11-25）。全16事例を hidden にし、#049 の 04 は伊予銀行（SMBCクラウドサイン）の事例に差し替えた |
| sustainable-switch.jp（サステナブルスイッチ（sustainable-switch.jp）） | 2026-10-24 | サイトが閉鎖され、事例ページに到達できなくなったため（削除依頼ではない） |
| suzuyayoko.co.jp（株式会社鈴弥洋行） | 2026-10-27 | エンドユーザーへの確認と許可を取っていないとして、ベンダーから同社に関わる記事すべての掲載削除の依頼を受けた（事例の掲載は本来、事前に許諾を得てから行うべきとの指摘あり） |
| xarvio-japan.jp（BASF（xarvio／ザルビオ）） | 2026-12-07 | 掲載には導入企業（しみずファーム）の許可を当方で取ってほしいとの返信を受け（2026-12-03）、まず全事例をリンクのみにした。これに対し、懸念は社名の掲載有無ではなく、本人の許可なく事例を第三者サイトに掲載すること自体にあり、社名を伏せても同じ事例として載せる場合（見出し・冒頭の説明・掲載元へのリンクを含む）は本人の許可が必要、取れなければ掲載を控えてほしいと重ねて依頼された（2026-12-07）。許可取りはせず、同じ理屈が全事例に当たるため全7事例を hidden にした。12/5 の記念日ポストは Y.Kカンパニー（果実堂テクノロジー）の事例に、#059 の 10 はベトナム航空交通管理公社（日本無線）の事例に差し替え、12/5 のイラストは社名入りのコマを切り落とした |

## 紹介元（提供元ではない。事例は残し、提供元としては出さない）

| 掲載元 | 記事 | 理由 |
|---|---|---|
| ehime-medicaldx.jp（愛媛県医療DX推進協議会） | #008 #010 用語#001 #035 #041 用語#016 | 愛媛県庁医療対策課から、県（協議会）がHITO病院へツールを提供したと誤解される掲載なので修正してほしいとの連絡を受けた（#035）。協議会は県内の医療DX事例を紹介しているだけで、製品の提供元ではない |
