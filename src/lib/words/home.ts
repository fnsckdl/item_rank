// Things for the home.
// "# market", then 한국어=English,…=日本語,…
const words = `
# products-home-tableware
빨대=straw=ストロー; 컵=cup=コップ,カップ; 머그컵=mug=マグカップ; 머그=mug=マグカップ; 물컵=drinking glass,cup=コップ,グラス; 종이컵=paper cup=紙コップ; 유리컵=drinking glass,glass cup=グラス
와인잔=wine glass=ワイングラス; 술잔=sake cup,shot glass=お猪口,グラス; 소주잔=soju glass,shot glass=ショットグラス; 맥주잔=beer glass,beer mug,pint glass=ビールグラス,ビアグラス,ジョッキ
샴페인잔=champagne flute=シャンパングラス; 위스키잔=whiskey glass,rocks glass=ウイスキーグラス,ロックグラス; 잔=glass,cup=グラス; 텀블러=tumbler=タンブラー
보온병=thermos,vacuum flask,insulated bottle=魔法瓶,水筒; 보냉병=insulated bottle=保冷ボトル; 물병=water bottle=水筒,ボトル; 물통=water bottle=水筒; 보틀=bottle=ボトル
젓가락=chopsticks=箸; 나무젓가락=wooden chopsticks,disposable chopsticks=割り箸; 숟가락=spoon=スプーン; 스푼=spoon=スプーン; 티스푼=teaspoon=ティースプーン
수저=cutlery,flatware,chopsticks=カトラリー,箸; 수저통=utensil holder=箸立て; 수저받침=chopstick rest=箸置き; 포크=fork=フォーク; 나이프=table knife,table knives=ナイフ
커트러리=cutlery,flatware,silverware=カトラリー; 접시=plate=皿,プレート; 앞접시=side plate=取り皿; 그릇=bowl,dish=器,ボウル,食器; 밥그릇=rice bowl=茶碗; 밥공기=rice bowl=茶碗
국그릇=soup bowl=汁椀; 면기=noodle bowl,ramen bowl=丼,ラーメン鉢; 뚝배기그릇=stone bowl=土鍋; 식판=divided plate,lunch tray=仕切り皿; 식기=tableware,dinnerware=食器
식기세트=dinnerware set=食器セット; 그릇세트=dinnerware set=食器セット; 도시락통=lunch box,bento box=弁当箱; 도시락가방=lunch bag=ランチバッグ; 커피잔=coffee cup=コーヒーカップ
찻잔=teacup=ティーカップ,湯呑み; 주전자=teapot,kettle=急須,やかん; 티포트=teapot=ティーポット; 다기=tea set=茶器; 다기세트=tea set=茶器; 컵홀더=cup holder=カップホルダー; 컵받침=coaster=コースター
코스터=coaster=コースター; 쟁반=tray=お盆,トレー; 트레이=tray=トレー; 냄비받침=trivet=鍋敷き; 테이블매트=placemat=ランチョンマット; 식탁매트=placemat=ランチョンマット; 식탁보=tablecloth=テーブルクロス
테이블보=tablecloth=テーブルクロス; 유리병=glass jar,glass bottle=ガラス瓶; 와인오프너=wine opener,corkscrew=ワインオープナー; 디캔터=decanter=デカンタ; 얼음통=ice bucket=アイスペール
도자기그릇=ceramic bowl,ceramic dish=陶器; 놋그릇=brass bowl,brassware=真鍮の器; 일회용컵=disposable cup=使い捨てカップ; 일회용접시=disposable plate,paper plate=紙皿
일회용기=disposable container=使い捨て容器; 리유저블컵=reusable cup=リユーザブルカップ; 보온도시락=insulated lunch box,thermal lunch box=保温弁当箱; 컵슬리브=cup sleeve=カップスリーブ
다회용컵=reusable cup=リユースカップ,マイカップ; 일회용식기=disposable tableware=使い捨て食器; 일회용숟가락=disposable spoon=使い捨てスプーン; 다회용기=reusable container=リユース容器
친환경용기=eco-friendly packaging,compostable container=エコ容器; 포장용기=takeout container,food container=持ち帰り容器; 배달용기=takeout container=デリバリー容器
종이빨대=paper straw=紙ストロー; 쌀빨대=rice straw=お米ストロー; 대나무칫솔=bamboo toothbrush=竹歯ブラシ; 스텐빨대=stainless steel straw,metal straw=ステンレスストロー
실리콘빨대=silicone straw=シリコンストロー; 유리빨대=glass straw=ガラスストロー; 식용빨대=edible straw=食べられるストロー; 식용컵=edible cup=食べられるカップ; 식용숟가락=edible spoon=食べられるスプーン
텀블러뚜껑=tumbler lid=タンブラー蓋; 텀블러세척기=tumbler washer,bottle washer=タンブラー洗浄機; 옹기=onggi,earthenware=甕; 찻잎=tea leaves=茶葉; 수저세트=cutlery set=カトラリーセット
일회용품=disposable products,disposables,single-use products=使い捨て用品; 하이볼잔=highball glass=ハイボールグラス; 제기=ritual tableware=祭器; 제기세트=ritual tableware=祭器
사발=bowls=お椀; 찻주전자=teapot=急須,ティーポット; 다구=tea set=茶器; 고블렛=goblets=ゴブレット; 찬합=stacked food boxes=重箱; 목기=wooden bowls=木製食器; 유기그릇=brass tableware=真鍮食器
백자=white porcelain=白磁; 냅킨링=napkin rings=ナプキンリング; 치즈보드=cheese board=チーズボード; 보온통=insulated container=保温容器; 보온백=insulated bag=保温バッグ
보온보냉백=insulated bag=保温保冷バッグ; 수통=water bottle=水筒
# products-home-cookware
냄비=pot,saucepan,cookware=鍋; 전골냄비=hot pot=すき焼き鍋; 프라이팬=frying pan,skillet=フライパン; 후라이팬=frying pan,skillet=フライパン; 계란말이팬=tamagoyaki pan=卵焼き器; 웍=wok=中華鍋
뚝배기=earthenware pot,clay pot=土鍋; 솥=cast iron pot,cauldron=釜,鋳物鍋; 가마솥=cast iron cauldron,cast iron pot=羽釜; 솥밥냄비=rice pot=ご飯鍋; 압력솥=pressure cooker=圧力鍋
찜기=steamer=蒸し器; 칼=knife,knives=包丁,ナイフ; 식칼=kitchen knife,kitchen knives=包丁; 주방칼=kitchen knife,kitchen knives,chef's knife=包丁; 과도=paring knife=果物ナイフ
빵칼=bread knife=パン切り包丁; 칼갈이=knife sharpener=シャープナー,包丁研ぎ; 도마=cutting board=まな板; 국자=ladle=おたま; 뒤집개=spatula,turner=フライ返し; 집게=tongs=トング
주걱=rice paddle,spatula=しゃもじ; 실리콘주걱=silicone spatula=シリコンヘラ; 거품기=whisk=泡立て器; 계량컵=measuring cup=計量カップ; 계량스푼=measuring spoon=計量スプーン
주방저울=kitchen scale=キッチンスケール; 저울=kitchen scale,digital scale=はかり,スケール; 채반=strainer,colander=ざる; 체망=strainer,sieve=こし器
채칼=mandoline,vegetable slicer=スライサー; 강판=grater=おろし器; 절구=mortar and pestle=すり鉢; 병따개=bottle opener=栓抜き; 캔따개=can opener=缶切り; 감자칼=peeler=ピーラー
주방가위=kitchen scissors,kitchen shears=キッチンばさみ; 마늘다지기=garlic press=にんにく絞り; 야채다지기=vegetable chopper=みじん切り器; 야채탈수기=salad spinner=サラダスピナー
오븐팬=baking sheet,sheet pan=天板; 케이크틀=cake pan=ケーキ型; 빵틀=loaf pan,bread pan=パン型; 쿠키커터=cookie cutter=クッキー型; 쿠키틀=cookie cutter=クッキー型
유산지=parchment paper=クッキングシート; 종이호일=parchment paper=クッキングシート; 호일=aluminum foil,tin foil=アルミホイル; 위생랩=plastic wrap,cling film=ラップ
키친타이머=kitchen timer=キッチンタイマー; 앞치마=apron=エプロン; 오븐장갑=oven mitt=オーブンミトン; 냄비뚜껑=pot lid=鍋蓋; 김발=sushi mat=巻きす; 얼음틀=ice cube tray=製氷皿; 티망=tea strainer=茶こし
조리도구=cooking utensils,kitchen tools=調理器具; 조리기구=cooking utensils,cookware=調理器具; 주방용품=kitchenware,kitchen gadgets=キッチン用品; 주방도구=kitchen tools=キッチンツール
베이킹용품=baking supplies,bakeware=製菓道具; 베이킹도구=baking tools=製菓道具; 도시락칼=bento tool=お弁当グッズ; 달걀분리기=egg separator=黄身取り器; 인덕션용냄비=induction cookware=IH対応鍋
반죽기=stand mixer,dough mixer=スタンドミキサー,ニーダー; 깔때기=funnel=漏斗; 호두까기=nutcracker=くるみ割り; 제면기=pasta maker,noodle maker=製麺機; 매셔=masher=マッシャー
아이스크림스쿱=ice cream scoop=アイスクリームスクープ; 알루미늄호일=aluminum foil=アルミホイル; 쿠킹호일=aluminum foil=アルミホイル; 비닐랩=plastic wrap=ラップ; 베이킹틀=baking pan,muffin pan=焼き型
전자저울=digital scale=デジタルスケール; 주방타이머=kitchen timer=キッチンタイマー; 칼꽂이=knife block=包丁スタンド; 병뚜껑=bottle cap=ボトルキャップ; 코르크스크류=corkscrew,wine opener=ワインオープナー
실리콘용기=silicone container=シリコン容器; 스텐팬=stainless steel pan=ステンレスフライパン; 무쇠팬=cast iron skillet=鉄フライパン,スキレット; 돌솥=stone pot=石鍋; 만두기계=dumpling maker=餃子メーカー
베이킹=baking=ベーキング,製菓,お菓子作り; 홈베이킹=home baking,baking=お菓子作り; 소스팬=saucepan=ソースパン; 믹싱볼=mixing bowl=ミキシングボウル; 구이판=grill pan=グリルパン; 구이팬=grill pan=グリルパン
함지박=wooden bowl=木鉢; 소쿠리=basket,colander=ざる; 들통=stock pot=寸胴鍋; 드립팬=dripping pan=受け皿; 머들러=muddler=マドラー; 제스터=zester=ゼスター; 파이팬=pie pan=パイ皿
티스트레이너=tea strainer=茶こし; 다시망=soup strainer bag=だしパック; 팬=pan,frying pan=フライパン; 찜통=steamer pot=蒸し鍋
# products-home-coffee-machines
커피머신=coffee machine,espresso machine=コーヒーメーカー,コーヒーマシン; 커피메이커=coffee maker=コーヒーメーカー; 에스프레소머신=espresso machine=エスプレッソマシン
캡슐머신=capsule machine,pod machine=カプセルマシン; 커피그라인더=coffee grinder=コーヒーミル,コーヒーグラインダー; 그라인더=grinder=グラインダー,ミル; 원두분쇄기=coffee grinder=コーヒーミル
드리퍼=coffee dripper,pour over=ドリッパー; 커피드리퍼=coffee dripper,pour over=ドリッパー; 커피필터=coffee filter=コーヒーフィルター; 모카포트=moka pot=マキネッタ,モカポット
프렌치프레스=French press=フレンチプレス; 우유거품기=milk frother=ミルクフォーマー,ミルク泡立て器
# products-home-appliances-small
전자레인지=microwave=電子レンジ; 밥솥=rice cooker=炊飯器; 전기밥솥=rice cooker=炊飯器; 압력밥솥=pressure rice cooker=圧力炊飯器; 토스터=toaster=トースター; 토스터기=toaster=トースター
토스트기=toaster=トースター; 믹서기=blender=ミキサー,ブレンダー; 블렌더=blender=ブレンダー,ミキサー; 핸드블렌더=immersion blender,hand blender=ハンドブレンダー; 에어프라이어=air fryer=エアフライヤー,ノンフライヤー
전기포트=electric kettle=電気ケトル; 커피포트=electric kettle=電気ケトル; 무선포트=electric kettle=電気ケトル; 전기주전자=electric kettle=電気ケトル; 오븐=oven=オーブン
미니오븐=toaster oven=オーブントースター; 오븐토스터=toaster oven=オーブントースター; 착즙기=juicer=ジューサー; 주서기=juicer=ジューサー; 와플기계=waffle maker=ワッフルメーカー; 와플메이커=waffle maker=ワッフルメーカー
요거트메이커=yogurt maker=ヨーグルトメーカー; 요거트제조기=yogurt maker=ヨーグルトメーカー; 제빵기=bread maker,bread machine=ホームベーカリー; 반죽기=stand mixer,dough mixer=スタンドミキサー,ニーダー
식품건조기=food dehydrator=食品乾燥機,フードドライヤー; 전기팬=electric griddle,electric skillet=ホットプレート; 멀티쿠커=multicooker=マルチクッカー; 슬로우쿠커=slow cooker=スロークッカー
수비드기계=sous vide=低温調理器; 두유제조기=soy milk maker=豆乳メーカー; 제빙기=ice maker=製氷機; 빙수기=shaved ice machine,snow cone machine=かき氷機,かき氷器
아이스크림제조기=ice cream maker=アイスクリームメーカー; 탄산수제조기=soda maker,sparkling water maker=炭酸水メーカー; 식기건조기=dish dryer=食器乾燥機
음식물처리기=food waste disposer,food recycler,electric composter=生ごみ処理機; 음식물쓰레기처리기=food waste disposer,food recycler,electric composter=生ごみ処理機
진공포장기=vacuum sealer=真空パック機; 분쇄기=grinder=グラインダー,粉砕機; 달걀찜기=egg cooker=ゆで卵メーカー; 계란찜기=egg cooker=ゆで卵メーカー; 팝콘기계=popcorn maker=ポップコーンメーカー
붕어빵기계=taiyaki maker=たい焼き器; 솜사탕기계=cotton candy machine=わたあめ機; 전기냄비=electric pot=電気鍋; 라면포트=electric pot=電気鍋; 주방가전=kitchen appliance=キッチン家電,調理家電
소형가전=small appliance=小型家電; 튀김기=deep fryer=フライヤー; 아이스크림메이커=ice cream maker=アイスクリームメーカー; 전기찜기=electric steamer=電気蒸し器; 저당밥솥=low-carb rice cooker=糖質カット炊飯器
휴대용블렌더=portable blender=ポータブルミキサー; 푸드프로세서=food processor=フードプロセッサー; 조리로봇=cooking robot,robot chef=調理ロボット; 요리로봇=cooking robot,robot chef=調理ロボット
자동조리기=auto cooker=自動調理鍋; 온도조절머그=temperature control mug,mug warmer=保温マグ; 컵워머=mug warmer=カップウォーマー; 정제수기=water distiller=蒸留水器; 신발살균기=shoe sanitizer=靴除菌機
전기스토브=electric heater=電気ストーブ; 냉온풍기=heater and cooler=冷温風機; 풍로=portable stove=こんろ; 쿡탑=cooktop=クッキングヒーター; 히트건=heat gun=ヒートガン
등유난로=kerosene heater=石油ストーブ; 석유난로=kerosene heater=石油ストーブ; 송풍기=blower=送風機; 배기팬=exhaust fan=排気ファン; 환기장치=ventilation system=換気装置; 보온밥통=rice warmer=保温ジャー
소독기=sterilizer,UV sanitizer=除菌器; 음식물쓰레기=food waste=食品ロス
# products-home-grills
전기그릴=electric grill=ホットプレート,電気グリル; 그릴=grill=グリル; 바베큐그릴=barbecue grill,BBQ grill=バーベキューグリル; 불판=grill pan=焼肉プレート,グリルプレート; 석쇠=grill grate=焼き網
숯=charcoal=炭; 번개탄=charcoal briquette=着火剤; 화로=fire pit=焚き火台; 화로대=fire pit=焚き火台; 그리들=griddle=グリドル; 훈연기=smoker=燻製器,スモーカー; 화덕=pizza oven=ピザ窯
야외테이블=patio table,outdoor table=ガーデンテーブル; 바비큐=barbecue,bbq=バーベキュー,BBQ; 바베큐=barbecue,bbq=バーベキュー,BBQ; 생선구이기=fish grill,fish roaster=魚焼き器
# products-home-appliances-major
냉장고=refrigerator,fridge=冷蔵庫; 세탁기=washing machine,washer=洗濯機; 건조기=dryer=乾燥機; 식기세척기=dishwasher=食洗機,食器洗い乾燥機; 김치냉장고=kimchi refrigerator=キムチ冷蔵庫
냉동고=freezer=冷凍庫; 와인셀러=wine fridge,wine cooler=ワインセラー; 와인냉장고=wine fridge,wine cooler=ワインセラー; 미니냉장고=mini fridge=小型冷蔵庫,ミニ冷蔵庫
화장품냉장고=skincare fridge,mini fridge=コスメ冷蔵庫; 의류관리기=clothing care system,clothes steamer=衣類スチーマー,衣類ケア; 스타일러=clothing care system,LG Styler=衣類ケア,スタイラー
세탁건조기=washer dryer=洗濯乾燥機; 빨래건조기=clothes dryer=衣類乾燥機; 에어컨=air conditioner=エアコン; 창문형에어컨=window air conditioner=窓用エアコン
이동식에어컨=portable air conditioner=スポットクーラー; 인덕션=induction cooktop=IHクッキングヒーター,IHコンロ; 전기레인지=electric cooktop,induction cooktop=IHクッキングヒーター
가스레인지=gas stove,gas range=ガスコンロ; 가스렌지=gas stove,gas range=ガスコンロ; 레인지후드=range hood=レンジフード; 가전=home appliance=家電; 가전제품=home appliance=家電
냉동기=freezer=冷凍機; 주방후드=range hood=レンジフード
# products-home-air
에어컨=air conditioner=エアコン; 창문형에어컨=window air conditioner=窓用エアコン; 이동식에어컨=portable air conditioner=スポットクーラー; 공기청정기=air purifier=空気清浄機; 선풍기=fan=扇風機
손선풍기=handheld fan,portable fan=ハンディファン,携帯扇風機; 휴대용선풍기=handheld fan,portable fan=ハンディファン,携帯扇風機; 미니선풍기=mini fan,portable fan=ミニ扇風機,ハンディファン
목선풍기=neck fan=首掛け扇風機,ネックファン; 넥밴드선풍기=neck fan=首掛け扇風機,ネックファン; 가습기=humidifier=加湿器; 제습기=dehumidifier=除湿機; 히터=heater=ヒーター; 온풍기=space heater=ファンヒーター
전기히터=electric heater,space heater=電気ヒーター; 전기난로=electric heater,space heater=電気ストーブ; 난로=heater,stove=ストーブ; 라디에이터=radiator,oil-filled heater=オイルヒーター
서큘레이터=air circulator=サーキュレーター; 냉풍기=air cooler,swamp cooler,evaporative cooler=冷風機,冷風扇; 보일러=boiler=ボイラー,給湯器; 온수기=water heater=給湯器
환풍기=exhaust fan,ventilation fan=換気扇; 실링팬=ceiling fan=シーリングファン; 천장선풍기=ceiling fan=シーリングファン; 공기살균기=air sterilizer=空間除菌; 냉방기=air conditioner=冷房
난방기=heater=暖房; 난방용품=heater,heating=暖房器具; 냉방용품=cooling product=冷感グッズ; 전기장판=electric blanket,heated mattress pad=電気毛布,電気敷き毛布
전기매트=heated mattress pad=電気敷き毛布; 온수매트=heated water mattress pad=温水マット; 공기정화기=air purifier=空気清浄機; 공기정화=air purification=空気清浄
항온항습기=thermo-hygrostat=恒温恒湿器; 필터=filter=フィルター; 미세먼지=air quality=PM2.5,大気; 환기=ventilation=換気; 습도=humidity=湿度; 난방=heating=暖房
냉방=cooling,air conditioning=冷房
# products-home-bedding
이불=comforter,duvet,blanket=布団,掛け布団; 베개=pillow=枕; 담요=blanket=毛布,ブランケット; 블랭킷=blanket=ブランケット; 무릎담요=lap blanket,throw blanket=ひざ掛け; 수건=towel=タオル
타월=towel=タオル; 타올=towel=タオル; 비치타월=beach towel=ビーチタオル; 침구=bedding=寝具; 침구세트=bedding set=寝具セット,布団セット; 침대시트=bed sheets,sheets=シーツ
침대커버=bed sheets,bedspread=ベッドカバー; 이불커버=duvet cover=布団カバー; 베개커버=pillowcase=枕カバー; 베갯잇=pillowcase=枕カバー; 바디필로우=body pillow=抱き枕; 바디필로=body pillow=抱き枕
차렵이불=quilt,comforter=キルトケット; 구스이불=down comforter,goose down=羽毛布団; 전기요=electric blanket,heated mattress pad=電気敷き毛布; 샤워가운=bathrobe=バスローブ
목욕가운=bathrobe=バスローブ; 모기장=mosquito net=蚊帳; 시트=bed sheets,sheets,sheet set=シーツ; 모포=blanket=毛布; 요커버=mattress cover=敷布団カバー; 두베=duvet=羽毛布団
충전재=filling,stuffing=中綿,充填材; 깃털이불=duvet=羽毛布団
# products-home-mattresses
매트리스=mattress=マットレス; 토퍼=mattress topper=トッパー; 매트리스커버=mattress protector,mattress cover=マットレスカバー; 물침대=waterbed=ウォーターベッド; 에어매트=air mattress=エアーベッド
에어매트리스=air mattress=エアーベッド; 모션베드=adjustable bed=電動ベッド
# products-home-furniture
가구=furniture=家具; 책상=desk=デスク,机; 의자=chair=椅子,チェア; 소파=sofa,couch=ソファ; 쇼파=sofa,couch=ソファ; 침대=bed=ベッド; 침대프레임=bed frame=ベッドフレーム
옷장=wardrobe,closet=クローゼット,ワードローブ; 장롱=wardrobe=タンス; 붙박이장=built-in closet,fitted wardrobe=造り付け収納; 책장=bookcase,bookshelf,bookshelves=本棚
책꽂이=bookshelf,bookshelves,book rack=本立て; 식탁=dining table=ダイニングテーブル; 테이블=table=テーブル; 탁자=table=テーブル; 협탁=nightstand,bedside table=ナイトテーブル
서랍장=dresser,chest of drawers=チェスト; 수납장=storage cabinet,cabinet=収納棚,キャビネット; 장식장=display cabinet=飾り棚; 화장대=vanity,vanity table=ドレッサー
신발장=shoe cabinet=下駄箱,シューズボックス; 스툴=stool=スツール; 좌식의자=floor chair=座椅子; 사무의자=office chair=オフィスチェア; 사무용의자=office chair=オフィスチェア
컴퓨터의자=office chair,desk chair=オフィスチェア; 게이밍의자=gaming chair=ゲーミングチェア; 컴퓨터책상=computer desk=パソコンデスク; 스탠딩책상=standing desk=スタンディングデスク
스탠딩데스크=standing desk=スタンディングデスク; 모션데스크=standing desk,sit-stand desk=昇降デスク; 안락의자=armchair,lounge chair=アームチェア; 흔들의자=rocking chair=ロッキングチェア
리클라이너=recliner=リクライナー; 벤치=bench,benches=ベンチ; 빈백=bean bag=ビーズクッション; 이층침대=bunk bed=二段ベッド; 벙커침대=loft bed=ロフトベッド; 접이식침대=folding bed=折りたたみベッド
접이식테이블=folding table=折りたたみテーブル; 파티션=partition,room divider=パーテーション; 가림막=room divider,privacy screen=間仕切り; 티비장=TV stand=テレビ台
거실장=TV stand,media console=テレビボード; 밥상=low table,floor table=ちゃぶ台; 해먹=hammock=ハンモック; 의자커버=chair cover=椅子カバー; 소파커버=sofa cover,slipcover=ソファカバー
원목가구=solid wood furniture=無垢材家具; 사무용가구=office furniture=オフィス家具; 오토만=ottoman=オットマン; 좌식소파=floor sofa=ローソファ; 코타츠=kotatsu=こたつ; 침대헤드=headboard=ヘッドボード
선베드=sun lounger=サンラウンジャー; 그네의자=hanging chair,swing chair=ハンギングチェア; 아일랜드식탁=kitchen island=アイランドキッチン; 접이식의자=folding chair=折りたたみ椅子
높이조절책상=standing desk,adjustable desk=昇降デスク; 소파베드=sofa bed=ソファベッド; 모듈가구=modular furniture=モジュール家具; 조립식가구=flat-pack furniture=組み立て家具
공구함선반=garage shelving=工具棚; 등받이의자=chair=椅子; 화장대의자=vanity stool=ドレッサーチェア; 찬장=cupboard=食器棚; 조리대=kitchen worktop=調理台; 카운터=counter=カウンター
평상=wooden bench=縁台
# products-home-storage
수납장=storage cabinet,cabinet=収納棚,キャビネット; 옷걸이=hanger,clothes hanger=ハンガー; 행거=clothes rack,garment rack=ハンガーラック; 선반=shelf,shelves=棚,ラック
바구니=basket=かご,バスケット; 수납함=storage box,storage bin=収納ボックス; 수납박스=storage box,storage bin=収納ボックス; 수납용품=storage,organizer=収納用品; 정리함=organizer=収納ケース
정리용품=organizer=収納グッズ; 리빙박스=storage bin,storage container=収納ケース; 보관함=storage box=収納ボックス; 보관용기=storage container,food container=保存容器
밀폐용기=airtight container,food storage container=密閉容器,保存容器; 반찬통=food container=保存容器; 김치통=kimchi container=キムチ容器; 쌀통=rice container,rice dispenser=米びつ
양념통=spice jar,seasoning container=調味料入れ; 냉장고정리함=fridge organizer=冷蔵庫収納; 빨래건조대=drying rack=物干し; 건조대=drying rack=物干し; 압축팩=vacuum storage bag=圧縮袋
지퍼백=zipper bag,ziplock bag=ジッパーバッグ,ジップロック; 빨래바구니=laundry basket,laundry hamper=ランドリーバスケット; 빨래망=laundry bag=洗濯ネット; 세탁망=laundry bag=洗濯ネット
빨래집게=clothespin=洗濯ばさみ; 신발정리대=shoe rack=シューズラック; 우산꽂이=umbrella stand=傘立て; 휴지케이스=tissue box cover=ティッシュケース; 트롤리=rolling cart,utility cart=キッチンワゴン
상자=box,boxes=箱,ボックス; 박스=box,boxes=箱,ボックス; 종이상자=cardboard box=段ボール箱; 택배박스=shipping box=段ボール箱; 식기건조대=dish rack=水切りラック; 걸이=hook,hanger=フック; 후크=hook=フック
고리=hook,ring=フック; 도시락용기=meal prep container=お弁当容器; 서랍=drawer,drawers=引き出し; 사물함=locker,lockers=ロッカー; 서랍정리=drawer organizer=引き出し整理
서랍정리트레이=drawer organizer=引き出し整理トレー; 저장탱크=storage tank=貯蔵タンク; 저장통=storage container=保存容器; 컨테이너박스=storage container=コンテナボックス
밀폐통=airtight container=密閉容器; 용기=container=容器; 캐비닛=cabinet=キャビネット; 디스펜서=dispenser=ディスペンサー
# products-home-decor
커튼=curtain=カーテン; 암막커튼=blackout curtain=遮光カーテン; 블라인드=blinds,window blind=ブラインド; 거울=mirror=ミラー,姿見,手鏡; 전신거울=full-length mirror=全身鏡,姿見
손거울=hand mirror,compact mirror=手鏡; 액자=picture frame,photo frame=額縁,フォトフレーム; 러그=rug=ラグ; 카펫=carpet,rug=カーペット; 발매트=bath mat,floor mat=バスマット
현관매트=doormat=玄関マット; 쿠션=cushion,throw pillow=クッション; 방석=seat cushion,floor cushion=座布団; 양초=candle=キャンドル,ろうそく; 캔들=candle=キャンドル
향초=scented candle=アロマキャンドル; 촛대=candle holder=キャンドルホルダー; 인센스=incense=お香; 디퓨저=diffuser=ディフューザー; 방향제=air freshener=芳香剤; 룸스프레이=room spray=ルームスプレー
화병=vase=花瓶; 꽃병=vase=花瓶; 벽지=wallpaper=壁紙; 벽시계=wall clock=掛け時計; 탁상시계=desk clock,table clock=置き時計; 알람시계=alarm clock=目覚まし時計; 자명종=alarm clock=目覚まし時計
조화=artificial flowers=造花; 드라이플라워=dried flowers=ドライフラワー; 크리스마스트리=Christmas tree=クリスマスツリー; 스노우볼=snow globe=スノードーム; 오르골=music box=オルゴール
장식품=home decor,ornament=置物,飾り; 인테리어소품=home decor=インテリア雑貨; 포스터=poster,art print=ポスター; 시트지=contact paper,adhesive wallpaper=リメイクシート
문패=nameplate,door sign=表札; 저금통=piggy bank=貯金箱; 타일=tile=タイル; 장판=vinyl flooring=クッションフロア; 창문시트지=window film=窓用フィルム; 단열뽁뽁이=window insulation film=断熱シート
뽁뽁이=bubble wrap,window insulation=断熱シート,プチプチ; 문풍지=weather stripping,draft stopper=隙間テープ; 소품샵=gift shop,lifestyle store=雑貨店
수공예=handicraft,handmade=手工芸,ハンドメイド; 조각상=sculpture,statue=彫刻; 석고상=plaster statue=石膏像; 모래시계=hourglass=砂時計; 풍경종=wind chime=風鈴
드림캐처=dreamcatcher=ドリームキャッチャー; 깃발=flag=旗; 트리=Christmas tree=クリスマスツリー; 크리스마스장식=Christmas decorations=クリスマス飾り; 우편함=mailbox=郵便ポスト; 태피스트리=tapestry=タペストリー
미술품=artwork,art=美術品,アート; 그림액자=framed art,wall art=アートパネル; 북엔드=bookend=ブックエンド; 파티풍선=party balloons=バルーン; 생일파티용품=birthday party supplies=誕生日パーティーグッズ
트로피=trophy=トロフィー; 메달=medal=メダル; 상패=plaque,award plaque=表彰楯; 배너=banner=バナー; 단열벽지=insulating wallpaper=断熱壁紙; 창문필름=window film=窓フィルム
방음재=soundproofing,acoustic panels=防音材; 흡음재=acoustic panels=吸音材; 단열재=insulation=断熱材; 소품=home decor,decor,ornament=インテリア雑貨,雑貨; 매트=mat,mats,rug=マット
벽걸이=wall hanging,wall art,wall mount=壁掛け; 보자기=wrapping cloth,gift wrap=風呂敷; 크리스마스=christmas=クリスマス; 캔들워머=candle warmer=キャンドルウォーマー
아트=wall art,artwork=アート作品; 홈스타일링=home styling,interior styling=ホームスタイリング,インテリアコーディネート; 포푸리=potpourri=ポプリ; 향주머니=scented sachet=サシェ,香り袋
향낭=scented sachet=サシェ,香り袋; 인센스콘=incense cones=お香; 벽화=mural=壁画; 삽화=illustration=挿絵; 서화=calligraphy and painting=書画; 부적=talisman=お守り
청사초롱=traditional lantern=提灯; 연하장=greeting cards=年賀状; 상장=award certificate=賞状; 수제품=handmade goods=ハンドメイド; 공예품=handicrafts=工芸品
전통공예=traditional crafts=伝統工芸; 핸드메이드=handmade=ハンドメイド; 수공예품=handmade,crafts=ハンドメイド; 장식=decoration,decor=飾り,装飾; 골동품=antiques,antique=骨董品
# products-home-cleaning
빗자루=broom=ほうき; 쓰레받기=dustpan=ちりとり; 걸레=mop,cleaning cloth=モップ,雑巾; 대걸레=mop=モップ; 물걸레=wet mop=水拭きモップ; 밀대=mop=モップ; 밀대걸레=mop=モップ; 행주=dishcloth,dish towel=ふきん
수세미=scrubber,sponge=スポンジ,たわし; 고무장갑=rubber gloves=ゴム手袋; 비닐장갑=disposable gloves=使い捨て手袋; 위생장갑=disposable gloves=使い捨て手袋; 쓰레기통=trash can,garbage can=ゴミ箱
휴지통=trash can,wastebasket=ゴミ箱; 분리수거함=recycling bin=分別ゴミ箱; 쓰레기봉투=trash bag,garbage bag=ゴミ袋; 비닐봉지=plastic bag=ビニール袋,ポリ袋; 세제=detergent=洗剤
세탁세제=laundry detergent=洗濯洗剤,衣料用洗剤; 주방세제=dish soap=食器用洗剤; 캡슐세제=laundry pods,detergent pods=ジェルボール; 락스=bleach=漂白剤; 표백제=bleach=漂白剤
섬유유연제=fabric softener=柔軟剤; 유연제=fabric softener=柔軟剤; 세정제=cleaner=クリーナー,洗浄剤; 세척제=cleaner=洗浄剤; 청소솔=cleaning brush=掃除ブラシ; 변기솔=toilet brush=トイレブラシ
변기세정제=toilet cleaner,toilet bowl cleaner=トイレ洗剤; 곰팡이제거제=mold remover=カビ取り剤; 얼룩제거제=stain remover=シミ抜き; 돌돌이=lint roller=コロコロ,粘着クリーナー
먼지떨이=duster=ハタキ,ダスター; 탈취제=deodorizer=消臭剤; 섬유탈취제=fabric freshener,fabric spray=衣類用消臭剤; 제습제=moisture absorber,desiccant=除湿剤; 습기제거제=moisture absorber=除湿剤
살충제=insecticide,bug spray=殺虫剤; 모기약=mosquito repellent=虫よけ,蚊取り; 모기향=mosquito coil=蚊取り線香; 모기퇴치기=mosquito repellent,bug zapper=蚊取り器,電撃殺虫器
모기퇴치제=mosquito repellent=虫よけ; 해충퇴치제=insect repellent=虫よけ; 바퀴벌레약=roach killer,roach bait=ゴキブリ駆除剤; 쥐덫=mouse trap=ネズミ捕り; 베이킹소다=baking soda=重曹
구연산=citric acid=クエン酸; 과탄산소다=oxygen bleach,sodium percarbonate=過炭酸ナトリウム; 청소용품=cleaning supplies=掃除用品; 청소도구=cleaning tools=掃除道具
청소포=cleaning wipes=お掃除シート; 다리미판=ironing board=アイロン台; 다리미=clothes iron,steam iron,garment steamer=アイロン; 스팀다리미=clothes steamer,garment steamer=衣類スチーマー
보풀제거기=fabric shaver,lint remover=毛玉取り器; 양동이=bucket=バケツ; 스퀴지=squeegee=スクイージー; 파리채=fly swatter=ハエたたき; 소독제=disinfectant=消毒剤
배수구클리너=drain cleaner=パイプクリーナー; 창문닦이=window cleaner,squeegee=窓拭き; 음식물쓰레기통=food waste bin,compost bin=生ごみ用ゴミ箱; 재활용봉투=recycling bag=リサイクル袋
종이봉투=paper bag=紙袋; 비닐봉투=plastic bag=レジ袋,ビニール袋; 라텍스장갑=latex gloves=ゴム手袋; 세탁바구니=laundry basket,hamper=ランドリーバスケット; 빨래비누=laundry soap=洗濯石鹸
종이세제=laundry sheets,laundry detergent sheets=シート洗剤; 시트세제=laundry sheets,laundry detergent sheets=シート洗剤
천연세제=natural detergent,eco-friendly detergent=エコ洗剤; 유아세제=baby detergent=ベビー用洗剤; 새똥방지=bird deterrent=鳥よけ; 녹제거제=rust remover=錆取り剤; 광택제=polish=つや出し剤
드라이클리닝세제=dry cleaning detergent=ドライクリーニング洗剤; 스펀지=sponge=スポンジ; 바가지=dipper=ひしゃく,手桶; 대야=wash basin=洗面器; 빨래판=washboard=洗濯板; 빨래통=laundry basket=洗濯かご
먼지털이=duster=はたき; 유리닦이=window cleaner=窓拭き; 유리닦개=window cleaner=窓拭き; 다림판=ironing board=アイロン台; 다림질판=ironing board=アイロン台; 구두솔=shoe brush=靴ブラシ
모기채=electric fly swatter=電撃殺虫ラケット; 파리끈끈이=fly paper=ハエ取り紙; 포충기=bug zapper,insect trap=捕虫器; 쥐약=rat poison=殺鼠剤; 방충제=insect repellent=防虫剤
살균제=disinfectant=殺菌剤; 살균기=sterilizer=殺菌器; 제로웨이스트=zero waste=ゼロウェイスト; 환경=eco-friendly,sustainability=環境,エコ; 탄소=carbon footprint=カーボン,CO2
냄새=odor,smell=臭い,におい; 악취=bad odor,odor=悪臭; 먼지=dust=ほこり,ホコリ; 찌꺼기=residue,leftovers=かす
# products-home-vacuums
청소기=vacuum,vacuum cleaner=掃除機; 진공청소기=vacuum,vacuum cleaner=掃除機; 로봇청소기=robot vacuum=ロボット掃除機; 무선청소기=cordless vacuum=コードレス掃除機
핸디청소기=handheld vacuum=ハンディクリーナー,ハンディ掃除機; 미니청소기=mini vacuum,handheld vacuum=ハンディクリーナー; 물걸레청소기=wet dry vacuum,electric mop=水拭き掃除機
스팀청소기=steam cleaner,steam mop=スチームクリーナー; 침구청소기=mattress vacuum=布団クリーナー; 창문청소로봇=window cleaning robot=窓掃除ロボット; 로봇=robot,robots=ロボット
# products-home-tools
드라이버=screwdriver=ドライバー; 전동드라이버=electric screwdriver,cordless drill=電動ドライバー; 드릴=drill=ドリル; 전동드릴=power drill,cordless drill=電動ドリル; 망치=hammer=ハンマー,金槌
사다리=ladder=はしご,脚立; 톱=saw=のこぎり; 전기톱=chainsaw,electric saw=チェーンソー,電動のこぎり; 렌치=wrench,wrenches=レンチ; 스패너=wrench,spanner=スパナ; 펜치=pliers=ペンチ
니퍼=wire cutters,nippers=ニッパー; 줄자=tape measure=メジャー; 멀티탭=power strip,surge protector=電源タップ; 콘센트=outlet,wall outlet=コンセント; 전선=electrical wire=電線,配線
전선정리함=cable organizer,cable box=ケーブルボックス; 자물쇠=padlock,lock=南京錠; 공구함=toolbox,tool box=工具箱; 공구=tool,power tools=工具; 전동공구=power tools=電動工具
공구세트=tool set,tool kit=工具セット; 나사=screw=ネジ; 볼트=bolt=ボルト; 본드=glue,adhesive=接着剤; 접착제=adhesive,glue=接着剤; 글루건=glue gun=グルーガン; 페인트=paint=ペンキ,塗料
작업등=work light=作業灯; 손수레=hand truck,utility cart=台車,ハンドカート; 카트=cart=カート; 발전기=generator=発電機; 용접기=welder=溶接機; 사포=sandpaper=紙やすり; 멀티툴=multitool=マルチツール
맥가이버칼=multitool,Swiss Army knife=マルチツール; 소화기=fire extinguisher=消火器; 안전모=hard hat,safety helmet=ヘルメット; 작업장갑=work gloves=作業手袋; 목장갑=work gloves=軍手
경첩=hinge=蝶番; 밧줄=rope=ロープ; 로프=rope=ロープ; 테이프건=tape gun=テープカッター; 거리측정기=rangefinder=距離計; 도끼=axe=斧; 곡괭이=pickaxe=つるはし; 샌더=sander=サンダー
인두기=soldering iron=はんだごて; 컴프레서=air compressor=コンプレッサー; 수평계=spirit level,laser level=水平器; 직쏘=jigsaw=ジグソー; 원형톱=circular saw=丸ノコ
전동톱=chainsaw,electric saw=電動ノコギリ; 대패=hand plane,planer=かんな; 끌=chisel=ノミ; 빠루=crowbar,pry bar=バール; 토치=torch=トーチ,バーナー; 열풍기=heat gun=ヒートガン
뚫어뻥=plunger=ラバーカップ; 라이터=lighter=ライター; 성냥=matches=マッチ; 온습도계=hygrometer=温湿度計; 온도계=thermometer=温度計; 소음측정기=sound meter=騒音計
미세먼지측정기=air quality monitor=空気質モニター; 공기질측정기=air quality monitor=空気質モニター; 작업대=workbench=作業台; 비계=scaffolding=足場; 펌프=pump=ポンプ; 철사=wire=針金; 쇠사슬=chain=チェーン
케이블타이=cable tie,zip tie=結束バンド; 청테이프=duct tape=ガムテープ; 안전장갑=work gloves=作業用手袋; 보안경=safety glasses=保護メガネ; 순간접착제=super glue=瞬間接着剤; 실리콘=silicone,caulk=シリコン
시멘트=cement=セメント; 콘크리트=concrete=コンクリート; 목재=lumber,wood=木材; 합판=plywood=合板; 방수페인트=waterproof paint=防水塗料; 스프레이페인트=spray paint=スプレー塗料
만능공구=multi-tool=マルチツール; 다용도칼=utility knife,pocket knife=多機能ナイフ; 충전드릴=cordless drill=充電式ドリル; 임팩트드릴=impact driver=インパクトドライバー; 압축기=compressor=コンプレッサー
수평기=level tool,laser level=水平器; 레이저수평기=laser level=レーザー墨出し器,レーザー水平器; 레이저거리측정기=laser measure=レーザー距離計; 중장비=heavy equipment=重機,建設機械; 연마재=abrasives=研磨剤
연마지=sandpaper=紙やすり; 숫돌=whetstone=砥石; 해머=hammer=ハンマー; 톱날=saw blade=のこ刃; 쇠톱=hacksaw=金切りのこ; 칼날=blades=刃; 커터=cutter=カッター; 절단기=cutting machine,cutter=切断機
클램프=clamps=クランプ; 플라이어=pliers=プライヤー; 송곳=awl=きり; 스크레이퍼=scraper=スクレーパー; 손도끼=hatchet=手斧; 장도리=claw hammer=釘抜きハンマー; 지렛대=pry bar=てこ; 철물=hardware=金物
벽돌=bricks=レンガ; 자갈=gravel=砂利; 석재=stone=石材; 스프링=springs=ばね; 밸브=valves=バルブ; 베어링=bearings=ベアリング; 모터=motors=モーター; 계측기=measuring instruments=計測器
산업용품=industrial supplies=工業用品; 방청=rust prevention=防錆; 방청제=rust inhibitor=防錆剤; 녹방지=rust prevention=錆止め; 안전벨트=safety harness=安全帯; 습도계=hygrometer=湿度計
소음계=sound level meter=騒音計; 유량계=flow meter=流量計; 압력계=pressure gauge=圧力計; 금속탐지기=metal detector=金属探知機; 용접=welding=溶接; 센서=sensors=センサー
온도센서=temperature sensors=温度センサー; 온도조절기=thermostat=サーモスタット; 공업용품=industrial supplies=工業用品; 접착=adhesive=接着; 에폭시=epoxy=エポキシ; 콤프레셔=air compressor=コンプレッサー
핸드카트=hand truck=台車; 리어카=hand cart=リヤカー; 측정기=measuring device=測定器; 산업안전용품=safety equipment=安全用品; 공구상=tool shop=工具店; 철물점=hardware store=金物店
녹방지테이프=anti-rust tape=防錆テープ; 방청테이프=anti-rust tape=防錆テープ; 절연테이프=electrical tape=絶縁テープ; 방수테이프=waterproof tape=防水テープ; 덕트테이프=duct tape=ダクトテープ
# products-home-lighting
조명=light,lighting,lamp=照明; 전구=light bulb=電球; 스탠드=desk lamp,floor lamp=スタンドライト,デスクライト; 스탠드조명=floor lamp,desk lamp=スタンドライト; 장스탠드=floor lamp=フロアランプ
무드등=mood light,night light=ムードライト,間接照明; 수면등=night light=ナイトライト; 취침등=night light=ナイトライト; 수유등=nursing light,night light=授乳ライト; 램프=lamp=ランプ
전등=light,lamp=照明; 형광등=fluorescent light=蛍光灯; 거실등=living room light,ceiling light=シーリングライト; 손전등=flashlight=懐中電灯; 후레쉬=flashlight=懐中電灯
센서등=motion sensor light=センサーライト; 샹들리에=chandelier=シャンデリア; 네온사인=neon sign=ネオンサイン; 독서등=reading light,book light=読書灯; 간접조명=accent lighting,LED strip=間接照明
레일조명=track lighting=ダクトレール; 태양광조명=solar light=ソーラーライト; 정원등=garden light,landscape lighting=ガーデンライト; 가로등=street light=街灯; 식탁등=pendant light=ペンダントライト
펜던트조명=pendant light=ペンダントライト; 천장등=ceiling light=シーリングライト; 벽등=wall light=ウォールライト; 매입등=recessed light=埋込照明; 북라이트=book light=ブックライト
스포트라이트=spotlight=スポットライト; 투광등=floodlight=投光器; 투광기=floodlight=投光器; 네온등=neon light=ネオンライト; 백열전구=incandescent bulb=白熱電球; 야간등=night light=常夜灯
호롱불=oil lamp=ランプ; 초롱=lantern=提灯; 연등=lotus lantern=提灯; 워크라이트=work light=作業灯; 보안등=security light=防犯灯
# products-home-garden
화분=planter,flower pot,plant pot=植木鉢,プランター; 삽=shovel=シャベル,スコップ; 모종삽=garden trowel,trowel=移植ごて,スコップ; 호미=garden hoe,hand hoe=草取り鎌; 비료=fertilizer=肥料
씨앗=seeds=種,種子; 모종=seedling=苗; 흙=potting soil=培養土; 배양토=potting mix,potting soil=培養土; 분갈이흙=potting soil=培養土; 물뿌리개=watering can=じょうろ
분무기=spray bottle,plant mister=霧吹き; 호스=garden hose=ホース; 잔디=lawn,grass=芝生; 인조잔디=artificial grass,artificial turf=人工芝; 잔디깎이=lawn mower=芝刈り機
예초기=string trimmer,weed eater=草刈り機; 전지가위=pruning shears=剪定ばさみ; 전정가위=pruning shears=剪定ばさみ; 식물재배기=indoor garden,hydroponic garden=水耕栽培キット
식물등=grow light=植物育成ライト; 온실=greenhouse=温室; 파라솔=patio umbrella=パラソル; 농기구=farm tools,garden tools=農具; 원예용품=gardening supplies,garden tools=園芸用品
텃밭=vegetable garden=家庭菜園; 농약=pesticide=農薬; 제초제=weed killer,herbicide=除草剤; 화초=houseplant=観葉植物; 식물=plant,houseplant=植物,観葉植物; 관엽식물=houseplant=観葉植物
다육식물=succulent=多肉植物; 다육이=succulent=多肉植物; 선인장=cactus,cacti=サボテン; 난초=orchid=蘭; 분재=bonsai=盆栽; 반려식물=houseplant=観葉植物; 묘목=sapling,young tree=苗木
정원용품=garden supplies=ガーデニング用品; 울타리=fence=フェンス; 퇴비=compost=堆肥; 퇴비통=composter=コンポスト; 갈퀴=rake=レーキ,熊手; 스프링클러=sprinkler=スプリンクラー; 어닝=awning=オーニング
분수=fountain=噴水; 제설기=snow blower=除雪機; 눈삽=snow shovel=雪かき; 트랙터=tractor=トラクター; 농기계=farm equipment=農機具; 새집=birdhouse=巣箱
수경재배기=hydroponic,indoor garden=水耕栽培; 스마트팜=smart farm,vertical farming=スマート農業,植物工場; 공기정화식물=air-purifying plants=空気清浄植物; 나무=tree,wood=木
꽃씨=flower seeds=花の種; 화분받침=plant saucer,plant stand=鉢受け皿; 이끼=moss=苔; 원예=gardening=園芸,ガーデニング; 소나무=pine tree=松の木; 대나무=bamboo=竹; 가지치기=pruning=剪定
식물키우기=houseplants,plant care=植物を育てる,観葉植物; 꽃키우기=growing flowers=花を育てる; 상추키우기=growing lettuce,home vegetable garden=家庭菜園
채소키우기=home vegetable garden=家庭菜園; 분갈이=repotting,potting=植え替え; 종자=seeds=種子; 종묘=seedlings=種苗; 구근=bulbs=球根; 절화=cut flowers=切り花; 관상수=ornamental trees=観賞樹
조경수=landscape trees=造園樹木; 유실수=fruit trees=果樹; 목초=grass=牧草; 토피어리=topiary=トピアリー; 화훼=flowers and plants=花き; 상토=potting soil=培養土; 작물=crops=作物
농작물=crops=農作物; 재배=growing plants=栽培; 농업=farming,agriculture=農業; 농사=farming=農業; 영농=farming=営農; 정밀농업=precision farming=精密農業; 괭이=hoe=くわ
화분대=plant stand=植木鉢スタンド; 새둥지=birdhouse=巣箱; 육묘=seedling growing=育苗; 임업=forestry=林業; 비닐하우스=greenhouse=ビニールハウス; 농장=farm=農場; 애그테크=agtech=アグリテック
식물공장=vertical farm=植物工場; 식물재배=growing plants=植物栽培; 버섯재배=mushroom growing kit=きのこ栽培; 수경재배=hydroponic,hydroponics=水耕栽培
주말농장=allotment,community garden=市民農園; 농부=farmer,farmers=農家; 농민=farmer,farmers=農家; 농가=farm,farmers=農家; 잡초=weed,weeds=雑草
# products-home-bath-fixtures
샤워기=shower head=シャワーヘッド; 샤워헤드=shower head=シャワーヘッド; 필터샤워기=filtered shower head=浄水シャワーヘッド; 샤워필터=shower filter=浄水シャワー; 수전=faucet=水栓,蛇口; 수도꼭지=faucet=蛇口,水栓
변기=toilet=便器,トイレ; 변기커버=toilet seat cover=便座カバー; 욕조=bathtub=浴槽,バスタブ; 반신욕조=soaking tub=バスタブ; 이동식욕조=portable bathtub=ポータブルバスタブ; 세면대=bathroom sink=洗面台
싱크대=kitchen sink=シンク; 샤워커튼=shower curtain=シャワーカーテン; 욕실매트=bath mat=バスマット; 욕실용품=bathroom accessories=バス用品; 욕실선반=bathroom shelf,shower caddy=バスラック
칫솔걸이=toothbrush holder=歯ブラシホルダー; 비누받침=soap dish=ソープディッシュ,石鹸置き; 비누통=soap dish=ソープディッシュ
# products-home-paper
휴지=toilet paper=トイレットペーパー; 두루마리휴지=toilet paper=トイレットペーパー; 화장지=toilet paper=トイレットペーパー; 티슈=tissue,facial tissue=ティッシュ; 각티슈=facial tissue=ボックスティッシュ
미용티슈=facial tissue=ティッシュペーパー; 키친타월=paper towel,kitchen towel=キッチンペーパー; 키친타올=paper towel,kitchen towel=キッチンペーパー; 페이퍼타월=paper towel=ペーパータオル
냅킨=napkin=紙ナプキン; 위생용품=hygiene products,toiletries=衛生用品
# products-home-water-purifiers
정수기=water purifier,water filter=浄水器; 얼음정수기=ice water purifier=製氷機能付き浄水器; 냉온수기=water dispenser=ウォーターサーバー; 정수필터=water filter=浄水フィルター
간이정수기=water filter pitcher=ポット型浄水器; 생수통=water dispenser bottle=ウォーターサーバー; 연수기=water softener=軟水器; 이온수기=water ionizer=整水器
수소수기=hydrogen water generator=水素水生成器; 정수장치=water purifier=浄水装置; 담수화=desalination=淡水化; 수처리=water treatment=水処理; 필터=filter=フィルター; 수돗물=tap water=水道水
녹물=rusty water=赤水
# products-home-bidets
비데=bidet=ウォシュレット,温水洗浄便座
# products-home-emergency
방재용품=emergency supplies=防災グッズ; 재난용품=emergency supplies,disaster kit=防災グッズ; 생존가방=emergency kit,bug-out bag=防災セット; 재난가방=emergency kit=防災セット
구호키트=emergency kit=防災セット; 소화포=fire blanket=消火布; 완강기=escape ladder=避難はしご; 방독면=gas mask=ガスマスク; 일산화탄소경보기=carbon monoxide detector=一酸化炭素警報器
# products-home
생활용품=household essentials,household items,household goods=生活用品,日用品; 생필품=household essentials,everyday essentials=日用品,生活必需品; 리빙용품=home goods=生活雑貨
살림용품=household items=家事グッズ; 자취용품=apartment essentials,dorm essentials=一人暮らしグッズ
`;
export default words;
