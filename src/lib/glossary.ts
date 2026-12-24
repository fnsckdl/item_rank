export interface Meaning {
  en: string[];
  ja: string[];
  /** Starred below: a direction of its own, worth pointing out when only others ask for it. */
  direction: boolean;
}

// GenRank searches each index in its own language and has no translation, so the words
// ideas are made of are listed here: Korean | English, … | Japanese, …
// A term must be specific: it is looked for in whole answers.
const WORDS = `
무선|wireless,cordless,bluetooth,AirPods,Buds|ワイヤレス,無線,コードレス,Bluetooth
유선|wired|有線
블루투스|bluetooth|Bluetooth,ブルートゥース
휴대용*|portable,travel-size|携帯,ポータブル,持ち運び
전기|electric|電気,電動
전동|electric,motorized|電動
충전식*|rechargeable|充電式
태양광*|solar|太陽光,ソーラー
수동|manual|手動
전자동*|fully automatic,super-automatic|全自動
반자동|semi-automatic|半自動
접이식*|folding,foldable|折りたたみ,折り畳み
벽걸이|wall-mounted|壁掛け
마그네틱*|magnetic,MagSafe|マグネット,磁気
일회용*|disposable,single-use|使い捨て
리필*|refill,refillable|詰め替え,リフィル
대용량*|bulk,large-capacity,family-size|大容量,業務用
소포장*|single-serve,small-batch|小分け,個包装
미니|mini,compact|ミニ,コンパクト
소형|compact,mini,small|小型,コンパクト
대형|large,oversized|大型
초경량*|lightweight,ultralight|軽量,超軽量
경량|lightweight,ultralight|軽量
방수*|waterproof,water-resistant|防水
방음|soundproof|防音
항균*|antibacterial,antimicrobial|抗菌
냉감*|cooling|冷感,ひんやり
온열|heated,warming|温熱
급속|fast,rapid|急速
고속|high-speed|高速
중고*|used,secondhand,second-hand,pre-owned,resale|中古,リユース,古着
빈티지*|vintage|ヴィンテージ,ビンテージ,古着
수제*|handmade,homemade,craft|手作り,ハンドメイド,クラフト
맞춤*|custom,customized,personalized,tailored|オーダーメイド,カスタム,パーソナライズ
맞춤형*|custom,customized,personalized,tailored|オーダーメイド,カスタム,パーソナライズ
고급|luxury,premium,high-end|高級,プレミアム
프리미엄|premium|プレミアム,高級
가성비|budget,value for money,affordable|コスパ
저렴한|cheap,affordable,budget|安い,格安
무료|free app,free version,for free,free plan,free tier,free or|無料
세트|set,bundle|セット
키트*|kit|キット
선물|gift|ギフト,プレゼント
선물용*|gift|ギフト,プレゼント
친환경*|eco-friendly,sustainable|エコ,環境に優しい,サステナブル
재활용*|recycled,recycling|リサイクル
업사이클링*|upcycled,upcycling|アップサイクル
제로웨이스트*|zero-waste,zero waste|ゼロウェイスト
생분해*|biodegradable,compostable|生分解
천연*|natural|天然
유기농*|organic|オーガニック,有機
비건*|vegan,plant-based|ヴィーガン,ビーガン,植物性
식물성|plant-based,vegan|植物性
무향*|fragrance-free,unscented|無香料
저자극*|gentle,hypoallergenic|低刺激
민감성*|sensitive skin,sensitive|敏感肌
민감|sensitive|敏感,デリケート
저당*|low-sugar,low sugar|低糖質,低糖
무설탕*|sugar-free,sugar free,no sugar|無糖,砂糖不使用,シュガーフリー
제로|zero sugar,zero-calorie,sugar-free|ゼロカロリー,ゼロシュガー,無糖
저칼로리*|low-calorie,low calorie|低カロリー
저염*|low-sodium,low sodium|減塩,低塩
고단백*|high-protein,high protein|高たんぱく
단백질*|protein|プロテイン,たんぱく質
글루텐프리*|gluten-free,gluten free|グルテンフリー
락토프리*|lactose-free,lactose free|ラクトースフリー,乳糖
무알콜*|non-alcoholic,alcohol-free|ノンアルコール
대체육*|meat alternative,plant-based meat,meatless|代替肉,大豆ミート
발효|fermented|発酵
냉동*|frozen|冷凍
건조|dried,drying|乾燥
디카페인*|decaf,decaffeinated|デカフェ,カフェインレス
캔*|canned|缶コーヒー,缶入り
콜드브루*|cold brew|コールドブリュー,水出し
원두*|coffee beans,whole bean,beans|コーヒー豆,豆
캡슐*|pods,capsule,K-Cup|カプセル
드립|pour-over,drip coffee|ドリップ
드립백*|drip bag,pour-over bag|ドリップバッグ
스틱|instant,stick packet|スティック,インスタント
인스턴트*|instant|インスタント
에스프레소*|espresso|エスプレッソ
라떼*|latte|ラテ
컵커피|ready-to-drink,bottled coffee,canned coffee|缶コーヒー,ペットボトルコーヒー,チルドカップ
홈카페|home brewing,brewing at home,home barista,at-home coffee|おうちカフェ,自宅で
홈바리스타|home barista,home espresso|ホームバリスタ,おうちカフェ
스페셜티*|specialty coffee,specialty|スペシャルティ
로스터리|roastery,roaster|ロースタリー,焙煎
산미|acidity,acidic|酸味
커피|coffee|コーヒー,珈琲
말차*|matcha|抹茶
녹차|green tea|緑茶
홍차|black tea|紅茶
허브차*|herbal tea|ハーブティー
콤부차*|kombucha|コンブチャ
주스|juice|ジュース
탄산|sparkling,carbonated|炭酸
생수|bottled water,mineral water|ミネラルウォーター
우유|milk|牛乳,ミルク
두유*|soy milk|豆乳
귀리*|oat milk,oat|オーツ麦,オーツミルク
요거트|yogurt|ヨーグルト
치즈|cheese|チーズ
버터|butter|バター
아이스크림|ice cream,gelato|アイスクリーム,アイス
초콜릿|chocolate|チョコレート,チョコ
쿠키|cookie|クッキー
케이크|cake|ケーキ
도넛|donut,doughnut|ドーナツ
마카롱|macaron|マカロン
베이글|bagel|ベーグル
디저트|dessert|デザート,スイーツ
과자|snack,cookie,chips|お菓子,スナック菓子
간식|snack,treat|おやつ
젤리|gummy,gummies,jelly|グミ,ゼリー
사탕|candy|キャンディ,飴
견과류|nuts|ナッツ
과일|fruit|果物,フルーツ
채소|vegetable|野菜
딸기|strawberry|いちご,イチゴ
감귤|tangerine,mandarin,citrus|みかん,柑橘
사과|apple|りんご,リンゴ
포도|grape|ぶどう
고구마|sweet potato|さつまいも
감자|potato|じゃがいも,ポテト
옥수수|corn|とうもろこし,コーン
두부|tofu|豆腐
계란|egg|卵,たまご
소고기|beef|牛肉
돼지고기|pork|豚肉
닭가슴살|chicken breast|鶏むね肉,サラダチキン
해산물|seafood|海鮮,シーフード
버섯|mushroom|きのこ,キノコ,マッシュルーム
곤충*|insect,edible insect,cricket|昆虫,コオロギ
벌레|insect,bug,cricket|昆虫,虫
해초|seaweed|海藻
쌀|rice|米粉,お米
빵|bread,bakery|パン,ベーカリー
떡|rice cake|餅
김치|kimchi|キムチ
반찬|side dish,banchan|おかず,惣菜
소스|sauce|ソース
라면|ramen,instant noodles|ラーメン,即席麺
국수|noodle|麺類,うどん,そば
파스타|pasta|パスタ
만두|dumpling|餃子
햄버거|burger,hamburger|ハンバーガー,バーガー
버거|burger|バーガー
샌드위치|sandwich|サンドイッチ
토스트|toast|トースト
피자|pizza|ピザ
치킨|chicken|チキン,唐揚げ
떡볶이|tteokbokki|トッポッキ
김밥|gimbap,kimbap|キンパ
마라탕|malatang|マーラータン,麻辣湯
족발|jokbal,pork trotters|豚足
보쌈|bossam|ポッサム
샐러드|salad|サラダ
도시락|bento,lunch box,prepared meal|弁当
밀키트*|meal kit|ミールキット
이유식*|baby food|離乳食
술|alcohol,liquor,spirits|お酒,アルコール
맥주|beer|ビール
와인|wine|ワイン
위스키|whisky,whiskey|ウイスキー
칵테일|cocktail|カクテル
막걸리|makgeolli|マッコリ
소주|soju|焼酎,チャミスル
전통주|traditional liquor,sake|日本酒,地酒
영양제|supplement,vitamin|サプリ
비타민|vitamin|ビタミン
유산균*|probiotic|乳酸菌
콜라겐*|collagen|コラーゲン
홍삼|red ginseng,ginseng|高麗人参,紅参
반려동물|pet,pets|ペット
반려견|dog|犬
강아지*|dog,puppy|犬,ドッグ
강아지똥|dog poop,dog waste|犬の糞,犬のフン
고양이*|cat,kitten|猫,キャット
노령견*|senior dog|老犬,シニア犬
사료|pet food,dog food,cat food,kibble|ペットフード,ドッグフード,キャットフード
습식|wet food|ウェットフード
산책|dog walking,walking|散歩
훈련|training|しつけ,トレーニング
미용|grooming|トリミング,美容
펫시터*|pet sitter,pet sitting|ペットシッター
아이|kids,children,child|子供,子ども,キッズ
아기|baby,infant,newborn|赤ちゃん,ベビー
신생아*|newborn|新生児
유아|toddler,baby,infant|幼児,ベビー,赤ちゃん
어린이*|kids,children,child|子供,子ども,キッズ
키즈|kids,children|キッズ,子供
초등학생*|elementary school|小学生
중학생*|middle school|中学生
고등학생*|high school|高校生
대학생*|college student,university student|大学生
학생*|student|学生
성인|adult|大人,成人
직장인*|working professional,office worker,busy professionals|社会人,会社員,ビジネスパーソン
임산부*|pregnant,pregnancy,maternity|妊婦,マタニティ
커플*|couple|カップル
가족*|family,families|家族,ファミリー
1인*|solo,for one person|一人用,ひとり用
1인용*|solo,single-serve,for one person|一人用,ひとり用
1인가구*|living alone,single-person household|一人暮らし
외국인*|foreigner,expat|外国人
장애인*|disability,disabled,accessibility|障がい者,障害者,バリアフリー
노인|seniors,older adults,elderly|高齢者,シニア
시니어*|senior,seniors,older adults,elderly|シニア,高齢者
여성*|women,female|女性,レディース
여자|women,female|女性,レディース
남성*|men,male|男性,メンズ
남자|men,male|男性,メンズ
초보*|beginner|初心者
초보자*|beginner|初心者
입문|beginner,entry-level|入門,初心者
입문용|beginner,entry-level|入門,初心者
전문가*|professionals,pro-level|プロ向け,専門家
프리랜서*|freelancer|フリーランス
소상공인*|small business|小規模事業者,中小企業
자영업자|small business,self-employed|個人事業主,自営業
기업|enterprise,business|企業,法人
대기업|enterprise,large company|大企業
왼손잡이*|left-handed|左利き
이어폰|earbuds,earphone,in-ear,AirPods,Buds|イヤホン
헤드폰|headphone,headset|ヘッドホン,ヘッドフォン
헤드셋|headset|ヘッドセット
스피커|speaker|スピーカー
마이크|microphone|マイク
노이즈캔슬링*|noise-cancelling,noise cancelling,noise-canceling,noise canceling,ANC|ノイズキャンセリング,ノイキャン
노이즈|noise-cancelling,noise cancelling,noise-canceling,noise canceling|ノイズ
캔슬링|cancelling,canceling|キャンセリング,ノイキャン
오픈형*|open-ear,open ear|オープンイヤー,オープン型
골전도*|bone conduction,bone-conduction|骨伝導
게이밍*|gaming|ゲーミング
통화용*|phone calls,call quality|通話
통화|phone calls,call quality|通話
수면*|sleep,sleeping|睡眠,寝ながら
음질|sound quality,audio quality,audiophile|音質
노트북|laptop,notebook computer,MacBook|ノートパソコン,ノートPC,パソコン,MacBook
컴퓨터|computer,PC|パソコン,PC
태블릿|tablet,iPad|タブレット,iPad
휴대폰|phone,smartphone,iPhone|スマホ,スマートフォン,iPhone
스마트폰|smartphone,phone,iPhone|スマホ,スマートフォン,iPhone
핸드폰|phone,smartphone,iPhone|スマホ,スマートフォン,iPhone
키보드|keyboard|キーボード
마우스|computer mouse,mouse|マウス
모니터|monitor|モニター
프린터|printer|プリンター
카메라|camera|カメラ
드론|drone|ドローン
로봇*|robot,robotic|ロボット
스마트워치|smartwatch|スマートウォッチ
워치|watch|ウォッチ,腕時計
시계|watch,clock|時計
다이버|dive watch,diver|ダイバー
오토매틱|automatic watch,automatic|自動巻き
충전기|charger|充電器
충전|charging|充電
배터리|battery|バッテリー,電池
보조배터리|power bank,portable charger|モバイルバッテリー
케이스|case|ケース
거치대|stand,mount,holder|スタンド,ホルダー
기기|device|デバイス,機器
펜슬|pencil,stylus|ペンシル,スタイラス,タッチペン
연필|pencil|鉛筆
샤프|mechanical pencil|シャープペン
만년필|fountain pen|万年筆
형광펜|highlighter|蛍光ペン
볼펜|ballpoint,gel pen|ボールペン
필기감|smooth writing,writing experience|書き心地
문구|stationery|文房具,文具
노트|notebook|ノート
다이어리|planner|手帳
가방|bag,handbag,purse|バッグ,鞄,かばん
지갑|wallet|財布
신발|shoe,sneaker,footwear|靴,スニーカー,シューズ
운동화|sneaker,running shoe|スニーカー,運動靴
옷|clothes,clothing,apparel|服,衣類,洋服
의류|clothes,clothing,apparel|服,衣類
속옷|underwear,bra|下着
잠옷|pajamas,sleepwear|パジャマ
정장|suit|スーツ
드레스|dress|ドレス
청바지|jeans,denim|ジーンズ,デニム
티셔츠|t-shirt|Tシャツ
운동복|activewear,workout clothes|スポーツウェア
모자|hat,cap|帽子
양말|socks|靴下
장갑|gloves|手袋
우산|umbrella|傘
안경|glasses,eyeglasses,eyewear|メガネ,眼鏡
선글라스|sunglasses|サングラス
주얼리|jewelry|ジュエリー,アクセサリー
반지|ring|指輪
목걸이|necklace|ネックレス
명품|luxury,designer|ブランド品,高級ブランド,ハイブランド
가죽*|leather|レザー,革
원목|solid wood,wooden|無垢材,天然木
대나무*|bamboo|竹
유리|glass|ガラス
도자기|ceramic,pottery|陶器,陶磁器
실크*|silk|シルク
구스|goose down,down|グース,羽毛
이불|duvet,comforter,bedding|布団
베개|pillow|枕
매트리스|mattress|マットレス
침대|bed|ベッド
소파|sofa,couch|ソファ
의자|chair|椅子,チェア
책상|desk|デスク,机
가구|furniture|家具
조명|lighting,lamp|照明,ライト
커튼|curtain|カーテン
수납|storage,organizer|収納
식물|houseplant,plant|観葉植物
수건|towel|タオル
휴지|toilet paper,tissue,bath tissue|トイレットペーパー,ティッシュ
화장지|toilet paper,bath tissue|トイレットペーパー
두루마리|toilet paper,roll|トイレットペーパー,ロール
미용티슈|facial tissue,tissues|ティッシュ
키친타월|paper towel|キッチンペーパー,ペーパータオル
물티슈|wipes,baby wipes|ウェットティッシュ,おしりふき
기저귀|diaper|おむつ,オムツ
천기저귀*|cloth diaper|布おむつ
밤기저귀|overnight diaper|夜用
팬티형|pull-up,pull-on,training pants|パンツタイプ
세제|detergent|洗剤
샴푸|shampoo|シャンプー
비누|soap|石鹸
치약|toothpaste|歯磨き粉
칫솔|toothbrush|歯ブラシ
면도날|razor blade,razor|カミソリ,替刃
면도기|razor,shaver|髭剃り,シェーバー
마스크|mask|マスク
화장품|cosmetics,makeup,skincare|化粧品,コスメ
선크림|sunscreen|日焼け止め
향수|perfume,fragrance|香水
향초|candle|キャンドル
디퓨저|diffuser|ディフューザー
렌즈|contact lens,contacts|コンタクトレンズ
여드름*|acne|ニキビ
탈모*|hair loss|薄毛,抜け毛
주름*|wrinkle,anti-aging|シワ,エイジングケア
보습|moisturizing,hydrating|保湿
아토피*|eczema|アトピー
피부|skin|肌,皮膚
가전|appliance|家電
가전제품|appliance|家電
소형가전|small appliance|小型家電
에어컨|air conditioner,AC unit,air conditioning|エアコン
청소기|vacuum|掃除機
로봇청소기|robot vacuum|ロボット掃除機
무선청소기|cordless vacuum,stick vacuum|コードレス掃除機
공기청정기|air purifier|空気清浄機
가습기|humidifier|加湿器
제습기|dehumidifier|除湿機
선풍기|fan|扇風機
정수기|water purifier,water filter|浄水器
냉장고|refrigerator,fridge|冷蔵庫
세탁기|washing machine,washer|洗濯機
건조기|dryer|乾燥機
식기세척기|dishwasher|食洗機,食器洗い
전자레인지|microwave|電子レンジ
에어프라이어|air fryer|エアフライヤー,ノンフライヤー
밥솥|rice cooker|炊飯器
믹서기|blender|ミキサー,ブレンダー
커피머신|coffee machine,coffee maker,espresso machine|コーヒーメーカー,コーヒーマシン,エスプレッソマシン
그라인더|grinder|グラインダー,ミル
텀블러|tumbler,water bottle|タンブラー,水筒
프라이팬|frying pan,skillet|フライパン
자동차|car,auto,vehicle|車,自動車
전기차|electric vehicle,electric car,EV|電気自動車,EV
중고차|used car,pre-owned|中古車
신차|new car|新車
수입차|imported car,luxury car,foreign car|輸入車,外車
렌터카|car rental,rental car|レンタカー
카셰어링|car sharing,car-sharing|カーシェア
타이어|tire|タイヤ
윈터|winter|冬用,スタッドレス
엔진오일|oil change,engine oil|エンジンオイル,オイル交換
브레이크|brake|ブレーキ
세차|car wash|洗車
손세차|hand car wash,hand wash|手洗い洗車
셀프세차장|self-service car wash,self-serve car wash|セルフ洗車
정비소|auto repair shop,mechanic,auto repair|整備工場,自動車整備
충전소|charging station,charging network|充電スタンド,充電スポット
급속충전|fast charging,fast-charging,DC fast|急速充電
블랙박스|dash cam,dashcam|ドライブレコーダー
카시트|car seat|チャイルドシート
자전거|bicycle,bike|自転車
오토바이|motorcycle|バイク
전동킥보드|electric scooter,e-scooter|電動キックボード
도색|paint,painting|塗装
판금도색|body shop,collision repair|板金,塗装
광택|polishing,detailing|磨き,コーティング
디테일링|detailing|コーティング,ディテイリング
덴트|dent repair,dent|デントリペア,ヘコミ
코팅|coating|コーティング
집|home,house|家,住宅
아파트|apartment,condo|マンション,アパート
원룸|studio apartment|ワンルーム,一人暮らし
사무실|office|オフィス,事務所
인테리어|interior design,remodeling,renovation|リフォーム,内装
리모델링|remodeling,renovation|リフォーム,リノベーション
배관|plumbing,pipe|配管,水道
하수구|drain,sewer|排水,下水
누수|leak|水漏れ
열쇠|locksmith|鍵
방역|pest control|害虫駆除,消毒
정리|organizing,decluttering|整理,片付け
액정|screen|画面,液晶
데이터|data|データ
꽃|flower,florist|花,フラワー
꽃집|florist,flower shop|花屋,フラワーショップ
꽃다발|bouquet|花束
부케|bridal bouquet,bouquet|ブーケ
화환|wreath|スタンド花,花輪
책|book|書籍,本屋
전자책|ebook,e-book|電子書籍
오디오북*|audiobook|オーディオブック
장난감|toy|おもちゃ
인형|doll,plush,stuffed animal|人形,ぬいぐるみ
보드게임|board game|ボードゲーム
게임|game|ゲーム
음악|music|音楽
영화|movie,film|映画
웹툰|webtoon|ウェブトゥーン
보험|insurance|保険
암보험|cancer insurance|がん保険
종신보험|whole life insurance,life insurance|終身保険
생명보험|life insurance|生命保険
여행자보험*|travel insurance|海外旅行保険,旅行保険
대출|loan|ローン
주식|stock,stocks|株,株式
투자|investing,investment|投資
가계부|budgeting app,budgeting,expense tracker|家計簿
회계|accounting|会計
세무|tax|税務,税理士
세금|tax|税金
법률|legal|法律
변호사|lawyer,attorney|弁護士
계약서|contract|契約書
전자서명|e-signature,electronic signature|電子署名,電子契約
부동산|real estate|不動産
영어*|English|英語,英会話
일본어*|Japanese|日本語
중국어*|Chinese|中国語
한국어*|Korean|韓国語
스페인어*|Spanish|スペイン語
프랑스어*|French|フランス語
외국어|foreign language,language learning|外国語,語学
언어|language|言語,語学
회화|conversation,speaking|会話
발음|pronunciation|発音
토익|TOEIC|TOEIC
토플|TOEFL|TOEFL
아이엘츠|IELTS|IELTS
시험|exam,test prep|試験
학원|academy,school,classes|塾,教室,スクール
과외|tutoring,tutor|家庭教師
튜터|tutor|チューター,講師
강의|course,online class|講座,講義
공부|study,learning,learn|勉強,学習
학습|learning,learn|学習,勉強
독학|self-study,on your own|独学
교육|education,training|教育
코딩*|coding,programming|プログラミング
수학|math|数学,算数
요리|cooking,recipe|料理,レシピ
레시피|recipe|レシピ
취업|job search|就職,就活
이력서|resume,CV|履歴書,職務経歴書
자기소개서|cover letter|自己PR,志望動機
면접|interview|面接
채용|hiring,recruiting|採用
아르바이트|part-time job|アルバイト,バイト
재택근무|remote work,work from home|在宅勤務,リモートワーク
치과|dental,dentist|歯科,歯医者
피부과|dermatology,dermatologist|皮膚科
소아과|pediatrician,pediatric|小児科
병원|hospital,clinic,doctor|病院,クリニック
약국|pharmacy|薬局
진료|doctor visit,medical care,telehealth|診療
비대면*|telehealth,contactless,virtual|オンライン診療,非対面
심리상담|therapy,therapist,counseling|カウンセリング
헬스장|gym,fitness center|ジム
요가|yoga|ヨガ
필라테스|pilates|ピラティス
명상*|meditation,mindfulness|瞑想,マインドフルネス
운동*|workout,working out,exercise,sports|運動,スポーツ,ワークアウト
러닝*|running|ランニング
수영*|swimming|水泳,スイミング
등산*|hiking|登山,ハイキング
캠핑*|camping|キャンプ
골프*|golf|ゴルフ
낚시|fishing|釣り
다이어트*|weight loss,diet|ダイエット
육아*|parenting|育児,子育て
결혼|wedding,marriage|結婚
웨딩*|wedding|ウェディング,結婚式
소개팅|dating|マッチングアプリ,婚活
운세|horoscope,fortune telling|占い
사주|fortune telling,astrology|占い,四柱推命
타로|tarot|タロット
주차|parking|駐車
주차장|parking,parking lot|駐車場
숙소|lodging,accommodation,hotel|宿,ホテル,宿泊
호텔|hotel|ホテル
여행|travel,trip|旅行
여행용*|travel,travel-size|旅行用,トラベル
항공권|flight,airfare|航空券
투어*|tour,guided tour|ツアー
카페|cafe,coffee shop|カフェ
베이커리|bakery|ベーカリー,パン屋
빵집|bakery|パン屋,ベーカリー
식당|restaurant|レストラン,食堂
편의점|convenience store|コンビニ
미용실|hair salon,salon|美容室,美容院,ヘアサロン
세탁소|dry cleaner,laundry|クリーニング店
코인빨래방|laundromat,coin laundry|コインランドリー
전문점|specialty shop,specialist|専門店
프랜차이즈|franchise,chain|チェーン,フランチャイズ
공유오피스|coworking space,coworking|コワーキング,シェアオフィス
마사지|massage|マッサージ
수리|repair,fix|修理,リペア
수리점|repair shop,repair|修理店,修理
수리비|repair cost,repair|修理費,修理代
수선|alterations,mending,tailor|お直し,修繕
복구|recovery|復旧,復元
복원|restoration|修復,復元
교체|replacement,replace|交換
교환|replacement,exchange|交換
점검|inspection,checkup|点検
세탁|laundry,dry cleaning,dry cleaner,cleaning|クリーニング,洗濯
클리닝|cleaning|クリーニング
크리닝|cleaning|クリーニング
세척|cleaning,washing|洗浄,クリーニング
청소|cleaning,cleaner|掃除,清掃,クリーニング
배달*|delivery|配達,デリバリー,出前
배송|shipping,delivery|配送
정기배송|subscription,auto-ship|定期便,定期購入
설치|installation,install|設置,取り付け,工事
제작|custom-made,production|制作,製作
이사|moving,mover|引越,引っ越し
포장이사|full-service moving,full-service movers,moving|おまかせ,引越,引っ越し
장거리|long-distance|長距離
돌봄*|care,sitter,sitting|お世話,シッター,介護
촬영|photography,photo shoot|撮影
사진|photo|写真
영상|video|動画,映像
숏폼*|short-form,short videos|ショート動画
편집|editing,editor|編集
자막*|subtitle,caption|字幕
아바타|avatar|アバター
인쇄|printing|印刷
디자인|design|デザイン
번역|translation|翻訳
포장|packing,packaging|梱包,包装
시공|construction,contractor|施工
정비|maintenance,mechanic,auto repair|整備
출장|on-site,mobile,in-home,come to you|出張,訪問
방문*|in-home,house call,at-home service|訪問,出張
당일*|same-day,same day|当日,即日
24시간*|24-hour,24/7,24 hours|24時間
긴급*|emergency|緊急
주말*|weekend|週末,土日
무인*|unmanned,self-service,unattended,vending|無人,セルフ,自販機
공유|sharing,shared|シェア
구독*|subscription|サブスク,定期便
예약|booking,appointment,reservation|予約
비교|compare,comparison|比較
거래|marketplace,buy and sell,resale|売買,フリマ,取引
매매|buying and selling,dealer|売買
리셀|resale,reselling|リセール,転売
경매*|auction|オークション
공동구매*|group buying,group buy|共同購入
판매|sell,selling|販売
관리|management,tracking|管理
매칭|matching|マッチング
대여|rental,rent|レンタル
렌탈*|rental,rent|レンタル
중개|broker,brokerage|仲介
수거*|pickup,pick-up,collection|集荷,回収,宅配
상담|counseling,consultation|相談,カウンセリング
견적|quote,estimate|見積
분석|analysis,analytics|分析
기록|tracking,log,journal|記録
연습|practice|練習
첨삭|proofreading,feedback|添削
검사|test,assessment|検査,診断
자동화*|automation|自動化
업무|workflow,business|業務
마케팅|marketing|マーケティング
광고|advertising,ads|広告
블로그|blog|ブログ
글쓰기|writing|文章作成,ライティング
요약*|summary,summarize|要約
일정|scheduling,calendar|スケジュール,予定
보안|security|セキュリティ
인증|verification,authentication|認証
음성*|voice|音声
온라인|online|オンライン
오프라인|in-person,offline|対面,オフライン
화상*|video call,video lessons,live online|オンライン英会話,ビデオ通話
원격*|remote|リモート,遠隔
여름*|summer|夏用,夏の
겨울*|winter|冬用,冬の
실내|indoor|室内
야외*|outdoor|屋外,アウトドア
데일리|everyday,daily|普段使い,毎日
한정판|limited edition|限定
할인|discount,deals|割引,セール
보관|storage|保管
기념일|anniversary|記念日
꽃바구니|flower basket,flower arrangement|フラワーアレンジメント,花かご
프리저브드*|preserved flower,preserved rose|プリザーブド
플라워|flower,floral|フラワー,花
품종|breed|犬種,品種
대형견*|large breed,large dog|大型犬
소형견*|small breed,small dog|小型犬
새끼|puppy,kitten|子犬,子猫
흡수력|absorbent,absorbency|吸収
성분|ingredient|成分
알러지|allergy,hypoallergenic|アレルギー
알레르기|allergy,hypoallergenic|アレルギー
펑크|flat tire|パンク
보호필름|paint protection film,screen protector|保護フィルム
디테일링샵|detailing shop,detailer|コーティング専門店
고압세척|hydro jetting,pressure washing|高圧洗浄
보험사|insurer,insurance company|保険会社
생명보험사|life insurance company,life insurance|生命保険
해외여행자보험|travel insurance|海外旅行保険
보험금|claim,payout|保険金
청구|claim|請求
수수료|fee,fees|手数料
요금|rates,pricing|料金
사설|independent,third-party|非正規,街の
비즈니스|business|ビジネス
콘텐츠|content|コンテンツ
에이전트*|agent|エージェント
어시스턴트|assistant|アシスタント
워크플로|workflow|ワークフロー
성격|personality|性格
커리어|career|キャリア
진로|career|進路,キャリア
신분증|ID card,digital ID,identity|身分証
인증서|certificate|証明書
`;

export const GLOSSARY = new Map<string, Meaning>(
  WORDS.trim()
    .split("\n")
    .map((line) => {
      const [word, en, ja] = line.split("|");
      return [
        word.replace("*", ""),
        { en: en.split(","), ja: ja.split(","), direction: word.endsWith("*") },
      ];
    }),
);
