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
소포장*|individually wrapped,single-serving|小分け,個包装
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
무알코올*|non-alcoholic,alcohol-free|ノンアルコール
논알코올*|non-alcoholic,alcohol-free|ノンアルコール
논알콜*|non-alcoholic,alcohol-free|ノンアルコール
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
반려견|dog,pet-friendly|犬,ペット可,ペット同伴
애견|dog,pet-friendly|犬,ペット可,ペット同伴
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
1인용*|single-serve,personal-size,for one person,solo|一人用,ひとり用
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
한국어*|learn Korean,learning Korean,Korean language|韓国語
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
운동*|workout,working out,exercise|運動,ワークアウト
스포츠*|sports|スポーツ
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
털|fur,hair|毛
양털|sheepskin,sherpa,wool|羊毛,ボア
오리털|duck down,down|ダックダウン
거위털|goose down|グースダウン
다운|down|ダウン
울|wool|ウール
캐시미어|cashmere|カシミヤ
면|cotton|綿,コットン
순면|100% cotton,cotton|綿100%,コットン
린넨|linen|リネン,麻
종이|paper|紙
플라스틱|plastic|プラスチック
스테인리스|stainless steel|ステンレス
스텐|stainless steel|ステンレス
실리콘|silicone|シリコン,シリコーン
나무|wood,wooden|木製,木
티타늄|titanium|チタン
알루미늄|aluminum|アルミ
고무|rubber|ゴム
코르크|cork|コルク
규조토|diatomaceous earth|珪藻土
옻칠|lacquer,lacquered|漆
단팥|red bean|あんこ,小豆
팥|red bean|小豆,あずき
크림|cream|クリーム
생크림|whipped cream,fresh cream|生クリーム
마늘|garlic|ガーリック,にんにく
양파|onion|玉ねぎ
새우|shrimp|エビ,海老
참치|tuna|ツナ,マグロ
연어|salmon|サーモン,鮭
오징어|squid|イカ
오이|cucumber|きゅうり
토마토|tomato|トマト
바나나|banana|バナナ
망고|mango|マンゴー
복숭아|peach|桃,ピーチ
레몬|lemon|レモン
블루베리|blueberry|ブルーベリー
땅콩|peanut|ピーナッツ
아몬드|almond|アーモンド
호두|walnut|くるみ
밤|chestnut|栗
콩|soybean,bean|大豆,豆
현미|brown rice|玄米
통밀|whole wheat|全粒粉
호밀|rye|ライ麦
보리|barley|大麦
흑임자|black sesame|黒ごま
인삼|ginseng|高麗人参
생강|ginger|生姜
계피|cinnamon|シナモン
바닐라|vanilla|バニラ
초코|chocolate|チョコ
흑당|brown sugar|黒糖
치즈맛|cheese flavored,cheesy|チーズ味
투명|clear,transparent|透明,クリア
자석|magnetic|マグネット,磁石
스마트*|smart|スマート
보온*|insulated,keeps drinks hot|保温
자동|automatic|自動
태블릿용|for tablets|タブレット用
차량용|for cars,car|車載,車用
캠핑용|camping|キャンプ用
업소용|commercial|業務用
어린이용|kids,for kids|子供用,キッズ
커플용|for couples|カップル
왕|jumbo,giant|特大,ジャンボ
청소년*|teen,teens,teenager|10代,中高生,ティーン
십대|teen,teenager|10代
사춘기|puberty,tween|思春期
20대|20s,twenties|20代
30대*|30s,over 30|30代
40대*|40s,over 40|40代
50대*|50s,over 50|50代
60대*|60s,over 60|60代
중년*|middle-aged,over 50|中年,ミドル世代
중장년|middle-aged,over 50|中高年
어르신|seniors,elderly,older adults|高齢者,シニア,お年寄り
할머니|grandma,elderly|おばあちゃん,高齢者
할아버지|grandpa,elderly|おじいちゃん,高齢者
독거노인|elderly living alone,seniors living alone|一人暮らしの高齢者,独居
갱년기*|menopause|更年期
은퇴자|retirees,retirement|定年後,シニア
신혼부부*|newlyweds,newlywed|新婚
맞벌이*|working parents,dual-income|共働き
부모|parents|親,両親
부모님|parents|親,両親
엄마|mom,moms,mothers|ママ,お母さん
아빠*|dad,dads,fathers|パパ,お父さん
한부모|single parents,single mom|ひとり親,シングルマザー
자취생*|small apartment,living alone|一人暮らし
군인*|military,soldiers|軍人,自衛隊
농부|farmers|農家
농민|farmers|農家
어부|fishermen|漁師
운전자|drivers|ドライバー
택시기사|taxi drivers|タクシー運転手
배달기사|delivery drivers|配達員
라이더|riders,delivery riders|ライダー,配達員
선생님|teachers|先生,教師
교사*|teachers|教師,先生
간호사*|nurses|看護師,ナース
개발자*|developers|開発者,エンジニア
디자이너*|designers|デザイナー
유튜버*|YouTubers,YouTube creators|YouTuber
크리에이터*|creators,content creators|クリエイター
인플루언서|influencers|インフルエンサー
작가|writers,authors|作家,ライター
스타트업*|startups|スタートアップ
중소기업*|small businesses,small business,SMB|中小企業
사장님|small business owners|経営者,店主
주부|homemakers,stay-at-home|主婦
환자|patients|患者
당뇨*|diabetes,diabetics,diabetic|糖尿病
당뇨환자|diabetics,diabetic|糖尿病
고혈압*|high blood pressure,hypertension|高血圧
암환자|cancer patients|がん患者
시각장애인|blind,visually impaired|視覚障害,視覚障がい
청각장애인|deaf,hard of hearing|聴覚障害,聴覚障がい
휠체어|wheelchair,wheelchairs|車椅子,車いす
자폐|autism,autistic|自閉症
ADHD*|ADHD|ADHD
채식주의자|vegetarian,vegans|ベジタリアン
운동선수*|athletes|アスリート
골퍼|golfers|ゴルファー
러너|runners|ランナー
수험생*|students studying for exams,exam prep|受験生
취준생|job seekers|就活生
유학생|international students|留学生
관광객|tourists|観光客
여행자*|travelers|旅行者
쌍둥이*|twins|双子
다자녀|big families,multiple kids|多子
반려인|pet owners|飼い主
애견인|dog owners|愛犬家
애묘인|cat owners|愛猫家
평발*|flat feet|扁平足
빅사이즈*|plus size,plus-size|大きいサイズ,プラスサイズ
좌식|floor seating,sitting|座椅子,座る
봄|spring season,springtime|春
가을|autumn,fall season|秋
장마|rainy season,rainy days|梅雨
비|rain,rainy|雨
비오는날|rainy days,rain|雨の日
눈|snow|雪
새벽|early morning,overnight|早朝
야간*|night,overnight|夜間
심야*|late-night|深夜
아침*|breakfast,morning|朝食,朝
점심|lunch|ランチ,昼食
저녁|dinner|夕食,ディナー
휴가|vacation|休暇,バカンス
방학|school break,summer camp|夏休み
명절|holidays|お正月,お盆
설날|Lunar New Year|旧正月,お正月
추석|Chuseok|お盆
크리스마스*|Christmas|クリスマス
생일*|birthday|誕生日
발렌타인데이*|Valentine's|バレンタイン
할로윈*|Halloween|ハロウィン
입학|back to school|入学
졸업|graduation|卒業
출산*|baby shower,newborn gift|出産祝い,出産
집들이*|housewarming|引っ越し祝い,新居祝い
출퇴근*|commuting,commute|通勤
통학|going to school,commuting|通学
비상*|emergency,emergencies|非常用,緊急
재난|disaster,emergency|災害
정전|power outage,blackout|停電
지진|earthquake|地震
화재|fire safety,fire|火災
욕실|bathroom|浴室,お風呂
주방|kitchen|キッチン
부엌|kitchen|キッチン
거실|living room|リビング
침실|bedroom|寝室
베란다|balcony|ベランダ
현관|entryway,front door|玄関
화장실|bathroom,toilet|トイレ
마당|backyard,yard|庭
옥상|rooftop|屋上
학교|school|学校
교실|classroom|教室
해변*|beach|ビーチ,海
바다|sea,ocean|海
비행기*|airplane,flights,in-flight|飛行機,機内
기내*|carry-on,in-flight|機内
차박*|car camping|車中泊
자동차용|car,in-car|車用
사무용*|office|オフィス用,事務用
가정용*|home use,at-home|家庭用
학교용|school|学校用
병원용|medical-grade,hospital|医療用
의료용*|medical,medical-grade|医療用
산업용|industrial|業務用,産業用
전문가용|professional,pro|プロ用,業務用
옥수수전분|cornstarch|コーンスターチ
사탕수수*|sugarcane|さとうきび,サトウキビ
커피찌꺼기*|coffee grounds|コーヒーかす
폐플라스틱|recycled plastic,plastic waste|再生プラスチック,廃プラスチック
페트병|plastic bottles,PET bottles|ペットボトル
재생지|recycled paper|再生紙
폐지|waste paper,recycled paper|古紙
폐의류|textile waste,old clothes|古着
쌀겨|rice bran|米ぬか
볏짚|rice straw|稲わら
왕겨|rice husk|もみ殻
음식물쓰레기*|food waste|生ごみ,フードロス
비건가죽*|vegan leather|ヴィーガンレザー
인조가죽|faux leather,vegan leather|フェイクレザー,合皮
세라믹*|ceramic|セラミック
주물*|cast iron,cast-iron|鋳鉄,鋳物
무쇠*|cast iron,cast-iron|鋳鉄,鉄
구리|copper|銅
실버|silver|シルバー
골드|gold|ゴールド
금|gold|金,ゴールド
은|silver|銀,シルバー
다이아몬드|diamond|ダイヤモンド
랩다이아*|lab-grown diamond,lab-grown|ラボグロウンダイヤモンド,人工ダイヤモンド
진주|pearl|パール,真珠
크리스탈|crystal|クリスタル
레진|resin|レジン
모달*|modal|モダール
텐셀*|Tencel,lyocell|テンセル
메모리폼*|memory foam|低反発,メモリーフォーム
라텍스*|latex|ラテックス
극세사*|microfiber|マイクロファイバー
스펀지|sponge,foam|スポンジ
벨벳*|velvet|ベルベット
코듀로이*|corduroy|コーデュロイ
데님*|denim|デニム
고어텍스*|Gore-Tex|ゴアテックス
플리스*|fleece|フリース
고양이털|cat hair,cat fur|猫の毛
강아지털|dog hair,dog fur|犬の毛
애견털|dog hair,pet hair|犬の毛,ペットの毛
머리카락|hair|髪の毛
탄소섬유*|carbon fiber|カーボン,炭素繊維
카본*|carbon,carbon fiber|カーボン
그래핀|graphene|グラフェン
황토|red clay,clay|黄土
숯|charcoal|炭
편백*|hinoki,cypress|ヒノキ,桧
편백나무|hinoki,cypress|ヒノキ,桧
한지|hanji,Korean paper|韓紙
소가죽|cowhide,genuine leather|牛革
폴리에스터|polyester|ポリエステル
천연고무|natural rubber|天然ゴム
해조류|seaweed,algae|海藻
미역|seaweed,wakame|わかめ
맥주박|spent grain,brewer's grain|ビール粕
두유박|okara|おから
비지|okara|おから
귤껍질|citrus peel,orange peel|みかんの皮
과일껍질|fruit peel|果物の皮
달걀껍데기|eggshell|卵の殻
조개껍데기|seashell,oyster shell|貝殻
발열*|heated,heating|発熱,電熱
난방|heated,heating|暖房,ヒーター
냉각*|cooling|冷却
방한*|cold-weather,for winter|防寒
방풍*|windproof|防風
생활방수|water-resistant|生活防水
발수*|water-repellent|撥水
방진|dustproof|防塵
내열*|heat-resistant|耐熱
방염|fire-resistant,fireproof|難燃,防炎
방탄|bulletproof|防弾
충격방지|shockproof|耐衝撃
충격흡수*|shock-absorbing,cushioned|衝撃吸収
미끄럼방지*|non-slip,anti-slip,slip-resistant|滑り止め
김서림방지*|anti-fog|曇り止め,くもり止め
도난방지*|anti-theft|盗難防止
분실방지*|lost-item,trackers,tracker|紛失防止,なくしもの
소음차단|noise-blocking,noise reduction|遮音,防音
저소음*|quiet,low-noise|静音,低騒音
무소음*|silent,noiseless|無音,静音
자외선차단*|UV protection,UPF|UVカット,紫外線
블루라이트차단*|blue light|ブルーライト
전자파차단|EMF|電磁波
정전기방지|anti-static|静電気防止
탈취*|deodorizing,odor-eliminating,odor control|消臭
살균*|sanitizing,sterilizing,UV sanitizer|除菌,殺菌
소독|disinfecting,sanitizing|消毒
위생|hygienic|衛生的,衛生
분리형*|detachable|分離型,取り外し
조립식*|flat-pack,easy to assemble|組み立て式
모듈형*|modular|モジュール式
높이조절*|height-adjustable,adjustable-height|高さ調節,高さ調整,昇降
조절가능|adjustable|調節可能
확장형*|expandable,extendable|拡張,伸縮
신축성|stretchy,stretch|ストレッチ,伸縮性
양면*|reversible,double-sided|両面,リバーシブル
야광*|glow-in-the-dark|蓄光,光る
LED*|LED|LED
적외선|infrared|赤外線
초음파*|ultrasonic|超音波
진공*|vacuum-insulated,vacuum-sealed|真空
스팀*|steam|スチーム
필터|filter|フィルター
센서*|sensor,motion-sensing,touchless|センサー
터치|touch,touchscreen|タッチ
원터치*|one-touch,pop-up|ワンタッチ
흡착식|suction|吸盤
부착형|stick-on,adhesive|貼る,貼り付け
무타공*|no-drill,drill-free|穴あけ不要,突っ張り
빌트인*|built-in|ビルトイン
이동식*|movable,rolling,on wheels|移動式,キャスター付き
초소형*|ultra-compact,tiny|超小型
슬림*|slim|スリム,薄型
와이드*|wide|ワイド,幅広
오버사이즈*|oversized|オーバーサイズ
고화질*|4K,high-resolution|高画質,4K
고음질*|hi-fi,high-fidelity,hi-res|高音質,ハイレゾ
고성능*|high-performance|高性能,ハイスペック
절전*|energy-efficient,energy-saving|省エネ,節電
에너지절약*|energy-efficient,energy-saving|省エネ,節電
절수*|water-saving,low-flow|節水
단열*|insulation,insulating|断熱
탄소중립|carbon-neutral|カーボンニュートラル
공정무역*|fair trade,fair-trade|フェアトレード
동물복지*|cage-free,free-range,humane|平飼い,アニマルウェルフェア
크루얼티프리*|cruelty-free|クルエルティフリー
로컬*|locally sourced,local|地元,地産地消
국산|Korean-made,domestic|国産
수입|imported|輸入
무농약*|pesticide-free|無農薬
무항생제*|antibiotic-free|抗生物質不使用
무첨가*|additive-free,no additives|無添加
무색소|dye-free,no artificial colors|無着色
할랄*|halal|ハラール,ハラル
키토*|keto|ケト
저탄고지*|keto,low-carb|低糖質,ケト
저탄수화물*|low-carb|低糖質,糖質オフ,糖質制限
저탄수|low-carb|低糖質,糖質オフ
저지방*|low-fat|低脂肪
무지방*|fat-free,nonfat|無脂肪
고칼슘|high-calcium,calcium|カルシウム
식이섬유*|high-fiber,fiber|食物繊維
슈퍼푸드*|superfood|スーパーフード
오메가3*|omega-3,fish oil|オメガ3
마그네슘*|magnesium|マグネシウム
철분*|iron supplement|鉄分
칼슘*|calcium|カルシウム
루테인*|lutein|ルテイン
멜라토닌*|melatonin|メラトニン
CBD*|CBD|CBD
크레아틴*|creatine|クレアチン
전해질*|electrolyte|電解質
매운맛*|spicy|辛口,激辛
순한맛|mild|甘口,マイルド
단짠|sweet and salty|甘じょっぱい
민트초코|mint chocolate|チョコミント
유자*|yuzu|ゆず,柚子
얼그레이|Earl Grey|アールグレイ
한입*|bite-sized,bite-size|ひと口,一口サイズ
스틱형|stick pack|スティック
분말|powder,powdered|粉末,パウダー
가루|powder,powdered|粉末,パウダー
액상|liquid|液体
고체*|solid,shampoo bar,bar soap|固形
젤타입|gel|ジェル
젤형|gel|ジェル
패치*|patch,patches|パッチ
스프레이*|spray|スプレー
시트|sheets|シート
롤온|roll-on|ロールオン
캐릭터*|character|キャラクター
동물모양|animal-shaped|動物型
하트모양|heart-shaped|ハート型
커스텀*|custom,customizable|カスタム,カスタマイズ
각인*|engraved,personalized|刻印,名入れ
이니셜|initial,monogrammed|イニシャル
이름|name,personalized|名入れ,名前
한국|Korean|韓国
한국식|Korean-style,Korean|韓国風,韓国式
일본|Japanese|日本
일본식|Japanese-style,Japanese|和風,日本式
중국|Chinese|中国
미국|American|アメリカ
태국|Thai|タイ
베트남|Vietnamese|ベトナム
인도|Indian|インド
멕시코|Mexican|メキシコ
이탈리아|Italian|イタリア
프랑스|French|フランス
북유럽*|Scandinavian,Nordic|北欧
레트로*|retro|レトロ
앤틱*|antique|アンティーク
미니멀*|minimalist|ミニマル,ミニマリスト
럭셔리*|luxury|高級,ラグジュアリー
저가|budget,cheap|低価格,格安
초저가|cheapest,ultra-cheap|激安,格安
반값|half-price|半額
무료체험|free trial|無料体験,無料トライアル
당일배송*|same-day delivery|当日配送,即日配送
새벽배송|early morning delivery,overnight delivery|早朝配送
무료배송|free shipping|送料無料
픽업*|pickup|受け取り,ピックアップ
예약제|by appointment,appointment-only|予約制
1대1*|one-on-one,1-on-1|マンツーマン
일대일|one-on-one,1-on-1|マンツーマン
그룹*|group|グループ
소그룹*|small group,small-group|少人数
셀프*|self-service,do-it-yourself,DIY|セルフ
원데이*|one-day,drop-in|1日体験,ワンデー
체험*|hands-on,trial|体験
교육용*|educational|教育用,知育
익명*|anonymous|匿名
실시간*|real-time|リアルタイム
위치기반|location-based|位置情報
블록체인|blockchain|ブロックチェーン
메타버스*|metaverse|メタバース
VR*|VR,virtual reality|VR
가상현실|VR,virtual reality|VR,仮想現実
AR*|AR,augmented reality|AR,拡張現実
증강현실|AR,augmented reality|AR,拡張現実
3D프린팅*|3D-printed,3D printing|3Dプリント,3Dプリンター
3D프린터|3D printer|3Dプリンター
인공지능*|AI,artificial intelligence|AI,人工知能
AI|AI,artificial intelligence|AI,人工知能
사물인터넷|IoT|IoT
QR코드|QR code|QRコード
음성인식*|voice-controlled,voice recognition,voice-activated|音声認識
핸즈프리*|hands-free|ハンズフリー
한손|one-handed,one hand|片手
앱연동*|app-controlled,app-connected|アプリ連携,アプリ連動
스마트폰연동|app-controlled,smart|アプリ連携,スマホ連携
와이파이|Wi-Fi|Wi-Fi
건전지|battery-operated,battery-powered|電池式
관절*|joint pain,joint health,arthritis|関節
허리*|lower back,back pain,lumbar|腰痛,腰
허리통증|lower back pain,back pain|腰痛
무릎*|knee,knees|膝,ひざ
어깨*|shoulder,shoulders|肩こり,肩
손목*|wrist|手首
발목*|ankle|足首
거북목|neck pain,forward head,tech neck|ストレートネック,首こり
목디스크|neck pain|首の痛み
족저근막염*|plantar fasciitis|足底筋膜炎
눈건강*|eye health,dry eyes|目の健康,ドライアイ
안구건조증|dry eyes|ドライアイ
장건강*|gut health,digestive|腸活,腸内環境
간건강*|liver|肝臓
면역력*|immune,immunity|免疫
피로회복*|energy,fatigue,recovery|疲労回復
피로|fatigue,tired|疲労
혈압|blood pressure|血圧
혈당*|blood sugar,glucose|血糖
콜레스테롤*|cholesterol|コレステロール
변비*|constipation|便秘
불면증*|insomnia,sleep|不眠,睡眠
숙면*|sleep,deep sleep|快眠,熟睡
스트레스*|stress,stress relief|ストレス
코골이*|snoring|いびき
입냄새*|bad breath|口臭
발냄새*|foot odor,smelly feet|足の臭い,足のニオイ
냄새|odor,smell|臭い,ニオイ
땀*|sweat,sweat-wicking,sweating|汗
비염*|allergies,allergy|鼻炎,花粉症
미세먼지*|dust,air pollution,smoke|PM2.5,ほこり
꽃가루|pollen|花粉
먼지|dust|ほこり,ホコリ
미백*|whitening,brightening|美白,ホワイトニング
각질*|exfoliating,dead skin,callus|角質
모공*|pores,pore|毛穴
기미*|dark spots,melasma,hyperpigmentation|シミ
잡티*|dark spots,blemishes|シミ,そばかす
다크서클*|dark circles|クマ
흉터*|scars,scar|傷跡,ニキビ跡
홍조*|redness,rosacea|赤み,赤ら顔
지성*|oily skin,oily|脂性肌,オイリー肌
건성*|dry skin|乾燥肌
복합성|combination skin|混合肌
곱슬머리*|curly hair,frizzy|くせ毛
새치*|gray hair|白髪
손상모*|damaged hair|ダメージヘア,ダメージ
두피*|scalp|頭皮
체취*|body odor|体臭,ワキガ
노령묘*|senior cats,senior cat|シニア猫
장모종|long-haired|長毛
하이브리드*|hybrid|ハイブリッド
수소|hydrogen|水素
자율주행*|self-driving,autonomous,robotic|自動運転,自律走行
모기*|mosquito,mosquitoes|蚊
바퀴벌레*|cockroach,roach,roaches|ゴキブリ
쥐|rodent,mice,rats|ネズミ
곰팡이*|mold,mildew|カビ
층간소음*|noisy neighbors,upstairs noise,soundproofing|騒音,防音
습기*|humidity,moisture|湿気
쓰레기|trash,garbage,waste|ゴミ,ごみ
분리수거|recycling|分別,リサイクル
색맹|color blind,colorblind|色覚
노안|reading glasses,presbyopia|老眼
근시|myopia,nearsighted|近視
난청|hearing loss,hard of hearing|難聴
이명|tinnitus|耳鳴り
치매예방|memory,brain health,dementia|認知症予防,脳トレ
두뇌|brain|脳トレ,脳
기억력|memory|記憶力
집중력*|focus,concentration|集中力
성장|growing kids,growth|成長
키성장|growing kids,height|身長,成長
체형교정*|posture|姿勢矯正,姿勢
자세교정*|posture|姿勢矯正,姿勢
재활*|rehabilitation,recovery|リハビリ
출장용|business travel,business trip|出張
서빙|serving,server|配膳
안내|guide,reception|案内
반려식물*|houseplants,plant care|観葉植物
돌싱|divorced|バツイチ,再婚
1인실|private room|個室
개인실|private room|個室
한강|Han River|漢江
농촌*|rural,farm|農村,田舎
시골|rural,countryside|田舎
제주|Jeju|済州
전통*|traditional|伝統
퓨전|fusion|創作,フュージョン
가격비교|price comparison,compare prices|価格比較
후기|reviews|口コミ,レビュー
리뷰*|reviews|口コミ,レビュー
추적|tracking,tracker|追跡
알림*|reminder,alerts,notifications|通知,リマインド
기부*|donation,donate,charity|寄付
나눔|giveaway,give away,free stuff|譲る,無料
양도|transfer,resale|譲渡
임대|rental,leasing|賃貸
합승|ride-sharing,carpool|相乗り
동행|companion,companions|同行
매칭앱|matching|マッチング
입양*|adoption,adopt|里親,譲渡
유기견*|rescue dogs,shelter dogs,adoption|保護犬
유기묘|rescue cats,shelter cats|保護猫
보호소|shelter,rescue|保護施設,シェルター
후유장해|permanent disability,disability|後遺障害
유당불내증|lactose intolerance,lactose-free,lactose intolerant|乳糖不耐症
환전|currency exchange|両替
송금|money transfer,send money|送金
환불|refund|返金
보증|warranty,guarantee|保証
보험료|premiums,insurance rates|保険料
무이자|interest-free,0%|無利子,金利ゼロ
소액*|small amounts,micro,small-dollar|少額,小額
월정액*|monthly subscription,flat-rate|月額,定額,サブスク
무제한*|unlimited|無制限,使い放題
평생|lifetime|一生,永久
단기*|short-term|短期
장기|long-term|長期
하루|daily,one-day|1日
일회성|one-time|一回限り
분기|quarterly|四半期
주간|weekly|週間
매일|daily,everyday|毎日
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
