// Names of makers and of what they make. A name means nothing in its parts: 아이폰 is no phone for
// an 아이, 당근마켓 no market for carrots. Their markets are GenRank's.
// "# market,…", then 한국어=English,…=日本語,…
const NAMES = `
# products-electronics-phones
아이폰=iPhone=iPhone; 갤럭시=Galaxy=Galaxy; 아이패드=iPad=iPad; 갤럭시탭=Galaxy Tab=Galaxy Tab; 갤럭시폴드=Galaxy Z Fold=Galaxy Z Fold; 갤럭시플립=Galaxy Z Flip=Galaxy Z Flip
샤오미=Xiaomi=Xiaomi,シャオミ; 픽셀폰=Pixel=Pixel
# products-electronics-computers
맥북=MacBook=MacBook; 아이맥=iMac=iMac; 맥미니=Mac mini=Mac mini; 씽크패드=ThinkPad=ThinkPad; 갤럭시북=Galaxy Book=Galaxy Book; 레노버=Lenovo=Lenovo,レノボ
# products-electronics-audio
에어팟=AirPods=AirPods; 갤럭시버즈=Galaxy Buds=Galaxy Buds; 젠하이저=Sennheiser=Sennheiser,ゼンハイザー; 비츠=Beats=Beats
# products-electronics-wearables
애플워치=Apple Watch=Apple Watch; 갤럭시워치=Galaxy Watch=Galaxy Watch; 가민=Garmin=Garmin,ガーミン; 핏빗=Fitbit=Fitbit; 갤럭시링=Galaxy Ring=Galaxy Ring; 오우라링=Oura=Oura
# products-electronics-gaming
플레이스테이션=PlayStation,PS5=PlayStation,PS5,プレイステーション; 플스=PlayStation,PS5=PlayStation,PS5,プレイステーション; 닌텐도=Nintendo=Nintendo,任天堂,ニンテンドー; 닌텐도스위치=Nintendo Switch=Nintendo Switch,ニンテンドースイッチ
엑스박스=Xbox=Xbox; 스팀덱=Steam Deck=Steam Deck
# products-electronics-drones
고프로=GoPro=GoPro; 인스타360=Insta360=Insta360; 오즈모=Osmo=Osmo
# products-electronics-cameras
캐논=Canon=Canon,キヤノン; 니콘=Nikon=Nikon,ニコン; 라이카=Leica=Leica,ライカ; 인스탁스=Instax=instax,チェキ; 후지필름=Fujifilm=FUJIFILM,富士フイルム
# products-electronics-peripherals
로지텍=Logitech=Logicool,ロジクール
# products-electronics-ereaders
킨들=Kindle=Kindle
# products-home-vacuums,products-beauty-hair-tools,products-home-air
다이슨=Dyson=Dyson,ダイソン
# products-home-vacuums
로보락=Roborock=Roborock,ロボロック; 로봇락=Roborock=Roborock,ロボロック; 룸바=Roomba=Roomba,ルンバ; 드리미=Dreame=Dreame; 에코백스=Ecovacs=ECOVACS,エコバックス
# products-home-appliances-small
발뮤다=BALMUDA=BALMUDA,バルミューダ; 쿠쿠=Cuckoo=CUCKOO; 필립스=Philips=Philips,フィリップス
# products-home-coffee-machines
네스프레소=Nespresso=Nespresso,ネスプレッソ; 드롱기=De'Longhi,DeLonghi=デロンギ,De'Longhi; 브레빌=Breville=ブレビル,Breville
# products-home-tableware
스탠리=Stanley=スタンレー,STANLEY; 써모스=Thermos=サーモス,THERMOS; 락앤락=LocknLock=ロックアンドロック
# products-home-cookware
르크루제=Le Creuset=ル・クルーゼ,ルクルーゼ; 스타우브=Staub=ストウブ,STAUB; 테팔=T-fal=ティファール,T-fal; 휘슬러=Fissler=フィスラー
# products-home-furniture
이케아=IKEA=IKEA,イケア; 한샘=Hanssem=ハンセム; 시디즈=SIDIZ=SIDIZ; 허먼밀러=Herman Miller=ハーマンミラー
# products-home-mattresses
템퍼=Tempur=テンピュール; 시몬스=Simmons=シモンズ; 에이스침대=Ace Bed=エースベッド
# products-vehicles-ev
테슬라=Tesla=テスラ,Tesla; 아이오닉=IONIQ=IONIQ,アイオニック; 비야디=BYD=BYD
# products-vehicles-cars
벤츠=Mercedes-Benz,Mercedes=メルセデス,ベンツ; 아우디=Audi=アウディ; 도요타=Toyota=トヨタ; 제네시스=Genesis=ジェネシス; 포르쉐=Porsche=ポルシェ; 그랜저=Grandeur=グレンジャー; 쏘나타=Sonata=ソナタ
# products-fashion-shoes
나이키=Nike=Nike,ナイキ; 아디다스=Adidas=adidas,アディダス; 뉴발란스=New Balance=New Balance,ニューバランス; 컨버스=Converse=CONVERSE,コンバース; 반스=Vans=VANS,ヴァンズ; 호카=Hoka=HOKA,ホカ; 살로몬=Salomon=SALOMON,サロモン
아식스=ASICS=ASICS,アシックス; 푸마=Puma=PUMA,プーマ; 스케쳐스=Skechers=SKECHERS,スケッチャーズ
# products-fashion-sandals
크록스=Crocs=crocs,クロックス; 버켄스탁=Birkenstock=BIRKENSTOCK,ビルケンシュトック
# products-fashion-boots
어그=UGG=UGG; 닥터마틴=Dr. Martens=ドクターマーチン,Dr.Martens; 팀버랜드=Timberland=ティンバーランド
# products-fashion-activewear
룰루레몬=Lululemon=lululemon,ルルレモン; 젝시믹스=XEXYMIX=XEXYMIX; 안다르=andar=andar; 언더아머=Under Armour=アンダーアーマー
# products-fashion-casual
유니클로=Uniqlo=ユニクロ,UNIQLO; 자라=Zara=ZARA; 무신사=Musinsa=MUSINSA,ムシンサ; 탑텐=TOPTEN=TOPTEN; 스파오=SPAO=SPAO
# products-fashion-outerwear
노스페이스=North Face=ノースフェイス,THE NORTH FACE; 파타고니아=Patagonia=パタゴニア,Patagonia; 아크테릭스=Arc'teryx=アークテリクス,ARC'TERYX; 캐나다구스=Canada Goose=カナダグース; 몽클레르=Moncler=モンクレール
# products-fashion-denim
리바이스=Levi's,Levi’s=リーバイス,Levi's
# products-fashion-bags
샤넬=Chanel=CHANEL,シャネル; 구찌=Gucci=GUCCI,グッチ; 루이비통=Louis Vuitton=ルイ・ヴィトン,ルイヴィトン,LOUIS VUITTON; 에르메스=Hermès,Hermes=エルメス,HERMÈS; 프라다=Prada=PRADA,プラダ; 롱샴=Longchamp=LONGCHAMP,ロンシャン
# products-fashion-luggage
리모와=Rimowa=RIMOWA,リモワ; 샘소나이트=Samsonite=サムソナイト,Samsonite
# products-fashion-watches
롤렉스=Rolex=ロレックス,ROLEX; 카시오=Casio=カシオ,CASIO; 지샥=G-Shock=G-SHOCK; 세이코=Seiko=セイコー,SEIKO
# products-fashion-jewelry
티파니=Tiffany=ティファニー,Tiffany; 까르띠에=Cartier=カルティエ,Cartier; 판도라=Pandora=パンドラ,PANDORA; 스와로브스키=Swarovski=スワロフスキー
# products-fashion-eyewear
레이밴=Ray-Ban=レイバン,Ray-Ban; 젠틀몬스터=Gentle Monster=ジェントルモンスター,GENTLE MONSTER
# products-beauty-skincare
설화수=Sulwhasoo=雪花秀,Sulwhasoo; 이니스프리=Innisfree=イニスフリー,innisfree; 라네즈=Laneige=ラネージュ,LANEIGE; 키엘=Kiehl's=キールズ,Kiehl's; 닥터지=Dr.G=Dr.G; 메디힐=Mediheal=メディヒール; 아누아=Anua=Anua,アヌア; 토리든=Torriden=Torriden,トリデン
세라비=CeraVe=セラヴィ,CeraVe; 세타필=Cetaphil=セタフィル,Cetaphil; 코스알엑스=COSRX=COSRX; 메디큐브=Medicube=MEDICUBE,メディキューブ
# products-beauty-fragrance
조말론=Jo Malone=ジョー マローン,ジョーマローン,Jo Malone; 딥디크=Diptyque=ディプティック,diptyque; 르라보=Le Labo=ル ラボ,ルラボ,LE LABO; 바이레도=Byredo=バイレード,BYREDO; 탬버린즈=Tamburins=TAMBURINS
# products-food-softdrinks
코카콜라=Coca-Cola,Coke=コカ・コーラ,コカコーラ; 펩시=Pepsi=ペプシ; 칠성사이다=Chilsung Cider=七星サイダー
# products-food-energy-drinks
레드불=Red Bull=レッドブル,Red Bull; 핫식스=HOT6=HOT6; 포카리스웨트=Pocari Sweat=ポカリスエット; 게토레이=Gatorade=ゲータレード
# products-food-instant
신라면=Shin Ramyun,Shin Ramen=辛ラーメン; 불닭볶음면=Buldak=ブルダック; 진라면=Jin Ramen,Jin Ramyun=ジンラーメン; 짜파게티=Chapagetti=チャパゲティ; 햇반=Hetbahn=ヘッパン
# products-food-beer
하이네켄=Heineken=ハイネケン; 기네스=Guinness=ギネス; 테라맥주=Terra=TERRA
# products-baby-toys
레고=LEGO=レゴ,LEGO
# services-restaurant-brands
맥도날드=McDonald's,McDonald’s=マクドナルド; 버거킹=Burger King=バーガーキング; 서브웨이=Subway=サブウェイ; 롯데리아=Lotteria=ロッテリア; 맘스터치=Mom's Touch=マムズタッチ; 쉐이크쉑=Shake Shack=シェイクシャック; 도미노피자=Domino's=ドミノ・ピザ,ドミノピザ
교촌치킨=Kyochon=キョチョン,KyoChon; 메가커피=Mega Coffee,MEGA MGC=MEGA COFFEE,メガコーヒー; 메가MGC커피=Mega Coffee,MEGA MGC=MEGA COFFEE,メガコーヒー; 설빙=Sulbing=ソルビン; 본죽=Bonjuk=ボンジュク
# places-cafes,services-restaurant-brands
스타벅스=Starbucks=スターバックス,スタバ; 이디야=EDIYA=EDIYA; 투썸플레이스=A Twosome Place,Twosome=A TWOSOME PLACE; 블루보틀=Blue Bottle=ブルーボトル; 파리바게뜨=Paris Baguette=パリバゲット; 뚜레쥬르=Tous Les Jours=トゥレジュール; 던킨=Dunkin=ダンキン
# services-retail-variety
다이소=Daiso=ダイソー,DAISO
# services-retail-drugstores
올리브영=Olive Young=オリーブヤング,OLIVE YOUNG
# services-retail-convenience
세븐일레븐=7-Eleven=セブン-イレブン,セブンイレブン; 이마트24=emart24=emart24
# services-retail-supermarkets
코스트코=Costco=コストコ; 이마트=E-Mart,Emart=イーマート
# software-entertainment-videostreaming
넷플릭스=Netflix=Netflix,ネットフリックス; 디즈니플러스=Disney+,Disney Plus=Disney+,ディズニープラス; 티빙=TVING=TVING; 왓챠=Watcha=WATCHA
# software-entertainment-musicstreaming
스포티파이=Spotify=Spotify; 멜론차트=Melon=Melon; 애플뮤직=Apple Music=Apple Music
# content-youtube,software-social-networks
유튜브=YouTube=YouTube
# software-social-networks
인스타그램=Instagram=Instagram,インスタグラム; 틱톡=TikTok=TikTok; 페이스북=Facebook=Facebook; 스레드=Threads=Threads
# software-social-messaging
카카오톡=KakaoTalk=カカオトーク,KakaoTalk; 카톡=KakaoTalk=カカオトーク,KakaoTalk; 텔레그램=Telegram=Telegram,テレグラム; 디스코드=Discord=Discord; 왓츠앱=WhatsApp=WhatsApp
# software-productivity-notes
노션=Notion=Notion; 에버노트=Evernote=Evernote; 옵시디언=Obsidian=Obsidian
# software-ai-assistants
챗GPT=ChatGPT=ChatGPT; 챗지피티=ChatGPT=ChatGPT; 제미나이=Gemini=Gemini; 클로드=Claude=Claude; 퍼플렉시티=Perplexity=Perplexity
# software-education-languages
듀오링고=Duolingo=Duolingo,デュオリンゴ
# software-creative-graphics
포토샵=Photoshop=Photoshop; 캔바=Canva=Canva; 피그마=Figma=Figma
# services-travel-rideshare
우버=Uber=Uber,ウーバー; 카카오택시=Kakao T=カカオタクシー,Kakao T
# services-travel-booking
에어비앤비=Airbnb=Airbnb; 야놀자=Yanolja=ヤノルジャ; 아고다=Agoda=Agoda,アゴダ; 부킹닷컴=Booking.com=Booking.com
# software-ecommerce-secondhand
당근마켓=Karrot=Karrot; 번개장터=Bunjang=Bunjang; 중고나라=Joonggonara=Joonggonara
# software-ecommerce-shopping
쿠팡=Coupang=Coupang,クーパン; 테무=Temu=Temu; 알리익스프레스=AliExpress=AliExpress; 쉬인=Shein=SHEIN; 마켓컬리=Kurly=Kurly
# services-food
배달의민족=Baemin=Baemin,ペミン; 배민=Baemin=Baemin,ペミン; 요기요=Yogiyo=Yogiyo; 쿠팡이츠=Coupang Eats=Coupang Eats
`;

export interface Brand {
  markets: string[];
  en: string[];
  ja: string[];
}

export const BRANDS = new Map<string, Brand>();
let markets: string[] = [];
for (const line of NAMES.trim().split("\n")) {
  if (line.startsWith("# ")) markets = line.slice(2).split(",");
  else {
    for (const entry of line.split("; ")) {
      const [name, en, ja] = entry.split("=");
      BRANDS.set(name, { markets, en: en.split(","), ja: ja.split(",") });
    }
  }
}

const finders = new Map<string, RegExp>();

/** Finds the name in any spelling; Latin letters only as words of their own. */
function finderOf(brand: string): RegExp {
  const known = finders.get(brand);
  if (known) return known;
  const { en = [], ja = [] } = BRANDS.get(brand) ?? {};
  const terms = [brand, ...en, ...ja].map((term) => {
    const spelled = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s?");
    return /^[\x20-\x7e’è]+$/.test(term) ? `(?<![A-Za-z])${spelled}(?![A-Za-z])` : spelled;
  });
  const finder = new RegExp(terms.join("|"), "i");
  finders.set(brand, finder);
  return finder;
}

/** Whether something goes by the name: iPhone 18 Pro is an 아이폰, a phone compared with it is not. */
export const goesBy = (name: string, brand: string) => finderOf(brand).test(name);
