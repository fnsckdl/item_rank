// Clothes, shoes, bags and jewelry.
// "# market", then 한국어=English,…=日本語,…
const words = `
# products-fashion-accessories
우산=umbrella=傘; 양산=parasol,sun umbrella=日傘; 우양산=umbrella,parasol=晴雨兼用傘,日傘; 모자=hat,cap=帽子; 캡모자=cap,baseball cap=キャップ; 볼캡=baseball cap=キャップ
야구모자=baseball cap=キャップ; 비니=beanie=ニット帽; 털모자=knit hat,beanie=ニット帽; 벙거지=bucket hat=バケットハット; 버킷햇=bucket hat=バケットハット; 밀짚모자=straw hat=麦わら帽子; 베레모=beret=ベレー帽
썬캡=sun visor=サンバイザー; 장갑=gloves=手袋; 목도리=scarf,scarves,muffler=マフラー; 스카프=scarf,scarves=スカーフ; 머플러=muffler,scarf,scarves=マフラー; 숄=shawl=ショール,ストール
벨트=belt=ベルト; 허리띠=belt=ベルト; 멜빵=suspenders=サスペンダー; 넥타이=necktie,tie=ネクタイ; 나비넥타이=bow tie=蝶ネクタイ; 머리끈=hair tie=ヘアゴム; 머리핀=hair clip,hair pin=ヘアピン
헤어핀=hair clip,hair pin=ヘアピン; 집게핀=claw clip=ヘアクリップ; 헤어밴드=headband=ヘアバンド; 머리띠=headband=カチューシャ; 곱창밴드=scrunchie=シュシュ; 손수건=handkerchief=ハンカチ
키링=keychain,key ring=キーホルダー; 열쇠고리=keychain,key ring=キーホルダー; 키홀더=key holder,keychain=キーホルダー; 우비=raincoat=レインコート,カッパ; 비옷=raincoat=レインコート,カッパ
레인코트=raincoat=レインコート; 판초우의=rain poncho=レインポンチョ; 부채=hand fan,folding fan=扇子,うちわ; 귀마개모자=trapper hat=耳あて付き帽子; 귀도리=earmuffs=耳あて; 팔토시=arm sleeves=アームカバー
토시=arm sleeves=アームカバー; 넥워머=neck warmer,neck gaiter=ネックウォーマー; 뱃지=enamel pin,badge=バッジ; 배지=enamel pin,badge=バッジ; 와펜=embroidered patch,iron-on patch=ワッペン
단추=button=ボタン; 잡화=accessories=雑貨; 패션잡화=fashion accessories=ファッション小物; 레그워머=leg warmers=レッグウォーマー; 발토시=leg warmers=レッグウォーマー; 바라클라바=balaclava=バラクラバ
반다나=bandana=バンダナ; 두건=bandana,headscarf=バンダナ; 커프스=cufflinks=カフス; 넥타이핀=tie clip,tie bar=ネクタイピン; 손목밴드=wristband=リストバンド; 손목아대=wristband,wrist brace=リストバンド
면사포=wedding veil,veil=ベール; 티아라=tiara=ティアラ; 실핀=bobby pins=ヘアピン; 터번=turban=ターバン; 랜야드=lanyard=ネックストラップ; 서스펜더=suspenders=サスペンダー; 선캡=sun visor,visor=サンバイザー
가면=mask,masquerade mask=仮面; 방한용품=winter gear,cold weather gear=防寒グッズ,防寒具; 비녀=hairpin,hair stick=かんざし; 머리장식=hair accessory=髪飾り,ヘアアクセサリー
헤어장식=hair accessory=髪飾り,ヘアアクセサリー; 헤어네트=hair net=ヘアネット; 옷핀=safety pins=安全ピン; 페도라=fedora=フェドラ帽; 발라클라바=balaclava=バラクラバ; 샤워캡=shower cap=シャワーキャップ
에이프런=apron=エプロン; 쿨토시=cooling sleeves=アームカバー; 스톨=stole=ストール; 베일=veil=ベール; 댕기=hair ribbon=髪リボン; 노리개=norigae=ノリゲ
# products-fashion-shoes
신발=shoes,footwear=靴,シューズ; 운동화=sneakers,athletic shoes=スニーカー,運動靴; 스니커즈=sneakers=スニーカー; 구두=dress shoes=革靴; 하이힐=high heels,heels=ハイヒール; 힐=heels=ヒール
로퍼=loafers=ローファー; 단화=flats=フラットシューズ; 플랫슈즈=flats,ballet flats=フラットシューズ; 슬리퍼=slippers,slides=スリッパ; 샌들=sandals=サンダル; 쪼리=flip-flops=ビーチサンダル; 부츠=boots=ブーツ
털부츠=winter boots,snow boots=ムートンブーツ; 워커=combat boots=ワークブーツ; 장화=rain boots=長靴,レインブーツ; 레인부츠=rain boots=レインブーツ,長靴; 깔창=insole=インソール,中敷き
키높이깔창=height increasing insole=シークレットインソール; 실내화=indoor shoes,slippers=室内履き,上履き; 신발끈=shoelace=靴紐; 안전화=safety shoes,work boots=安全靴
작업화=work boots,safety shoes=安全靴; 구두약=shoe polish=靴クリーム; 신발건조기=shoe dryer=靴乾燥機; 워킹화=walking shoes=ウォーキングシューズ; 아동화=kids' shoes=子供靴,キッズシューズ
등산화=hiking boots,hiking shoes=登山靴; 슬립온=slip-on shoes,slip-ons=スリッポン; 모카신=moccasins=モカシン; 플립플롭=flip-flops=ビーチサンダル; 방한화=winter boots=防寒靴
고무신=rubber shoes=コムシン,ゴム靴; 군화=army boots=軍靴; 보행화=walking shoes=ウォーキングシューズ; 클로그=clogs=クロッグ; 비치슈즈=beach shoes=ビーチシューズ; 여성화=women's shoes=レディースシューズ
남성화=men's shoes=メンズシューズ; 구두끈=shoelaces=靴紐
# products-fashion-jewelry
주얼리=jewelry=ジュエリー; 쥬얼리=jewelry=ジュエリー; 반지=ring=指輪,リング; 목걸이=necklace=ネックレス; 귀걸이=earrings=イヤリング,ピアス; 귀찌=clip-on earrings=イヤリング; 팔찌=bracelet=ブレスレット
발찌=anklet=アンクレット; 커플링=couple ring,promise ring=ペアリング; 결혼반지=wedding ring,wedding band=結婚指輪; 약혼반지=engagement ring=婚約指輪; 피어싱=piercing,body jewelry=ピアス
브로치=brooch=ブローチ; 펜던트=pendant=ペンダント; 보석=gemstone,jewel=宝石; 다이아몬드=diamond=ダイヤモンド; 진주=pearl=真珠,パール; 순금=pure gold,24k gold=純金
액세서리=accessories,jewelry=アクセサリー; 악세사리=accessories,jewelry=アクセサリー; 악세서리=accessories,jewelry=アクセサリー; 묵주=rosary,rosaries=ロザリオ; 금=gold=金,ゴールド
은=silver=銀,シルバー; 웨딩밴드=wedding band=結婚指輪; 귀금속=fine jewelry,precious metals=貴金属; 장신구=jewelry,accessories=装身具,アクセサリー; 루비=ruby=ルビー; 사파이어=sapphire=サファイア
에메랄드=emerald=エメラルド; 오팔=opal=オパール; 터키석=turquoise=ターコイズ; 비취=jade=翡翠; 산호=coral=珊瑚; 백금=platinum=プラチナ; 칠보=cloisonne=七宝; 자수정=amethyst=アメジスト
큐빅=cubic zirconia=キュービックジルコニア; 문스톤=moonstone=ムーンストーン; 염주=prayer beads=数珠; 왕관=crown,tiara=王冠,ティアラ; 원석=gemstones=天然石; 천연석=gemstones=天然石
# products-fashion-watches
시계=watch,watches=腕時計,時計; 손목시계=wristwatch,watch,watches=腕時計; 시계줄=watch band,watch strap=時計ベルト; 시계보관함=watch box,watch case=時計ケース
워치와인더=watch winder=ワインダー; 워치=watch=腕時計; 다이버워치=dive watch,diver watch=ダイバーズウォッチ; 드레스워치=dress watch=ドレスウォッチ; 괘종시계=grandfather clock=振り子時計
크로노그래프=chronograph=クロノグラフ
# products-fashion-underwear
속옷=underwear=下着,インナー; 팬티=underwear,panties=ショーツ,パンツ; 브라=bra=ブラ; 브래지어=bra=ブラジャー; 노와이어브라=wireless bra=ノンワイヤーブラ; 브라탑=bra top=ブラトップ; 양말=socks=靴下,ソックス
발가락양말=toe socks=5本指ソックス; 덧신=no-show socks=フットカバー; 스타킹=stockings,tights,pantyhose=ストッキング; 잠옷=pajamas,sleepwear=パジャマ; 파자마=pajamas=パジャマ
홈웨어=loungewear=ルームウェア,部屋着; 실내복=loungewear=ルームウェア,部屋着; 내복=thermal underwear,long johns=肌着; 내의=thermal underwear,base layer=肌着
발열내의=thermal underwear=発熱インナー; 런닝셔츠=undershirt=ランニングシャツ; 보정속옷=shapewear=補正下着; 거들=girdle,shapewear=ガードル; 드로즈=boxer briefs=ボクサーパンツ; 란제리=lingerie=ランジェリー
가운=robe=ガウン; 나이트가운=nightgown=ネグリジェ; 누브라=adhesive bra,sticky bra=ヌーブラ; 브라패드=bra pads=ブラパッド; 코르셋=corset,shapewear=コルセット; 심리스=seamless=シームレス
심리스팬티=seamless underwear=シームレスショーツ; 슬립=slip=スリップ; 캐미솔=camisole=キャミソール; 뷔스티에=bustier=ビスチェ; 브라렛=bralette=ブラレット; 속바지=slip shorts=ペチコートパンツ
속치마=petticoat=ペチコート; 타이츠=tights=タイツ; 복서쇼츠=boxer briefs=ボクサーパンツ; 버선=traditional socks=ポソン,足袋
# products-fashion-casual
옷=clothes,clothing,apparel=洋服,衣類; 의류=clothing,apparel=衣類,アパレル; 티셔츠=t-shirt,tee=Tシャツ; 반팔티=t-shirt,short sleeve=半袖Tシャツ; 긴팔티=long sleeve shirt=長袖Tシャツ
바지=pants,trousers=パンツ,ズボン; 슬랙스=slacks,dress pants=スラックス; 치마=skirt=スカート; 스커트=skirt=スカート; 원피스=dress,dresses=ワンピース; 드레스=dress,dresses,gown=ドレス
후드티=hoodie=パーカー; 후드집업=zip hoodie=ジップパーカー; 맨투맨=sweatshirt=スウェット,トレーナー; 니트=knit,sweater=ニット; 스웨터=sweater=セーター; 가디건=cardigan=カーディガン; 카디건=cardigan=カーディガン
조끼=vest=ベスト; 반바지=shorts=ショートパンツ,ハーフパンツ; 민소매=tank top,sleeveless=ノースリーブ,タンクトップ; 나시=tank top,sleeveless=ノースリーブ,タンクトップ; 한복=hanbok=韓服
생활한복=modern hanbok=韓服; 개량한복=modern hanbok=韓服; 작업복=workwear,work clothes=作業服; 단체티=custom t-shirt=オリジナルTシャツ; 커플티=couple shirt=ペアルック
커플룩=matching outfit=ペアルック; 교복=school uniform=制服; 유니폼=uniform=ユニフォーム; 임부복=maternity clothes=マタニティウェア; 임산부옷=maternity clothes=マタニティウェア
코스튬=costume=コスプレ衣装; 코스프레=cosplay=コスプレ; 빅사이즈의류=plus-size clothing=大きいサイズ; 옷가게=clothing store,boutique=洋服店,アパレルショップ; 빈티지샵=vintage shop,thrift store=古着屋
구제샵=vintage shop,thrift store=古着屋; 점프수트=jumpsuit=ジャンプスーツ,つなぎ; 멜빵바지=overalls=オーバーオール; 오버롤=overalls=オーバーオール; 치마바지=skort,culottes=キュロット; 기모노=kimono=着物
유카타=yukata=浴衣; 댄스복=dancewear=ダンスウェア; 발레복=leotard,ballet=レオタード,バレエ用品; 조리복=chef coat=コックコート; 위생복=scrubs,hygiene suit=白衣; 의사가운=lab coat=白衣
패밀리룩=matching family outfits=親子コーデ; 수유복=nursing wear,nursing top=授乳服; 환자복=patient gown=患者衣; 승복=robe=法衣; 구제옷=vintage clothing,thrift=古着
빈티지옷=vintage clothing=古着; 의복=clothing,clothes,apparel=衣類,服; 의상=outfit,costume,clothing=衣装,服; 옷사기=clothes shopping=服を買う; 데일리룩=everyday outfit=普段着
린넨셔츠=linen shirt=リネンシャツ; SPA=fast fashion=ファストファッション; 졸업가운=graduation gown=卒業ガウン,卒業式 ガウン; 학사모=graduation cap=学士帽; 판초=poncho=ポンチョ; 핫팬츠=hot pants=ホットパンツ
튜닉=tunic=チュニック; 점프슈트=jumpsuit=ジャンプスーツ; 오버올=overalls=オーバーオール; 투피스=two-piece set=ツーピース; 풀오버=pullover=プルオーバー; 터틀넥=turtleneck=タートルネック; 탱크탑=tank top=タンクトップ
크롭티=crop top=クロップド丈Tシャツ; 라운드티=crew neck T-shirt=クルーネックTシャツ; 두루마기=hanbok coat=トゥルマギ; 저고리=jeogori=チョゴリ; 예복=formal wear=礼服; 상복=mourning clothes=喪服
하의=bottoms=ボトムス; 기성복=ready-to-wear=既製服; 무용복=dancewear=ダンスウェア; 니트탑=knit top=ニットトップス; 슈트=suit=スーツ
# products-fashion-denim
청바지=jeans=ジーンズ,デニム; 데님=denim,jeans=デニム; 청자켓=denim jacket=デニムジャケット; 청치마=denim skirt=デニムスカート; 와이드청바지=wide leg jeans=ワイドデニム
# products-fashion-suits
정장=suit=スーツ; 양복=suit=スーツ; 수트=suit=スーツ; 셔츠=shirt,dress shirt=シャツ; 와이셔츠=dress shirt=ワイシャツ; 남방=button-down shirt=シャツ; 블라우스=blouse=ブラウス; 턱시도=tuxedo=タキシード
면접복=interview suit=リクルートスーツ
# products-fashion-outerwear
패딩=puffer jacket,down jacket=ダウンジャケット; 롱패딩=long puffer,down coat=ロングダウン,ベンチコート; 경량패딩=lightweight down jacket,puffer jacket=ライトダウン,軽量ダウン
패딩조끼=puffer vest,down vest=ダウンベスト; 코트=coat=コート; 트렌치코트=trench coat=トレンチコート; 점퍼=jacket=ジャンパー,ブルゾン; 잠바=jacket=ジャンパー; 바람막이=windbreaker=ウインドブレーカー
재킷=jacket=ジャケット; 자켓=jacket=ジャケット; 가죽자켓=leather jacket=レザージャケット; 플리스=fleece=フリース; 후리스=fleece=フリース; 무스탕=shearling jacket=ムートンコート; 모피=fur coat=毛皮
발열조끼=heated vest=電熱ベスト; 온열조끼=heated vest=電熱ベスト; 아우터=outerwear,jacket=アウター; 가죽재킷=leather jacket=レザージャケット; 울코트=wool coat=ウールコート; 파카=parka=パーカ
롱코트=long coat=ロングコート; 반코트=half coat=ハーフコート; 블레이저=blazer=ブレザー; 블루종=blouson=ブルゾン; 더플코트=duffle coat=ダッフルコート; 외투=overcoat=外套,コート; 망토=cape=マント
케이프=cape=ケープ; 아노락=anorak=アノラック; 볼레로=bolero=ボレロ
# products-fashion-activewear
운동복=activewear,workout clothes=スポーツウェア,トレーニングウェア; 레깅스=leggings=レギンス; 요가복=yoga clothes,yoga pants=ヨガウェア; 필라테스복=pilates outfit,activewear=ピラティスウェア
트레이닝복=tracksuit,sweatsuit=ジャージ; 추리닝=tracksuit,sweatpants=ジャージ; 츄리닝=tracksuit,sweatpants=ジャージ; 조거팬츠=joggers=ジョガーパンツ; 스포츠브라=sports bra=スポーツブラ
등산복=hiking clothes=登山ウェア; 기능성옷=performance apparel=機能性ウェア; 수영복=swimsuit,swimwear=水着; 러닝복=running clothes,running apparel=ランニングウェア
기능성티셔츠=performance shirt=機能性Tシャツ; 운동티셔츠=workout shirt=スポーツTシャツ; 트레이닝슈트=tracksuit=トレーニングスーツ; 트랙팬츠=track pants=トラックパンツ; 땀복=sauna suit=サウナスーツ
래시가드=rash guard=ラッシュガード; 레오타드=leotard=レオタード; 체조복=gymnastics leotard=体操着; 검도복=kendo uniform=剣道着; 유도복=judo uniform=柔道着; 승마복=riding wear=乗馬服
서핑복=wetsuit=ウェットスーツ; 사이클복=cycling clothing=サイクルウェア
# products-fashion-golfwear
골프웨어=golf apparel,golf wear=ゴルフウェア; 골프복=golf apparel,golf wear=ゴルフウェア
# products-fashion-eyewear
안경=glasses,eyeglasses,eyewear=メガネ,眼鏡; 안경테=eyeglass frames,glasses frames=メガネフレーム; 선글라스=sunglasses=サングラス; 썬글라스=sunglasses=サングラス
돋보기=reading glasses,magnifying glass=老眼鏡,ルーペ; 돋보기안경=reading glasses=老眼鏡; 안경닦이=lens cloth,lens wipes=メガネ拭き; 안경집=glasses case=メガネケース
안경줄=glasses chain=メガネチェーン; 블루라이트안경=blue light glasses=ブルーライトカットメガネ; 아이웨어=eyewear=アイウェア; 스포츠선글라스=sports sunglasses=スポーツサングラス
# products-fashion-bags
가방=bag=バッグ,カバン; 핸드백=handbag=ハンドバッグ; 백팩=backpack=リュック,バックパック; 배낭=backpack=リュック,バックパック; 책가방=school bag,backpack=通学カバン,リュック
에코백=canvas tote,reusable bag,tote bag=エコバッグ,トートバッグ; 토트백=tote bag=トートバッグ; 크로스백=crossbody bag=ショルダーバッグ; 숄더백=shoulder bag=ショルダーバッグ
클러치=clutch,clutches=クラッチバッグ; 힙색=fanny pack,belt bag=ウエストポーチ,ウエストバッグ; 슬링백=sling bag=ボディバッグ; 서류가방=briefcase=ビジネスバッグ; 노트북가방=laptop bag=パソコンバッグ,PCバッグ
장바구니=reusable bag,grocery tote=エコバッグ,買い物かご; 쇼핑백=shopping bag=紙袋; 종이가방=paper bag=紙袋; 파우치=pouch,pouches=ポーチ; 화장품파우치=makeup bag=化粧ポーチ; 지갑=wallet=財布
카드지갑=card wallet,card holder=カードケース; 동전지갑=coin purse=小銭入れ; 명함지갑=business card holder=名刺入れ; 명품백=designer bag=ブランドバッグ; 명품가방=designer bag=ブランドバッグ
짐가방=duffel bag=ボストンバッグ; 더플백=duffel bag=ダッフルバッグ; 보스턴백=duffel bag=ボストンバッグ; 스마트폰가방=phone bag=スマホポーチ; 메신저백=messenger bag=メッセンジャーバッグ
머니클립=money clip=マネークリップ; 카드홀더=card holder=カードケース; 기저귀가방=diaper bag=マザーズバッグ; 힙백=belt bag=ウエストポーチ; 비치백=beach bag=ビーチバッグ; 벨트백=belt bag=ベルトバッグ
웨이스트백=waist bag=ウエストバッグ; 장지갑=long wallet=長財布; 반지갑=bifold wallet=二つ折り財布; 란도셀=school backpack,randoseru=ランドセル; 짐색=gym sack=ナップサック; 보냉가방=cooler bag=保冷バッグ
클러치백=clutch bag=クラッチバッグ; 명품=luxury=ブランド品
# products-fashion-luggage
캐리어=carry-on,suitcase,luggage=キャリーケース,スーツケース; 여행가방=luggage,suitcase=スーツケース,旅行カバン; 여행용가방=luggage,suitcase=スーツケース,旅行カバン
여권지갑=passport holder,passport wallet=パスポートケース; 여권케이스=passport holder=パスポートケース; 목베개=neck pillow,travel pillow=ネックピロー; 여행용목베개=travel pillow=ネックピロー
네임택=luggage tag=ネームタグ; 여행파우치=packing cubes=トラベルポーチ; 여행용파우치=packing cubes=トラベルポーチ; 여행용품=travel accessories,travel gear=トラベルグッズ
캐리어커버=luggage cover=スーツケースカバー; 양복커버=garment bag=ガーメントバッグ; 트래블파우치=packing cubes=トラベルポーチ; 여행용세면도구=travel toiletries,toiletry bag=トラベルセット
여행용베개=travel pillow=ネックピロー; 트렁크=suitcase,trunk=スーツケース,トランク
# products-fashion
편집샵=select shop,concept store=セレクトショップ; 패션=fashion=ファッション; 코디=outfit,style=コーデ; 유행=trend,trends=流行,トレンド; 옷차림=outfit=服装; 체형=body type,body shape=体型
`;
export default words;
