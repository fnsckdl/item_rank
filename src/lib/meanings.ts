import type { Terms } from "./phrases";

// Words that tell what an idea is like but nothing about its market. They are only needed to
// look for it abroad, so they stay out of the lists the Korean sentence is read with.
// Korean | English, … | Japanese, …
const WORDS = `
서울|Seoul|ソウル
부산|Busan|釜山
대구|Daegu|大邱
인천|Incheon|仁川
제주도|Jeju|済州
강릉|Gangneung|江陵
속초|Sokcho|束草
춘천|Chuncheon|春川
전주|Jeonju|全州
경주|Gyeongju|慶州
여수|Yeosu|麗水
수원|Suwon|水原
강남|Gangnam|江南
홍대|Hongdae|弘大
명동|Myeongdong|明洞
신고|filing,reporting|申告,届出
작성|writing,drafting|作成,ライティング
진단|diagnosis,diagnostic,assessment|診断
측정|measurement,measuring,monitor|測定,計測
계산|calculator,calculation|計算
저장|storage,save|保存
전송|transfer,sending|送信,転送
생성|generator,generation,generate|生成
생성형|generative|生成
변환|converter,convert,conversion|変換
기획|planning,planner|企画,プランニング,プロデュース
운영|management,operations|運営,運用
운용|management|運用
모집|recruiting,recruitment|募集
섭외|booking,casting|手配,キャスティング
수집|collecting,collector|収集,コレクション
발송|shipping,sending|発送
감지|detection,detector,sensor|検知,センサー
탐지|detection,detector|検知,探知
인식|recognition|認識
검토|document review,contract review,reviewing|契約書チェック,レビュー,リーガルチェック
검수|inspection|検品,検査,点検
검증|verification,verified|検証,認証
유통|distribution,distributor,wholesale|流通,卸
생산|production,manufacturing|生産,製造
재판매|resale,resell|転売,再販
역수출|export|輸出
개발|development,developer|開発
발행|publishing,publish|発行
출간|publishing,publish|出版
발굴|discovery,discover|発掘
개최|hosting,host|開催
개설|opening,setup|開設
개업|opening|開業
오픈|opening,launch|開業,オープン
연결|connects,connecting,matching|つなぐ,マッチング
큐레이션|curated,curation|キュレーション,厳選
매입|buyback,buy back|買取
위탁|consignment,outsourcing|委託
알선|placement,referral|斡旋,人材紹介
대리|proxy,on behalf|代理,代行
대행사|agency|代理店,代行
가공|processing,processed|加工
가공품|processed,processed foods|加工品,加工食品
발급|issuance,issue|発行
배치|layout,placement|配置,レイアウト
재배치|rearranging,relocation|再配置,模様替え
감상|appreciation,viewing,listening|鑑賞
보호|protection,protective|保護
회복|recovery,recover|回復,リカバリー
양성|training|養成,育成
육성|training,development|育成
모금|fundraising|募金,資金調達
낭독|reading aloud,narration,narrated|朗読
구연|storytelling,story time|読み聞かせ
컨설턴트|consultant,consulting|コンサルタント,コンサル
자문|advisory,consulting|顧問,コンサル
코치|coach,coaching|コーチ,コーチング
코디네이터|coordinator|コーディネーター
리메이크|remake,cover|リメイク,カバー
재제작|remake,reproduction|再制作,リメイク
아카이빙|archive,archiving|アーカイブ
연구|research|研究
리서치|research|リサーチ,調査
취재|reporting,interview,journalism|取材
탐방|tour,visit,exploring|巡り,探訪,散策
기행|travel,tour,journey|紀行,巡り
해설|commentary,guided,explained|解説
해석|interpretation,analysis|解釈,解析
회수|collection,take-back|回収
재사용|reuse,reusable|再利用,リユース
폐기|disposal|廃棄,処分
의뢰|commission,request|依頼
제휴|affiliate,partnership|アフィリエイト,提携
출품|listing,consignment|出品
출원|filing,application|出願
제거|removal,remover|除去
박멸|extermination,exterminator|駆除
분해|disassembly,deep cleaning|分解
연장|extension,extensions|延長,エクステ
증설|additional,installation|増設
이송|transport,transfer|搬送,移送
이전|migration,relocation|移転,移行
이동|mobility,transportation|移動,モビリティ
출동|on call,dispatch,roadside|駆けつけ,出動
승인|approval|認定,承認
계약|contract|契約
수속|admissions,application process|手続き
세정|cleansing,cleaning,wash|洗浄
정화|purification,purify|浄化
스와핑|swap,swapping|物々交換,スワップ
오프셋|offset,offsetting|オフセット
정기|regular,recurring,subscription|定期
상시|year-round,always-on|常時,通年
시간제|hourly,by the hour|時間制,時間貸し
급행|express,rush|特急,急ぎ,お急ぎ便
초단기|short-term,micro,crash course|短期,超短期
마감|closing time,end-of-day,last-minute|閉店間際,売れ残り
임박|near-expiry,expiring,short-dated|期限間近,賞味期限
장시간|long hours,extended|長時間
밤새|overnight,all night|一晩中,夜通し
밤샘|all-nighter,late-night|徹夜
퇴근|after work|仕事帰り,退勤
디지털|digital|デジタル
아날로그|analog|アナログ
버추얼|virtual|バーチャル
비전|vision|ビジョン,画像認識
머신러닝|machine learning|機械学習
그래픽|graphic,graphics|グラフィック
네트워크|network|ネットワーク
브라우저|browser|ブラウザ
클라이언트|client|クライアント
에디터|editor|エディタ,エディター
엔드포인트|endpoint|エンドポイント
애드온|add-on,addon|アドオン
백엔드|backend,back-end|バックエンド
프론트엔드|frontend,front-end|フロントエンド
웹페이지|webpage,web page|ウェブページ
상세페이지|product page,landing page|商品ページ,LP
링크|link|リンク
피드|feed|フィード
프리셋|preset,presets|プリセット
프라이버시|privacy|プライバシー
탈중앙|decentralized|分散型
유비쿼터스|ubiquitous|ユビキタス
전자화|digitization,digitized,electronic|電子化
최적화|optimization,optimize|最適化
개인화|personalized,personalization|パーソナライズ
수익화|monetize,monetization|収益化,マネタイズ
간소화|simplified,simplify,streamline|簡素化,簡略化
현대화|modern,modernized|現代風,モダン
모듈화|modular|モジュール
소분|portioned,small portions,single-serve|小分け
소분화|fractional,fractionalized|小口
개인|personal,individual|個人,パーソナル
개별|private,individual|個別,専用
단독|private,standalone|貸切,一棟貸し
프라이빗|private|プライベート,貸切
단체|group,groups|団体,グループ
소규모|small,small-scale,small group,intimate|小規模,少人数
대규모|large,large-scale|大規模
소량|small batch,small quantities,low minimum|小ロット,少量,小部数
대량|bulk|大量,まとめ買い
스몰|small,micro,intimate|少人数,小さな,スモール
마이크로|micro|マイクロ
극소형|tiny,miniature,mini|極小,超小型,ミニ
준대형|full-size,large sedan|大型セダン,大型
최소|minimum,minimal|最小,最低限
용량|capacity|容量
함량|high-potency,dosage|含有量,高配合
지역|local,regional,community|地域,地元
로컬|local|ローカル,地元
동네|neighborhood,local|近所,地元,地域
현지|local|現地,地元
현지인|locals,local host,local guide|現地の人,地元の人,ローカル
주민|residents,neighbors|住民,ご近所
마을|village,neighborhood|村,集落
도시|urban,city|都市,都会
도심|urban,city,downtown|都心,都市
도심형|urban,city|都市型
소도시|small town,small towns|地方都市,小さな町
산골|mountain village,mountain|山里,山間
어촌|fishing village|漁村
농어촌|rural,farming village,fishing village|農山漁村,農漁村
길거리|street|ストリート,屋台
스트릿|street,streetwear|ストリート
국내|domestic|国内
해외|overseas,international,abroad|海外,国際
외국|foreign|外国,海外
국제|international|国際
글로벌|global,international|グローバル,世界
세계|world,international,global|世界
국제선|international flight,international flights|国際線
국제특송|international courier,international shipping|国際宅配便,国際配送
캐나다|Canada,Canadian|カナダ
중국인|Chinese,Chinese tourists|中国人
이탈리안|Italian|イタリアン,イタリア
비영어권|non-English speaking,non-native|非英語圏
한류스타|K-pop star,Korean celebrity,K-drama|韓流スター,K-POP
한옥|hanok,historic home,traditional house|韓屋,古民家
직구|imported,cross-border,international shipping|個人輸入,海外通販,海外直送
초등|elementary,elementary school,grade school|小学生,小学校
초등생|elementary student,elementary school|小学生
유치원생|kindergartner,kindergarten,preschooler|幼稚園児,園児
저학년|early elementary,lower grades|低学年
미취학|preschool,preschooler|未就学児
영유아|infant,toddler,infants and toddlers|乳幼児
영아|infant,newborn|乳児,赤ちゃん
유아동|kids,toddler,children|子供,キッズ,乳幼児
유소년|youth,junior|ジュニア,少年
베이비|baby|ベビー
자녀|child,children,kids|子供,子ども
청년|young adults,youth,young people|若者,若年
노년층|seniors,older adults,elderly|シニア,高齢者
부부|couples,couple,married|夫婦
미혼|unmarried,single|未婚,独身
싱글남녀|singles|独身,シングル
가정|household,family|家庭
가정집|home-based,from home,home kitchen|自宅
대가족|large family,big families|大家族
패밀리|family|ファミリー,家族
워킹맘|working mom,working moms|ワーキングマザー,ワーママ,働くママ
손님|guests|来客,お客様
고객|customer,customers|顧客,お客様
방문객|visitors|来場者
직원|staff,employees,employee|従業員,社員
작업자|workers|作業者
근무자|shift workers,workers|勤務,夜勤
기술자|technician,engineer|技術者,エンジニア
전문가|expert,experts,professional|専門家,プロ
신입|entry-level,new grad|新卒,未経験
신인|emerging,debut,up-and-coming|新人
경력직|experienced,mid-career|経験者,中途
사회초년생|young professionals,first job,new graduates|新社会人,社会人1年目
비전공자|non-majors,beginners,no experience|未経験,非専攻
임원급|executive|役員,エグゼクティブ
사업자|business,business owner|事業者
개인사업자|sole proprietor,self-employed,freelancer|個人事業主
중소|small business,small and medium|中小
중소상공인|small business,small businesses|中小企業,小規模事業者
소기업|small business,small businesses|小規模事業者,小企業,中小企業
법인|corporate,corporation|法人
창업자|founder,founders,entrepreneur|起業家,創業者
기업가|entrepreneur,entrepreneurs|起業家
마케터|marketer,marketers|マーケター
블로거|blogger,bloggers|ブロガー
도매상|wholesaler,wholesale|問屋,卸売
게임사|game studio,game developer,game company|ゲーム会社
비영리|nonprofit,non-profit|非営利,NPO
협동조합|cooperative,co-op|協同組合
조합|union,association|組合
영업팀|sales team,sales teams|営業チーム,営業
배낭객|backpacker,backpackers,backpacking|バックパッカー
비장애인|inclusive,non-disabled|健常者,インクルーシブ
약자|vulnerable|弱者
저소득층|low-income,low income|低所得
피해자|victim,victims|被害者
재수생|retaking,gap year|浪人生
독자|readers|読者
관객|audience|観客
애호가|enthusiast,enthusiasts,aficionado|愛好家,マニア
수집가|collector,collectors|コレクター
연예인|celebrity|芸能人,有名人
아마추어|amateur|アマチュア,素人
사회인|adult league,recreational|社会人,草野球
선수|player,athlete|選手
미술가|artist,artists|画家,アーティスト
포토그래퍼|photographer|フォトグラファー,カメラマン
촬영사|photographer,videographer|カメラマン
여의사|female doctor,women doctors|女医,女性医師
기초|basic,beginner,fundamentals,basics|基礎,基本,初心者
입문|beginner,beginners,introductory|入門,初心者
처음|first-time,beginner,beginners|初めて,初心者
실무|practical,hands-on|実務,実践
개념|concepts,fundamentals|概念,基礎
지식|knowledge|知識
교양|liberal arts,general knowledge|教養
기술|technology,technical|技術
스킬|skill,skills|スキル
역량|skills,competency|能力,スキル
노하우|know-how,tips|ノウハウ
활용법|how to use,usage guide|活用法,使い方
간단|easy,simple|簡単
집중|intensive,focused|集中
압축|condensed,intensive|集中,短期
심층|in-depth,deep dive|深掘り,ディープ
정밀|precision,detailed|精密
정확|accurate|正確
비유|metaphor,analogy|たとえ,比喩
융합|fusion,interdisciplinary,STEAM|融合
프로젝트|project|プロジェクト
커리큘럼|curriculum|カリキュラム
프리패스|unlimited pass,all-access|受け放題,見放題
선행|advanced,ahead|先取り
자기주도|self-directed|自己主導,自主学習
제2외국어|second language,foreign language|第二外国語
진학|college admission,college|進学
수시|early admission|推薦入試,総合型選抜
의대|medical school,med school|医学部
미대|art school,art college|美大,美術大学
예고|arts high school|芸術高校
경시대회|competition,olympiad,contest|コンテスト,オリンピック,大会
단과반|single subject,subject classes|単科
학교|school|学校,スクール
아카데미|academy|アカデミー,スクール
훈련소|training school,board and train|訓練所,しつけ教室
연수원|training center,retreat center|研修施設,研修所
트레이닝|training|トレーニング
세션|session|セッション
코러닝|co-learning|コラーニング,共同学習
면허|license|免許
장롱면허|refresher driving,refresher|ペーパードライバー
점수|score|スコア,点数
실용음악|contemporary music,music school|音楽スクール,ポピュラー音楽
미디|MIDI|MIDI
업라이트|upright|アップライト
심리학|psychology|心理学
미술사|art history|美術史
학술|academic,scholarly|学術
커뮤니케이션|communication|コミュニケーション
리더십|leadership|リーダーシップ
성과|performance|成果,業績
조직|organization,organizational|組織
직무|job skills,role|職務,職種
직업|career,careers,occupation|職業,仕事
탐색|exploration,discovery,exploring|探索
유형|type,types|タイプ
미래|future|未来,将来
인생|life|人生
생애|first-time,lifetime|生涯,初めて
사랑|love,romance|恋愛
우정|friends,friendship|友達,友情
내면|inner|内面,心
평화|peace|平和
역할|role,pretend play|ごっこ,役割
역할극|role play,role-play,role-playing|ロールプレイ
자가|self,at-home|セルフ,自宅
자기|self|自己,セルフ
행동|behavior|行動
표현|expression|表現
감각|sensory,sense|感覚
감각적|stylish|おしゃれ,センス
감성|aesthetic,sentimental,emotional|おしゃれ,エモい,感性
창의력|creativity,creative|創造力
기억|memory|記憶
취향|taste,preferences|好み
취미|hobby,hobbies|趣味
습관|habit,habits|習慣
고민|worries,concerns|悩み
생활|daily life,lifestyle|生活,暮らし
일상|everyday,daily|日常,普段
라이프|life,lifestyle|ライフ,暮らし
리빙|living,homeware,home goods|リビング,暮らし
문화|culture,cultural|文化
활동|activities|活動,アクティビティ
야외활동|outdoor activities,outdoors|アウトドア,屋外
외출|outing,on the go,going out|外出,お出かけ
안전|safety,safe|安全
안심|tenderloin,peace of mind|ヒレ,安心安全
재난|disaster,emergency|災害,防災
위험|high-risk,risk|ハイリスク,リスク
사고|accident|事故
사고이력|accident history,vehicle history|事故歴,修復歴
갈등|conflict|対立,不和,トラブル
괴롭힘|harassment,bullying|いじめ,ハラスメント
가정폭력|domestic violence|DV,家庭内暴力
성범죄|sex crime,sexual offense|性犯罪
상간|infidelity,adultery|不倫,不貞
교통사고|car accident,auto accident,traffic accident|交通事故
합의|settlement|示談,和解
형사|criminal,criminal defense|刑事
형사사건|criminal case,criminal defense|刑事事件
노동|labor,employment|労働
출입국|immigration|出入国,入管
행정심판|administrative appeal|行政不服審査,不服申立て
면책|discharge|免責
수임료|legal fees,attorney fees|弁護士費用
착수금|retainer|着手金
성공보수|contingency fee,contingency|成功報酬
기여분|contribution|寄与分
탄원서|petition,petition letter|嘆願書
경찰|police|警察
정부|government|政府,公的
공공|public|公共
공식|official|公式
공정|fair|公正
위조|counterfeit,forgery|偽造,偽物
구제|vintage,thrift|古着,ヴィンテージ
금리|interest rate,rates|金利
수수료|fee,fees,commission|手数料
복비|realtor fee,broker fee|仲介手数料
예산|budget|予算
시세|market price|相場
수익|income,revenue,earnings|収益,収入
비용절감|cost saving,cost reduction,cut costs|コスト削減,経費削減
절약방법|saving tips,money-saving|節約術
저비용|low-cost,budget,low cost|格安,低コスト,LCC
저가|low-cost,budget,cheap|格安,低価格
후불제|pay later,deferred payment|後払い
혜택|benefits,perks|特典
리워드|reward,rewards|リワード,ポイント還元,ポイ活
포상|rewards,award,incentive|表彰,褒賞
실적|minimum spend,spending requirement|利用実績
주거래|primary bank|メインバンク
계좌|account|口座
파킹|high-yield savings,high-yield|高金利
거래소|exchange|取引所
거래량|trading volume|取引量
스테이블|stablecoin|ステーブルコイン
알트|altcoin,altcoins|アルトコイン
스테이킹|staking|ステーキング
펀더멘털|fundamentals|ファンダメンタルズ
분산|diversification,diversified|分散
흐름|trend,trends|流れ,トレンド
자산운용사|asset manager,asset management|運用会社
4대보험|payroll,social insurance|社会保険
인사|HR,human resources|人事
회원권|membership|会員権,会員
구독상품|subscription|サブスク,定期便
주거|housing,living|住まい,住宅,住居
입주|move-in|入居
다운사이징|downsizing|ダウンサイジング,住み替え
유휴|vacant,unused,idle|遊休,空き
방치|abandoned,unused,neglected|放置
협소|small space,tight space,tiny|狭小,狭い
폐공장|old factory,former factory|廃工場
폐교|former school,closed school|廃校
철길|railway,railroad,rail trail|線路,廃線
무점포|no storefront,home-based,online-only|無店舗
스토어|store|ストア
마켓|market,marketplace|マーケット,市場
장터|marketplace,market,flea market|マーケット,フリマ,マルシェ
재능마켓|freelance marketplace,freelance platform|スキルマーケット,スキルシェア
팝업샵|pop-up shop,pop-up store,pop-up|ポップアップショップ,ポップアップストア
네일숍|nail salon,nail shop|ネイルサロン
애견샵|dog groomer,grooming salon,pet shop|トリミングサロン,ペットショップ
로드샵|drugstore,affordable|プチプラ,ドラッグストア
부티크|boutique|ブティック
스튜디오|studio|スタジオ
스페이스|space|スペース
레지던시|residency|レジデンス
라커룸|locker room|ロッカールーム,更衣室
드라이룸|dry room|ドライルーム
배양실|embryology lab,lab|培養室
거점|hub,base|拠点
체인|chain|チェーン
프랜차이즈|franchise|フランチャイズ
제조사|manufacturer|メーカー
브랜드|brand|ブランド
콘텐츠|content|コンテンツ
시리즈|series|シリーズ
패키지|package deal,packages,bundle|パッケージ,セットプラン
여행패키지|travel package,vacation package,tour package|パッケージツアー,旅行パッケージ
에디션|edition|エディション
한정판|limited edition|限定
컬렉션|collection|コレクション
카탈로그|catalog|カタログ
기프트|gift|ギフト
브로셔|brochure|パンフレット,カタログ
표지|cover,book cover|表紙,カバー
커버|cover|カバー
리더기|reader|リーダー
E잉크|e-ink,e ink,e-paper|E Ink,電子ペーパー,電子インク
프로필|profile,headshot|プロフィール
테마|theme,themed|テーマ
스타일|style|スタイル
콘셉트|concept,themed|コンセプト
컨셉|concept,themed|コンセプト
콜라보|collaboration,collab|コラボ
분위기|atmosphere,ambiance,vibe|雰囲気
실루엣|silhouette|シルエット
그림|picture,drawing|絵
작품|artwork,works|作品
창작|creative,creation|創作
오리지널|original|オリジナル
원작|adapted from,source material,original novel|原作
원서|original edition,English books|原書,洋書
원전|original text,primary source|原典
팬아트|fan art,fanart|ファンアート,二次創作
붓터치|brushwork,brushstroke|筆使い,筆
동요|nursery rhymes,children's songs,kids songs|童謡
사운드|sound,audio|サウンド,音響
소리|sound,sounds|音,サウンド
음파|sonic|音波
전자|electronic|電子,エレクトロニック
스토리|story,stories,storytelling|ストーリー,物語
인터뷰|interview|インタビュー
리브랜딩|rebrand,rebranding|リブランディング
리라이팅|rewriting,rewrite|リライト
작법|writing craft,how to write|書き方,作法
서평|book review,book reviews|書評
뉴스브리핑|news briefing,news digest,news summary|ニュース要約,ニュースまとめ
소식|news|ニュース,最新情報
저널리즘|journalism|ジャーナリズム
다큐|documentary|ドキュメンタリー
애니|anime,animation|アニメ
패러디|parody,spoof|パロディ
코미디|comedy|コメディ,お笑い
스탠드업|stand-up|スタンドアップ
액션|action|アクション
스릴러|thriller|スリラー,サスペンス
판타지|fantasy|ファンタジー
무협|wuxia,martial arts|武侠
슈퍼히어로|superhero|スーパーヒーロー
실화|true story,true stories|実話
범죄사건|true crime,crime|犯罪,事件
사건|case,cases|事件
고전|classic,classics,classical|古典,クラシック
명작|classic,masterpiece|名作
레전드|legendary|伝説,レジェンド
역대|all-time,of all time|歴代
옛날|old-fashioned,vintage,nostalgic|昔,懐かしい,レトロ
현대|modern,contemporary|現代,モダン
최신|latest,newest|最新
장르|genre|ジャンル
인디|indie,independent|インディー,インディーズ
독립|independent,indie|独立,インディペンデント,自主
비주얼노벨|visual novel|ビジュアルノベル,ノベルゲーム
콘솔|console|コンソール,家庭用ゲーム機
시뮬레이션|simulation,simulator|シミュレーション
로블록스|Roblox|Roblox,ロブロックス
데뷔|debut|デビュー
노벨문학상|Nobel Prize,Nobel laureate|ノーベル文学賞
수상|award-winning,award|受賞
몰입감|immersive,immersion|没入感
재미|fun,entertaining|楽しい,面白い
먹방|mukbang|モッパン,大食い
바이럴|viral|バイラル,バズ
틱톡|TikTok|TikTok
릴스|Reels|リール
아마존|Amazon|Amazon,アマゾン
포토샵|Photoshop|Photoshop,フォトショップ
굿노트|GoodNotes|GoodNotes,グッドノート
포럼|forum|フォーラム
크루|crew,club|クルー,クラブ,チーム
구단|team,club|球団,チーム
매니지먼트|management|マネジメント
무대|stage|ステージ,舞台
월드컵|World Cup|ワールドカップ
경기|match,live game,sporting event|試合,競技
직관|live game,in person,stadium|現地観戦,生観戦,観戦
퍼블릭|public|パブリック
그린피|green fee,green fees|プレー料金,グリーンフィー
라운딩|round,rounds,tee time|ラウンド
암장|climbing gym,bouldering gym|クライミングジム,ボルダリングジム
짐|luggage,baggage,gym|荷物,ジム
수하물|luggage,baggage|手荷物,荷物
스팟|spot,spots|スポット
코스|course|コース
루트|route,itinerary|ルート,コース
랠리|rally,scavenger hunt|ラリー
미션|mission,quest,scavenger hunt|ミッション
어드벤처|adventure|アドベンチャー,冒険
탈출|escape|脱出
생존|survival|サバイバル
무인도|deserted island,uninhabited island,desert island|無人島
워킹|walking|ウォーキング,街歩き
노마드|nomad,nomads|ノマド
여행지|destination,destinations|旅行先,旅先,観光地
비수기|off-season,off season,low season|オフシーズン,閑散期
허니문|honeymoon|ハネムーン,新婚旅行
호캉스|staycation|ホテルステイ,ホカンス,ステイケーション
홈스테이|homestay|ホームステイ,民泊
자쿠지|jacuzzi,hot tub|ジャグジー
숙식|room and board|住み込み
어메니티|amenities,amenity|アメニティ
어메너티|amenities,amenity|アメニティ
빵지순례|bakery tour,bakery hopping|パン巡り,パン屋巡り
탐조|birdwatching,birding,bird watching|バードウォッチング,野鳥観察
공정생태|ecotourism,eco|エコツーリズム,エコ
셔틀|shuttle|送迎,シャトル
렌트|rental,rent|レンタル,レンタカー
주행|driving,range|走行
주유|gas,fuel|ガソリン,給油
승차감|ride comfort,smooth ride,comfortable ride|乗り心地
자차|own car,my car|マイカー
범퍼|bumper|バンパー
자연|natural,nature|自然,ナチュラル
생태|ecology,nature,eco|生態,自然
에코|eco,eco-friendly|エコ
해양|ocean,marine|海洋
하천|river|河川,川
수풀|forest,woods|森,林
바람|wind,breeze|風
사계절|all-season,four-season,year-round|オールシーズン,四季
봄가을|spring,fall,transitional|春秋,春,秋
겨울철|winter|冬
동계|winter|冬用,冬季
혹한기|extreme cold,subzero|極寒,厳冬期
더위|heat|暑さ
어린이날|Children's Day|こどもの日
백일|100-day,100 days|百日,お食い初め
리사이클|recycled,recycling,recycle|リサイクル
업사이클|upcycled,upcycling,upcycle|アップサイクル
리퍼|refurbished,renewed|整備済み,リファービッシュ,再生品
생분해성|biodegradable,compostable|生分解
폐자재|reclaimed materials,salvaged,scrap|廃材
폐타이어|recycled tire,recycled tires,used tires|廃タイヤ
폐어망|recycled fishing nets,fishing nets|漁網
부산물|byproduct,by-product,upcycled|副産物
잔반|food waste,leftovers|食べ残し,残飯,食品ロス
규격|imperfect,off-grade,ugly produce|規格外
희귀|rare|希少,珍しい,レア
대안|alternative|代替,オルタナティブ
대용|substitute,alternative|代用,代替
호환|compatible|互換
독특|unique,quirky|ユニーク,個性的
혁신적|innovative|革新的
명문|prestigious|名門
장인정신|craftsmanship,artisan|職人
토속|folk,traditional|民俗,郷土
방언|dialect|方言
탈춤|mask dance|仮面舞
통합|integrated,all-in-one,unified|統合,一元管理
종합|comprehensive,full-service,general|総合
토탈|full-service,all-in-one|トータル,総合
올인원|all-in-one|オールインワン
일체형|integrated,all-in-one|一体型
이동형|mobile,portable|移動式,移動型
소통형|interactive|対話型,インタラクティブ
회전형|rotating,swivel,360|回転式,回転型
주문형|on-demand,made to order|オンデマンド,受注生産
직수형|tankless,direct flow|直結型,水道直結
가열식|warm mist,heated|加熱式,スチーム式
증류식|distilled|蒸留
버티컬|vertical|バーティカル,縦型
고효율|high-efficiency,energy-efficient|高効率,省エネ
효율|efficiency,efficient|効率
생산성|productivity|生産性
고압|high-pressure,high pressure|高圧
수압|water pressure|水圧
온도|temperature|温度
속도|speed|速度,スピード
빠른|fast,quick|速い,早い
안정성|stability|安定性
내구성|durability,durable|耐久性,丈夫
지속력|long-lasting,longevity|持続力,長持ち
흡입력|suction|吸引力
흡착력|suction,grip|吸着力
절삭력|sharp,sharpness|切れ味
활력|energy,vitality|活力,元気
근력|strength,strength training,muscle|筋力,筋トレ
교육적|educational|教育的,知育
기능성|functional|機能性
화질|picture quality,image quality|画質
유지비|running cost,maintenance cost,operating cost|維持費,ランニングコスト
부분|partial|部分
틈새|gap,narrow,crevice|すき間,隙間
자국|mark,marks,stain|跡
물때|limescale,water stains,hard water|水垢
거품|foam,foaming,lather|泡
보풀|pilling,lint|毛玉
구김|wrinkle,wrinkles|シワ
통풍|ventilated,breathable|通気性
손상|damage,damaged|傷み,ダメージ
이온|ion,ionic|イオン
미생물|microbial,microbe|微生物,バイオ
소재|material,fabric|素材
재질|material|素材
재료|ingredients,materials|材料
부품|parts,spare parts|部品,パーツ
원료|ingredient,raw material|原料
금속|metal|金属
스틸|steel|スチール
슬레이트|slate|スレート
리튬|lithium|リチウム
코어리스|coreless|コアレス
기계|machine|マシン,機械
디바이스|device|デバイス,美容機器
신기기|gadget,gadgets|ガジェット,新製品
헤드|head|ヘッド
프레임|frame|フレーム
스탠드|stand,standing|スタンド
보드|board|ボード
가드|guard,rail|ガード
데스크|desk|デスク
미러리스|mirrorless|ミラーレス
임팩트|impact|インパクト
홈시어터|home theater,home theatre|ホームシアター
홈오피스|home office|在宅ワーク,ホームオフィス
하우스|house|ハウス
홈데코|home decor,home décor|インテリア,ホームデコ
데코|decor,decoration|デコレーション,装飾,デコ
데코레이션|decoration,decorating,decor|デコレーション,装飾
꽃장식|floral decoration,floral arrangements,floral design|装花,フラワー装飾
스몰웨딩|small wedding,micro wedding,intimate wedding|少人数婚,少人数ウェディング
홈파티|house party,home party,entertaining|ホームパーティー
접대|hospitality,entertaining clients|接待
홈가드닝|home gardening,indoor gardening|家庭菜園,ホームガーデニング
물주기용|watering|水やり
수거함|collection bin,drop-off bin,collection box|回収ボックス,回収箱
해바라기|sunflower,rain shower|ひまわり,レインシャワー
퀸사이즈|queen,queen-size|クイーンサイズ
냉온|hot and cold|冷温,温水
올수리|full renovation,full remodel,gut renovation|フルリノベーション,フルリフォーム
동파|frozen pipe,burst pipe,frozen pipes|凍結
반포장|partial packing|ハーフコース
패치워크|patchwork,quilting|パッチワーク
조각보|patchwork|ポジャギ,パッチワーク
목각|wood carving,carved wood,wooden|木彫り
손뜨개|knitting,crochet,hand-knit|手編み,編み物
아미구루미|amigurumi|あみぐるみ
페인팅|painting,painted|ペイント,ペインティング
페이스페인팅|face painting|フェイスペインティング,フェイスペイント
색칠|coloring,coloring book|塗り絵,ぬりえ
촉각|tactile,touch|触覚,触れる
촉감|tactile,sensory,texture|触感,感触
승용|ride-on|乗用
디럭스|full-size,deluxe|A型,デラックス
회화|conversation,painting|会話,絵画
미식|gourmet,culinary,foodie|グルメ,美食
혼술|solo drinking,drinking alone|一人飲み,ひとり飲み
술안주|bar snacks,bar food,drinking snacks|おつまみ,酒の肴
테이크아웃|takeout,to-go,take-out,takeaway|テイクアウト,持ち帰り
배달친화적|delivery-friendly|デリバリー向け
테이스팅|tasting|テイスティング,飲み比べ,試飲
쿠킹|cooking|クッキング,料理
팜쿠킹|farm-to-table,farm cooking|農園,農家
홈브루잉|homebrew,home brewing|自家醸造,ホームブルーイング
블렌딩|blend,blending|ブレンド,ブレンディング
블렌드|blend|ブレンド
맛|flavor,taste|味,フレーバー
물맛|taste|味
오일|oil|オイル
발사믹|balsamic|バルサミコ
추출물|extract|エキス,抽出物
숙성|aged,dry-aged,aging|熟成
식품재료|ingredients|食材
식이요법|dietary therapy,therapeutic diet|食事療法
케토|keto|ケト,ケトジェニック
디톡스|detox|デトックス
웰빙|wellness,well-being|ウェルネス,ウェルビーイング
마인드풀니스|mindfulness|マインドフルネス
무가당|unsweetened,no added sugar,sugar-free|無糖,砂糖不使用
오가닉|organic|オーガニック
시판|store-bought,commercial|市販
실온|room temperature,shelf-stable|常温
스파클링|sparkling|スパークリング,発泡
로제|rosé|ロゼ
버번|bourbon|バーボン
셰리|sherry|シェリー
캐스크|cask|カスク,樽
싱글몰트|single malt|シングルモルト
파인트|pint|パイント
소병|mini bottles,small bottles|小瓶,ミニボトル
캡슐값|pod cost,capsule|カプセル代,カプセル
쌀버터|rice butter|米バター
싸라기쌀|broken rice|砕米,くず米
미강|rice bran|米ぬか,米糠
곡류|grain,grains|穀物
논콩|soybean,soy|大豆
목이버섯|wood ear,wood ear mushroom|きくらげ,キクラゲ
노루궁뎅이버섯|lion's mane|ヤマブシタケ
홍도라지|bellflower root,balloon flower root|桔梗,キキョウ
개미취|aster|シオン
잣나무|pine|松
옹심이|potato dumpling|じゃがいも団子,すいとん
농업자원|agricultural resources|農業資源
물소|buffalo,water buffalo|水牛
주꾸미|webfoot octopus,octopus|イイダコ
갑오징어|cuttlefish|コウイカ,甲イカ
민물|freshwater|淡水
붕어|crucian carp|フナ
동물|animal,animals|動物
반려|pet|ペット
조류|bird,birds|鳥,小鳥
어류|fish|魚
어질리티|agility|アジリティ
펫로스|pet loss|ペットロス
입질|biting,nipping|噛み癖,噛みつき
가위컷|scissor cut|ハサミカット,シザーカット
눈물자국|tear stain,tear stains|涙やけ
눈물|tears,tear|涙
헤어볼|hairball|毛玉
그레인프리|grain-free,grain free|グレインフリー,穀物不使用
기호성|palatability,picky eaters|嗜好性,食いつき
슬개골|patella,patellar,luxating patella|膝蓋骨
요로|urinary|尿路
이갈이|teething,teeth grinding|歯ぎしり,歯固め,歯の生え変わり
혈액|blood|血液
질환|condition,disease|疾患
의료|medical,healthcare|医療
시술|procedure,treatment|施術
수술|surgery|手術
재수술|revision surgery,revision|再手術,修正
비수술|non-surgical,nonsurgical|切らない,非手術,手術しない
절개|incision|切開
주사|injection|注射
내시경|endoscopy,colonoscopy|内視鏡
심장|heart,cardiac|心臓
신장|kidney,renal|腎臓
망막|retina,retinal|網膜
뇌혈관|cerebrovascular,stroke|脳血管
뇌졸중|stroke|脳卒中
관절염|arthritis|関節炎
비대증|enlargement,hypertrophy|肥大症,肥大
후유증|after-effects,whiplash|後遺症
수면무호흡|sleep apnea|睡眠時無呼吸
권역외상센터|trauma center|外傷センター
다낭성|PCOS,polycystic|PCOS,多嚢胞性
난소|ovarian,ovary|卵巣
자궁근종|fibroids,uterine fibroids|子宮筋腫
인공수정|artificial insemination,IUI|人工授精
성공률|success rate|成功率
수치|levels|数値
산전|prenatal|出産前,妊娠中
산후|postpartum,postnatal|産後
배앓이|colic,anti-colic|コリック,お腹の張り
낙상|fall prevention,falls|転倒,転落
소진|burnout|バーンアウト,燃え尽き
아동발달|child development|児童発達,発達支援
사랑니|wisdom tooth,wisdom teeth|親知らず
발치|extraction,tooth extraction|抜歯
라미네이트|veneers,veneer,laminate|ラミネート
스마일라식|SMILE surgery,SMILE eye,SMILE Pro|スマイルレーシック
라섹|LASEK,PRK|ラセック,LASEK
누진다초점|progressive|遠近両用,累進
쌍꺼풀|double eyelid|二重
눈밑지방재배치|under-eye fat,lower blepharoplasty|目の下,裏ハムラ
가슴|breast|バスト,豊胸
윤곽|contour,contouring|輪郭
원형|alopecia areata,round|円形
다리|leg,legs|脚,足
모발|hair|髪,毛髪
헤어|hair|ヘア,髪
롱헤어|long hair|ロングヘア
바디|body|ボディ
홈케어|home care,at-home|ホームケア,おうちケア,自宅ケア
케어|care|ケア
트러블|breakouts,acne,blemish|肌荒れ,トラブル
등드름|back acne,body acne,bacne|背中ニキビ
진정|soothing,calming|鎮静
탄력|firming,elasticity|ハリ,弾力
수분|hydrating,hydration,moisture|水分,保湿
톤업|tone-up,brightening|トーンアップ
약산성|low pH,pH-balanced|弱酸性
시카|cica,centella|シカ,CICA
레티놀|retinol|レチノール
무기자차|mineral sunscreen,mineral|ノンケミカル,紫外線散乱剤
워터프루프|waterproof|ウォータープルーフ
노워시|leave-in,no-rinse|洗い流さない
슬리핑|overnight,sleeping|スリーピング,オーバーナイト
오버나이트|overnight|夜用,オーバーナイト
토닉|tonic|トニック
배스|bath|バス,入浴
컬링|curling,curl|カール
쿨톤|cool-toned,cool undertone,cool tones|ブルベ,クールトーン
날면도기|safety razor,straight razor|両刃カミソリ,T字カミソリ,剃刀
브라질리언|Brazilian|ブラジリアン,VIO
슈가링|sugaring|シュガーリング
디스커버리|discovery set,sample set|お試しセット,ディスカバリー
알코올|alcohol|アルコール
워싱|washed|ウォッシュ
연청|light wash,light blue|ライトブルー,淡色
헤비|heavy|ヘビー
소프트|soft|ソフト
푹신|cushioned,plush,soft|ふかふか
개량|modern,modernized|モダン,改良
코받침|nose pads,nose pad|鼻パッド,ノーズパッド
아시안핏|Asian fit,low bridge fit|アジアンフィット
착용감|comfort,comfortable|着け心地,履き心地,フィット感
아웃도어|outdoor|アウトドア
실외|outdoor|屋外
물놀이|swimming,water play|水遊び
실물|physical,hardware|実物
잠귀|light sleeper,light sleepers|眠りが浅い
무빈소|direct cremation,no viewing|直葬,火葬式
자유석|free seating,open seating|自由席
건강앱|health app|健康アプリ,ヘルスケアアプリ
집회|assembly,rally|集会
社史|corporate history,company history|社史
사사|corporate history,company history|社史
보조|assistant,aid|補助,アシスタント
리드|lead,leads|リード
초단편|flash fiction,short stories,micro fiction|ショートショート,掌編,超短編
유배지|exile|流刑地
로펌|law firm,attorneys|法律事務所,弁護士事務所
사무소|office,firm|事務所
센터|center|センター
전문샵|specialty shop,specialist|専門店
매매단지|dealership,dealerships|販売店
어린|young,little|幼い,小さい
힘든|hard,difficult|難しい,大変
급한|urgent,rush,same-day|急ぎ,至急
예민한|sensitive,anxious,nervous|敏感,神経質
은은한|subtle,light|ほのか
부스스한|frizzy,frizz|広がる,パサつき,くせ毛
시린|sensitive teeth,tooth sensitivity|知覚過敏,しみる
꾸덕한|thick,creamy|濃厚,ねっとり
뜨는|trending,rising|話題,急上昇
전국|nationwide|全国
빈대|bed bug,bed bugs|トコジラミ,南京虫
체크|check,checkup,checker|チェック
조기|early|早期
계절|seasonal,season|季節
사회화|socialization|社会化
중성화|spay,neuter,spaying,neutering|避妊,去勢
양도세|capital gains tax|譲渡所得税,譲渡所得
병의원|medical practice,clinics|クリニック,医院
전략|strategy,strategic|戦略
금융권|financial services,finance|金融
수수료율|commission rate,fee|手数料
유료|paid|有料
안정적|stable,reliable|安定
결합|bundle,bundled|セット割,まとめて
개통|activation,activate|開通
텍스트|text|テキスト,文字起こし
아바타|avatar|アバター
설명|explainer|解説,説明
프로토타이핑|prototyping,prototype|プロトタイピング,プロトタイプ
사양|specs,low-end,system requirements|スペック
기출문제|past exams,past papers,practice tests|過去問
중계|live stream,live sports,broadcast|中継,配信
연재|serialized,serial|連載
화면|screen|画面
출처|sources,citations,cited|出典,引用元,ソース
계정|account|アカウント
위키|wiki|Wiki,ウィキ
바탕화면|desktop|デスクトップ
랜섬웨어|ransomware|ランサムウェア
영적|spiritual|スピリチュアル,精神的
영감|inspiration,inspiring|インスピレーション,刺激
가치관|values|価値観
호평|acclaimed|高評価
입문서|introduction,introductory,beginner's guide|入門書
인문학|humanities|人文,教養
부자|wealth,wealthy,rich|お金持ち,富裕層
마인드|mindset|マインド
미스터리|mystery|ミステリー
추리|mystery,detective|推理,ミステリー
여럿|group,multiplayer|大人数,みんなで
성공|successful,success|成功
종목|sport,event|種目,競技
캐주얼|casual|カジュアル
유저|users,players,gamers|ユーザー,プレイヤー
무과금|free-to-play,without paying,F2P|無課金
저사양|low-end,low-spec|低スペック
테크|tech|テック,テクノロジー
완결|completed,finished|完結
정주행|binge,binge-worthy|一気見,一気読み
소름|chilling,creepy|鳥肌,ゾッと
시가총액|market cap|時価総額
영향력|influential|影響力
치질|hemorrhoid,hemorrhoids|痔
대장항문|colorectal,proctology|大腸肛門,肛門科
구경|sightseeing|見物,散策
네트워킹|networking|ネットワーキング,交流
발진|rash|かぶれ,発疹
바스앤샴푸|wash and shampoo,hair and body wash|全身シャンプー,ボディシャンプー
수딩젤|soothing gel,aloe gel|スージングジェル
등원룩|daycare outfit,preschool clothes|通園服,登園
활동성|active,easy to move|動きやすい
산양|goat|ヤギ
절충형|mid-size,all-terrain|AB型,A型
커버력|coverage,full-coverage|カバー力
피지|sebum|皮脂
여드름성|acne-prone|ニキビ肌,ニキビ
멀티|multi,multi-use|マルチ
휴대|portable,travel-size|携帯,持ち運び
비누향|soap scent,clean scent,soapy|石鹸の香り,せっけん
젤|gel|ジェル
머릿결|hair texture,smooth hair|髪質
윤기|shine,shiny,glossy|ツヤ,艶
워시오프|wash-off,rinse-off|洗い流す
고보습|deeply hydrating,rich moisturizer,ultra-moisturizing|高保湿
미세모|ultra-soft,extra soft bristles,soft-bristled|極細毛
지루성|seborrheic|脂漏性
장벽|barrier|バリア
비타민C|vitamin C|ビタミンC
베스트셀러|bestseller,bestselling|ベストセラー
똑딱이|compact camera,point-and-shoot|コンデジ,コンパクトデジカメ
게이머|gamer,gamers|ゲーマー
홈오디오|home audio|ホームオーディオ
일상복|everyday wear,casual wear|普段着
배출|wicking,release|発散,排出
허벅지|thigh,thighs|太もも
뿔테|acetate,horn-rimmed,thick-rimmed|セルフレーム,べっ甲
발볼|wide feet,wide width|幅広,足幅
밀맥주|wheat beer,hefeweizen|小麦ビール,白ビール
크래프트|craft|クラフト
카카오|cacao,cocoa|カカオ
다크|dark|ダーク,ビター
밀크|milk|ミルク
국물|broth,soup|スープ,だし
피트|peated,peat,smoky|ピート,スモーキー
미네랄|mineral,minerals|ミネラル
난시|astigmatism,toric|乱視
피날|bleeding|出血
차단|blocking,blackout|遮断,遮光,カット
초고속|high-speed,ultra-fast|超高速,高速
노즐|nozzle|ノズル
액체|liquid|液体
슬릿|slit,air-pruning|スリット
가스|gas,propane|ガス
숯불|charcoal|炭火,炭
응고|clumping|固まる
화식|fresh,human-grade,gently cooked|手作り,フレッシュ
발바닥|paw,paws|足裏,肉球
외부|external,outside|外部
삑삑이|squeaky,squeaker|音が鳴る,ピーピー
혼자|alone,solo,by themselves|一人,ひとり,留守番
선상낚시|boat fishing|船釣り
홈짐|home gym|ホームジム
공기주입식|inflatable|インフレータブル,空気
데크|deck|デッキ,板
연비|fuel economy,gas mileage,mpg,fuel-efficient|燃費
문콕|door ding,door dings|ドアパンチ
프로모션|promotion,deals,promotions|キャンペーン
딜러사|dealer,dealership|ディーラー
신차급|certified pre-owned,like new,nearly new|新古車,低走行
직영|company-owned|直営
페이드컷|fade,skin fade|フェードカット,フェード
그루밍|grooming|グルーミング,身だしなみ
면도|shave,shaving|シェービング,髭剃り
타이|Thai|タイ古式,タイ式
아로마|aroma,aromatherapy|アロマ
레터링|lettering|レタリング
커버업|cover-up,coverup|カバーアップ
핸드|hand,hand-poked|ハンド,手彫り
발도르프|Waldorf|シュタイナー
선불제|prepaid,pre-need|前払い,互助会
가족장|family funeral|家族葬
장기요양등급|long-term care|要介護
임용고시|teacher certification,teacher exam|教員採用試験
국비|government-funded|給付金,補助金
합격률|pass rate|合格率
사고력|critical thinking,problem-solving|思考力
공무원|civil service,public servant|公務員
기숙|boarding,residential|寮,合宿
기숙사|dormitory,dorm,boarding|寮,学生寮
편입|transfer|編入
명문대생|Ivy League,top university students|難関大,東大生
비동행|planning-only,month-of|非同行
예적금|savings,CD|預金,定期預金
뱅킹|banking|バンキング
연회비|annual fee|年会費
항공|airline,flight|航空
마일리지|miles,frequent flyer|マイル,マイレージ
실손|medical expense,health insurance|医療保険
금융사|lender,lenders,financial institution|金融機関
세팅|route setting,setting|課題
타석|hitting bays,bays|打席
웨이트|weight training,weights,strength training|ウェイトトレーニング,筋トレ
기구|reformer,equipment|マシン,器具
토요일|Saturday,weekend|土曜
건선|psoriasis|乾癬
어지럼증|dizziness,vertigo|めまい
성대결절|vocal cord nodules,vocal nodules|声帯結節
고령|advanced age,over 40|高齢
비절개|FUE,non-incision|FUE,切らない
복부|abdominal,belly|お腹,腹部
드림|ortho-k,orthokeratology,dream|オルソケラトロジー,ナイトレンズ
렌즈삽입술|ICL,implantable collamer lens|ICL,眼内コンタクト
부상|injury,injuries|怪我,ケガ
척추측만증|scoliosis|側弯症
냉난방기|HVAC,heat pump,heating and cooling|業務用エアコン,冷暖房
턴키|turnkey,design-build|ターンキー,一括
파손|damage,damaged|破損
지붕재|roofing material,shingles|屋根材
중대재해처벌법|workplace safety,OSHA|労災,安全衛生
상간녀|infidelity,affair,adultery|不倫相手,不倫
상간남|infidelity,affair,adultery|不倫相手,不倫
상속포기|disclaim inheritance,renounce inheritance|相続放棄
한정승인|limited acceptance|限定承認
유류분|forced heirship,elective share|遺留分
거절|denied,denial,rejection|不許可,拒否
배상|compensation,damages|賠償,補償
사망사고|wrongful death,fatal accident|死亡事故
학폭위|school bullying,disciplinary hearing|いじめ
심의|hearing|審議
설립|incorporation,formation|設立
캣호텔|cat boarding,cat hotel|猫ホテル
상주|on-site,24/7 staff|常駐
경정청구|tax refund,amended return|更正の請求
신축|new construction,new build|新築
패시브|passive|パッシブ
물류센터|warehouse,distribution center,logistics center|物流センター,倉庫
아틀리에|atelier|アトリエ
제도|policies,framework|制度
전환|transformation|変革,トランスフォーメーション
퍼포먼스|performance|パフォーマンス,運用型
외국계|multinational,foreign|外資系
임대인|landlord,landlords|大家,オーナー,貸主
배달앱|food delivery app,delivery app|デリバリーアプリ,フードデリバリー
응대|customer service,customer support|接客,カスタマーサポート,応対
비즈니스석|business class|ビジネスクラス
정시|on-time,punctual|定時
운항률|on-time performance|運航率
잡음|background noise,noise|ノイズ,雑音
반복|repetitive|繰り返し,定型
강력|powerful|強力
근무|work|勤務,ワーク
파이프라인|pipeline|パイプライン
효율적|efficient|効率的
효과적|effective|効果的
정품|authentic,genuine|正規品,本物
PT샵|personal training studio,personal trainers|パーソナルジム
건설업체|construction company,contractors|建設会社,工務店
기사|technician,driver|技術者,ドライバー
배정|dispatch,scheduling,assignment|配車,割り当て,手配
전월세|rental,rentals|賃貸
연동|integration,integrate|連携
반응|engagement,reactions|反応,エンゲージメント
거래처|clients,partners,vendors|取引先
개발팀|dev team,development teams,engineering teams|開発チーム
리스트|list|リスト
팬층|fan base,following|ファン層,ファン
소통|communication,interaction|コミュニケーション,交流
규제|regulation,regulations,compliance|規制
9급|civil service|地方公務員
`;

/** What a plain word is called in the North American and Japanese answers. */
export const MEANINGS = new Map<string, Terms>(
  WORDS.trim()
    .split("\n")
    .map((line) => {
      const [word, en, ja] = line.split("|");
      return [word, { en: en.split(","), ja: ja.split(",") }];
    }),
);
