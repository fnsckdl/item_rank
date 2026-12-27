// Food and drink.
// "# market", then 한국어=English,…=日本語,…
const words = `
# products-food-snacks
과자=snack,chips,cookies=お菓子,スナック; 스낵=snack=スナック; 간식=snacks,snack=おやつ; 감자칩=potato chips=ポテトチップス; 칩=chips=チップス; 나쵸=nachos,tortilla chips=ナチョス
팝콘=popcorn=ポップコーン; 뻥튀기=puffed rice,rice cake snack=ポン菓子; 쌀과자=rice cracker=せんべい,ライスクラッカー; 크래커=cracker=クラッカー; 비스킷=biscuit=ビスケット; 견과류=nuts=ナッツ
땅콩=peanut=ピーナッツ; 아몬드=almond=アーモンド; 견과바=nut bar=ナッツバー; 에너지바=energy bar=エナジーバー; 육포=jerky,beef jerky=ジャーキー; 김부각=seaweed chips,seaweed snack=海苔チップス
누룽지=scorched rice=おこげ; 한과=Korean traditional sweets=韓国伝統菓子; 약과=yakgwa=薬菓; 강정=sweet rice puffs=おこし; 마른안주=dried snacks=おつまみ; 안주=bar snack,snack=おつまみ
단백질과자=protein chips,protein snack=プロテインスナック; 다이어트간식=low-calorie snack=低カロリーおやつ; 건강간식=healthy snack=ヘルシースナック; 번데기=silkworm pupae=昆虫食
식용곤충=edible insects,insect protein=昆虫食; 곤충과자=insect snack,cricket chips=昆虫食; 프레첼=pretzel=プレッツェル; 웨하스=wafer=ウエハース; 전병=rice cracker=せんべい
센베이=rice cracker=せんべい; 과일칩=fruit chips=フルーツチップス; 야채칩=vegetable chips,veggie chips=野菜チップス; 고구마칩=sweet potato chips=さつまいもチップス
고구마말랭이=dried sweet potato=干し芋; 감말랭이=dried persimmon=干し柿; 김스낵=seaweed snack=海苔スナック; 두부과자=tofu chips,tofu snack=豆腐スナック; 황태채=dried pollock=干しダラ
오징어채=dried squid=さきいか; 쥐포=dried filefish,dried fish=カワハギロール; 비건과자=vegan snack=ヴィーガンスナック; 글루텐프리과자=gluten-free snack=グルテンフリースナック
강냉이=popped corn,popcorn=ポップコーン; 호두=walnut=くるみ; 캐슈넛=cashew=カシューナッツ; 피스타치오=pistachio=ピスタチオ; 와플콘=waffle cones=ワッフルコーン; 콘칩=corn chips=コーンチップス
나초=nachos,tortilla chips=ナチョス; 토르티야=tortillas=トルティーヤ; 러스크=rusks=ラスク; 비스코티=biscotti=ビスコッティ; 모나카=monaka=最中; 월병=mooncakes=月餅
유과=yugwa,traditional sweets=油菓; 약식=sweet rice=薬飯; 약밥=sweet rice=薬飯; 인절미=injeolmi,rice cake=きな粉餅; 백설기=steamed rice cake=ペクソルギ; 경단=sweet rice balls=お団子
만주=manju=まんじゅう; 타이야키=taiyaki=たい焼き; 머랭쿠키=meringue cookies=メレンゲクッキー; 머랭=meringue=メレンゲ; 웨이퍼=wafers=ウエハース; 견과류바=nut bars=ナッツバー
# products-food-chocolate
초콜릿=chocolate=チョコレート; 초콜렛=chocolate=チョコレート; 사탕=candy,hard candy=飴,キャンディ; 캔디=candy=キャンディ; 젤리=gummy,gummies,jelly=グミ,ゼリー; 구미=gummy,gummies=グミ
껌=gum,chewing gum=ガム; 엿=Korean taffy=飴; 캐러멜=caramel=キャラメル; 카라멜=caramel=キャラメル; 마시멜로=marshmallow=マシュマロ; 솜사탕=cotton candy=綿菓子,わたあめ
양갱=red bean jelly,yokan=ようかん; 선물=gift,gifts,present=ギフト,プレゼント,贈り物; 풍선껌=bubble gum=風船ガム; 롤리팝=lollipops=ロリポップ; 프랄린=pralines=プラリネ; 마지팬=marzipan=マジパン
젤리빈=jelly beans=ジェリービーンズ; 쌀엿=rice taffy=米飴; 캔디바=candy bars=キャンディーバー
# products-food-instant
라면=ramen,instant noodles=インスタントラーメン,袋麺; 컵라면=cup noodles,instant noodles=カップ麺; 간편식=ready meal,frozen meal=レトルト食品,冷凍食品
즉석식품=instant food,ready meal=インスタント食品; 레토르트=ready-to-eat meal=レトルト; 냉동식품=frozen food=冷凍食品; 냉동밥=frozen rice meal=冷凍ご飯; 만두=dumpling=餃子
떡볶이=tteokbokki=トッポギ; 국수=noodles=麺; 당면=glass noodles=春雨; 쌀국수=rice noodles,pho=フォー,ライスヌードル; 파스타면=pasta=パスタ; 즉석밥=instant rice,microwave rice=パックご飯
햇반=instant rice,microwave rice=パックご飯; 컵밥=rice bowl,instant rice bowl=カップごはん; 통조림=canned food=缶詰; 참치캔=canned tuna=ツナ缶; 스팸=canned ham,Spam=スパム
죽=porridge,congee=お粥; 볶음밥=fried rice=チャーハン; 주먹밥=rice ball,onigiri=おにぎり; 삼각김밥=onigiri,rice ball=おにぎり; 김밥=gimbap,kimbap=キンパ
핫도그=hot dog,corn dog=ホットドッグ,アメリカンドッグ; 스프=soup=スープ; 수프=soup=スープ; 닭가슴살=chicken breast=鶏むね肉,サラダチキン; 곤약=konjac,shirataki=こんにゃく
곤약면=konjac noodles,shirataki noodles=こんにゃく麺; 전투식량=MRE,emergency food=ミリメシ,非常食; 군만두=fried dumpling=焼き餃子; 돈까스=pork cutlet,tonkatsu=とんかつ
돈가스=pork cutlet,tonkatsu=とんかつ; 치킨너겟=chicken nuggets=チキンナゲット; 식사대용식=meal replacement=食事代替; 밥=rice,cooked rice,instant rice=ご飯,ごはん,パックご飯
육개장=yukgaejang,spicy beef soup=ユッケジャン; 감자탕=pork bone soup=カムジャタン; 순대국=sundae soup=スンデクッ; 추어탕=loach soup=ドジョウ汁; 꼬리곰탕=oxtail soup=コムタン
해물탕=seafood stew=海鮮鍋; 꽃게탕=crab stew=カニ鍋; 오리탕=duck soup=鴨鍋; 내장탕=tripe soup=モツスープ; 북어국=dried pollock soup=干しダラスープ; 호박죽=pumpkin porridge=かぼちゃ粥
팥죽=red bean porridge=小豆粥; 단팥죽=sweet red bean soup=おしるこ; 깨죽=sesame porridge=ごま粥; 잣죽=pine nut porridge=松の実粥; 보리밥=barley rice=麦飯
물만두=boiled dumplings=水餃子; 찐만두=steamed dumplings=蒸し餃子; 덤플링=dumplings=餃子; 부리토=burritos=ブリトー; 케사디야=quesadillas=ケサディーヤ; 타코야끼=takoyaki=たこ焼き
수제비=hand-pulled dough soup=すいとん; 쫄면=spicy chewy noodles=チョルミョン; 비빔국수=spicy mixed noodles=ビビン麺; 칡냉면=cold noodles=冷麺; 밀면=wheat noodles=小麦冷麺
잡채=japchae=チャプチェ; 라볶이=rabokki=ラッポッキ; 김말이=seaweed noodle rolls=海苔巻き天ぷら; 김치전=kimchi pancake=キムチチヂミ; 녹두전=mung bean pancake=緑豆チヂミ; 춘권=spring rolls=春巻き
냉동면=frozen noodles=冷凍麺; 건면=dried noodles=乾麺; 팟타이=pad thai=パッタイ; 파에야=paella=パエリア; 쿠스쿠스=couscous=クスクス; 라자냐=lasagna=ラザニア; 라비올리=ravioli=ラビオリ
마카로니=macaroni=マカロニ; 오니기리=onigiri,rice balls=おにぎり; 해쉬브라운=hash browns=ハッシュドポテト; 양파링=onion rings=オニオンリング; 프렌치프라이=french fries=フライドポテト
콘도그=corn dogs=アメリカンドッグ; 핫바=fish cake bar=ハッパー; 미트볼=meatballs=ミートボール; 크로켓=croquettes=コロッケ; 오믈렛=omelets=オムレツ; 비프스튜=beef stew=ビーフシチュー; 차우더=chowder=チャウダー
코울슬로=coleslaw=コールスロー; 팔라펠=falafel=ファラフェル; 사모사=samosas=サモサ; 간편죽=instant porridge=インスタントおかゆ; 즉석죽=instant porridge=インスタントおかゆ
영양죽=nutritious porridge=栄養がゆ
# products-food-dairy
우유=milk=牛乳; 요거트=yogurt=ヨーグルト; 요구르트=yogurt drink,yogurt=ヨーグルト; 그릭요거트=Greek yogurt=ギリシャヨーグルト; 치즈=cheese=チーズ; 버터=butter=バター; 두유=soy milk=豆乳
대체유=plant-based milk,oat milk=植物性ミルク; 귀리우유=oat milk=オーツミルク; 오트밀크=oat milk=オーツミルク; 아몬드우유=almond milk=アーモンドミルク; 생크림=whipping cream,heavy cream=生クリーム
연유=condensed milk=練乳; 유제품=dairy=乳製品; 산양유=goat milk=ヤギミルク; 케피어=kefir=ケフィア; 귀리유=oat milk=オーツミルク; 케피르=kefir=ケフィア; 마가린=margarine=マーガリン
휘핑크림=whipped cream=ホイップクリーム; 휩크림=whipped cream=ホイップクリーム; 분유대용품=milk substitutes=代用乳; 카이막=kaymak,clotted cream=カイマク
# products-food-softdrinks
콜라=cola=コーラ; 사이다=lemon-lime soda,soda=サイダー; 탄산음료=soda,soft drink=炭酸飲料; 탄산수=sparkling water=炭酸水; 음료수=soft drink,beverage=清涼飲料,ドリンク
음료=drink,beverage=飲料,ドリンク; 주스=juice=ジュース; 쥬스=juice=ジュース; 과일주스=fruit juice=フルーツジュース; 착즙주스=cold-pressed juice=コールドプレスジュース; 식혜=sikhye=シッケ
수정과=cinnamon punch=スジョンガ; 에이드=ade,lemonade=エード; 레모네이드=lemonade=レモネード; 스무디=smoothie=スムージー; 해독주스=detox juice,cleanse=デトックスジュース
코코넛워터=coconut water=ココナッツウォーター; 곤약젤리=konjac jelly=こんにゃくゼリー; 건강음료=health drink,functional beverage=健康飲料; 건강즙=vegetable juice,juice=青汁,野菜ジュース
양배추즙=cabbage juice=キャベツジュース,青汁; 제로음료=zero sugar soda=ゼロカロリー飲料; 탄산=sparkling,carbonated,soda=炭酸; 청량음료=soft drinks=清涼飲料; 소다수=soda water=ソーダ水
토닉워터=tonic water=トニックウォーター; 진저비어=ginger beer=ジンジャービア; 레몬수=lemon water=レモン水; 감주=sweet rice drink=甘酒
# products-food-energy-drinks
에너지드링크=energy drink=エナジードリンク; 에너지음료=energy drink=エナジードリンク; 이온음료=sports drink,electrolyte drink=スポーツドリンク; 스포츠음료=sports drink=スポーツドリンク
전해질음료=electrolyte drink=電解質飲料,経口補水液; 피로회복제=energy shot,energy drink=栄養ドリンク; 에너지젤=energy gel=エナジージェル; 전해질=electrolyte,electrolytes=電解質
전해질파우더=electrolyte powder=電解質パウダー; 드링크=drink=ドリンク; 피로회복드링크=energy shot,energy drink=栄養ドリンク; 아이소토닉음료=isotonic drinks=アイソトニック飲料; 카페인=caffeine=カフェイン
# products-food-tea
차=tea=お茶; 녹차=green tea=緑茶; 홍차=black tea=紅茶; 말차=matcha=抹茶; 티백=tea bag=ティーバッグ; 허브티=herbal tea=ハーブティー; 허브차=herbal tea=ハーブティー; 보리차=barley tea=麦茶
옥수수차=corn tea=コーン茶; 유자차=yuzu tea,citron tea=ゆず茶; 콤부차=kombucha=コンブチャ; 둥굴레차=Solomon's seal tea=アマドコロ茶; 보이차=pu-erh=プーアル茶; 우롱차=oolong=烏龍茶,ウーロン茶
루이보스티=rooibos=ルイボスティー; 캐모마일=chamomile=カモミール; 대추차=jujube tea=なつめ茶; 생강차=ginger tea=生姜茶,しょうが茶; 쌍화차=ssanghwa tea,herbal tea=双和茶,漢方茶
한방차=medicinal tea,herbal tea=漢方茶,薬膳茶; 꽃차=flower tea=花茶; 레몬차=lemon tea=レモンティー; 인삼차=ginseng tea=高麗人参茶; 결명자차=cassia seed tea=ケツメイシ茶
메밀차=buckwheat tea=そば茶; 현미녹차=genmaicha,brown rice tea=玄米茶; 수제청=fruit syrup=フルーツシロップ; 매실청=plum syrup=梅シロップ; 과일청=fruit syrup=フルーツシロップ
밀크티=milk tea=ミルクティー; 티=tea=ティー,お茶; 국화차=chrysanthemum tea=菊花茶; 카모마일=chamomile=カモミール; 카모마일차=chamomile tea=カモミールティー; 자스민차=jasmine tea=ジャスミン茶
얼그레이=Earl Grey=アールグレイ; 루이보스=rooibos=ルイボス; 백차=white tea=白茶; 마테차=yerba mate=マテ茶; 매실차=plum tea=梅茶; 오미자차=omija tea=五味子茶; 율무차=job's tears tea=ハトムギ茶
쑥차=mugwort tea=よもぎ茶; 뽕잎차=mulberry leaf tea=桑の葉茶; 감잎차=persimmon leaf tea=柿の葉茶; 연잎차=lotus leaf tea=蓮の葉茶; 돼지감자차=jerusalem artichoke tea=菊芋茶
꿀차=honey tea=はちみつ茶; 전통차=traditional tea=伝統茶; 과일차=fruit tea=フルーツティー; 엽차=leaf tea=番茶; 헛개나무차=hovenia tea=ケンポナシ茶; 티블렌드=tea blend=ブレンドティー
아이스티=iced tea=アイスティー
# products-food-coffee
커피=coffee=コーヒー; 원두=coffee beans=コーヒー豆; 원두커피=coffee beans,ground coffee=コーヒー豆; 드립백=drip bag=ドリップバッグ; 드립커피=drip coffee=ドリップコーヒー
캡슐커피=coffee capsule,coffee pod=カプセルコーヒー; 믹스커피=instant coffee=インスタントコーヒー; 커피믹스=instant coffee=インスタントコーヒー; 인스턴트커피=instant coffee=インスタントコーヒー
콜드브루=cold brew=コールドブリュー,水出しコーヒー; 더치커피=cold brew,Dutch coffee=水出しコーヒー,ダッチコーヒー; 캔커피=canned coffee=缶コーヒー
대체커피=coffee alternative,coffee substitute=代替コーヒー,たんぽぽコーヒー; 디카페인커피=decaf coffee=デカフェコーヒー
# products-food-frozen
아이스크림=ice cream=アイスクリーム,アイス; 빙수=shaved ice=かき氷; 팥빙수=shaved ice=かき氷; 얼음=ice=氷; 아이스바=popsicle,ice pop=アイスキャンディー; 하드=popsicle,ice pop=アイスキャンディー
젤라또=gelato=ジェラート; 셔벗=sorbet,sherbet=シャーベット; 샤베트=sorbet,sherbet=シャーベット; 요거트아이스크림=frozen yogurt=フローズンヨーグルト; 강아지아이스크림=dog ice cream=犬用アイス; 선디=sundae=サンデー
각얼음=ice cubes=角氷
# products-food-condiments
소스=sauce=ソース; 간장=soy sauce=醤油,しょうゆ; 고추장=gochujang=コチュジャン; 된장=soybean paste,miso=味噌; 쌈장=ssamjang=サムジャン; 소금=salt=塩; 설탕=sugar=砂糖
대체당=sugar substitute,sweetener=甘味料; 대체감미료=sugar substitute,sweetener=甘味料; 스테비아=stevia=ステビア; 알룰로스=allulose=アルロース; 식용유=cooking oil,vegetable oil=食用油
기름=oil=食用油,オイル; 참기름=sesame oil=ごま油; 들기름=perilla oil=えごま油; 올리브유=olive oil=オリーブオイル; 올리브오일=olive oil=オリーブオイル; 아보카도오일=avocado oil=アボカドオイル
케첩=ketchup=ケチャップ; 마요네즈=mayonnaise,mayo=マヨネーズ; 머스타드=mustard=マスタード; 핫소스=hot sauce=ホットソース; 드레싱=dressing=ドレッシング; 잼=jam=ジャム; 딸기잼=strawberry jam=いちごジャム
땅콩버터=peanut butter=ピーナッツバター; 꿀=honey=はちみつ; 벌꿀=honey=はちみつ; 시럽=syrup=シロップ; 식초=vinegar=お酢,食酢; 향신료=spice,seasoning=スパイス,香辛料
고춧가루=chili powder,red pepper flakes=唐辛子粉; 후추=black pepper=胡椒; 카레가루=curry powder=カレー粉,カレールー; 조미료=seasoning=調味料; 양념=seasoning,marinade=たれ,調味料
양념장=marinade,sauce=たれ; 육수=broth,stock=出汁,だし; 코인육수=bouillon,broth=固形だし; 밀가루=flour=小麦粉; 쌀가루=rice flour=米粉; 튀김가루=frying mix,batter mix=天ぷら粉
부침가루=pancake mix=チヂミ粉; 빵가루=breadcrumbs=パン粉; 젓갈=salted seafood=塩辛; 액젓=fish sauce=魚醤; 굴소스=oyster sauce=オイスターソース; 와사비=wasabi=わさび
불닭소스=spicy sauce,hot sauce=激辛ソース; 파스타소스=pasta sauce=パスタソース; 바질페스토=pesto=バジルペースト; 올리브=olives,olive=オリーブ; 후무스=hummus=フムス; 살사소스=salsa=サルサソース
과카몰리=guacamole=ワカモレ; 이스트=yeast=イースト; 효모=yeast=酵母; 베이킹파우더=baking powder=ベーキングパウダー; 베이킹믹스=baking mix,cake mix=ケーキミックス; 미원=MSG=うま味調味料; 젤라틴=gelatin=ゼラチン
바닐라=vanilla=バニラ; 짜장소스=black bean sauce=ジャージャー麺ソース; 마라소스=mala sauce=麻辣ソース; 스테이크소스=steak sauce=ステーキソース; 바베큐소스=barbecue sauce,BBQ sauce=バーベキューソース
토마토소스=tomato sauce=トマトソース; 메이플시럽=maple syrup=メープルシロップ; 조청=rice syrup=水あめ; 물엿=corn syrup=水あめ; 트러플오일=truffle oil=トリュフオイル; 코코넛오일=coconut oil=ココナッツオイル
후춧가루=black pepper,pepper=こしょう,胡椒; 마멀레이드=marmalade=マーマレード; 콤포트=compote=コンポート; 디핑소스=dipping sauce=ディップソース; 마리네이드=marinade=マリネ液; 페스토=pesto=ペスト
초고추장=spicy vinegar sauce=酢コチュジャン; 춘장=black bean paste=チュンジャン; 청국장=cheonggukjang,fermented soybean paste=チョングッチャン
고추가루=red pepper powder,gochugaru=唐辛子粉; 깨소금=sesame salt=ごま塩; 겨자=mustard=からし; 계피=cinnamon=シナモン; 정향=cloves=クローブ; 흑후추=black pepper=黒こしょう
죽염=bamboo salt=竹塩; 맛소금=seasoned salt=味塩; 고추냉이=wasabi=わさび; 까나리액젓=fish sauce=魚醤; 아가베시럽=agave syrup=アガベシロップ; 각설탕=sugar cubes=角砂糖; 감미료=sweetener=甘味料
우스터소스=Worcestershire sauce=ウスターソース; 창란젓=salted pollock tripe=チャンジャ; 라드=lard=ラード; 쇼트닝=shortening=ショートニング; 카놀라유=canola oil=キャノーラ油
해바라기유=sunflower oil=ひまわり油; 포도씨유=grapeseed oil=グレープシードオイル; 전분=starch=でんぷん; 장류=Korean soybean pastes=醤類; 시즈닝=seasoning=シーズニング
고추장소스=gochujang sauce=コチュジャンソース
# products-food-breakfast
시리얼=cereal=シリアル; 그래놀라=granola=グラノーラ; 오트밀=oatmeal,oats=オートミール; 선식=grain powder,meal powder=穀物粉末; 미숫가루=roasted grain powder=ミスカル; 쉐이크=shake=シェイク
셰이크=shake=シェイク; 식사대용쉐이크=meal replacement shake=置き換えシェイク; 뮤즐리=muesli=ミューズリー; 그라놀라=granola=グラノーラ; 그라놀라바=granola bars=グラノーラバー; 콘플레이크=corn flakes=コーンフレーク
포리지=porridge,oatmeal=オートミール; 퀴노아바=quinoa bars=キヌアバー
# products-food-kimchi
김치=kimchi=キムチ; 배추김치=napa cabbage kimchi=白菜キムチ; 포기김치=napa cabbage kimchi=白菜キムチ; 깍두기=radish kimchi=カクテキ
총각김치=ponytail radish kimchi,radish kimchi=チョンガクキムチ,キムチ; 백김치=white kimchi=白キムチ; 파김치=green onion kimchi=ネギキムチ; 물김치=water kimchi=水キムチ
열무김치=young radish kimchi=ヨルムキムチ; 겉절이=fresh kimchi=浅漬けキムチ; 장아찌=pickles=漬物; 피클=pickles,pickle=ピクルス; 단무지=pickled radish=たくあん
# products-food-beer
맥주=beer=ビール; 수제맥주=craft beer=クラフトビール; 생맥주=draft beer=生ビール; 캔맥주=canned beer=缶ビール; 무알콜맥주=non-alcoholic beer=ノンアルコールビール; 흑맥주=stout,dark beer=黒ビール
술=alcohol,liquor,drinks,booze=お酒,酒,アルコール; 주류=alcohol,liquor=お酒,酒類; 라거=lager=ラガー; 에일=ale=エール; 스타우트=stout=スタウト
# products-food-wine
와인=wine=ワイン; 샴페인=champagne=シャンパン; 스파클링와인=sparkling wine=スパークリングワイン; 레드와인=red wine=赤ワイン; 화이트와인=white wine=白ワイン; 무알콜와인=non-alcoholic wine=ノンアルコールワイン
뱅쇼=mulled wine=ホットワイン,ヴァンショー; 포도주=wine=ワイン; 술=alcohol,liquor,drinks,booze=お酒,酒,アルコール; 주류=alcohol,liquor=お酒,酒類; 상그리아=sangria=サングリア; 베르무트=vermouth=ベルモット
애플사이다=hard cider=シードル
# products-food-spirits
위스키=whiskey,whisky=ウイスキー; 양주=whiskey,liquor=洋酒; 소주=soju=ソジュ,韓国焼酎; 보드카=vodka=ウォッカ; 럼주=rum=ラム酒; 데킬라=tequila=テキーラ; 하이볼=highball=ハイボール; 칵테일=cocktail=カクテル
브랜디=brandy=ブランデー; 고량주=baijiu=白酒; 사케=sake=日本酒; 증류주=spirits,liquor=蒸留酒; 리큐르=liqueur=リキュール; 진=gin=ジン; 럼=rum=ラム酒; 꼬냑=cognac=コニャック
논알콜칵테일=mocktail,non-alcoholic cocktail=モクテル; 무알콜칵테일=mocktail,non-alcoholic cocktail=モクテル; 술=alcohol,liquor,drinks,booze=お酒,酒,アルコール
주류=alcohol,liquor=お酒,酒類; 테킬라=tequila=テキーラ; 리큐어=liqueur=リキュール; 압생트=absinthe=アブサン; 하이볼캔=canned highball=缶ハイボール
# products-food-makgeolli
막걸리=makgeolli=マッコリ; 전통주=traditional liquor=伝統酒; 과실주=fruit wine=果実酒; 복분자주=black raspberry wine=覆盆子酒; 담금주=infused liquor=果実酒; 청주=rice wine=清酒
동동주=dongdongju,rice wine=トンドンジュ,マッコリ; 매실주=plum wine=梅酒; 술=alcohol,liquor,drinks,booze=お酒,酒,アルコール; 주류=alcohol,liquor=お酒,酒類; 탁주=takju,rice wine=濁酒
약주=yakju,rice wine=薬酒; 인삼주=ginseng liquor=人参酒; 누룩=nuruk=麹; 양조장=brewery=醸造所,酒蔵; 발효주=fermented liquor=醸造酒; 가양주=home-brewed rice wine=家醸酒
# products-food-water
생수=bottled water,mineral water,spring water=ミネラルウォーター,天然水; 물=water,mineral water=ミネラルウォーター,天然水; 수소수=hydrogen water=水素水; 알칼리수=alkaline water=アルカリイオン水
미네랄워터=mineral water=ミネラルウォーター; 식수=drinking water=飲料水; 심층수=deep sea water=海洋深層水; 해양심층수=deep sea water=海洋深層水; 광천수=mineral water=ミネラルウォーター
# products-food
식품=food=食品; 음식=food=食べ物,料理; 먹거리=food=食べ物; 식재료=ingredients,groceries=食材; 식료품=groceries=食料品; 농산물=produce,farm produce=農産物
못난이농산물=ugly produce,imperfect produce=規格外野菜; 쌀=rice=お米,白米; 현미=brown rice=玄米; 잡곡=mixed grains,multigrain=雑穀; 계란=egg=卵,たまご; 달걀=egg=卵,たまご
구운계란=roasted egg=燻製卵; 고기=meat=お肉,精肉; 육류=meat=お肉,精肉; 소고기=beef=牛肉; 쇠고기=beef=牛肉; 한우=Korean beef,hanwoo=韓牛; 돼지고기=pork=豚肉; 닭고기=chicken=鶏肉; 양고기=lamb=ラム肉,羊肉
오리고기=duck=鴨肉; 대체육=plant-based meat,meat alternative=代替肉,大豆ミート; 배양육=cultured meat,lab-grown meat=培養肉; 해산물=seafood=海鮮,シーフード; 수산물=seafood=海産物,水産物
생선=fish=お魚,鮮魚; 새우=shrimp=エビ; 오징어=squid=イカ; 문어=octopus=タコ; 꽃게=crab=カニ; 대게=snow crab=ズワイガニ; 굴=oyster=牡蠣; 전복=abalone=アワビ; 연어=salmon=サーモン,鮭
고등어=mackerel=サバ; 멸치=anchovy,anchovies=煮干し; 미역=seaweed=わかめ; 다시마=kelp=昆布; 김=seaweed,nori=海苔; 과일=fruit=果物,フルーツ; 냉동과일=frozen fruit=冷凍フルーツ; 채소=vegetable=野菜
야채=vegetable=野菜; 샐러드=salad=サラダ; 고구마=sweet potato,sweet potatoes=さつまいも; 감자=potato,potatoes=じゃがいも; 옥수수=corn=とうもろこし; 토마토=tomato,tomatoes=トマト
딸기=strawberry=いちご,イチゴ; 사과=apple=りんご; 배=pear=梨; 포도=grape=ぶどう; 샤인머스캣=Shine Muscat=シャインマスカット; 수박=watermelon=スイカ; 참외=Korean melon=チャメ; 멜론=melon=メロン
복숭아=peach,peaches=桃; 귤=tangerine,mandarin=みかん; 감귤=tangerine,mandarin=みかん; 한라봉=hallabong=デコポン; 오렌지=orange=オレンジ; 레몬=lemon=レモン; 유자=yuzu,citron=ゆず
바나나=banana=バナナ; 망고=mango=マンゴー; 블루베리=blueberry=ブルーベリー; 아보카도=avocado=アボカド; 체리=cherry=さくらんぼ,チェリー; 키위=kiwi=キウイ; 파인애플=pineapple=パイナップル; 감=persimmon=柿
곶감=dried persimmon=干し柿; 대추=jujube=なつめ; 밤=chestnut=栗; 군고구마=roasted sweet potato=焼き芋; 군밤=roasted chestnut=焼き栗; 양파=onion=玉ねぎ; 마늘=garlic=にんにく
파=green onion=ネギ; 배추=napa cabbage=白菜; 양배추=cabbage=キャベツ; 상추=lettuce=レタス; 시금치=spinach=ほうれん草; 당근=carrot=にんじん; 오이=cucumber=きゅうり; 호박=pumpkin,squash=かぼちゃ
고추=chili pepper=唐辛子; 파프리카=bell pepper=パプリカ; 브로콜리=broccoli=ブロッコリー; 버섯=mushroom=きのこ; 표고버섯=shiitake=しいたけ; 콩=beans,soybean=大豆,豆; 두부=tofu=豆腐
콩나물=soybean sprouts,bean sprouts=豆もやし,もやし; 나물=seasoned vegetables=ナムル; 새싹채소=sprouts,microgreens=スプラウト; 쌈채소=lettuce,leafy greens=葉物野菜
어묵=fish cake=練り物,おでん; 소시지=sausage=ソーセージ; 햄=ham=ハム; 베이컨=bacon=ベーコン; 떡=rice cake=お餅,餅; 건과일=dried fruit=ドライフルーツ; 말린과일=dried fruit=ドライフルーツ
건조과일=dried fruit=ドライフルーツ; 견과=nuts=ナッツ; 비건식품=vegan food=ヴィーガン食品; 유기농식품=organic food=オーガニック食品; 케어푸드=soft food,food for seniors=介護食
환자식=medical nutrition,soft food=介護食; 실버푸드=food for seniors=介護食; 할랄푸드=halal food=ハラールフード; 선물세트=gift set=ギフトセット; 과일바구니=fruit basket=フルーツギフト
채소가게=greengrocer,produce store=八百屋; 과일가게=fruit shop=果物屋; 정육점=butcher shop=精肉店; 생선가게=fish market=鮮魚店; 자몽=grapefruit=グレープフルーツ; 라임=lime=ライム
코코넛=coconut=ココナッツ; 무화과=fig=いちじく; 석류=pomegranate=ザクロ; 용과=dragon fruit=ドラゴンフルーツ; 살구=apricot=あんず; 자두=plum=すもも,プラム; 매실=plum,green plum=梅; 파파야=papaya=パパイヤ
아스파라거스=asparagus=アスパラガス; 비트=beet,beets=ビーツ; 콜리플라워=cauliflower=カリフラワー; 샐러리=celery=セロリ; 셀러리=celery=セロリ; 가지=eggplant=なす; 우엉=burdock=ごぼう
도라지=bellflower root=桔梗; 케일=kale=ケール; 청경채=bok choy=チンゲン菜; 연근=lotus root=れんこん; 완두콩=peas=えんどう豆; 피망=green pepper=ピーマン; 무=radish,daikon=大根; 순무=turnip=かぶ
토란=taro=里芋; 산나물=wild greens=山菜; 쑥=mugwort=よもぎ; 숙주=mung bean sprouts,bean sprouts=もやし; 퀴노아=quinoa=キヌア; 메밀=buckwheat=そば,蕎麦; 밀=wheat=小麦; 보리=barley=大麦
찹쌀=glutinous rice,sticky rice=もち米; 검은콩=black beans=黒豆; 병아리콩=chickpea=ひよこ豆; 렌틸콩=lentil=レンズ豆; 팥=red bean,adzuki=小豆; 귀리=oats=オーツ麦; 생강=ginger=生姜
대파=green onion,leek=長ねぎ; 단호박=pumpkin,kabocha=かぼちゃ; 깻잎=perilla leaves=えごまの葉; 톳=hijiki=ひじき; 낙지=small octopus,octopus=テナガダコ,タコ; 조개=clam,shellfish=貝
게=crab=カニ; 랍스터=lobster=ロブスター; 갈치=hairtail=太刀魚; 명란=pollock roe=明太子; 막창=beef intestines,offal=ホルモン; 닭발=chicken feet=鶏の足; 비건고기=plant-based meat=代替肉,大豆ミート
콩고기=soy meat,plant-based meat=大豆ミート; 비건치즈=vegan cheese=ヴィーガンチーズ; 못난이과일=ugly fruit,imperfect produce=規格外フルーツ; 축산물=meat=畜産物; 유기농산물=organic produce=有機野菜
특산물=local specialties,regional food=特産品; 유정란=free-range eggs,fertilized eggs=有精卵; 메추리알=quail eggs=うずらの卵; 해물=seafood=海鮮,シーフード; 닭=chicken=鶏肉
양상추=lettuce=レタス; 송편=rice cake,rice cakes=餅; 추석선물=holiday gift=お中元,ギフト; 설날선물=new year gift=お年賀,ギフト; 명절선물=holiday gift,gift set=お歳暮,お中元; 참치=tuna=ツナ,マグロ
고등어회=mackerel=サバ; 홍합=mussels=ムール貝; 도미=sea bream=鯛; 가자미=flounder=カレイ; 넙치=flatfish=ヒラメ; 정어리=sardines=イワシ; 전갱이=horse mackerel=アジ; 꽁치=saury=サンマ
농어=sea bass=スズキ; 삼치=Spanish mackerel=サワラ; 홍어=skate=エイ; 명태=pollock=スケトウダラ; 해삼=sea cucumber=ナマコ; 성게=sea urchin=ウニ; 멍게=sea squirt=ホヤ; 가재=crayfish=ザリガニ
바다가재=lobster=ロブスター; 복어=pufferfish=フグ; 뱀장어=eel=ウナギ; 붕장어=conger eel=アナゴ; 미꾸라지=loach=ドジョウ; 캐비어=caviar=キャビア; 굴비=dried croaker=イシモチの干物
과메기=half-dried saury=サンマの干物; 활어=live fish=活魚; 해조류=seaweed=海藻; 해초=seaweed=海藻; 게장=marinated crab=カニの醤油漬け; 간장게장=soy marinated crab=カニの醤油漬け
게맛살=imitation crab=カニカマ; 건멸치=dried anchovies=煮干し; 말고기=horse meat=馬肉; 갈비찜=braised short ribs=カルビチム; 찜닭=braised chicken=チムタク; 닭꼬치=chicken skewers=焼き鳥
소갈비=beef ribs=牛カルビ; 오리훈제=smoked duck=鴨の燻製; 훈제란=smoked eggs=燻製卵; 살라미=salami=サラミ; 샤르꾸떼리=charcuterie=シャルキュトリー; 푸아그라=foie gras=フォアグラ; 순두부=soft tofu=純豆腐
유부=fried tofu=油揚げ; 도토리묵=acorn jelly=どんぐりムク; 템페=tempeh=テンペ; 메주=fermented soybeans=味噌玉; 건포도=raisins=レーズン; 홍시=ripe persimmon=熟柿; 참깨=sesame seeds=ごま
대두=soybeans=大豆; 콩가루=soybean flour=きな粉; 흑미=black rice=黒米; 보리쌀=barley=大麦; 율무=job's tears=ハトムギ; 메밀가루=buckwheat flour=そば粉; 치아씨드=chia seeds=チアシード
치아씨=chia seeds=チアシード; 호박씨=pumpkin seeds=かぼちゃの種; 강황=turmeric=ターメリック,ウコン; 고사리=bracken fern=ワラビ; 오디=mulberries=桑の実; 산삼=wild ginseng=山参; 치커리=chicory=チコリ
타피오카=tapioca=タピオカ; 곡물=grains=穀物; 청과=fresh produce=青果; 청과물=fresh produce=青果; 과실=fruit=果実; 정육=butcher,meat=精肉; 축산=livestock,meat=畜産
건어물=dried seafood=乾物; 수산=seafood=水産; 농수산물=farm and sea products=農水産物; 어패류=fish and shellfish=魚介類; 냉동육=frozen meat=冷凍肉; 훈제=smoked food=燻製
가공식품=processed food=加工食品; 건조식품=dried food,freeze-dried food=乾燥食品,フリーズドライ; 발효식품=fermented food=発酵食品; 식자재=food supplies,ingredients=食材
신선식품=fresh groceries=生鮮食品; 로컬푸드=local food=地元食材; 전통식품=traditional food=伝統食品; 연화식=soft food=やわらか食,介護食; 양계=poultry farm=養鶏; 양돈=pig farm=養豚
푸드테크=food tech=フードテック; 한식재료=Korean ingredients=韓国食材; 식용유지=cooking oil=食用油; K푸드=Korean food=韓国食品; 채식=vegetarian,vegan=ベジタリアン,ヴィーガン; 비건=vegan=ヴィーガン
직거래=direct from farm,peer to peer=産直,直売; 산지직송=direct from farm,farm to table=産直; 건강식=healthy food,health food=健康食; 유기농=organic=オーガニック,有機
곡식=grain,grains=穀物; 식량=food supply,food=食料; 입맛=appetite=食欲; 특산품=local specialties=特産品
`;
export default words;
