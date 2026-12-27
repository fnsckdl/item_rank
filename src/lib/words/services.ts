// Shops, places and work done for others.
// "# market", then 한국어=English,…=日本語,…
const words = `
# services-home-landscaping
인조잔디=artificial grass,artificial turf=人工芝; 조경=landscaping=造園,外構; 정원=garden,landscaping=庭,ガーデン; 정원관리=lawn care,garden maintenance=庭の手入れ
벌초=grass cutting,grave care=草刈り代行,墓掃除; 잡초제거=weed removal=草むしり; 가드닝=gardening=ガーデニング; 옥상정원=rooftop garden=屋上庭園; 수목=trees=樹木; 전지=battery,pruning=電池,剪定
잔디시공=lawn installation=芝張り
# services-beauty-nails
젤네일=gel nail=ジェルネイル; 네일=nail=ネイル; 네일아트=nail art=ネイルアート; 네일샵=nail salon=ネイルサロン; 페디큐어=pedicure=ペディキュア,フットネイル; 패디=pedicure=ペディキュア,フットネイル
내성발톱=ingrown toenail=巻き爪
# services-home-locksmith
도어락=smart lock,door lock=スマートロック; 열쇠=locksmith,key=鍵; 열쇠집=locksmith=鍵屋; 금고=safe=金庫; 문열기=lockout service,locksmith=鍵開け,開錠
# services-home-security
CCTV=security camera,CCTV=防犯カメラ; 홈시큐리티=home security=ホームセキュリティ; 경비=security guard=警備; 방범=home security=防犯; 경호=bodyguard=ボディーガード
무인경비=security system=機械警備; 소방=fire safety=消防; 소방시설=fire protection systems=消防設備; 화재예방=fire prevention=火災予防; 경보기=alarm=警報器; 산업안전=workplace safety=労働安全
안전관리=safety management=安全管理; 재난안전=disaster safety=防災; 방재=disaster prevention=防災; 산업재해예방=workplace safety=労災防止; 소방설비=fire protection systems=消防設備
안전=safety=安全,防犯; 보안=security=セキュリティ; 호신=personal safety=防犯; 스토킹=stalking,personal safety=ストーカー; 화재=fire,fire safety=火災; 도둑=burglar,burglary=泥棒
지진=earthquake=地震; 침입=break-in,intruder=侵入
# products-books
LP=vinyl record,LP=レコード; 음반=album,vinyl,CD=CD,レコード; 블루레이=Blu-ray=ブルーレイ; 전집=box set,book set=全集; CD=CD=CD; DVD=DVD=DVD; 서적=books=書籍; 도서=books=図書
# places-entertainment
수족관=aquarium=水族館,アクアリウム; 노래방=karaoke=カラオケ; 코인노래방=karaoke booth=カラオケ; 방탈출=escape room=脱出ゲーム; 방탈출카페=escape room=脱出ゲーム; 오락실=arcade=ゲームセンター
게임장=arcade=ゲームセンター; 피시방=internet cafe,gaming cafe=ネットカフェ; PC방=internet cafe,gaming cafe=ネットカフェ; 만화카페=comic cafe,manga cafe=漫画喫茶
만화방=comic cafe,manga cafe=漫画喫茶; 보드게임카페=board game cafe=ボードゲームカフェ; 키즈카페=kids cafe,indoor playground=キッズカフェ,室内遊び場; 실내놀이터=indoor playground=室内遊び場
놀이터=playground=遊び場,公園; 놀이공원=amusement park,theme park=遊園地,テーマパーク; 테마파크=theme park=テーマパーク; 워터파크=water park=ウォーターパーク; 볼링장=bowling alley=ボウリング場
당구장=billiards,pool hall=ビリヤード場; 영화관=movie theater=映画館; 극장=theater=劇場; 공연장=concert hall,performance venue=ライブハウス,劇場; 클럽=club,nightclub=クラブ
인형뽑기=claw machine=クレーンゲーム; 뽑기방=claw machine=クレーンゲーム; VR체험관=VR arcade=VR体験施設; 체험관=experience center=体験施設; 동물원=zoo=動物園; 아쿠아리움=aquarium=水族館
전시회=exhibition=展示会,展覧会; 전시장=exhibition hall=展示場; 점집=fortune teller=占い; 사격장=shooting range=射撃場; 카지노=casino=カジノ; 스트레스풀기=stress relief=ストレス発散
인형극=puppet show=人形劇; 보물찾기=treasure hunt,scavenger hunt=宝探し; 유원지=amusement park=遊園地; 오락장=arcade=ゲームセンター; 게임방=PC bang,gaming cafe=ネットカフェ
놀이시설=play facility=遊び場,遊戯施設; 체험농장=hands-on farm,farm experience=体験農園; 농장체험=farm experience=農業体験,農園体験; 농가체험=farm experience=農家体験; 데이트=date,dating=デート
영화=movie=映画; 놀이=play=遊び; 이색체험=unique experiences,things to do=体験; 노래자랑=karaoke,singing contest=カラオケ大会; 놀거리=things to do=遊び; 레저=leisure=レジャー
여가=leisure,free time=余暇
# services-food
배달음식=food delivery=フードデリバリー,出前; 음식배달=food delivery=フードデリバリー,出前; 반찬=side dish,side dishes=おかず,惣菜; 반찬가게=side dish shop,deli=惣菜店,お惣菜
도시락=lunch box,bento,meal delivery=弁当,お弁当; 도시락배달=meal delivery,lunch delivery=宅配弁当; 밀키트=meal kit=ミールキット; 식단=meal plan,meal delivery=食事管理,献立
식단도시락=meal prep,meal delivery=宅配弁当; 새벽배송=grocery delivery,early morning delivery=早朝配送,ネットスーパー; 장보기=grocery delivery,grocery shopping=ネットスーパー,買い物代行
집밥=home-cooked meal=家庭料理,作り置き; 구내식당=cafeteria,corporate catering=社員食堂; 채소가게=greengrocer,produce store=八百屋; 과일가게=fruit shop=果物屋; 정육점=butcher shop=精肉店
생선가게=fish market=鮮魚店; 점심=lunch=ランチ,昼食,お昼; 저녁=dinner=夕食,ディナー; 끼니=meal,meals=食事; 식사=meal,meals=食事; 슈퍼마켓=supermarket,grocery store=スーパー
편의점=convenience store=コンビニ; 마트=supermarket,grocery store=スーパー; 저염식=low sodium=減塩; 요리=cooking,recipe=料理,レシピ; 급식=school lunch,meal service=給食
야식=late-night snack,late night food=夜食; 건강식단=healthy meals,meal prep=健康食,宅食
# services-restaurant-brands
치킨=fried chicken=フライドチキン,韓国チキン; 치킨집=fried chicken restaurant,fried chicken=フライドチキン店,フライドチキン; 닭강정=sweet and spicy fried chicken=タッカンジョン; 피자=pizza=ピザ
피자집=pizza,pizzeria=ピザ; 햄버거=hamburger,burger=ハンバーガー; 버거=burger=バーガー; 수제버거=gourmet burger,burger=グルメバーガー; 샌드위치=sandwich,sandwiches=サンドイッチ
토스트=toast=トースト; 떡볶이집=tteokbokki=トッポギ; 분식=Korean snack food,street food=軽食; 분식집=snack bar,street food=軽食; 마라탕=malatang=麻辣湯,マーラータン
족발=pig's feet,jokbal=豚足; 보쌈=boiled pork,bossam=ポッサム; 핫도그집=corn dog,hot dog=ホットドッグ; 탕후루=tanghulu=タンフル; 붕어빵=taiyaki,fish-shaped pastry=たい焼き
호떡=hotteok,sweet pancake=ホットク; 샐러드가게=salad bar=サラダ専門店; 샐러드바=salad bar=サラダバー; 프랜차이즈=franchise=フランチャイズ,チェーン; 외식=dining out,restaurant=外食
# places-dining
식당=restaurant=レストラン,飲食店; 맛집=restaurant=人気店,グルメ; 레스토랑=restaurant=レストラン; 음식점=restaurant=飲食店; 밥집=restaurant,diner=食堂,定食屋; 뷔페=buffet=ビュッフェ,食べ放題
술집=bar,pub=居酒屋,バー; 호프집=pub,beer hall=居酒屋,ビアホール; 포차=pub,street food stall=屋台,居酒屋; 포장마차=street food stall=屋台; 바=bar=バー; 와인바=wine bar=ワインバー
이자카야=izakaya=居酒屋; 푸드트럭=food truck=キッチンカー; 푸드코트=food court=フードコート; 비건식당=vegan restaurant=ヴィーガンレストラン; 비건레스토랑=vegan restaurant=ヴィーガンレストラン
혼밥=solo dining=おひとりさま; 샤브샤브=shabu shabu,hot pot=しゃぶしゃぶ; 훠궈=hot pot=火鍋; 쌀국숫집=pho=フォー; 바비큐=barbecue,bbq=バーベキュー,BBQ; 바베큐=barbecue,bbq=バーベキュー,BBQ
튀김=fried food,tempura=揚げ物,天ぷら; 감자튀김=french fries,fries=フライドポテト; 순대=korean blood sausage=スンデ; 월남쌈=spring rolls=生春巻き; 점심=lunch=ランチ,昼食,お昼
저녁=dinner=夕食,ディナー; 칵테일바=cocktail bar=カクテルバー; LP바=vinyl bar,listening bar=レコードバー,ミュージックバー; 위스키바=whiskey bar=ウイスキーバー; 재즈바=jazz bar=ジャズバー
루프탑바=rooftop bar=ルーフトップバー; 루프탑=rooftop=ルーフトップ,屋上; 주점=pub=居酒屋; 요식업=restaurant business=飲食業; 노점=street food stall=屋台; 간이식당=snack bar=食堂
메뉴=menu,menus=メニュー; 술자리=drinking,drinks=飲み会; 데이트코스=date ideas,date spots=デートコース
# places-dining-korean
한식=Korean food=韓国料理; 한식당=Korean restaurant=韓国料理店; 한정식=Korean set meal=韓定食; 고깃집=Korean barbecue,barbecue restaurant=焼肉
고기집=Korean barbecue,barbecue restaurant=焼肉; 삼겹살=pork belly=サムギョプサル; 갈비=galbi,short ribs=カルビ; 곱창=intestines,gopchang=ホルモン; 불고기=bulgogi=プルコギ
닭갈비=dakgalbi=タッカルビ; 국밥=rice soup,gukbap=クッパ; 국밥집=rice soup,gukbap=クッパ; 해장국=hangover soup=ヘジャンクク; 설렁탕=ox bone soup=ソルロンタン
삼계탕=samgyetang,ginseng chicken soup=参鶏湯; 갈비탕=short rib soup=カルビタン; 찌개=stew=チゲ; 김치찌개=kimchi stew=キムチチゲ; 된장찌개=soybean paste stew=テンジャンチゲ
순두부찌개=soft tofu stew=スンドゥブ; 부대찌개=army stew=プデチゲ; 비빔밥=bibimbap=ビビンバ; 냉면=cold noodles,naengmyeon=冷麺; 칼국수=knife-cut noodles,kalguksu=カルグクス
막국수=buckwheat noodles=そば; 떡국=rice cake soup=トックク; 파전=scallion pancake=チヂミ; 부침개=Korean pancake=チヂミ; 횟집=seafood restaurant,sashimi=海鮮料理,刺身
조개구이=grilled shellfish=焼き貝; 장어=eel=うなぎ; 백반=home-style meal=定食; 볶음=stir-fry=炒め物
# places-dining-japanese
일식=Japanese food=和食,日本料理; 일식당=Japanese restaurant=和食店; 초밥=sushi=寿司; 스시=sushi=寿司; 회전초밥=conveyor belt sushi=回転寿司; 회=sashimi=刺身; 라멘=ramen=ラーメン
우동=udon=うどん; 소바=soba=そば; 돈카츠=tonkatsu=とんかつ; 덮밥=rice bowl,donburi=丼; 텐동=tempura bowl=天丼; 오마카세=omakase=おまかせ; 오코노미야키=okonomiyaki=お好み焼き
타코야키=takoyaki=たこ焼き
# places-dining-chinese
중식=Chinese food=中華料理; 중식당=Chinese restaurant=中華料理店; 중국집=Chinese restaurant=中華料理店; 짜장면=jajangmyeon,black bean noodles=ジャージャー麺
자장면=jajangmyeon,black bean noodles=ジャージャー麺; 짬뽕=spicy seafood noodle soup=ちゃんぽん; 탕수육=sweet and sour pork=酢豚; 딤섬=dim sum=点心; 마라샹궈=mala xiang guo=麻辣香鍋
양꼬치=lamb skewers=羊肉串
# places-dining-western
양식=Western food=洋食; 양식당=Western restaurant=洋食店; 파스타=pasta=パスタ; 스파게티=spaghetti,pasta=スパゲッティ; 스테이크=steak=ステーキ; 리조또=risotto=リゾット; 브런치=brunch=ブランチ
오므라이스=omurice,omelette rice=オムライス; 타코=taco=タコス; 부리또=burrito=ブリトー; 케밥=kebab=ケバブ; 카레=curry=カレー; 커리=curry=カレー
# places-cafes
카페=cafe,coffee shop=カフェ; 커피숍=coffee shop,cafe=カフェ,喫茶店; 커피전문점=coffee shop,cafe=コーヒーショップ; 디저트카페=dessert cafe=スイーツカフェ; 찻집=tea house=喫茶店,茶屋
빵=bread,baked goods=ベーカリー,パン屋; 빵집=bakery,bakeries=パン屋,ベーカリー; 베이커리=bakery,bakeries=ベーカリー,パン屋; 제과점=bakery,bakeries,patisserie=洋菓子店,ケーキ屋
식빵=bread,sandwich bread=食パン; 소금빵=salt bread=塩パン; 베이글=bagel=ベーグル; 크루아상=croissant=クロワッサン; 도넛=donut,doughnut=ドーナツ; 도너츠=donut,doughnut=ドーナツ
꽈배기=twisted donut=ねじりドーナツ; 케이크=cake=ケーキ; 케익=cake=ケーキ; 레터링케이크=custom cake,lettering cake=オーダーケーキ; 주문제작케이크=custom cake=オーダーケーキ; 컵케이크=cupcake=カップケーキ
치즈케이크=cheesecake=チーズケーキ; 롤케이크=roll cake,Swiss roll=ロールケーキ; 쿠키=cookie=クッキー; 마카롱=macaron=マカロン; 와플=waffle=ワッフル; 팬케이크=pancake=パンケーキ; 핫케이크=pancake=ホットケーキ
타르트=tart=タルト; 파이=pie=パイ; 스콘=scone=スコーン; 푸딩=pudding=プリン; 티라미수=tiramisu=ティラミス; 크로플=croffle=クロッフル; 츄러스=churro,churros=チュロス; 휘낭시에=financier=フィナンシェ
마들렌=madeleine=マドレーヌ; 카스테라=castella,sponge cake=カステラ; 호두과자=walnut pastry=くるみ饅頭; 찹쌀떡=mochi=大福,餅; 디저트=dessert=デザート,スイーツ
비건빵=vegan bread,vegan bakery=ヴィーガンパン; 버블티=bubble tea,boba=タピオカ; 라떼=latte=ラテ; 애견카페=dog cafe=ドッグカフェ; 강아지카페=dog cafe=ドッグカフェ; 고양이카페=cat cafe=猫カフェ
떡집=rice cake shop=餅屋,和菓子店; 떡카페=rice cake cafe=和菓子カフェ; 무인카페=unmanned cafe,self-service cafe=無人カフェ; 로봇카페=robot cafe,robot barista=ロボットカフェ
머핀=muffin=マフィン; 에그타르트=egg tart=エッグタルト; 찐빵=steamed bun=蒸しパン,あんまん; 호빵=steamed bun=中華まん; 계란빵=egg bread=ケランパン; 바게트=baguette=バゲット; 크로와상=croissant=クロワッサン
치아바타=ciabatta=チャバタ; 브라우니=brownie=ブラウニー; 빙수집=shaved ice shop=かき氷店; 아메리카노=Americano=アメリカーノ; 에스프레소=espresso=エスプレッソ; 핫초코=hot chocolate=ココア
코코아=cocoa,hot chocolate=ココア; 파르페=parfait=パフェ; 슈크림=cream puffs=シュークリーム; 크레이프=crepes=クレープ; 에클레어=eclairs=エクレア; 브리오슈=brioche=ブリオッシュ; 사워도우=sourdough=サワードウ
페이스트리=pastries=ペイストリー; 시나몬롤=cinnamon rolls=シナモンロール; 소보루=soboro bread=そぼろパン; 밀푀유=mille-feuille=ミルフィーユ; 카스타드=custard=カスタード; 추로스=churros=チュロス
크럼블=crumble=クランブル; 카푸치노=cappuccino=カプチーノ; 프라페=frappe=フラッペ
# places-study-cafes
스터디카페=study cafe=自習室,勉強カフェ; 독서실=study room=自習室; 스터디룸=study room rental,study room=レンタル自習室,自習室; 공부방=after-school study room,tutoring center=学習塾,自習室
# places-workspaces
공유오피스=coworking space,shared office=シェアオフィス,コワーキングスペース; 코워킹스페이스=coworking space=コワーキングスペース; 사무실=office,office space=オフィス; 회의실=meeting room=会議室
공간대여=space rental,venue rental=レンタルスペース; 파티룸=party room,event space=パーティールーム,レンタルスペース; 비상주사무실=virtual office=バーチャルオフィス
공유주방=shared kitchen,commercial kitchen=シェアキッチン; 연습실=practice room,rehearsal studio=練習スタジオ; 작업실=studio,workspace=アトリエ,作業場; 녹음실=recording studio=録音スタジオ
촬영스튜디오=photo studio rental=撮影スタジオ; 작업공간=workspace=ワークスペース; 업무공간=workspace,office space=ワークスペース
# events-entertainment
공연=show,performance=公演,ライブ; 이벤트=event=イベント; 축제=festival=フェスティバル,お祭り; 콘서트=concert=コンサート,ライブ; 페스티벌=festival=フェスティバル; 연극=theater,play=演劇,芝居
내한공연=concert tour=来日公演; 불꽃축제=fireworks festival=花火大会; 뮤직페스티벌=music festival=音楽フェス; 뮤지션=musician=ミュージシャン; 가수=singer=歌手
연예기획사=talent agency,entertainment agency=芸能事務所; 버스킹=busking,street performance=路上ライブ; 뮤지컬=musicals=ミュージカル
# places-cultural
공연=show,performance=公演,ライブ; 박물관=museum=博物館; 미술관=art museum,art gallery=美術館; 갤러리=gallery,art gallery=ギャラリー; 도서관=library,libraries=図書館
연극=theater,play=演劇,芝居; 명소=attraction,landmark=名所; 소극장=small theater=小劇場; 공예품전시=craft exhibition=工芸展; 유적=historic site=遺跡; 유적지=historic site=遺跡
향토사=local history=郷土史; 향토문화=local culture=郷土文化; 전시=exhibitions=展覧会; 뮤지컬=musicals=ミュージカル; 예술=art,arts=芸術; 전통문화=traditional culture=伝統文化
문화재=cultural heritage=文化財; 미술작품=artwork,art=美術品; 예술가=artist,artists=芸術家; 관람=viewing,exhibitions=観覧
# places-shopping
백화점=department store=百貨店,デパート; 쇼핑몰=shopping mall=ショッピングモール; 아울렛=outlet mall=アウトレット; 시장=market=市場; 전통시장=traditional market=市場
서점=bookstore,bookshop=書店,本屋; 책방=bookstore,bookshop=書店,本屋; 독립서점=independent bookstore=独立系書店; 헌책방=used bookstore=古本屋
팝업스토어=pop-up store,pop-up shop=ポップアップストア; 기념품=souvenir=お土産; 기념품가게=souvenir shop=お土産屋; 면세점=duty-free shop=免税店
제로웨이스트샵=zero waste store,refill shop=ゼロウェイストショップ,量り売り; 리필샵=refill shop,refill store=量り売り; 슈퍼마켓=supermarket,grocery store=スーパー
편의점=convenience store=コンビニ; 마트=supermarket,grocery store=スーパー; 상점=shop,store=お店,ショップ; 잡화점=variety store,general store=雑貨店; 슈퍼=supermarket=スーパー
드럭스토어=drugstore=ドラッグストア; 할인마트=discount store=ディスカウントストア
# content-online
서점=bookstore,bookshop=書店,本屋; 책방=bookstore,bookshop=書店,本屋; 독립서점=independent bookstore=独立系書店; 헌책방=used bookstore=古本屋; 아티클=article,articles=記事
롱폼=longform=長文記事; 매거진=magazine=マガジン,雑誌; 웹진=online magazine=ウェブマガジン; 독서=reading,book=読書; 책추천=book recommendations=本のおすすめ
# software-ecommerce-secondhand
빈티지샵=vintage shop,thrift store=古着屋; 구제샵=vintage shop,thrift store=古着屋; 중고거래=secondhand marketplace,used goods=フリマ,中古売買; 중고책=used books=古本
중고옷=secondhand clothes,thrift=古着; 중고의류=secondhand clothes,thrift=古着; 중고명품=pre-owned luxury,luxury resale=中古ブランド品; 중고가구=used furniture=中古家具
중고가전=used appliances,refurbished appliances=中古家電; 중고폰거래=used phones=中古スマホ; 리셀=resale,resell=転売,リセール; 벼룩시장=flea market=フリーマーケット
플리마켓=flea market=フリーマーケット; 무료나눔=free stuff,giveaway=無料譲渡; 물물교환=barter,swap=物々交換; 헌옷=used clothes=古着; 헌옷수거=clothing donation,used clothing pickup=古着回収
중고장터=secondhand marketplace=フリマ; 폐휴대폰=old phones,used phones=中古スマホ,不用スマホ; 헌책=used books,secondhand books=古本; 고철=scrap metal=鉄くず,スクラップ
옥션=auction=オークション; 리세일=resale=リセール; 중고=secondhand,used=中古; 경매=auction=オークション; 티켓양도=ticket resale=チケット譲渡; 기프티콘=gift card,gift voucher=ギフト券
# places-sports
체육관=gym,sports center=体育館,ジム; 수영장=swimming pool=プール; 축구장=soccer field=サッカー場; 풋살장=futsal court=フットサル場; 테니스장=tennis court=テニスコート
배드민턴장=badminton court=バドミントンコート; 탁구장=table tennis club=卓球場; 야구장=baseball stadium,batting cage=野球場; 스크린야구장=virtual baseball,batting cage=バッティングセンター
스키장=ski resort=スキー場; 승마장=riding stable=乗馬クラブ; 승마=horse riding=乗馬; 아이스링크=ice rink=スケートリンク; 롤러장=roller rink=ローラースケート場; 양궁장=archery range=アーチェリー場
낚시터=fishing spot=釣り堀; 실내낚시터=indoor fishing=釣り堀; 서핑샵=surf shop=サーフショップ; 경기장=stadium=競技場; 체육=sports=体育; 체육시설=sports facility=体育施設,スポーツ施設
스포츠센터=sports center=スポーツセンター; 빙상장=ice rink=スケートリンク; 스케이트장=ice rink=スケートリンク
# places-accommodations
숙소=accommodation,hotel=宿,宿泊施設; 숙박=accommodation,lodging=宿泊; 호텔=hotel=ホテル
펜션=vacation rental,pension,cabin,cottage,inn,bed and breakfast=ペンション,コテージ,貸別荘; 풀빌라=pool villa,private pool,villa=プールヴィラ,プール付き
민박=guesthouse,homestay,bed and breakfast=民宿; 게스트하우스=guesthouse,hostel=ゲストハウス; 호스텔=hostel=ホステル; 모텔=motel=モーテル; 리조트=resort=リゾート
에어비앤비=Airbnb,vacation rental=民泊,Airbnb; 한옥스테이=hanok stay,traditional house stay=古民家宿; 템플스테이=temple stay=宿坊
한달살기=long-term stay,monthly rental=マンスリー,長期滞在; 캡슐호텔=capsule hotel=カプセルホテル; 농가민박=farm stay=農家民宿; 여관=inn=旅館; 여인숙=inn=宿; 콘도=condo hotel=コンドミニアム
# places-campsites
캠핑장=campground,campsite=キャンプ場; 글램핑=glamping=グランピング; 카라반=caravan,RV park=トレーラーハウス; 오토캠핑장=car camping site,campground=オートキャンプ場; 차박=car camping=車中泊
야영장=campground,campsite=キャンプ場; 글램핑장=glamping site=グランピング場; 캠핑=camping=キャンプ
# services-home-cleaning
청소=cleaning,cleaner=掃除,クリーニング; 집청소=house cleaning=ハウスクリーニング; 입주청소=move-in cleaning,move-out cleaning=入居前クリーニング; 이사청소=move-out cleaning=引越し掃除
에어컨청소=air conditioner cleaning,AC cleaning=エアコンクリーニング; 사무실청소=office cleaning=オフィス清掃; 특수청소=hoarding cleanup,biohazard cleanup=特殊清掃
유품정리=estate cleanout=遺品整理; 가사도우미=housekeeper,maid service=家事代行; 가사노동=housework=家事代行; 집안일=housework,chores=家事; 가사=housework,housekeeping=家事
정리수납=home organizing,professional organizer=整理収納; 정리정돈=organizing,declutter=片付け; 설거지=dishwashing=皿洗い; 홈클리닝=house cleaning=ハウスクリーニング
분리수거=recycling=ゴミ分別; 쓰레기=trash,garbage=ゴミ; 폐기물=waste,junk removal=不用品回収,廃棄物; 대형폐기물=junk removal,bulky waste=粗大ゴミ,不用品回収
폐가구=junk removal,furniture removal=不用品回収; 폐가전=appliance disposal,e-waste=不用家電回収,家電回収; 폐지=waste paper=古紙; 폐건전지=used batteries=使用済み電池
집치우기=house cleaning=家の片付け; 방치우기=room cleaning=部屋の片付け; 쓰레기버리기=trash pickup,trash removal=ゴミ出し; 세척=cleaning,washing=洗浄,クリーニング; 쓰레기처리=junk removal=不用品回収
폐기물처리=waste disposal=廃棄物処理; 건물청소=building cleaning=ビル清掃; 위생관리=hygiene management=衛生管理; 고물상=scrap dealer=スクラップ業者; 정리=organizing,declutter=片付け,整理
재활용=recycling=リサイクル; 플라스틱=plastic recycling=プラスチック; 페트병=bottle recycling=ペットボトル; 쓰레기수거=trash pickup,junk removal=ゴミ回収; 분리배출=recycling=分別,リサイクル
# services-home-laundry
세탁=laundry,dry cleaning=クリーニング,洗濯; 빨래=laundry=洗濯; 세탁소=dry cleaner,laundry service=クリーニング店; 빨래방=laundromat=コインランドリー; 코인빨래방=laundromat=コインランドリー
무인빨래방=laundromat=コインランドリー; 운동화세탁=shoe cleaning=靴クリーニング; 신발세탁=shoe cleaning=靴クリーニング; 운동화빨래방=shoe cleaning=靴クリーニング
이불빨래=comforter cleaning,bedding laundry=布団クリーニング; 옷수선=clothing alterations,tailoring=お直し,洋服直し; 구두수선=shoe repair=靴修理; 구두닦이=shoe shine=靴磨き
수선=alterations,clothing repair,mending=お直し,修繕; 리폼=upcycling,alterations,restyling=リメイク,リフォーム; 클리닝=dry cleaning=クリーニング
# services-home-plumbing
배관=plumbing,plumber=配管; 하수구=drain,sewer=排水管,排水口; 누수=water leak,leak detection=水漏れ; 수도=plumbing,water pipe=水道; 변기막힘=clogged toilet=トイレつまり
싱크대막힘=clogged sink=排水溝つまり; 변기뚫기=unclog toilet,drain cleaning=トイレつまり; 하수구뚫기=drain cleaning=排水管つまり; 배수구뚫기=drain cleaning=排水口つまり; 수도관=water pipes=水道管
하수=sewage=下水; 하수도=sewer=下水道; 상하수도=water and sewer=上下水道; 정화조=septic tank=浄化槽; 폐수=wastewater=排水,廃水; 오수=sewage=汚水; 설비=plumbing,facilities=設備
# services-home-electrical
전기공사=electrician,electrical work=電気工事; 전기기사=electrician=電気工事士; 전기수리=electrical repair,electrician=電気工事; 전기배선=electrical wiring=電気配線; 배선=wiring=配線
차단기=circuit breaker=ブレーカー; 전기업체=electrician=電気工事業者; 태양광패널=solar panel=太陽光パネル,ソーラーパネル; 태양광발전=solar power=太陽光発電; 태양광설치=solar installation=太陽光発電の設置
태양광=solar panels=太陽光; 태양열=solar heating=太陽熱; 배전반=electrical panel=配電盤; 전기설비=electrical systems=電気設備; 누전=electrical leak=漏電
조명공사=lighting installation=照明工事; 정전=power outage=停電
# services-home-hvac
에어컨설치=air conditioner installation,AC installation=エアコン取り付け,エアコン工事; 보일러수리=boiler repair=給湯器修理; 보일러설치=boiler installation=給湯器交換
냉난방=HVAC,heating and cooling=空調,冷暖房; 시스템에어컨=ceiling air conditioner,ducted AC=天井埋込エアコン; 에어컨가스=refrigerant recharge=エアコンガス
보일러교체=boiler replacement=給湯器交換; 공조=HVAC=空調; 환기시스템=ventilation system=換気システム; 냉동설비=refrigeration systems=冷凍設備; 온돌=underfloor heating,floor heating=床暖房
# services-home-roofing
지붕=roof,roofing=屋根; 옥상방수=roof waterproofing=屋上防水; 지붕공사=roofing=屋根工事; 방수=waterproofing=防水工事; 옥상=rooftop=屋上; 지붕누수=roof leak=雨漏り; 방수공사=waterproofing=防水工事
# services-home-remodeling
인테리어=interior design,remodeling=リフォーム,内装; 리모델링=remodeling,renovation=リフォーム,リノベーション; 도배=wallpapering,wallpaper installation=壁紙張り替え,クロス張り替え
집수리=home repair,handyman=住宅修繕,リフォーム; 욕실리모델링=bathroom remodel=浴室リフォーム; 주방리모델링=kitchen remodel=キッチンリフォーム; 방음공사=soundproofing=防音工事
방음부스=soundproof booth=防音室,防音ブース; 방음실=soundproof room=防音室; 단열=insulation=断熱; 창호=window replacement=サッシ,窓リフォーム; 샷시=window replacement=サッシ
맞춤가구=custom furniture=オーダー家具; 목공=carpentry,woodworking=木工; 페인트칠=painting=塗装; 타일시공=tile installation=タイル工事
노인주택개조=aging in place,home modification=介護リフォーム; 문=door,doors=ドア,扉; 창문=window,windows=窓; 유리창=window glass,windows=窓ガラス; 유리=glass=ガラス; 벽=wall,walls=壁
천장=ceiling=天井; 마루=flooring,hardwood floor=フローリング; 바닥=floor,flooring=床; 현관=entryway,front door=玄関; 현관문=front door=玄関ドア
중문=interior door,sliding door=間仕切り,室内ドア; 거실=living room=リビング; 욕실=bathroom=浴室,バスルーム; 화장실=toilet,restroom,bathroom=トイレ; 주방=kitchen=キッチン,台所
방수=waterproofing=防水工事; 방음=soundproofing,soundproof=防音; 옥상=rooftop=屋上; 계단=stairs,staircase=階段; 층간소음=noise from upstairs neighbors,floor noise=足音,騒音
집꾸미기=home makeover,interior design=部屋作り,インテリア; 방꾸미기=room makeover,room decor=部屋作り,インテリア; 집고치기=home renovation=リフォーム
하자보수=home repair,defect repair=補修工事; 마룻바닥=hardwood floor=フローリング; 홈스타일링=home styling,interior styling=ホームスタイリング,インテリアコーディネート; 철거=demolition=解体
토목=civil engineering=土木; 토목공사=civil engineering=土木工事; 미장=plastering=左官; 내장재=interior materials=内装材; 목공사=carpentry work=木工事; 엘리베이터=elevator=エレベーター
승강기=elevator=昇降機,エレベーター; 창틀=window frames=窓枠; 새시=window frames=サッシ; 외벽=exterior walls=外壁; 건축자재=building materials=建築資材; 건자재=building materials=建材
시공사=contractor=施工会社; 석면=asbestos removal=アスベスト; 도장공사=painting work=塗装工事; 페인트공사=painting work=塗装工事; 인테리어디자인=interior design=インテリアデザイン
공간디자인=interior design,space design=空間デザイン; 동선=store layout=動線; 공사=construction=工事; 건설=construction=建設; 도배장판=wallpaper and flooring=壁紙と床
방충망=window screen,insect screen=網戸
# services-home-pest-control
방역=pest control,disinfection=害虫駆除,消毒; 해충방제=pest control,exterminator=害虫駆除; 해충퇴치=pest control,exterminator=害虫駆除; 벌레퇴치=pest control,exterminator=害虫駆除
소독=disinfection,sanitizing=消毒; 바퀴벌레퇴치=cockroach exterminator=ゴキブリ駆除; 쥐퇴치=rodent control=ネズミ駆除; 방제=pest control=害虫駆除; 해충=pests,pest control=害虫
벌레=bugs,insects=虫; 바퀴벌레=cockroach,cockroaches,roach=ゴキブリ; 벌레잡기=pest control=害虫駆除; 바퀴벌레잡기=cockroach control=ゴキブリ駆除; 모기잡기=mosquito control=蚊対策,蚊駆除
쥐잡기=rodent control=ネズミ駆除; 구충=pest control=駆除; 퇴치기=repeller=撃退器; 유해동물=wild animal control=害獣; 유해조류=bird control=害鳥; 조류퇴치=bird control=鳥よけ
조류퇴치기=bird repeller=鳥よけ; 야생동물=wildlife control=野生動物; 흰개미=termites=シロアリ; 비둘기=pigeon control=鳩対策; 벌집=beehive removal=蜂の巣; 쥐=rat,mouse=ネズミ
말벌=wasp,hornet=スズメバチ
# services-home-appliance-repair
수리=repair=修理; 가전수리=appliance repair=家電修理; 휴대폰수리=phone repair=スマホ修理; 핸드폰수리=phone repair=スマホ修理; 아이폰수리=iPhone repair=iPhone修理; 노트북수리=laptop repair=パソコン修理
컴퓨터수리=computer repair=パソコン修理; 액정수리=screen repair=画面修理; 데이터복구=data recovery=データ復旧; 시계수리=watch repair=時計修理; 가구수리=furniture repair=家具修理
우산수리=umbrella repair=傘修理; 자전거수리=bike repair=自転車修理; 인형수리=doll repair,toy repair=ぬいぐるみ修理; 장난감수리=toy repair=おもちゃ修理; 고장=broken,repair=故障,修理
# services-health-opticians
안경수리=glasses repair=メガネ修理; 안경원=optician,eyeglass store=メガネ店; 안경점=optician,eyeglass store=メガネ店; 시력검사=eye exam=視力検査
# services-home-move-in
입주점검=home inspection=内覧会同行,住宅診断; 사전점검=home inspection=内覧会同行,住宅診断; 줄눈시공=grout sealing=目地コーティング; 줄눈=grout=目地; 탄성코트=balcony coating=塗装
입주시공=move-in finishing=入居前施工; 바닥코팅=floor coating=フロアコーティング
# services-auto-repair
정비소=auto repair shop,mechanic=自動車整備工場; 카센터=auto repair shop,mechanic=自動車整備工場; 자동차수리=auto repair,car repair=自動車修理; 자동차정비=auto repair,car repair=自動車整備
차수리=auto repair,car repair=自動車修理; 엔진오일교환=oil change=オイル交換; 브레이크패드=brake pads=ブレーキパッド; 브레이크=brake,brakes=ブレーキ; 견인=towing,tow truck=レッカー,ロードサービス
견인차=tow truck=レッカー車; 긴급출동=roadside assistance=ロードサービス; 배터리방전=dead battery,jump start=バッテリー上がり; 자동차검사=vehicle inspection=車検; 차량검사=vehicle inspection=車検
차량정비=car maintenance=車の整備; 정비=car repair,auto repair=整備; 차량관리=car maintenance=車の管理; 자동차관리=car maintenance=車の管理; 엔진=engine=エンジン
접촉사고=fender bender,car accident=接触事故; 차사고=car accident=交通事故
# services-auto-body
판금도색=auto body,paint=板金塗装; 자동차도색=auto paint=板金塗装; 덴트=dent repair=デントリペア; 자동차유리=windshield replacement,auto glass=自動車ガラス
외형복원=dent repair,auto body repair=板金塗装; 휠복원=wheel repair=ホイール修理; 판금=auto body work=板金; 부분도색=spot painting=部分塗装; 유리막코팅=ceramic coating=ガラスコーティング
차유리=windshield,auto glass=フロントガラス,自動車ガラス; 앞유리=windshield=フロントガラス
# services-auto-wash
세차=car wash=洗車; 세차장=car wash=洗車場; 손세차=hand car wash=手洗い洗車; 출장세차=mobile car wash,mobile detailing=出張洗車; 셀프세차장=self-service car wash=セルフ洗車場
스팀세차=steam car wash=スチーム洗車; 자동차광택=auto detailing,polishing=車磨き,コーティング; 썬팅=window tinting=カーフィルム施工; 선팅=window tinting=カーフィルム施工
랩핑=car wrap,vehicle wrap=カーラッピング; PPF=paint protection film,PPF=プロテクションフィルム; 유리막코팅=ceramic coating=ガラスコーティング; 유리막=ceramic coating=ガラスコーティング
신차패키지=new car detailing=新車コーティング; 디테일링=detailing=ディテイリング,カーディテイリング; 디테일링샵=auto detailing shop=カーディテイリング店
# services-auto-tires
타이어교체=tire replacement=タイヤ交換; 휠얼라인먼트=wheel alignment=ホイールアライメント; 얼라인먼트=wheel alignment=アライメント; 타이어렌탈=tire rental=タイヤレンタル
# services-auto-dealers
중고차=used car=中古車; 수입차=imported car,luxury car=輸入車; 신차=new car=新車; 자동차매매=car dealer=車売買; 내차팔기=sell your car,sell my car=車買取,車売却
폐차=junk car,scrap car=廃車; 클래식카=classic car=クラシックカー
# services-auto-ev-charging
전기차충전=EV charging=EV充電; 전기차충전소=EV charging station=EV充電スタンド; 충전소=charging station=充電スタンド; 충전=charging,charger=充電; 전기차충전기=EV charger=EV充電器
# services-beauty-hair
미용실=hair salon=美容室,ヘアサロン; 헤어샵=hair salon=ヘアサロン; 미용=hair salon,beauty=美容; 파마=perm=パーマ; 펌=perm=パーマ; 염색=hair color,hair coloring=ヘアカラー; 커트=haircut=カット
붙임머리=hair extensions=エクステ; 헤드스파=head spa,scalp treatment=ヘッドスパ; 1인미용실=private hair salon=個室美容室; 메이크업샵=makeup artist=ヘアメイク
퍼스널컬러=personal color analysis,color analysis=パーソナルカラー; 스타일링=styling=スタイリング; 헤어스타일=hairstyle=ヘアスタイル,髪型; 머리=hairstyle=ヘアスタイル,髪型; 머리카락=hair=髪,髪の毛
머리칼=hair=髪; 앞머리=bangs=前髪; 흰머리=gray hair,grey hair=白髪
# services-beauty-spa
헤드스파=head spa,scalp treatment=ヘッドスパ; 마사지=massage=マッサージ; 마사지샵=massage,massage parlor=マッサージ店; 스파=spa=スパ; 찜질방=Korean sauna,jjimjilbang=チムジルバン,岩盤浴
사우나=sauna=サウナ; 목욕탕=public bath,bathhouse=銭湯; 목욕=bath=お風呂,入浴; 온천=hot spring=温泉; 발마사지=foot massage=足つぼ,フットマッサージ; 세신=body scrub=あかすり; 세신샵=body scrub=あかすり
경락마사지=meridian massage=経絡マッサージ; 족욕카페=foot bath cafe=足湯カフェ; 명상센터=meditation center=瞑想センター; 산림치유=forest bathing=森林浴; 태닝=tanning=日焼けサロン,タンニング
힐링=relaxation=癒し; 피로=fatigue=疲労; 휴식=rest,relaxation=休憩,癒し
# services-beauty-barber
이발소=barbershop,barber=理髪店,床屋; 바버샵=barbershop,barber=バーバー,理髪店; 이발=haircut,barber=散髪
# services-beauty-skincare
피부관리=facial,skin care treatment=エステ,フェイシャル; 피부관리실=facial spa,esthetician=エステサロン; 피부관리샵=facial spa,esthetician=エステサロン; 에스테틱=esthetician,facial=エステ
체형관리=body contouring=ボディメイク,痩身エステ; 윤곽관리=facial contouring massage=小顔矯正
# services-beauty-tattoo
타투=tattoo=タトゥー; 문신=tattoo=タトゥー,刺青; 타투샵=tattoo shop,tattoo studio=タトゥースタジオ; 헤나=henna=ヘナタトゥー; 피어싱샵=piercing shop,piercing studio=ピアススタジオ
타투스티커=temporary tattoo=タトゥーシール; 귀뚫기=ear piercing=ピアス穴あけ
# services-beauty-lashes
속눈썹연장=eyelash extensions,lash extensions=まつげエクステ,マツエク; 속눈썹펌=lash lift=まつげパーマ; 눈썹문신=microblading,permanent makeup=眉アートメイク
반영구화장=permanent makeup=アートメイク; 반영구=permanent makeup=アートメイク; 눈썹=eyebrow=眉毛
# services-beauty-waxing
왁싱=waxing=ワックス脱毛; 왁싱샵=waxing salon=脱毛サロン; 제모=hair removal=脱毛
# services-care-childcare
어린이집=daycare=保育園; 유치원=preschool,kindergarten=幼稚園; 놀이학교=preschool,play school=プリスクール; 보육=childcare,daycare=保育; 돌봄교실=after-school care=学童保育
방과후교실=after-school program=学童保育,放課後; 공동육아=co-parenting,childcare co-op=共同保育; 영어유치원=English preschool=英語幼稚園; 숲유치원=forest kindergarten=森のようちえん
유치부=preschool=幼稚園; 국제학교=international school=インターナショナルスクール
# services-care-babysitting
베이비시터=babysitter,nanny=ベビーシッター; 시터=babysitter,sitter=シッター; 아이돌봄=childcare,babysitting=子どもの預かり,ベビーシッター; 아이돌보미=babysitter,nanny=ベビーシッター
등하원도우미=school pickup,nanny=送迎シッター; 등하원=school pickup=送迎; 놀이시터=babysitter=ベビーシッター; 아이돌보기=babysitting,childcare=子どもの見守り,ベビーシッター
아기돌보기=babysitting,childcare=赤ちゃんのお世話,ベビーシッター; 아이맡기=babysitting,childcare=一時預かり,託児; 아이맡기기=babysitting,childcare=一時預かり,託児
아기맡기기=babysitting,childcare=一時預かり,託児; 베이비시팅=babysitting=ベビーシッター; 키즈시터=babysitter=キッズシッター
# services-care-homecare
방문요양=home care,in-home care=訪問介護; 간병=caregiving,home care=介護,看病; 간병인=caregiver=付き添い看護,介護士; 요양보호사=caregiver,home health aide=介護福祉士,ヘルパー
병원동행=medical escort,patient companion=通院付き添い,通院同行; 노인돌봄=senior care,elderly care=高齢者介護,見守り; 돌봄=care,caregiving=ケア,見守り
말벗=companion care,companionship=話し相手; 안부전화=wellness check,check-in call=見守り電話,安否確認; 독거노인=seniors living alone=一人暮らしの高齢者; 치매돌봄=dementia care=認知症ケア
방문간호=home nursing=訪問看護; 노인=seniors,elderly,older adults=高齢者,シニア,お年寄り; 어르신=seniors,elderly,older adults=高齢者,シニア,お年寄り
시니어=seniors,elderly,older adults=高齢者,シニア,お年寄り; 노인돌보기=elder care,senior care=高齢者の見守り,介護; 어르신돌보기=elder care,senior care=高齢者の見守り,介護
부모님돌보기=elder care,senior care=親の介護,見守り; 환자돌보기=patient care,home care=患者の介護; 방문돌봄=home care=訪問介護; 재가요양=home care=在宅介護
장애인=accessibility,disabled=障害者,バリアフリー; 시각장애인=visually impaired,blind=視覚障害; 치매노인=dementia care=認知症; 노부모=elderly parents=高齢の親
고독사=elderly living alone=孤独死; 말동무=AI companion,companion=話し相手; 대화상대=AI companion,chat companion=話し相手; 간호=nursing care,home nursing=看護,訪問看護
거동=mobility,limited mobility=歩行,移動
# services-care-senior
요양원=nursing home,assisted living=老人ホーム,介護施設; 양로원=nursing home=老人ホーム; 요양병원=nursing home,long-term care hospital=療養型病院,老人ホーム
주간보호센터=adult day care=デイサービス; 노인유치원=adult day care=デイサービス; 경로당=senior center=シニアセンター; 노인=seniors,elderly,older adults=高齢者,シニア,お年寄り
어르신=seniors,elderly,older adults=高齢者,シニア,お年寄り; 시니어=seniors,elderly,older adults=高齢者,シニア,お年寄り; 요양시설=nursing home=介護施設; 재활원=rehabilitation center=リハビリ施設
노인복지=senior welfare=高齢者福祉; 실버산업=senior care=シルバー産業; 데이케어=day care center=デイケア; 안부확인=wellness check,senior check-in=見守り,安否確認; 치매=dementia=認知症
요양=senior care=介護; 치매예방=brain training=脳トレ,認知症予防
# services-care-senior-housing
실버타운=retirement community,senior living=シニア向け住宅,高齢者住宅
# services-care-postpartum
산후조리원=postpartum care center=産後ケア施設; 산후조리=postpartum care=産後ケア; 산후도우미=postpartum doula=産後ドゥーラ,産後ヘルパー; 임신=pregnancy=妊娠; 임산부=pregnancy=妊婦
산모=pregnancy=妊娠; 태교=prenatal=胎教; 출산=childbirth,maternity=出産
# services-care-funeral
장례=funeral=葬儀,お葬式; 장례식=funeral=葬儀,お葬式; 장례식장=funeral home=葬儀場,斎場; 상조=funeral service,funeral plan=葬儀,互助会; 납골당=columbarium=納骨堂
수목장=tree burial,natural burial=樹木葬; 유골함=urn=骨壺; 유골=ashes,cremation=遺骨; 화장터=cremation=火葬場; 묘지=cemetery,cemeteries=墓地,お墓; 묘=grave=お墓
비석=headstone,gravestone=墓石; 추모=memorial=追悼,供養; 제사=memorial service=法事,供養; 제사상=memorial service meal=法事料理; 영정사진=memorial portrait=遺影
생전장례식=living funeral=生前葬; 봉안당=columbarium=納骨堂; 추모공원=memorial park=霊園; 조의품=condolence gift=香典返し; 추모관=memorial hall=追悼; 자연장=natural burial=自然葬
# services-education-english
영어학원=English academy,English school=英会話スクール,英語塾; 영어회화=English conversation=英会話; 영어=English=英語; 영어공부=learn English=英語学習
전화영어=phone English lessons,online English tutoring=オンライン英会話; 화상영어=online English tutoring=オンライン英会話; 원어민회화=native speaker conversation=ネイティブ講師
토익=TOEIC=TOEIC; 토플=TOEFL=TOEFL; 영어캠프=English camp=英語キャンプ; 영어배우기=English classes,learn English=英会話,英語教室; 아이엘츠=IELTS=IELTS; 회화=conversation,speaking=会話
발음=pronunciation=発音; 문법=grammar=文法; 리스닝=listening=リスニング; 스피킹=speaking=スピーキング
# services-education-language
외국어=foreign language,language learning=外国語; 외국어학원=language school=語学スクール; 일본어=Japanese=日本語; 중국어=Chinese,Mandarin=中国語; 스페인어=Spanish=スペイン語
프랑스어=French=フランス語; 독일어=German=ドイツ語; 베트남어=Vietnamese=ベトナム語; 한국어=Korean=韓国語; 한국어교육=Korean lessons,learn Korean=韓国語教室
한국어수업=Korean lessons,learn Korean=韓国語レッスン; 수어=sign language=手話; 수화=sign language=手話; 점자=braille=点字; 일본어배우기=Japanese classes,learn Japanese=日本語教室
중국어배우기=Chinese classes,learn Chinese=中国語教室; 한국어배우기=Korean classes,learn Korean=韓国語教室; 외국어배우기=language classes,language school=語学教室; JLPT=JLPT=JLPT
HSK=HSK=HSK; 언어=language,language learning=語学; 어학=language learning=語学; 한국말=Korean=韓国語; 외국말=foreign language=外国語
# services-education-math
수학=math=算数,数学; 수학학원=math tutoring center=算数教室,数学塾; 연산=arithmetic=計算; 공부방교육=learning center=学習塾; 수학공부방=math tutoring center=算数教室
# services-education-tutoring
과외=tutoring,tutor=家庭教師,個別指導; 개인과외=private tutoring=家庭教師; 화상과외=online tutoring=オンライン家庭教師; 방문과외=in-home tutoring=家庭教師
개인지도=private lessons,tutoring=個別指導; 멘토링=mentoring=メンタリング; 숙제도우미=homework help=宿題サポート; 레슨=lesson=レッスン; 교육=education,training=教育,研修
노인교육=senior education=シニア向け講座; 스마트폰교육=smartphone lessons=スマホ教室; 코칭=coaching=コーチング; 화상수업=online lessons=オンラインレッスン; 수업=class,lesson,lessons=授業,レッスン
멘토=mentor=メンター; 선생님=teacher,tutor=先生; 스승=teacher=先生; 숙제=homework=宿題; 학부모=parents=保護者
# services-education-test-prep
학원=academy,learning center=塾,教室; 입시학원=test prep,cram school=予備校,進学塾; 입시=college admissions,test prep=受験; 입시컨설팅=college admissions consulting=受験コンサル
재수학원=retake exam academy,test prep center=浪人予備校,予備校; 논술=essay writing=小論文; 수능=college entrance exam=大学受験; 공부=study,studying=勉強; 시험=exam,test prep=試験
대학=university,college=大学; 대입=college admissions=大学入試; 수험생=students taking exams,test takers=受験生; 입학=admission,admissions=入学; 성적=grades=成績
학점=grades,credits=単位,成績; 내신=school grades,GPA=内申
# services-education-coding
코딩=coding,programming=プログラミング; 코딩학원=coding school,coding bootcamp=プログラミングスクール,プログラミング教室; 코딩교육=coding education,coding for kids=プログラミング教育
부트캠프=bootcamp=ブートキャンプ; 프로그래밍=programming,coding=プログラミング; 코딩배우기=coding classes,coding bootcamp=プログラミング教室
프로그래밍배우기=coding classes,coding bootcamp=プログラミング教室; 소프트웨어교육=coding education=プログラミング教育
# services-education-music
음악학원=music school,music lessons=音楽教室; 피아노학원=piano lessons=ピアノ教室; 보컬학원=vocal lessons,singing lessons=ボイストレーニング; 노래교실=singing class=歌の教室,カラオケ教室
작곡=music production,composition=作曲,DTM; 기타레슨=guitar lessons=ギター教室; 재즈=jazz=ジャズ; 클래식=classical music=クラシック; 피아노배우기=piano lessons=ピアノ教室
기타배우기=guitar lessons=ギター教室; 드럼배우기=drum lessons=ドラム教室; 노래배우기=singing lessons,vocal lessons=ボイトレ,歌のレッスン; 악기배우기=music lessons=楽器のレッスン,音楽教室
작곡배우기=music production course=作曲教室; 음악=music=音楽; 노래=song,music=歌,音楽; 보컬=vocal,singing=ボーカル,歌; 악기연주=playing an instrument=楽器演奏
# services-education-art
미술학원=art school,art classes=美術教室,アートスクール; 그림=painting,art=絵,絵画; 드로잉=drawing=デッサン,ドローイング; 공방=workshop,craft studio=工房,ワークショップ
도자기공방=pottery studio,pottery class=陶芸教室; 도예=pottery,ceramics=陶芸; 도자기=pottery,ceramics=陶器,陶芸; 원데이클래스=one-day class,workshop=体験教室,ワークショップ
취미클래스=hobby class,workshop=趣味教室,習い事; 취미=hobby,hobbies=趣味; 베이킹클래스=baking class,baking classes=お菓子教室; 목공방=woodworking studio=木工教室
가죽공예=leathercraft=レザークラフト; 공예=crafts=工芸,クラフト; 수공예=handicraft,handmade=手工芸,ハンドメイド; 꽃꽂이=flower arranging=フラワーアレンジメント,生け花
캘리그라피=calligraphy,hand lettering=カリグラフィー; 서예=calligraphy,brush calligraphy=書道; 만화학원=comic art school=漫画教室; 웹툰학원=webtoon school=ウェブトゥーン講座
그림배우기=art classes,drawing lessons=絵画教室; 미술배우기=art classes=絵画教室,美術教室; 원화=concept art,game art=原画; 북아트=book art=ブックアート; 동양화=East Asian painting=東洋画,水墨画
서양화=oil painting=洋画; 한국화=Korean painting=韓国画; 수채화=watercolor=水彩画; 유화=oil painting=油絵; 수묵화=ink painting=水墨画; 미술=art,art class=美術,アート
손글씨=handwriting,hand lettering=手書き,ペン字; 민화=folk art=民画; 가죽=leather,leathercraft=革,レザークラフト; 글씨=handwriting,penmanship=文字,ペン字
회화작품=painting,paintings=絵画; 목공예=woodworking=木工
# services-education
쿠킹클래스=cooking class,cooking classes=料理教室; 요리학원=cooking school,culinary school=料理教室; 요리교실=cooking class,cooking classes=料理教室
예절학교=etiquette class=マナー教室; 체험학습=field trip,school outing=体験学習,校外学習; 스피치=public speaking=スピーチ,話し方; 협상=negotiation=交渉術,交渉; 논문=thesis,academic paper=論文
학위논문=thesis,dissertation=学位論文; 초등학교=elementary school=小学校; 중학교=middle school=中学校; 고등학교=high school=高校; 대학교=university=大学
대안학교=alternative school=フリースクール; 평생교육=continuing education=生涯教育; 진로=career guidance=進路; 진로교육=career education=キャリア教育; 방과후=after-school program=放課後
에듀테크=edtech=エドテック; 과학교육=science education=科学教育; 안전교육=safety training=安全教育; 캠프=camp=キャンプ,合宿; 스터디=study group=勉強会; 여름캠프=summer camp=サマーキャンプ
방학캠프=school holiday camp=休暇キャンプ; 경제공부=learn finance=経済学習; 금융교육=financial literacy=金融教育; 강좌=course,courses=講座; 클래스=class,classes=クラス,教室
특강=special lecture=特別講座; 성교육=sex education=性教育; 장학금=scholarship,scholarships=奨学金; 등록금=tuition=学費,授業料; 토론=debate,discussion=討論,ディベート
예습=preview,study=予習; 복습=review,study=復習; 화학=chemistry=化学; 물리=physics=物理; 생물=biology=生物; 문장=sentence,writing=文章; 실습=hands-on training,practice=実習
적성=aptitude,career aptitude=適性
# services-education-certification
자격증=certification,license=資格; 자격증학원=certification course=資格スクール; 공무원학원=civil service exam prep=公務員予備校; 바리스타학원=barista training=バリスタスクール
바리스타자격증=barista certification=バリスタ資格; 직업훈련=vocational training=職業訓練; 직업교육=vocational training=職業訓練; 회계사시험=CPA exam=公認会計士試験
세무사시험=tax accountant exam=税理士試験; 지도사=certified instructor=指導士; 강사양성=instructor training=講師養成; 지도사양성=instructor training=指導士養成
전문가양성=professional training=専門家養成; 공무원시험=civil service exam=公務員試験; 자격=certification,qualification=資格
# services-education-driving
운전학원=driving school=自動車教習所; 운전면허=driver's license=運転免許; 운전연수=driving lessons=ペーパードライバー講習; 운전교육=driving lessons=運転講習; 운전배우기=driving lessons=運転教習
면허따기=driver's license=免許取得; 운전=driving=運転; 도로연수=driving lessons=路上教習,ペーパードライバー講習; 운전자=driver,drivers=運転者,ドライバー; 면허증=driver's license,license=免許証
초보운전=new driver,beginner driver=初心者運転
# services-education-home-learning
학습지=workbook,home learning=通信教育,学習教材; 문제집=workbook=問題集; 참고서=study guide=参考書; 홈스쿨링=homeschooling=ホームスクーリング; 스마트학습=e-learning=タブレット学習
한글공부=learn to read Korean=文字の学習; 독서교육=reading program=読書教育; 책육아=reading to kids=読み聞かせ; 교재=workbook,workbooks,textbook=教材
방과후수업=after-school program=放課後教室; 한글=Korean alphabet,Hangul=ハングル; 역사=history=歴史; 한자=Chinese characters,hanja=漢字; 국어=Korean language arts,reading=国語
어린이교육=kids learning=子供の教育,知育; 아이교육=kids learning=子供の教育,知育; 유아교육=preschool learning,kids learning=幼児教育,知育; 문해력=literacy,reading comprehension=読解力
# services-education-online
인터넷강의=online course=オンライン講座,ネット講義; 인강=online course=オンライン講座,ネット講義; 온라인강의=online course=オンライン講座; 온라인클래스=online class,online classes=オンライン講座
강의=course,lecture=講座,講義; 강연=lecture,talk=講演; 재테크강의=personal finance course=マネー講座; 이러닝=e-learning=eラーニング; e러닝=e-learning=eラーニング
화상수업=online lessons=オンラインレッスン; 화상강의=online lecture=オンライン講義
# services-education-study-abroad
유학=study abroad=留学; 유학원=study abroad agency=留学エージェント; 어학연수=language study abroad=語学留学; 워킹홀리데이=working holiday=ワーキングホリデー; 교환학생=exchange student=交換留学
유학생=international student=留学生
# services-events-wedding
결혼식=wedding=結婚式; 결혼=wedding,marriage=結婚; 웨딩=wedding=ウェディング,結婚式; 웨딩홀=wedding venue=結婚式場; 예식장=wedding venue=結婚式場; 웨딩플래너=wedding planner=ウェディングプランナー
웨딩드레스=wedding dress,wedding dresses=ウェディングドレス; 청첩장=wedding invitation=結婚式招待状; 모바일청첩장=digital wedding invitation,online wedding invitation=Web招待状
답례품=wedding favor,party favor=引き出物,お返しギフト; 신혼여행=honeymoon=新婚旅行,ハネムーン; 프로포즈=marriage proposal=プロポーズ; 프러포즈=marriage proposal=プロポーズ
결혼정보회사=matchmaking service,matchmaker=結婚相談所; 중매=matchmaking=お見合い,結婚相談所; 하객=wedding guest=結婚式参列; 축가=wedding song=結婚式の余興; 한복대여=hanbok rental=韓服レンタル
스드메=wedding package=ウェディングパッケージ; 초대장=invitation=招待状; 결혼준비=wedding planning=結婚準備
# services-events-photography
사진관=photo studio=写真館,フォトスタジオ; 셀프사진관=self photo studio=セルフ写真館; 무인사진관=self photo studio,photo booth=セルフ写真館; 셀프스튜디오=self photo studio=セルフ写真館
증명사진=ID photo,passport photo=証明写真; 여권사진=passport photo=パスポート写真; 프로필사진=headshot,profile photo=プロフィール写真; 바디프로필=fitness photoshoot=ボディプロフィール撮影
가족사진=family photo,family portrait=家族写真; 스냅사진=photoshoot,snapshot photography=スナップ写真,ロケーションフォト; 사진촬영=photography,photoshoot=写真撮影
촬영=photography,photoshoot=撮影; 사진=photo,photography=写真; 사진작가=photographer=カメラマン,フォトグラファー; 영상촬영=videography,videographer=動画撮影,ビデオ撮影
드론촬영=drone photography=ドローン撮影; 포토부스=photo booth=フォトブース,プリクラ; 인생네컷=photo booth=プリクラ; 네컷사진=photo booth=プリクラ; 돌사진=first birthday photos=1歳記念写真
성장앨범=baby photo album=成長アルバム; 웨딩촬영=wedding photography=前撮り,ウェディングフォト; 반려동물사진관=pet photography=ペット撮影; 사진찍기=photo shoot,photography=写真撮影
증명사진찍기=ID photo,passport photo=証明写真; 가족사진찍기=family photo,family portrait=家族写真; 영상찍기=videography=動画撮影; 스냅=snap photography,candid photography=スナップ写真
본식스냅=wedding day photography=結婚式スナップ; 웨딩스튜디오=wedding photo studio=ウェディングフォトスタジオ; 사진스튜디오=photo studio=フォトスタジオ; 셀카=selfie=自撮り; 아기사진=baby photos=子ども写真
# services-events-catering
케이터링=catering=ケータリング; 출장뷔페=catering,buffet catering=ケータリング,出張ビュッフェ; 커피차=coffee truck,coffee catering=コーヒーカー,キッチンカー
단체도시락=group lunch,corporate catering=仕出し弁当; 출장요리=private chef,personal chef=出張シェフ,出張料理; 출장셰프=private chef,personal chef=出張シェフ
핑거푸드=finger food=フィンガーフード; 도시락케이터링=corporate catering=仕出し弁当; 셰프=chef=シェフ; 요리사=chef,cook=料理人,シェフ; 단체급식=corporate catering,cafeteria catering=給食サービス
# services-events-florists
꽃=flower,flowers=お花,花束,生花; 꽃집=florist,flower shop=花屋,フラワーショップ; 꽃배달=flower delivery=花の配達,フラワーギフト; 꽃다발=bouquet=花束,ブーケ; 부케=wedding bouquet,bouquet=ブーケ
화환=wreath,flower arrangement=花輪,スタンド花; 꽃바구니=flower basket=フラワーバスケット; 꽃구독=flower subscription=お花の定期便; 프리저브드플라워=preserved flowers=プリザーブドフラワー
플라워=flower=フラワー; 장미=rose=バラ; 플로리스트=florist=フローリスト; 선물=gift,gifts,present=ギフト,プレゼント,贈り物; 꽃보내기=flower delivery=フラワーギフト,花を贈る
꽃선물하기=flower delivery=フラワーギフト,花を贈る; 화환보내기=flower delivery=花輪,スタンド花; 꽃꽂이배우기=floristry class,flower arranging=フラワーアレンジメント教室; 생화=fresh flowers=生花
국화=chrysanthemums=菊; 장미꽃=roses=バラ
# services-events-banquet
돌잔치=first birthday party=1歳のお祝い; 환갑잔치=60th birthday party=還暦祝い; 칠순잔치=70th birthday party=古希祝い; 생일파티=birthday party,birthday parties=誕生日パーティー
생일=birthday=誕生日; 파티=party,parties=パーティー; 파티용품=party supplies=パーティーグッズ; 이벤트업체=event planner,event company=イベント会社; 행사=event=イベント
행사대행=event planning=イベント企画; 송년회=year-end party=忘年会; 회식=company dinner=飲み会; 브라이덜샤워=bridal shower=ブライダルシャワー; 깜짝이벤트=surprise party=サプライズ
마술쇼=magic show=マジックショー; 레크리에이션=recreation=レクリエーション; 상견례=family meeting dinner=顔合わせ
# services-events
이벤트=event=イベント; 행사=event=イベント; 세미나=seminar=セミナー; 웨비나=webinar=ウェビナー; 패션쇼=fashion show=ファッションショー; 컨벤션=convention=コンベンション; 이벤트기획=event planning=イベント企画
행사기획=event planning=イベント企画; 공연기획=concert planning=公演企画; 박람회=expo,trade show=展示会; 전시기획=exhibition planning=展示会企画; 국제회의=international conference=国際会議
회의기획=meeting planning=会議企画; 축제기획=festival planning=祭り企画; 콘테스트=contest=コンテスト; 공모전=contest,competition=公募展,コンテスト; 대회=competition,contest=大会
경연=contest,competition=コンテスト; 경연대회=contest,competition=コンテスト; 경진대회=competition=コンテスト; 오디션=audition=オーディション; 뮤지션=musician=ミュージシャン; 가수=singer=歌手
연주자=musician,instrumentalist=演奏者; 래퍼=rapper=ラッパー; 연예인매니지먼트=talent management=タレントマネジメント; 아티스트매니지먼트=artist management=アーティストマネジメント
뮤지션매니지먼트=artist management=アーティストマネジメント; 연예기획사=talent agency,entertainment agency=芸能事務所; 소속사=talent agency=芸能事務所; 버스킹=busking,street performance=路上ライブ
기획사=event agency=企画会社,イベント会社; 공연기획사=concert promoter,event agency=イベント会社; 생신=birthday=お誕生日; 환갑=60th birthday=還暦; 칠순=70th birthday=古希
축하=celebration,congratulations=お祝い; 명절=holiday,holidays=お正月,祝日; 추석=Chuseok,Korean Thanksgiving=秋夕,お盆; 설날=Lunar New Year=お正月,旧正月; 졸업=graduation=卒業
졸업식=graduation=卒業式; 입학식=entrance ceremony=入学式; 디제이=DJ=DJ; 단합대회=team building,company retreat=社員旅行,チームビルディング; 워크숍=workshop,company retreat=研修,ワークショップ
# services-fitness-gyms
헬스장=gym=ジム; 헬스=gym,workout=筋トレ,ジム; 피트니스=fitness,gym=フィットネス; 무인헬스장=24-hour gym,unmanned gym=24時間ジム,無人ジム; 크로스핏=CrossFit=クロスフィット
여성전용헬스장=women's gym=女性専用ジム; 시니어헬스장=senior fitness=シニア向けジム; 운동=exercise,workout=運動,トレーニング; 운동시설=sports facility=運動施設
# services-fitness-pt
피티=personal trainer,personal training=パーソナルトレーニング; PT=personal trainer,personal training=パーソナルトレーニング; 퍼스널트레이닝=personal training=パーソナルトレーニング
퍼스널트레이너=personal trainer=パーソナルトレーナー; 방문피티=in-home personal training=出張パーソナルトレーニング; 재활운동=rehabilitation exercise=リハビリ運動; 체형교정=posture correction=姿勢改善
살빼기=weight loss=ダイエット,減量; 몸만들기=body transformation,strength training=ボディメイク; 근육키우기=muscle building=筋トレ; 근력운동=strength training=筋トレ
# services-fitness-yoga
요가=yoga=ヨガ; 필라테스=pilates=ピラティス; 플라잉요가=aerial yoga=エアリアルヨガ; 요가원=yoga studio=ヨガスタジオ; 임산부요가=prenatal yoga=マタニティヨガ; 스트레칭=stretching=ストレッチ; 발레=ballet=バレエ
댄스=dance=ダンス; 댄스학원=dance studio=ダンススクール; 방송댄스=K-pop dance class=ダンススクール; 줌바=Zumba=ズンバ; 춤=dance,dancing=ダンス; 체조=gymnastics,exercise=体操
춤배우기=dance classes=ダンス教室; 요가배우기=yoga classes=ヨガ教室; 무용=dance,ballet=舞踊; 폴댄스=pole dance=ポールダンス; 자세=posture=姿勢; 골반=pelvis,posture=骨盤; 명상=meditation=瞑想
# services-fitness-martial-arts
태권도=taekwondo=テコンドー; 태권도장=taekwondo school=テコンドー道場; 복싱=boxing=ボクシング; 권투=boxing=ボクシング; 킥복싱=kickboxing=キックボクシング; 주짓수=jiu-jitsu,BJJ=柔術; 유도=judo=柔道
검도=kendo=剣道; 합기도=hapkido=合気道; 격투기=MMA,martial arts=格闘技; 호신술=self-defense=護身術; 무술=martial arts=武術; 호신술배우기=self-defense classes=護身術教室
무에타이=Muay Thai=ムエタイ; MMA=MMA=MMA; 종합격투기=MMA,mixed martial arts=総合格闘技; 크라브마가=Krav Maga=クラヴマガ
# services-fitness-golf
골프연습장=driving range=ゴルフ練習場; 스크린골프=golf simulator,screen golf=シミュレーションゴルフ; 스크린골프장=golf simulator,screen golf=シミュレーションゴルフ; 골프레슨=golf lessons=ゴルフレッスン
골프=golf=ゴルフ; 파크골프=park golf=パークゴルフ; 골프배우기=golf lessons=ゴルフレッスン
# services-fitness-climbing
클라이밍=climbing,bouldering=クライミング,ボルダリング; 암벽등반=rock climbing=ロッククライミング; 볼더링=bouldering=ボルダリング; 볼더링장=bouldering gym=ボルダリングジム; 클라이밍장=climbing gym=クライミングジム
# places-healthcare
병원=hospital,clinic=病院,クリニック; 의원=clinic=医院,クリニック; 클리닉=clinic=クリニック; 진료=medical care,clinic=診療; 치료=treatment=治療; 약국=pharmacy,pharmacies=薬局
재활=rehabilitation=リハビリ; 물리치료=physical therapy=理学療法,リハビリ; 도수치료=manual therapy,chiropractic=整体,カイロプラクティック; 의사=doctor=医師
응급실=emergency room,urgent care=救急; 응급=emergency=救急; 처방전=prescription=処方箋; 환자=patient=患者; 의학=medicine,medical=医学; 진찰=medical exam,checkup=診察
입원=hospitalization=入院; 퇴원=hospital discharge=退院; 수술=surgery=手術; 의료기관=hospital,medical center=医療機関
# services-health-mental
심리상담=therapy,counseling,therapist=カウンセリング; 심리상담센터=counseling center=カウンセリング; 상담=counseling=相談,カウンセリング; 고민상담=counseling,peer support=悩み相談
정신과=psychiatrist,mental health=精神科,メンタルクリニック; 우울증=depression=うつ病; 심리검사=psychological test=心理テスト; 부부상담=couples therapy,marriage counseling=夫婦カウンセリング
미술치료=art therapy=アートセラピー; 음악치료=music therapy=音楽療法; 중독치료=addiction treatment,rehab=依存症治療; 정신건강=mental health=メンタルヘルス; 놀이치료=play therapy=プレイセラピー,遊戯療法
감정=mood,emotion=感情,気分; 마음=mindfulness,mental health=心,マインドフルネス; 우울=depression=うつ; 스트레스=stress=ストレス; 불안=anxiety=不安
심리=mental health,psychology=心理,メンタルヘルス; 고민=worries,peer support=悩み; 멘탈=mental health=メンタル; 외로움=loneliness=孤独; 자존감=self-esteem=自己肯定感; 번아웃=burnout=燃え尽き
심리치료=therapy,psychotherapy=心理療法; 중독=addiction=依存症; 성격=personality=性格; 인간관계=relationships=人間関係; 트라우마=trauma=トラウマ; 자신감=confidence=自信; 분노=anger=怒り
질투=jealousy=嫉妬; 자살=suicide prevention=自殺; 콤플렉스=insecurity,complex=コンプレックス; 공황=panic attack,panic disorder=パニック障害; 공황장애=panic disorder=パニック障害
이별=breakup=別れ,失恋; 슬픔=grief,sadness=悲しみ; 죄책감=guilt=罪悪感
# services-health-dental
치과=dentist,dental clinic=歯科,歯医者; 스케일링=teeth cleaning=歯のクリーニング; 치아미백=teeth whitening=ホワイトニング; 틀니=dentures,denture=入れ歯; 충치=cavity,cavities=虫歯
치아=teeth,tooth=歯; 이빨=teeth,tooth=歯; 치통=toothache=歯痛; 잇몸=gums,gum=歯茎
# services-health-orthodontics
치아교정=braces,orthodontics=歯列矯正; 투명교정=clear aligners,Invisalign=マウスピース矯正; 교정기=braces,aligners=歯列矯正; 교정=braces,orthodontics,teeth straightening=矯正,歯列矯正
치열교정=teeth straightening=歯列矯正; 돌출입=protruding mouth=口ゴボ
# services-health-oriental
한의원=acupuncture,traditional medicine clinic=漢方クリニック,鍼灸院; 침술=acupuncture=鍼灸; 한약=herbal medicine=漢方薬; 추나=chiropractic,manual therapy=整体
한방=Korean medicine,herbal medicine=漢方; 한방병원=Korean medicine hospital=漢方病院; 뜸=moxibustion=お灸
# services-health-checkup
건강검진=health checkup,health screening=健康診断,人間ドック; 유전자검사=DNA test,genetic testing=遺伝子検査; 엑스레이=x-ray=レントゲン; 검진=checkup,health screening=検診,健診
폐암=lung cancer screening=肺がん; 위암=stomach cancer screening=胃がん; 대장암=colon cancer screening=大腸がん; 유방암=breast cancer screening=乳がん; 간암=liver cancer=肝がん
암진단=cancer screening=がん検診; 암검진=cancer screening=がん検診; 암검사=cancer screening=がん検査; 조기진단=early detection=早期発見; 체외진단=in vitro diagnostics=体外診断
임상시험=clinical trials=治験; 건강진단=health checkup=健康診断; 예방접종=vaccination=予防接種; 백신=vaccine=ワクチン; 건강관리=health tracking,wellness=健康管理; 건강=health=健康
암=cancer=がん; 종양=tumor=腫瘍; 유전자=gene,DNA=遺伝子; 질병=disease,illness=病気; 혈액검사=blood test=血液検査; 콜레스테롤=cholesterol=コレステロール; 간염=hepatitis=肝炎
# services-health-dermatology
피부과=dermatologist,dermatology=皮膚科; 여드름치료=acne treatment=ニキビ治療; 화상치료=burn treatment=やけど治療; 피부=skin=肌; 여드름=acne=ニキビ
# services-health-skin-procedures
보톡스=botox=ボトックス; 필러=filler,dermal filler=ヒアルロン酸注入; 레이저제모=laser hair removal=医療脱毛; 점제거=mole removal=ほくろ除去; 레이저토닝=laser toning=レーザートーニング
토닝=laser toning=トーニング; 리프팅=skin lifting=リフトアップ; 초음파리프팅=HIFU,ultrasound lifting=ハイフ
# services-health-hair-transplant
모발이식=hair transplant=自毛植毛; 탈모치료=hair loss treatment=薄毛治療,AGA治療; 눈썹이식=eyebrow transplant=眉毛移植; 헤어라인=hairline=生え際; 탈모=hair loss=薄毛
# services-health-obesity
다이어트클리닉=weight loss clinic=ダイエットクリニック,肥満外来; 비만치료=obesity treatment,weight loss=肥満治療; 다이어트=weight loss,diet=ダイエット; 고도비만=severe obesity=高度肥満
지방분해주사=fat dissolving injection=脂肪溶解注射; 지방분해=fat dissolving=脂肪溶解; 위고비=Wegovy=ウゴービ; 마운자로=Mounjaro=マンジャロ; 비만=obesity,weight loss=肥満; 식욕=appetite=食欲
뱃살=belly fat=お腹の脂肪; 체지방=body fat=体脂肪
# services-pets-vets
동물병원=vet,veterinarian,animal hospital=動物病院; 수의사=veterinarian,vet=獣医; 방문수의사=mobile vet,house call vet=往診獣医
# services-pets-grooming
애견미용=dog grooming=トリミング,犬の美容; 강아지미용=dog grooming=トリミング,犬の美容; 반려동물미용=pet grooming=トリミング; 고양이미용=cat grooming=猫のトリミング; 강아지목욕=dog bath,dog wash=犬のシャンプー
셀프애견목욕=self-service dog wash=セルフドッグウォッシュ; 노견=senior dog=老犬
# services-pets-boarding
펫시터=pet sitter,pet sitting=ペットシッター; 펫시팅=pet sitting=ペットシッター; 도그시터=dog sitter=ドッグシッター; 강아지산책=dog walking,dog walker=犬の散歩代行
산책대행=dog walking,dog walker=犬の散歩代行; 애견호텔=dog hotel,dog boarding=ペットホテル; 강아지호텔=dog hotel,dog boarding=ペットホテル; 반려동물호텔=pet hotel,pet boarding=ペットホテル
고양이호텔=cat hotel,cat boarding=猫ホテル; 강아지유치원=doggy daycare,dog daycare=犬の幼稚園; 애견유치원=doggy daycare,dog daycare=犬の幼稚園; 펫택시=pet taxi=ペットタクシー
유기견=rescue dog,dog adoption=保護犬; 강아지운동장=dog park=ドッグラン; 애견운동장=dog park=ドッグラン; 애견수영장=dog pool=犬用プール; 강아지분양=puppy adoption,puppies for sale=子犬販売
강아지맡기=dog boarding,dog sitting=犬の預かり,ペットホテル; 강아지맡기기=dog boarding,dog sitting=犬の預かり,ペットホテル; 고양이맡기=cat boarding,cat sitting=猫の預かり,ペットホテル
고양이맡기기=cat boarding,cat sitting=猫の預かり,ペットホテル; 반려동물맡기=pet boarding,pet sitting=ペットの預かり,ペットホテル; 반려동물맡기기=pet boarding,pet sitting=ペットの預かり,ペットホテル
강아지돌보기=dog sitting=犬のお世話,ペットシッター; 고양이돌보기=cat sitting=猫のお世話,ペットシッター; 반려동물돌보기=pet sitting=ペットのお世話,ペットシッター; 펫호텔=pet hotel=ペットホテル
# services-pets-training
강아지훈련=dog training=犬のしつけ; 애견훈련=dog training=犬のしつけ; 반려견훈련=dog training=犬のしつけ; 훈련사=dog trainer=ドッグトレーナー; 행동교정=behavior training=しつけ,行動矯正
애견훈련소=dog training center=ドッグトレーニング; 분리불안=separation anxiety=分離不安; 퍼피=puppy=パピー,子犬
# services-pets-funeral
반려동물장례=pet cremation,pet funeral=ペット葬儀; 반려동물장례식장=pet cremation,pet funeral=ペット葬儀; 강아지장례=pet cremation,pet funeral=ペット葬儀
펫장례=pet cremation,pet funeral=ペット葬儀; 메모리얼스톤=pet memorial stone=ペットの遺骨ダイヤ,メモリアルストーン
# services-legal
변호사=lawyer,attorney=弁護士; 법률상담=legal advice,legal consultation=法律相談; 법률=legal=法律; 소송=lawsuit,litigation=訴訟; 계약서=contract=契約書; 내용증명=demand letter=内容証明
저작권=copyright=著作権; 탐정=private investigator,detective=探偵; 흥신소=private investigator=探偵,興信所; 행정사=administrative agent,paralegal=行政書士
법무=legal services=法務; 공증=notary=公証; 판결=ruling,judgment=判決; 법원=court=裁判所; 불법=illegal=違法; 권리=rights=権利
# services-legal-divorce
이혼=divorce=離婚; 재산분할=property division=財産分与; 양육권=child custody=親権; 양육비=child support=養育費; 위자료=alimony=慰謝料; 불륜=infidelity,cheating=不倫
# services-legal-estate
상속=inheritance,estate planning=相続; 유언장=will,estate planning=遺言書; 유언=will,estate planning=遺言; 디지털유산=digital legacy,digital estate=デジタル遺品
상속재산분할=estate division=遺産分割; 유산=inheritance,estate=遺産
# services-legal-immigration
이민=immigration=移民,ビザ; 비자=visa=ビザ; 비자대행=visa service=ビザ申請代行; 영주권=green card,permanent residency=永住権; 이민법인=immigration firm=移民コンサル; NIW=NIW=NIW
# services-legal-bankruptcy
개인회생=debt relief,bankruptcy=個人再生,債務整理; 파산=bankruptcy=自己破産; 기업회생=corporate rehabilitation=会社更生; 빚=debt payoff=借金; 채무=debt=債務,借金
# services-legal-school-violence
학교폭력=bullying,school violence=いじめ
# services-legal-realestate
전세사기=rental scam,rental fraud=賃貸詐欺,敷金トラブル; 보증금반환=security deposit recovery=敷金返還; 재개발=redevelopment=再開発; 재건축=reconstruction=建て替え; 세입자=tenant=借主
집주인=landlord=大家; 임대차=lease,tenant=賃貸借
# services-professional-accounting
세무사=tax accountant=税理士; 회계사=accountant,CPA=会計士; 세무=tax,tax preparation=税務; 회계=accounting=会計; 세금=tax,taxes=税金,確定申告; 기장대행=bookkeeping=記帳代行
세무법인=tax firm=税理士法人; 기장료=bookkeeping fee=記帳代行料; 기장=bookkeeping=記帳; 상속세=inheritance tax=相続税; 증여세=gift tax=贈与税; 총무=back office,office administration=総務
인사총무=HR and administration=人事総務; 경리=bookkeeping=経理; 기장대리=bookkeeping service=記帳代行; 증여=gift tax=贈与; 결산=financial closing=決算; 세무신고=tax filing=税務申告
장부=bookkeeping=帳簿; 매출=sales,revenue=売上; 세금계산서=invoice=請求書,インボイス; 종합소득세=tax filing,tax return=確定申告; 연말정산=tax filing,tax return=年末調整
세금환급=tax refund=税金還付; 부가세=VAT,sales tax=消費税
# services-professional-consulting
컨설팅=consulting=コンサルティング; 경영컨설팅=management consulting=経営コンサルティング; 창업컨설팅=startup consulting,business consulting=起業コンサル
창업지원=startup accelerator,incubator=起業支援; 투자유치=fundraising,venture capital=資金調達; 정부지원사업=government grant=補助金,助成金; 인허가=permits and licensing=許認可
규제=regulation,compliance=規制; 엔지니어링=engineering=エンジニアリング; 정부지원금=government grants=補助金; 지원금=grants=補助金,助成金; 정책자금=government funding=政策資金
경영자문=management consulting=経営コンサルティング; 무역=trade,import export=貿易; 수출입=import and export=輸出入; ESG=ESG=ESG; 탄소배출권=carbon credits=カーボンクレジット
탄소중립=carbon neutral=カーボンニュートラル; 스마트공장=smart factory=スマートファクトリー; 프랜차이즈컨설팅=franchise consulting=フランチャイズコンサルティング; 코칭=coaching=コーチング; 수출=export=輸出
수입대행=import agent=輸入代行; 중소기업=small business,SMB=中小企業; 소상공인=small business owners,small business=個人事業主,小規模事業者; 사업가=entrepreneur,business owner=起業家,経営者
경영=business management=経営; 창업가=startup founder,entrepreneur=起業家
# services-professional-marketing
마케팅=marketing=マーケティング; 마케팅대행=marketing agency=マーケティング代行; 광고=advertising,ads=広告; 광고대행=ad agency,advertising agency=広告代理店; 홍보=PR,public relations=PR,広報
인플루언서마케팅=influencer marketing=インフルエンサーマーケティング; 체험단=product review campaign,product seeding=モニター募集; 전단지=flyer=チラシ; 현수막=banner=横断幕
간판=signage,store sign=看板; 브랜딩=branding=ブランディング; SNS마케팅=social media marketing=SNSマーケティング
판촉물=promotional products,branded merchandise,giveaways=ノベルティ,販促品; 스토리텔링=storytelling=ストーリーテリング; 텔레마케팅=telemarketing=テレマーケティング
여론조사=public opinion poll=世論調査; 시장조사=market research=市場調査; 홍보대행=PR agency=PR代行; 판촉=sales promotion=販促; 옥외광고=outdoor advertising=屋外広告
판매촉진=sales promotion=販売促進; 인플루언서매니지먼트=influencer management=インフルエンサーマネジメント; SNS콘텐츠=social media content=SNSコンテンツ
SNS운영=social media management=SNS運用代行,SNS運用; SNS계정=social media account management=SNSアカウント運用; SNS관리=social media management=SNS運用
계정운영=social media management=アカウント運用; 계정관리=account management=アカウント管理; 인플루언서섭외=influencer casting=インフルエンサー起用; 후원금모금=fundraising=募金,ファンドレイジング
전단지제작=flyer design,flyer printing=チラシ制作; 영상광고=video ads=動画広告; 인플루언서=influencer=インフルエンサー; 설문조사=survey=アンケート
# services-professional-staffing
헤드헌팅=headhunting,executive search=ヘッドハンティング; 채용대행=recruiting agency,staffing=採用代行; 인력사무소=staffing agency,day labor=人材派遣
인력파견=staffing agency,temp agency=人材派遣; 구인=hiring,recruiting=求人; 노인일자리=jobs for seniors=シニア求人; 고용=employment=雇用; 인재=talent,recruiting=人材
파견=staffing=派遣; 직업소개=employment agency=職業紹介; 직업소개소=employment agency=職業紹介所; 인재파견=staffing=人材派遣; 취업알선=job placement=就職あっせん; 구직=job search=求職
채용=job,hiring=求人,採用; 인재채용=recruiting=採用; 인력=staffing,manpower=人材
# services-professional-it
홈페이지제작=website development,web design=ホームページ制作; 웹사이트제작=website development,web design=ホームページ制作; 앱개발=app development=アプリ開発
소프트웨어개발=software development=システム開発; 웹에이전시=web agency=Web制作会社; 외주개발=software outsourcing=受託開発,システム開発; IT=IT services=IT; 아웃소싱=outsourcing=アウトソーシング
유지보수=maintenance=保守; 전산실=IT department=情シス; 클라우드이전=cloud migration=クラウド移行; 보안컨설팅=security consulting=セキュリティコンサルティング
네트워크구축=network installation=ネットワーク構築; 전산=IT systems=システム; 시스템통합=system integration=システムインテグレーション; 웹개발=web development=ウェブ開発
웹사이트개발=website development=ウェブサイト制作; 홈페이지개발=website development=ホームページ制作; 사이트제작=website building=サイト制作; 플랫폼개발=platform development=プラットフォーム開発
앱제작=app development=アプリ制作; 빅데이터=big data=ビッグデータ; 블록체인=blockchain=ブロックチェーン; 사물인터넷=IoT=IoT; IoT=IoT=IoT; 데이터가공=data processing=データ加工
데이터라벨링=data labeling=アノテーション; 홈페이지=website builder,website=ホームページ作成; 해킹=hacking,security=ハッキング; 데이터=data=データ; 데이터분석=data analysis,analytics=データ分析
통계=statistics,analytics=統計
# services-professional-architecture
건축=architecture,architect=建築; 건축설계=architectural design=建築設計; 건축사=architect=建築士; 주택설계=home design,house plans=住宅設計
소형주택=tiny house,small house=小さな家,狭小住宅; 이동식주택=mobile home,tiny house=トレーラーハウス,移動式住宅; 농막=tiny house,cabin=ミニハウス; 모듈러주택=modular home,prefab home=プレハブ住宅
컨테이너하우스=container house=コンテナハウス; 도면=floor plan=図面,間取り; 평면도=floor plan=間取り図; 설계=architectural design,design=設計
# services-professional-labor
노무사=labor consultant=社労士; 노무=labor law,HR compliance=労務; 인사노무=human resources,labor consulting=人事労務; 급여대행=payroll outsourcing=給与計算代行
인사관리=HR,HRIS=人事管理; 급여=payroll=給与; 급여계산=payroll=給与計算; 주휴수당=payroll=給与計算; 근로계약서=employment contract=雇用契約書
# services-professional-patent
특허=patent=特許; 상표=trademark=商標; 변리사=patent attorney=弁理士; 특허법인=patent law firm=特許事務所
# services-financial-insurance
보험=insurance=保険; 펫보험=pet insurance=ペット保険; 반려동물보험=pet insurance=ペット保険; 여행자보험=travel insurance=海外旅行保険; 자동차보험=car insurance,auto insurance=自動車保険
암보험=cancer insurance=がん保険; 실손보험=health insurance=医療保険; 치아보험=dental insurance=歯科保険; 손해보험=property insurance=損害保険; 생명보험=life insurance=生命保険
건강보험=health insurance=健康保険; 보증보험=surety insurance=保証保険; 화재보험=fire insurance=火災保険; 실비보험=medical insurance=医療保険; 운전자보험=driver insurance=ドライバー保険
태아보험=prenatal insurance=胎児保険; 보험금=insurance claim=保険金; 보험비교=insurance comparison=保険比較
# services-financial-loans
대출=loan=ローン,融資; 학자금대출=student loan=奨学金,教育ローン; 신용대출=personal loan=カードローン; 전세대출=mortgage,rental deposit loan=住宅ローン; 소액대출=small loan,microloan=少額融資
전당포=pawn shop=質屋; 캐피탈사=auto lender,finance company=信販会社; 할부=installment loan,financing=ローン,分割払い; 전세자금대출=housing loan=賃貸資金ローン
사업자대출=business loan=事業者ローン; 대부업=money lending=貸金業; 담보대출=mortgage loan=担保ローン; 신용점수=credit score=信用スコア
# services-financial-investing
투자=investing,investment=投資; 주식=stock,stocks=株,株式; 증권=brokerage,securities=証券; 펀드=mutual fund,fund=投資信託; ETF=ETF=ETF; 조각투자=fractional investing=小口投資
금투자=gold investing=金投資; 크라우드펀딩=crowdfunding=クラウドファンディング; 부동산투자=real estate investing=不動産投資; 미술품투자=art investing=アート投資; 공모주=IPO=IPO
연금저축=retirement account,pension savings=個人年金; IRP=retirement account=iDeCo; 증권사=brokerage=証券会社
# services-financial-banks
은행=bank=銀行; 통장=bank account,savings account=口座; 적금=savings account=積立貯金; 저축=savings=貯金; 환전=currency exchange=両替,外貨両替
해외송금=international money transfer,remittance=海外送金; 어린이통장=kids savings account=子供口座; 저축은행=savings bank=貯蓄銀行; 신협=credit union=信用組合
상호저축은행=savings bank=貯蓄銀行; 저금=saving,savings=貯金; 예금=savings account,deposit=預金; 이자=interest=利息,利子; 현금=cash=現金; 환율=exchange rate=為替
# services-financial-payments
해외송금=international money transfer,remittance=海外送金; 간편결제=mobile payment,digital wallet=スマホ決済,キャッシュレス決済; 결제=payment=決済
더치페이=bill splitting,split bills=割り勘; 지역화폐=local currency=地域通貨; 상품권=gift card,gift certificate=商品券,ギフト券; 쿠폰=coupon=クーポン; PG사=payment gateway=決済代行
PG=payment gateway=決済代行; 송금=money transfer,send money=送金; 포인트=points,rewards=ポイント
# services-financial-creditcards
신용카드=credit card=クレジットカード; 체크카드=debit card=デビットカード; 선불카드=prepaid card=プリペイドカード; 기프트카드=gift card=ギフトカード; 트래블카드=travel card=トラベルカード
# services-financial-advisors
재무설계=financial planning,financial advisor=ファイナンシャルプランナー; 자산관리=wealth management=資産運用; 재무상담=financial advisor=お金の相談; 노후준비=retirement planning=老後資金
연금=pension,retirement=年金; 로보어드바이저=robo-advisor=ロボアドバイザー; 재테크=personal finance=資産運用; 돈관리=money management,budgeting=お金の管理; 은퇴=retirement=定年,シニア
노후=retirement=老後; 자산=assets,wealth=資産
# digital-crypto
코인=cryptocurrency,crypto=仮想通貨; 밈코인=meme coin,memecoin=ミームコイン; 디파이=DeFi=DeFi; 토큰=token,tokens=トークン
# services-financial-crypto
코인=cryptocurrency,crypto=仮想通貨; 암호화폐=cryptocurrency,crypto=仮想通貨,暗号資産; 비트코인=Bitcoin=ビットコイン; 가상화폐=cryptocurrency,crypto=仮想通貨
# services-logistics-moving
이사=moving,movers=引っ越し,引越し; 이삿짐=moving,movers=引っ越し,引越し; 포장이사=full-service movers=引越しおまかせパック; 용달=small moving truck,delivery van=軽貨物,赤帽
원룸이사=small move=単身引越し; 가구배송=furniture delivery=家具配送; 화물운송=freight,trucking=貨物輸送; 화물=freight,trucking=貨物; 짐옮기기=moving help,movers=荷物の運搬
짐옮기=moving help,movers=荷物の運搬; 짐나르기=moving help,movers=荷物の運搬; 가구옮기기=furniture moving=家具の移動
# services-logistics-courier
택배=courier,parcel delivery=宅配便; 퀵서비스=same-day courier=バイク便; 배송=shipping,delivery=配送; 배달=delivery=配達,デリバリー; 배달대행=delivery service=配達代行
국제택배=international shipping=国際宅配便; 해외배송=international shipping=海外発送; 배송대행=package forwarding=転送サービス; 구매대행=proxy buying,personal shopper=購入代行
풀필먼트=fulfillment=フルフィルメント,物流代行; 로봇배달=robot delivery=配達ロボット; 드론배송=drone delivery=ドローン配送; 냉장배송=cold chain,refrigerated delivery=クール便
우체국=post office=郵便局; 포장=packaging,packing=包装,梱包; 소포=parcel,package=小包,荷物; 짐보내기=parcel shipping=荷物を送る; 물건보내기=parcel shipping=荷物を送る
선물보내기=gift delivery=ギフト配送; 운송=transport,shipping=運送; 운반=hauling=運搬; 수송=transport=輸送; 물류=logistics=物流; 통관=customs clearance=通関; 관세사=customs broker=通関士
배송대행지=package forwarding=転送サービス; 국제운송=international shipping=国際輸送; 택배사=courier company=宅配会社; 짐배송=luggage delivery=荷物配送,手荷物配送
수하물배송=luggage delivery=手荷物配送; 캐리어배송=luggage delivery=スーツケース配送
# software-ecommerce-shopping
해외직구=overseas shopping,global shopping=個人輸入,海外通販; 온라인쇼핑몰=online store,online shopping=ネットショップ,通販; 오픈마켓=online marketplace=ECモール,通販サイト
공동구매=group buying=共同購入; 라이브커머스=live commerce,live shopping=ライブコマース; 홈쇼핑=home shopping,TV shopping=テレビショッピング; 마켓플레이스=marketplace=マーケットプレイス
직거래장터=direct marketplace=直売; 소매=retail=小売
# services-logistics-storage
짐보관=luggage storage=荷物預かり; 물품보관함=locker=ロッカー,コインロッカー; 보관=storage=保管; 창고=storage unit,self storage=トランクルーム,倉庫; 셀프스토리지=self storage,storage unit=トランクルーム
물품보관=storage,luggage storage=荷物預かり,トランクルーム; 락커=locker=ロッカー; 짐맡기=luggage storage=荷物預かり; 짐맡기기=luggage storage=荷物預かり; 옷맡기기=clothes storage=衣類保管
물건맡기기=storage=荷物預かり; 물류창고=warehouse=物流倉庫; 창고임대=storage rental=トランクルーム; 냉동창고=cold storage=冷凍倉庫
# services-realestate-agents
부동산=real estate=不動産; 부동산중개=real estate agent=不動産仲介; 공인중개사=real estate agent=不動産仲介; 집=house,home=住宅,家; 아파트=apartment,condo=マンション
원룸=studio apartment=ワンルーム; 오피스텔=officetel,studio apartment=オフィステル,ワンルーム; 빌라=townhouse,apartment=アパート; 전원주택=country house=田舎暮らし,一戸建て
상가=commercial property,retail space=店舗物件; 토지=land=土地; 땅=land=土地; 전세=lease,rental deposit=賃貸; 월세=rent,rental=家賃,賃貸; 자취방=studio apartment=一人暮らしの部屋
방구하기=apartment hunting,apartment search=部屋探し; 빈집=vacant house,abandoned house=空き家; 농지=farmland=農地; 방=room,apartment=部屋,賃貸
집사기=home buying,buy a house=家を買う,住宅購入; 집팔기=sell a house,home selling=家を売る,不動産売却; 집찾기=house hunting,home search=家探し
방찾기=apartment hunting,apartment search=部屋探し; 집알아보기=house hunting=家探し; 방알아보기=apartment hunting=部屋探し; 집내놓기=sell a house=不動産売却; 방내놓기=find a tenant=入居者募集
꼬마빌딩=small commercial building=小型ビル; 빌딩=commercial building=ビル; 매매=buying and selling=売買; 분양=new homes for sale=分譲; 주택=houses=住宅; 부지=land,site=敷地
부동산개발=real estate development=不動産開発; 감정평가=property appraisal=不動産鑑定; 프롭테크=proptech=プロップテック; 건물=buildings=建物,ビル; 재개발=redevelopment=再開発
재건축=reconstruction=建て替え; 임대매장=retail space for lease=賃貸店舗,貸店舗; 매장임대=retail space for lease=店舗賃貸,貸店舗; 상가임대=retail space for lease=店舗賃貸,貸店舗
사무실임대=office rental,office space for rent=オフィス賃貸,貸事務所; 건물임대=building lease=ビル賃貸; 토지임대=land lease=土地賃貸; 빈집은행=vacant house bank=空き家バンク
농가주택=farmhouse=農家住宅; 매물=listing=物件; 청약=housing subscription=住宅抽選; 자취=living alone,first apartment=一人暮らし; 자취생=students living alone=一人暮らしの学生
이웃=neighbor,neighbors=隣人,近所; 집들이=housewarming=引っ越し祝い; 귀농=moving to the countryside,farming=就農,田舎暮らし; 귀촌=moving to the countryside=田舎暮らし
# services-realestate-coliving
셰어하우스=shared house,co-living=シェアハウス; 쉐어하우스=shared house,co-living=シェアハウス; 코리빙=co-living=コリビング; 공유주택=co-living,shared housing=シェアハウス
하숙=boarding house=下宿; 하숙집=boarding house=下宿; 고시원=micro studio,boarding house=シェアハウス,簡易宿泊; 기숙사=dormitory,dorm=寮; 룸메이트=roommate=ルームメイト
임대주택=rental housing=賃貸住宅
# services-realestate-property-management
건물관리=property management=ビル管理; 임대관리=property management,rental management=賃貸管理; 빌딩관리=building management=ビル管理; 주차장관리=parking management=駐車場管理
위탁관리=property management=管理委託; 공실=vacancy=空室; 시설관리=facility management=施設管理; 유지관리=maintenance management=維持管理; 미화=building cleaning=清掃
건물=buildings=建物,ビル; 임대=rental=レンタル,賃貸; 주차장=parking=駐車場; 주차=parking=駐車,駐車場; 관리비=maintenance fee,HOA=管理費; 아파트관리=property management,HOA=マンション管理
# services-telecom-mobile
통신사=mobile carrier=携帯キャリア; 요금제=phone plan,mobile plan=料金プラン; 로밍=roaming=ローミング; 유심=SIM card=SIMカード; 이심=eSIM=eSIM; esim=eSIM=eSIM; eSIM=eSIM=eSIM
# services-telecom-mvno
요금제=phone plan,mobile plan=料金プラン; 알뜰폰=MVNO,prepaid phone plan=格安SIM
# services-telecom-internet
인터넷=internet service,broadband=インターネット回線,光回線; 와이파이=Wi-Fi=Wi-Fi; 광케이블=fiber optic=光回線; 통신망=network=通信網; 인터넷회선=internet line=インターネット回線
# services-travel-booking
여행=travel,trip=旅行; 여행사=travel agency,travel agencies=旅行会社; 패키지여행=package tour=パッケージツアー; 여행상품=tour package,travel package=ツアー; 투어=tour=ツアー
관광=sightseeing,tourism=観光; 가이드=tour guide=ツアーガイド; 가이드투어=guided tour=ガイドツアー; 여행코스=itinerary,itineraries=旅行プラン; 여행계획=trip planner,itinerary=旅行計画
여행일정=trip planner,itinerary=旅行計画; 해외여행=international travel,overseas travel=海外旅行; 국내여행=domestic travel=国内旅行; 당일치기=day trip=日帰り旅行; 혼자여행=solo travel=一人旅
효도여행=trip with parents=親孝行旅行; 크루즈=cruise=クルーズ; 캠핑여행=camping trip=キャンプ旅行; 자유여행=independent travel=個人旅行; 농촌체험=farm experience=農業体験
체험여행=experience tour=体験ツアー; 섬여행=island trip=離島旅行; 무장애여행=accessible travel=バリアフリー旅行; 여권=passport=パスポート; 여행가기=travel,trip=旅行; 여행계획짜기=trip planning=旅行計画
여행플랜=travel plan,itinerary=旅行プラン; 트레킹=trekking,hiking=トレッキング; 답사=field trip,guided walk=現地見学,街歩き; 의료관광=medical tourism=医療観光; 워케이션=workation=ワーケーション
체험농장=hands-on farm,farm experience=体験農園; 농장체험=farm experience=農業体験,農園体験; 농가체험=farm experience=農家体験; 사진명소=photo spots=フォトスポット; 포토스팟=photo spots=フォトスポット
출사=photography outing=撮影会; 기차=train=電車,列車; 외국인관광객=tourists,translation=観光客,翻訳; 체험=experiences,activities=体験; 액티비티=activities,activity=アクティビティ
티켓=ticket=チケット; 배낭여행=backpacking=バックパッカー; 섬=islands=島; 여행객=traveler,travelers,tourists=旅行者,観光客; 관광객=tourists,tourist=観光客
# services-travel-airlines
항공권=flight ticket,airfare=航空券; 비행기표=flight ticket,airfare=航空券; 비행기=flight,airline=飛行機; 항공사=airline=航空会社; 공항=airport=空港
# services-travel-car-rental
렌터카=car rental,rental car=レンタカー; 렌트카=car rental,rental car=レンタカー; 카셰어링=car sharing=カーシェア,カーシェアリング; 차량공유=car sharing=カーシェア
캠핑카렌트=campervan rental,RV rental=キャンピングカーレンタル; 캠핑카대여=campervan rental,RV rental=キャンピングカーレンタル; 자동차구독=car subscription=車のサブスク
# services-travel-rideshare
택시=taxi,cab=タクシー; 대리운전=designated driver service=運転代行; 대리기사=designated driver=運転代行; 카풀=carpool=相乗り,カープール; 합승=ride sharing=相乗り
공항픽업=airport transfer,airport pickup=空港送迎; 공항택시=airport taxi=空港タクシー; 셔틀버스=shuttle bus=シャトルバス,送迎バス; 전세버스=charter bus=貸切バス; 버스=bus=バス
여성전용택시=women-only taxi=女性専用タクシー; 장애인택시=accessible taxi,wheelchair taxi=介護タクシー,福祉タクシー; 통학버스=school bus=スクールバス
자율주행택시=robotaxi,self-driving taxi=自動運転タクシー; 운전대행=designated driver=運転代行; 이동지원=transport assistance=移動支援; 교통약자=people with reduced mobility=交通弱者
휠체어택시=wheelchair taxi=車いすタクシー,福祉タクシー; 장애인콜택시=wheelchair taxi,accessible taxi=福祉タクシー,介護タクシー; 콜택시=taxi,cab service=タクシー,タクシー配車
# services-freelance
심부름=errand,errand service=便利屋,お使い代行; 심부름센터=errand service=便利屋,何でも屋; 해주세요=errand,task=便利屋; 번역=translation,translator=翻訳
통역=interpreter,interpretation=通訳; 디자인=design,designer=デザイン; 로고=logo=ロゴ; 로고디자인=logo design=ロゴデザイン; 명함=business card=名刺; 인쇄=printing=印刷
인쇄물=printing,printed materials=印刷物; 제본=bookbinding,binding=製本; 책제작=book printing,self-publishing=自費出版; 독립출판=self-publishing,indie publishing=自費出版,個人出版
출판=publishing,self-publishing=出版; 자서전=autobiography,memoir=自分史,自伝; 대필=ghostwriting,ghostwriter=代筆,ゴーストライター; 원고=manuscript,writing=原稿
성우=voice actor,voice over=ナレーター,声優; 영상편집=video editing,video editor=動画編集; 캐리커처=caricature=似顔絵; 초상화=portrait=肖像画,似顔絵
일러스트=illustration,illustrator=イラスト; 이모티콘=emoji,sticker=スタンプ,絵文字; 굿즈제작=custom merch,print on demand=オリジナルグッズ; 스티커제작=custom stickers=ステッカー作成
작명=naming,baby name=命名,名付け; 작명소=baby naming=命名,名付け; 부업=side hustle,side job=副業; 재능공유=skill sharing=スキルシェア; 프리랜서=freelancer,freelance=フリーランス
아르바이트=part-time job=アルバイト; 단기알바=gig work,temp job=単発バイト; 가상비서=virtual assistant=オンライン秘書; 줄서기=line standing,queue=行列代行,順番待ち
역할대행=rent a friend,hire an actor=レンタル彼女,代理出席; 친구대행=rent a friend=レンタルフレンド; 레고조립=LEGO assembly=ブロック組み立て; 가구조립=furniture assembly=家具組み立て
조립=assembly=組み立て; 편지쓰기=letter writing=手紙代筆; 편지=letter=手紙; 심부름하기=errands=おつかい; 글맡기기=ghostwriting=ライティング代行; 첨삭=proofreading,editing=添削
교정교열=proofreading,copyediting=校正; 일감=freelance work,gigs=仕事,案件; 긱=gig,gigs=ギグワーク; 시나리오=screenplay,script=シナリオ,脚本; 내레이션=narration,voice-over=ナレーション
작문교정=proofreading=添削,校正; 문장교정=proofreading=校正; 원고교정=proofreading,copyediting=校正; 논문교정=thesis proofreading=論文校正; 영문교정=English proofreading=英文校正
템플릿=template=テンプレート; BGM=background music=BGM; 출판디자인=book design=ブックデザイン; 네이밍=naming,brand name=ネーミング; 시각디자인=graphic design=グラフィックデザイン
제품디자인=product design=プロダクトデザイン; 산업디자인=industrial design=工業デザイン; 패션디자인=fashion design=ファッションデザイン; 웹디자인=web design=ウェブデザイン; 인쇄소=print shop=印刷所
속기=transcription,stenography=速記; 타이핑=typing=タイピング代行; 자막=subtitles=字幕; 음반제작=music production=音楽制作; 편곡=music arrangement=編曲; 삽화가=illustrator=イラストレーター
일러스트레이터=illustrator=イラストレーター; 목업=mockup=モックアップ; 시제품=prototype=試作品; 시제품제작=prototyping=試作; 대필작가=ghostwriter=ゴーストライター
SNS콘텐츠=social media content=SNSコンテンツ; 전단지제작=flyer design,flyer printing=チラシ制作; 콘텐츠제작=content creation,content production=コンテンツ制作
포스터제작=poster design=ポスター制作; 자막제작=subtitling=字幕制作; 모션그래픽=motion graphics=モーショングラフィックス; 나레이션=narration,voice over=ナレーション; 콘티=storyboard=絵コンテ
스토리보드=storyboard=絵コンテ; 캘리그래퍼=calligrapher=書道家; 사진보정=photo editing=写真加工; 사진편집=photo editing=写真編集,写真加工; 사진복원=photo restoration=写真復元; 영상=video=動画
동영상=video=動画; 영상제작=video creation,video generation=動画制作; 동영상편집=video editing=動画編集; 웹툰제작=comic creation,webtoon creator=漫画制作
카드뉴스=social media graphics=SNS画像; 썸네일=thumbnail=サムネイル; 메뉴판=menu=メニュー表; 글쓰기=writing=文章作成,ライティング; 글=writing=文章; 카피라이팅=copywriting=コピーライティング
대본=script=台本; 녹음=recording=録音; 더빙=dubbing=吹き替え; 폰트=font,fonts=フォント; 글꼴=font,fonts=フォント; 외주=freelance,outsourcing=外注; 재능=skill,talent=スキル,特技
디자이너=designers=デザイナー; 개발자=developers=開発者; 번역가=translators=翻訳者; 유튜브=YouTube=YouTube
# content-books
출판=publishing,self-publishing=出版; 책=book=書籍; 소설=novel=小説; 전자책=ebook=電子書籍; 오디오북=audiobook=オーディオブック; 잡지=magazine=雑誌; 수필=essay,essays=エッセイ,随筆
음성책=audiobook=オーディオブック; 가이드북=guidebook=ガイドブック; 매거진=magazine=マガジン,雑誌; 간행물=publications=刊行物; 교과서=textbooks=教科書; 백과사전=encyclopedia=百科事典; 단행본=books=単行本
팝업북=pop-up book=飛び出す絵本; 자가출판=self-publishing=自費出版; 출판물=publications=出版物; 지도책=atlas=地図帳; 화보집=photo book=写真集; 퍼즐책=puzzle book=パズル本; 성경=bible=聖書
매뉴얼=manual=マニュアル; 악보집=sheet music book=楽譜集; 시집=poetry book=詩集; 국어사전=Korean dictionary=国語辞典; 영어사전=English dictionary=英語辞典; 서적=books=書籍; 도서=books=図書
동화출판=picture book publishing=絵本出版; 작가=author,writer=作家; 출판사=publisher=出版社
# services-rental
가전렌탈=appliance rental=家電レンタル; 렌탈=rental=レンタル; 정수기렌탈=water purifier rental=ウォーターサーバー; 대여점=rental shop=レンタルショップ; 지게차=forklift rental=フォークリフト
굴착기=excavator rental=ショベルカー; 포크레인=excavator rental=ショベルカー; 건설장비=construction equipment rental=建設機械
# services-subscription
구독박스=subscription box,subscription boxes=サブスクボックス,定期便; 멤버십=membership=メンバーシップ,会員; 랜덤박스=mystery box=福袋,ミステリーボックス; 럭키박스=mystery box=福袋,ミステリーボックス
회원=member,membership=会員; 회원제=membership=会員制
# software-ecommerce-pos
키오스크=kiosk,self-ordering kiosk=セルフオーダー端末,券売機; 포스기=POS system,point of sale=POSレジ; 자판기=vending machine=自動販売機; 무인계산대=self-checkout=セルフレジ
테이블오더=table ordering,QR code ordering=テーブルオーダー,モバイルオーダー; 주문기=ordering system=注文システム; 서빙로봇=serving robot,robot waiter=配膳ロボット
카드단말기=card reader,payment terminal=カード決済端末; 진동벨=pager,restaurant pager=呼び出しベル; 포스=POS,point of sale=POSレジ; 주문=ordering=注文,オーダー
# content-recipes
레시피=recipe=レシピ; 요리책=cookbook=料理本; 홈쿠킹=home cooking=おうちごはん,家庭料理
# content-podcasts
팟캐스트=podcast=ポッドキャスト; 오디오콘텐츠=audio content=音声コンテンツ; 오디오드라마=audio drama=オーディオドラマ,ボイスドラマ; 라디오드라마=radio drama=ラジオドラマ; 오디오서비스=audio service=音声サービス
# content-books-children
동화책=children's book,picture book=絵本; 그림책=picture book=絵本; 전래동화=folk tale=昔話; 동화=children's stories,fairy tales,storybook=童話,絵本
학습만화=educational comics=学習まんが; 필독서=must-read books,required reading=必読書
# content-news
신문=newspaper=新聞; 뉴스=news=ニュース; 뉴스레터=newsletter=ニュースレター,メルマガ; 언론사=news outlet=報道機関,新聞社; 매체=media outlet,news outlet=メディア
외신=foreign news,international news=海外ニュース; 탐사보도=investigative journalism=調査報道; 저널=journal=ジャーナル; 정기간행물=periodicals=定期刊行物; 소식지=newsletter=会報
사보=company magazine=社内報; 언론=press,news=報道,ニュース; 경제=economy=経済; 정치=politics=政治; 시사=current affairs=時事
# services-pets
강아지=dog,dogs,puppy=犬,愛犬,わんちゃん; 고양이=cat,cats,kitten=猫,愛猫; 반려견=dog,dogs,puppy=犬,愛犬,わんちゃん; 반려묘=cat,cats,kitten=猫,愛猫; 반려동물=pet,pets=ペット; 애완동물=pet,pets=ペット
애완견=dog,dogs,puppy=犬,愛犬,わんちゃん; 애견=dog,dogs,puppy=犬,愛犬,わんちゃん; 펫=pet,pets=ペット; 고양이분양=kitten adoption=子猫の販売; 애견분양=puppy adoption=子犬の販売
반려묘분양=kitten adoption=子猫の販売; 유기묘=shelter cats,cat adoption=保護猫; 유기동물=pet adoption=保護動物
# services-health-spine
척추=spine,back=脊椎,背骨; 관절=joint,joints,joint pain=関節; 디스크=herniated disc=椎間板ヘルニア; 허리통증=back pain=腰痛; 허리디스크=herniated disc,back pain=椎間板ヘルニア,腰痛
허리=back pain=腰痛; 통증=pain=痛み; 거북목=posture,neck=ストレートネック,姿勢
# services-health-plastic-surgery
성형=plastic surgery,cosmetic surgery=美容整形,整形
# software-productivity-storage
웹하드=file sharing,cloud storage=オンラインストレージ; 대용량파일=large files,large file transfer=大容量ファイル; 파일전송=file transfer=ファイル転送
# software-ecommerce
이커머스=e-commerce,ecommerce=EC,ネットショップ; 쇼핑몰제작=online store builder,ecommerce website=ネットショップ作成
# activities-spiritual
수련=retreat,mindfulness training=修行,リトリート; 수행=spiritual practice=修行; 마음수련=mindfulness retreat=マインドフルネス; 마음챙김=mindfulness=マインドフルネス
종교=faith,religious=宗教; 궁합=compatibility=相性; 운세=fortune telling,horoscope=占い; 사주=fortune telling,astrology=四柱推命,占い; 타로=tarot=タロット
별자리=horoscope,astrology=星座占い; 꿈해몽=dream interpretation=夢占い; 관상=face reading=人相占い; 기도=prayer=祈り; 풍수=feng shui=風水; 교회=church=教会
성당=Catholic church,church=教会,聖堂; 기독교=Christian,Christianity=キリスト教; 불교=Buddhist,Buddhism=仏教; 천주교=Catholic=カトリック; 신앙=faith=信仰; 귀신=ghost,ghosts=お化け,幽霊
# content-books-biography
평전=biography=評伝,伝記; 회고록=memoir=回顧録; 위인전=biographies for kids,biography=伝記
# content-books-comics
코믹스=comics,comic books=コミック; 그래픽노블=graphic novel=グラフィックノベル; 동인지=doujinshi,fan zine=同人誌
# content-books-fiction
순문학=literary fiction=純文学; 단편=short story,short stories=短編; 문학=literature=文学
# content-books-nonfiction
교양서=nonfiction book=教養書; 에세이=essay,essays=エッセイ; 역사책=history book=歴史本; 논픽션=nonfiction=ノンフィクション; 과학책=science book=科学の本
# content-books-selfhelp
자기계발서=self-help book=自己啓発本; 자기계발=self-improvement,self-help=自己啓発
# content-books-business
경영서=business book=ビジネス書; 경제책=economics book=経済の本
# content-books-scifi
SF소설=science fiction,sci-fi=SF小説
# content-books-thriller
추리소설=mystery novel,detective fiction=推理小説,ミステリー
# content-gaming-mobile
MMORPG=MMORPG=MMORPG; 방치형게임=idle game=放置ゲーム
# content-youtube
채널=channel=チャンネル; 유튜브채널=YouTube channel=YouTubeチャンネル; 유튜버=YouTuber,YouTube creator=ユーチューバー,YouTuber; 웹드라마=web series=ウェブドラマ; 브이로그=vlog=Vlog
숏클립=short clips=ショート動画; 패러디영상=parody videos=パロディ動画; 유튜브=YouTube=YouTube
# digital-identities
인증서=digital certificate=電子証明書; 본인인증=identity verification=本人確認; 모바일신분증=mobile ID,digital ID=モバイル身分証,デジタルID; 디지털신원=digital identity=デジタルID
OTP=OTP,authenticator=OTP,ワンタイムパスワード; 위조방지=anti-counterfeiting=偽造防止; 증명서=certificate=証明書; 신분증=ID card=身分証; 디지털신분증=digital ID=デジタルID
전자증명서=digital certificate=電子証明書
# digital-metaverse
메타버스=metaverse=メタバース; 가상세계=virtual world=仮想世界
# services-health-antiaging-surgery
이마거상=brow lift,forehead lift=額リフト; 안면거상=facelift=フェイスリフト; 안티에이징=anti-aging=アンチエイジング,エイジングケア; 실리프팅=thread lift=糸リフト
# services-health-facial-contouring
광대축소=cheekbone reduction=頬骨縮小; 광대=cheekbones=頬骨; 사각턱=square jaw,jaw reduction=エラ張り; 양악=jaw surgery=両顎; 양악수술=jaw surgery=両顎手術
안면윤곽=facial contouring=輪郭形成
# services-health-fertility
난자냉동=egg freezing=卵子凍結; 난자=egg freezing,eggs=卵子; 착상=implantation=着床; 정자=sperm=精子; 시험관시술=IVF=体外受精; 난임=fertility=不妊,妊活; 배란=ovulation,fertility=排卵
# services-health-implant
임플란트=dental implant,dental implants=インプラント
# services-health-obgyn
분만=childbirth,delivery=分娩; 자궁내막증=endometriosis=子宮内膜症; 여성병원=women's clinic=婦人科,レディースクリニック; 자궁=uterus=子宮; 피임=contraception,birth control=避妊
태아=fetus,unborn baby=胎児; 초음파=ultrasound=超音波,エコー; 갱년기=menopause=更年期
# services-health-orthopedics
무지외반증=bunion=外反母趾; 고관절=hip joint=股関節; 골절=fracture=骨折; 손가락=finger=指; 인공관절=joint replacement=人工関節; 오십견=frozen shoulder=五十肩; 십자인대=ACL=十字靭帯; 깁스=cast=ギプス
# services-health-pediatrics
성조숙증=precocious puberty=思春期早発症; 소아=pediatric,children=小児; 발달지연=developmental delay=発達の遅れ; 키성장=height growth=身長を伸ばす; 아동병원=children's hospital=小児病院
발달장애=developmental disability=発達障害; 백신접종=vaccination=予防接種
# services-health-plastic-body
가슴수술=breast surgery=豊胸手術; 가슴성형=breast augmentation=豊胸; 지방이식=fat transfer=脂肪注入; 지방흡입=liposuction=脂肪吸引
# services-health-plastic-eyes
눈매교정=ptosis correction,eyelid surgery=眼瞼下垂,目元矯正; 눈재수술=revision eyelid surgery=二重修正; 눈성형=eyelid surgery=二重整形
# services-health-plastic-nose
매부리코=nasal hump,hump nose=鷲鼻; 코끝=nose tip=鼻先; 코재수술=revision rhinoplasty=鼻の修正手術
# services-health-urology
비뇨기과=urology clinic,urologist=泌尿器科; 요로결석=kidney stones=尿路結石; 정관수술=vasectomy=パイプカット; 요실금=urinary incontinence=尿漏れ; 전립선=prostate=前立腺; 콩팥=kidney=腎臓
신장질환=kidney disease=腎臓病
# services-health-ent
이비인후과=ENT clinic,ENT doctor=耳鼻咽喉科; 천식=asthma=喘息; 코막힘=nasal congestion,stuffy nose=鼻づまり; 비염=rhinitis,allergies=鼻炎; 이명=tinnitus=耳鳴り; 축농증=sinusitis=蓄膿症
# services-health-ophthalmology
안과=eye clinic,ophthalmologist=眼科; 노안=presbyopia=老眼; 백내장=cataract=白内障; 녹내장=glaucoma=緑内障; 눈병=eye infection,pink eye=眼病,結膜炎; 시력=eyesight,vision=視力
안구=eye,eyes=眼球; 안구건조증=dry eye,dry eyes=ドライアイ
# services-health-vision-correction
시력교정=vision correction=視力矯正; 시력교정술=laser eye surgery=視力矯正手術; 고도근시=high myopia=強度近視; 근시=myopia,nearsightedness=近視; 노안교정=presbyopia correction=老眼治療
# services-hosting
웹호스팅=web hosting=レンタルサーバー; 클라우드서버=cloud server=クラウドサーバー; 호스팅=hosting=ホスティング,サーバー; 서버호스팅=server hosting=サーバーホスティング; 도메인=domain name=ドメイン
데이터센터=data center=データセンター
# services-legal-labor
통상임금=unpaid wages=未払い賃金; 부당해고=wrongful termination=不当解雇; 임금체불=unpaid wages=賃金未払い; 노동자=workers,worker=労働者; 근로자=employees,workers=従業員,労働者
퇴직=retirement,severance=退職; 해고=layoff,dismissal=解雇; 산재=work injury,workers compensation=労災
# services-legal-personal-injury
의료사고=medical malpractice=医療過誤; 손해배상=damages,compensation=損害賠償; 보험금청구=insurance claim=保険金請求
# services-legal-scriveners
등기=property registration=登記; 법무사=judicial scrivener,legal document preparer=司法書士
# software-lifestyle-search
검색엔진=search engine=検索エンジン
# software-ecommerce-platforms
온라인몰=online store=オンラインショップ; 자사몰=own online store=自社EC; 전문몰=specialty online store=専門通販; 전자상거래=e-commerce=電子商取引; 드랍쉬핑=dropshipping=ドロップシッピング
드롭쉬핑=dropshipping=ドロップシッピング; 드랍십핑=dropshipping=ドロップシッピング; 드롭시핑=dropshipping=ドロップシッピング; 드랍시핑=dropshipping=ドロップシッピング
통신판매=mail order,online selling=通信販売; 통신판매업=online selling=通信販売; 통신판매중개=online marketplace=オンラインモール; 온라인판매=online selling=オンライン販売
# software-social-networks
펜팔=pen pal=ペンパル,文通
# software-creative-graphics
템플릿=template=テンプレート
# software-ai-audio
BGM=background music=BGM
# places-travel-attractions
식물원=botanical garden=植物園; 수목원=arboretum=樹木園; 생태공원=ecological park=自然公園; 관광지=tourist attraction=観光地; 체험마을=experience village=体験村
# services-financial
신탁=trust=信託; 추심=debt collection=債権回収; 채권추심=debt collection=債権回収; 핀테크=fintech=フィンテック; 금융=finance=金融
# services-care
복지=welfare=福祉; 사회복지=social welfare=社会福祉; 복지관=welfare center=福祉センター; 활동지원=personal assistance=介助
# software-ecommerce-multichannel
위탁판매=consignment selling=委託販売; 해외판매=selling abroad=海外販売; 역직구=cross-border e-commerce=越境EC; 해외구매대행=purchasing agent=購入代行; 스마트스토어=online store=ネットショップ
도매=wholesale=卸売; 도소매=wholesale and retail=卸小売; 사입=wholesale buying=仕入れ
# software-creative-photo
스톡사진=stock photos=ストックフォト; 스톡이미지=stock images=ストック画像; 스톡영상=stock video=ストック動画; 이미지판매=stock images=ストック画像
# software-support
콜센터=call center=コールセンター
# software-social-dating
결혼정보=matchmaking=結婚相談; 결혼중개=marriage agency=結婚仲介; 맞선=matchmaking=お見合い; 소개팅=dating,blind date=マッチング,出会い; 데이팅=dating=マッチング,出会い
연애=dating,relationship=恋愛; 커플=couple=カップル; 미팅=blind date,group date=合コン,出会い; 솔로=singles,single=独身,おひとりさま; 짝=partner,match=パートナー,相手; 재혼=remarriage=再婚
돌싱=divorced singles=バツイチ; 이상형=ideal partner=理想のタイプ
# digital-nfts
NFT=NFT=NFT
# digital-assets
디지털자산=digital assets=デジタル資産; 가상자산=digital assets,crypto=仮想資産,暗号資産
# software-hr-jobs
이력서=resume=履歴書; 포트폴리오=portfolio=ポートフォリオ; 자기소개서=cover letter=志望動機; 취업=job search=就職; 취업준비=job search,job seeker=就活; 자소서=cover letter=エントリーシート,志望動機
면접=interview=面接; 이직=job change,career change=転職; 알바=part-time job=アルバイト,バイト; 일자리=job,job search=仕事,求人; 직장=job,workplace=職場,仕事; 취직=getting a job,job=就職
재택근무=remote work,work from home=在宅ワーク; 투잡=side job=副業; 경력=career experience=経歴; 신입사원=new employee,new hire=新入社員
# services-fitness
강습=lessons=レッスン
# software-entertainment-musicstreaming
음악=music=音楽
# places-golf-courses
골프장=golf tee time=ゴルフ場予約
# content-webtoons
웹툰=webtoon,webcomic=ウェブトゥーン,漫画アプリ
# content-webnovels
웹소설=web novel=Web小説
# content-manga
만화=comic,manga=漫画,マンガ
# software-entertainment-live
라이브=live streaming=ライブ配信; 방송=live streaming,broadcast=配信
# software-ai-assistants
챗봇=chatbot=チャットボット; 인공지능=AI=AI,人工知能; 비서=assistant=秘書,アシスタント
# software-marketing-crm
영업=sales=営業; 고객관리=client management,CRM=顧客管理
# software-marketing-messaging
문자=text message,SMS=SMS,ショートメッセージ
# software-marketing-email
이메일=email=メール
# content-gaming
게임=game=ゲーム; 오락=entertainment,arcade=娯楽,ゲーム
# content-gaming-vr
증강현실=augmented reality,AR=AR,拡張現実; 가상현실=virtual reality,VR=VR,仮想現実
# services-legal-criminal
재판=trial,court=裁判; 범죄=crime=犯罪; 벌금=fine,fines=罰金; 음주운전=drunk driving,DUI=飲酒運転; 폭행=assault=暴行; 도박=gambling=ギャンブル; 마약=drug,drugs=薬物
고소=lawsuit,complaint=告訴; 합의금=settlement=示談金
# software-security
사생활=privacy=プライバシー; 개인정보=personal data,privacy=個人情報; 도청=wiretapping,hidden bug=盗聴; 몰카=hidden camera=盗撮,隠しカメラ
보이스피싱=voice phishing,phone scam=振り込め詐欺,特殊詐欺; 피싱=phishing=フィッシング; 사기꾼=scammer,scam=詐欺師
# software-finance-budgeting
생활비=living expenses,living costs=生活費; 소득=income=所得,収入; 용돈=allowance,pocket money=お小遣い; 지출=spending,expenses=支出; 절약=saving money=節約
# services-travel
휴가=vacation=休暇,バケーション; 해수욕장=beach=海水浴場; 풍경=scenery,landscape=風景; 바닷가=beach,seaside=海辺; 휴양지=resort=リゾート; 수학여행=school trip=修学旅行
가족여행=family trip,family travel=家族旅行
`;
export default words;
