// For children, pets and sports.
// "# market", then 한국어=English,…=日本語,…
const words = `
# products-sports-camping
해먹=hammock=ハンモック; 텐트=tent=テント; 침낭=sleeping bag=寝袋; 타프=tarp=タープ; 랜턴=lantern=ランタン; 아이스박스=cooler,ice chest=クーラーボックス; 쿨러=cooler=クーラーボックス
보냉백=cooler bag=保冷バッグ; 돗자리=picnic mat,picnic blanket=レジャーシート; 피크닉매트=picnic mat,picnic blanket=レジャーシート; 버너=camping stove,camp stove=バーナー
캠핑의자=camping chair=アウトドアチェア; 캠핑용품=camping gear=キャンプ用品; 캠핑장비=camping gear=キャンプ用品; 등산화=hiking boots,hiking shoes=登山靴
등산스틱=trekking poles,hiking poles=トレッキングポール; 등산용품=hiking gear=登山用品; 등산가방=hiking backpack=登山リュック,ザック; 코펠=camping cookware=クッカー; 나침반=compass=コンパス,方位磁石
비상식량=emergency food=非常食; 생존키트=survival kit=防災セット,サバイバルキット; 재난키트=emergency kit=防災セット; 웨건캠핑=wagon=キャリーワゴン; 차박용품=car camping gear=車中泊グッズ
차박텐트=car tent,SUV tent=車中泊テント,カーサイドタープ; 아이젠=crampons=アイゼン; 카라비너=carabiner=カラビナ; 헤드랜턴=headlamp=ヘッドランプ,ヘッドライト; 야전침대=camping cot,cot=コット
캠핑테이블=camping table=キャンプテーブル; 캠핑박스=storage box,camping box=キャンプコンテナ; 캠핑식기=camping cookware,mess kit=キャンプ食器; 캠핑매트=sleeping pad,camping mat=キャンプマット
불멍=fire pit,campfire=焚き火; 장작=firewood=薪; 착화제=fire starter=着火剤; 부탄가스=butane=カセットガス; 휴대용가스레인지=portable stove=カセットコンロ
휴대용버너=portable stove,camping stove=シングルバーナー; 등산배낭=hiking backpack=登山リュック; 등산양말=hiking socks=登山靴下; 침낭커버=sleeping bag liner=シュラフカバー
차박매트=car mattress=車中泊マット; 루프탑텐트=rooftop tent=ルーフトップテント; 휴대용변기=portable toilet=簡易トイレ; 간이화장실=portable toilet=簡易トイレ
방수포=waterproof tarp,tarp=ブルーシート,防水シート; 스케이트보드=skateboard=スケートボード; 롤러스케이트=roller skates=ローラースケート; 인라인스케이트=inline skates,rollerblades=インラインスケート
인라인=inline skates=インラインスケート; 생존배낭=bug-out bag,emergency kit=防災リュック,非常用持ち出し袋; 생존용품=survival gear=サバイバル用品; 비상용품=emergency supplies=非常用品
재난대비=disaster preparedness=防災; 트레킹=trekking,hiking=トレッキング; 하이킹=hiking=ハイキング; 등산=hiking,trail=登山; 캠핑=camping=キャンプ; 피크닉=picnic=ピクニック
소풍=picnic,outing=ピクニック,遠足; 나들이=outing,day trip=お出かけ; 백패킹=backpacking=バックパッキング; 비박=bivouac,backpacking=野営
# products-sports-golf
드라이버=screwdriver=ドライバー; 골프채=golf club=ゴルフクラブ; 골프공=golf ball=ゴルフボール; 골프장갑=golf glove=ゴルフグローブ; 골프화=golf shoes=ゴルフシューズ; 골프가방=golf bag=ゴルフバッグ,キャディバッグ
골프백=golf bag=ゴルフバッグ,キャディバッグ; 골프거리측정기=golf rangefinder,golf GPS=ゴルフ距離計; 거리측정기=rangefinder=距離計; 퍼팅매트=putting mat,putting green=パターマット
골프용품=golf accessories,golf gear=ゴルフ用品; 퍼터=putter=パター; 골프클럽=golf club,golf clubs=ゴルフクラブ; 비거리=driving distance=飛距離
# products-baby-diapering
기저귀=diaper=おむつ,オムツ; 천기저귀=cloth diaper=布おむつ; 팬티기저귀=pull-up diaper,training pants=パンツタイプ; 물티슈=baby wipes,wet wipes=おしりふき,ウェットティッシュ
기저귀쓰레기통=diaper pail=おむつゴミ箱; 기저귀갈이대=changing table=おむつ替え台
# products-baby-feeding
젖병=baby bottle=哺乳瓶; 젖병소독기=bottle sterilizer=哺乳瓶消毒器; 젖병세척기=bottle washer=哺乳瓶洗浄機; 분유포트=formula kettle,bottle warmer=調乳ポット; 분유제조기=formula maker=自動ミルクメーカー
유축기=breast pump=搾乳機,搾乳器; 수유쿠션=nursing pillow=授乳クッション; 수유용품=nursing,baby feeding=授乳グッズ; 빨대컵=straw cup,sippy cup=ストローマグ; 턱받이=bib=スタイ,よだれかけ
이유식기=baby bowl,baby plate=ベビー食器; 유아식기=toddler plate,kids tableware=ベビー食器,子供用食器; 공갈젖꼭지=pacifier=おしゃぶり; 쪽쪽이=pacifier=おしゃぶり; 치발기=teether,teething toy=歯固め
이유식메이커=baby food maker=離乳食メーカー; 이유식마스터기=baby food maker=離乳食メーカー,離乳食調理器; 마스터기=baby food maker=離乳食メーカー; 이유식용기=baby food container=離乳食容器
수유=nursing,breastfeeding=授乳
# products-baby-strollers
유모차=stroller=ベビーカー; 카시트=car seat=チャイルドシート; 주니어카시트=booster seat=ジュニアシート; 웨건=wagon,stroller wagon=キャリーワゴン
# products-baby-carriers
아기띠=baby carrier=抱っこ紐; 힙시트=hip seat,baby carrier=ヒップシート; 슬링=baby sling=スリング; 포대기=baby wrap carrier=おんぶ紐
# products-baby-nursery
아기침대=crib,baby bed=ベビーベッド; 범퍼침대=crib,floor bed=ベビーサークル; 아기의자=high chair=ベビーチェア; 하이체어=high chair=ハイチェア; 놀이매트=play mat=プレイマット
층간소음매트=play mat,soundproof mat=防音マット; 바운서=baby bouncer=バウンサー; 모빌=baby mobile=ベビーモビール; 아기욕조=baby bathtub=ベビーバス; 속싸개=swaddle=おくるみ
겉싸개=baby blanket,swaddle=おくるみ,アフガン; 유아변기=potty,toddler toilet=おまる,補助便座; 아기체육관=play gym,baby gym=ベビージム; 요람=bassinet,cradle=ゆりかご,クーファン
키재기=growth chart=身長計; 역류방지쿠션=anti-reflux pillow=吐き戻し防止クッション; 아기베개=baby pillow=ベビーまくら; 태열베개=baby pillow=ベビーまくら; 수면조끼=sleep sack=スリーパー
# products-baby-safety
안전문=baby gate=ベビーゲート; 베이비모니터=baby monitor=ベビーモニター; 모서리보호대=corner protector=コーナーガード; 미아방지끈=child safety harness,toddler leash=迷子防止紐
미아방지목걸이=child ID tag=迷子札; 콘센트안전커버=outlet cover=コンセントカバー; 안전용품=baby proofing,safety products=安全用品; 베이비캠=baby monitor,baby camera=ベビーモニター
# products-baby-clothing
아기옷=baby clothes=ベビー服; 유아복=toddler clothes,baby clothes=ベビー服,子供服; 아동복=kids clothing,children's clothing=子供服,キッズ服; 배냇저고리=newborn gown=新生児肌着
우주복=baby romper,onesie=ロンパース,カバーオール; 돌한복=first birthday hanbok=ベビー韓服
# products-baby-care
아기로션=baby lotion=ベビーローション; 아기샴푸=baby shampoo=ベビーシャンプー; 아기선크림=baby sunscreen=ベビー用日焼け止め; 기저귀크림=diaper rash cream=おむつかぶれクリーム; 아기비누=baby soap=ベビーソープ
콧물흡입기=nasal aspirator=鼻水吸引器; 샴푸캡=shampoo visor,shampoo cap=シャンプーハット; 신생아욕조=baby bathtub=ベビーバス; 아기빗=baby brush=ベビーブラシ; 아기손톱가위=baby nail clipper=ベビー用爪切り
기저귀발진크림=diaper cream,diaper rash=おむつかぶれ
# products-baby-formula
분유=baby formula,infant formula=粉ミルク; 액상분유=ready-to-feed formula,liquid formula=液体ミルク
# products-baby-food
이유식=baby food=離乳食; 유아식=toddler food=幼児食; 아기과자=baby snack=ベビーおやつ; 떡뻥=rice puff,baby snack=赤ちゃんせんべい; 아기간식=baby snack=ベビーおやつ
# products-baby-toys
장난감=toy=おもちゃ; 완구=toy=玩具,おもちゃ; 블록=building blocks,blocks=ブロック; 레고=LEGO,building blocks=レゴ; 딸랑이=rattle=ガラガラ; 사운드북=sound book=音の出る絵本
헝겊책=cloth book,soft book=布絵本; 슬라임=slime=スライム; 팽이=spinning top=こま,ベーゴマ; 킥보드=kick scooter,scooter=キックボード; 붕붕카=ride-on car=乗用玩具; 미끄럼틀=slide=すべり台
그네=swing=ブランコ; 트램펄린=trampoline=トランポリン; 물총=water gun=水鉄砲; 비눗방울=bubble machine,bubbles=シャボン玉; 풍선=balloon=風船; 연=kite=凧; 요요=yo-yo=ヨーヨー
무선조종차=RC car,remote control car=ラジコン; 미니카=toy car,die-cast car=ミニカー; 주방놀이=play kitchen=おままごと; 소꿉놀이=pretend play=おままごと; 역할놀이=pretend play=ごっこ遊び
볼풀=ball pit=ボールプール; 모래놀이=sand toys=砂遊び; 프리스비=frisbee,flying disc=フリスビー; 원반=flying disc,frisbee=フリスビー; 장난감총=toy gun=おもちゃの銃; 기차장난감=toy train=電車のおもちゃ
자동차장난감=toy car=車のおもちゃ; RC카=RC car,remote control car=ラジコンカー,ラジコン; 무선조종=remote control=ラジコン; 구슬=marbles,beads=ビー玉,ビーズ; 트램폴린=trampoline=トランポリン
방방이=trampoline=トランポリン; 에어바운스=bounce house,inflatable=エアー遊具; 시소=seesaw=シーソー; 스카이콩콩=pogo stick=ホッピング; 만화경=kaleidoscope=万華鏡; 병원놀이=doctor kit=お医者さんごっこ
목욕놀이=bath toys=お風呂のおもちゃ; 물놀이장난감=pool toys,water toys=水遊びおもちゃ; 폭죽=fireworks,sparklers=花火; 불꽃놀이=fireworks=花火; 피젯토이=fidget toy=フィジェットトイ
스트레스볼=stress ball,fidget toy=ストレスボール; 말랑이=squishy=スクイーズ; 스퀴시=squishy=スクイーズ; 곰인형=teddy bear=テディベア; 연날리기=kite flying=凧揚げ; 부메랑=boomerang=ブーメラン
정글짐=jungle gym=ジャングルジム; 파친코=pachinko=パチンコ; 딱지=ttakji,paper flip game=めんこ; 물풍선=water balloons=水風船
# products-baby-educational-toys
완구=toy=玩具,おもちゃ; 교구=educational toy,teaching aid=教材,知育玩具; 교육완구=educational toy=知育玩具; 과학키트=science kit=科学実験キット; 코딩로봇=coding robot=プログラミングロボット
과학실험키트=science kit=科学実験キット; 자석블록=magnetic tiles=マグネットブロック; 학습완구=educational toy,learning toy=知育玩具; 실험키트=science kit,experiment kit=実験キット
교육로봇=educational robot=教育ロボット; 곤충채집=bug catching=虫取り; 주판=abacus=そろばん; 한글놀이=alphabet toys=文字遊び; 숫자놀이=counting toys=数字遊び; 낱말카드=flash cards=フラッシュカード
원목교구=wooden toys,Montessori=木のおもちゃ,モンテッソーリ; 몬테소리=Montessori=モンテッソーリ; 로봇=robot,robots=ロボット; 종이접기=origami=折り紙; 학습키트=learning kit,educational kit=学習キット
교육키트=educational kit=教育キット; 놀이키트=activity kit=遊びキット; 교육용키트=educational kit=教育用キット; 과학=science=科学,理科; 과학실험=science experiments=科学実験
# products-baby-boardgames
보드게임=board game=ボードゲーム; 퍼즐=puzzle,jigsaw puzzle=パズル; 직소퍼즐=jigsaw puzzle=ジグソーパズル; 카드게임=card game=カードゲーム; 큐브=Rubik's cube,speed cube=ルービックキューブ,キューブ
화투=hwatu,flower cards=花札; 트럼프카드=playing cards=トランプ; 바둑판=Go board=碁盤; 체스=chess=チェス; 장기판=janggi,Korean chess=将棋盤,将棋; 젠가=Jenga=ジェンガ
마술도구=magic set,magic kit=マジックセット; 마술=magic=マジック,手品; 트럼프=playing cards=トランプ; 바둑=go board,baduk=囲碁; 오목=gomoku=五目並べ; 타로카드=tarot cards,tarot=タロットカード
빙고=bingo=ビンゴ; 루미큐브=Rummikub=ラミィキューブ; 낱말퍼즐=crossword=クロスワード; 스도쿠=sudoku=数独; 마작=mahjong=麻雀; 포커=poker=ポーカー; 주사위=dice=サイコロ; 윷놀이=yutnori=ユンノリ; 쇼기=shogi=将棋
퀴즈=quiz=クイズ; 두뇌훈련=brain training=脳トレ
# products-baby-dolls
인형=doll,stuffed animal,plush=人形,ぬいぐるみ; 봉제인형=stuffed animal,plush=ぬいぐるみ; 애착인형=comfort toy,lovey,stuffed animal=ぬいぐるみ; 피규어=figure,action figure=フィギュア
프라모델=model kit,plastic model=プラモデル; 캐릭터굿즈=character merchandise=キャラクターグッズ; 굿즈=merch,merchandise=グッズ; 포토카드=photocard=トレカ,フォトカード; 인형옷=doll clothes=人形の服
건담=Gundam=ガンプラ,ガンダム; 철도모형=model train=鉄道模型; 기차모형=model train=鉄道模型; 다이캐스트=diecast=ミニカー; 가챠=capsule toy,gachapon=カプセルトイ,ガチャ
뽑기=capsule toy,claw machine=カプセルトイ,ガチャ; 트레이딩카드=trading card=トレーディングカード,トレカ; 아이돌굿즈=K-pop merch,merch=アイドルグッズ,推し活グッズ; 응원봉=light stick,lightstick=ペンライト
인형집=dollhouse=ドールハウス; 손인형=hand puppet=ハンドパペット; 수집품=collectibles=コレクション; 우표=stamps,stamp collecting=切手; 기념주화=commemorative coin=記念硬貨
모형=scale model,model kit=模型; 미니어처=miniature=ミニチュア; 캐릭터=character=キャラクター; 덕질=fandom=推し活; 아이돌=idol,K-pop=アイドル,推し
# products-sports-fitness
운동기구=fitness equipment,exercise equipment=トレーニング器具,フィットネス器具; 운동용품=fitness equipment=トレーニング用品; 헬스용품=gym equipment=トレーニング用品; 아령=dumbbell=ダンベル
덤벨=dumbbell=ダンベル; 케틀벨=kettlebell=ケトルベル; 바벨=barbell=バーベル; 요가매트=yoga mat=ヨガマット; 짐볼=exercise ball,stability ball=バランスボール; 러닝머신=treadmill=ランニングマシン,ルームランナー
런닝머신=treadmill=ランニングマシン,ルームランナー; 워킹패드=walking pad=ウォーキングパッド; 실내자전거=exercise bike,stationary bike=エアロバイク,フィットネスバイク; 줄넘기=jump rope=縄跳び
폼롤러=foam roller=フォームローラー; 철봉=pull-up bar=懸垂バー,懸垂マシン; 푸쉬업바=push-up bar=プッシュアップバー; 악력기=hand grip,grip strengthener=ハンドグリップ
밴드운동=resistance band=トレーニングチューブ; 고무밴드=resistance band=トレーニングチューブ; 스트레칭밴드=resistance band=トレーニングチューブ; 훌라후프=hula hoop=フラフープ; 스텝퍼=stepper=ステッパー
로잉머신=rowing machine=ローイングマシン; 단백질쉐이커=shaker bottle=シェイカー; 쉐이커=shaker bottle=シェイカー; 권투글러브=boxing gloves=ボクシンググローブ; 샌드백=punching bag=サンドバッグ
초시계=stopwatch=ストップウォッチ; 스톱워치=stopwatch=ストップウォッチ; 스텝박스=aerobic step,step platform=ステップ台; 밸런스볼=balance ball,stability ball=バランスボール
밸런스보드=balance board=バランスボード; 천국의계단=stair climber=ステアクライマー; 일립티컬=elliptical=エリプティカル,クロストレーナー; 원판=weight plate=バーベルプレート
벤치프레스=bench press,weight bench=ベンチプレス; 스쿼트랙=squat rack=スクワットラック; 저항밴드=resistance band=トレーニングチューブ,抵抗バンド; 세라밴드=resistance band=セラバンド
푸시업바=push-up bar=プッシュアップバー; 복근기구=ab roller,ab machine=腹筋マシン; 복근운동기구=ab roller,ab machine=腹筋マシン; 헬스장갑=workout gloves=トレーニンググローブ
헬스스트랩=lifting straps=リストストラップ; 거꾸리=inversion table=逆さぶら下がり健康器; 스피닝=spin bike,spinning=スピンバイク; 트레드밀=treadmill=トレッドミル,ランニングマシン
진동운동기구=vibration plate=振動マシン; 필라테스기구=Pilates reformer=ピラティス器具; 완력기=grip strengthener=ハンドグリップ; 역기=barbell=バーベル; 메디신볼=medicine ball=メディシンボール
펀칭볼=punching ball=パンチングボール; 평행봉=dip bars=平行棒; 치닝디핑=pull-up and dip station=懸垂マシン; 후프=hoop=フープ; 홈트=home workout=宅トレ,自宅トレーニング
홈트레이닝=home workout=宅トレ,自宅トレーニング
# products-sports-cycling
자전거=bicycle,bike=自転車; 로드자전거=road bike=ロードバイク; 접이식자전거=folding bike=折りたたみ自転車; 어린이자전거=kids bike=子供用自転車; 헬멧=helmet=ヘルメット; 자전거헬멧=bike helmet=自転車ヘルメット
자전거라이트=bike light=自転車ライト; 자전거자물쇠=bike lock=自転車の鍵; 자전거안장=bike saddle,bike seat=サドル; 자전거용품=cycling accessories,bike accessories=自転車用品
라이딩=cycling=サイクリング
# products-sports-running
러닝화=running shoes=ランニングシューズ; 런닝화=running shoes=ランニングシューズ; 조깅화=running shoes=ランニングシューズ; 러닝벨트=running belt=ランニングポーチ; 러닝용품=running gear=ランニンググッズ
러닝조끼=running vest,hydration vest=ランニングベスト; 러닝양말=running socks=ランニングソックス; 육상=track and field,running=陸上; 러닝=running=ランニング; 달리기=running=ランニング
조깅=jogging,running=ジョギング; 마라톤=marathon=マラソン
# products-sports-water
수영복=swimsuit,swimwear=水着; 비키니=bikini=ビキニ; 래쉬가드=rash guard=ラッシュガード; 수영모=swim cap=スイムキャップ; 수경=swimming goggles,swim goggles=スイミングゴーグル,ゴーグル
물안경=swimming goggles,swim goggles=スイミングゴーグル,ゴーグル; 튜브=swim ring,pool float=浮き輪; 구명조끼=life jacket=ライフジャケット; 서핑보드=surfboard=サーフボード
패들보드=paddle board=SUP,パドルボード; 오리발=swim fins=フィン; 스노클링장비=snorkel set=シュノーケルセット; 카약=kayak=カヤック; 고무보트=inflatable boat=ゴムボート; 웻슈트=wetsuit=ウェットスーツ
아쿠아슈즈=water shoes=マリンシューズ; 방수팩=waterproof pouch=防水ケース; 보트=boat=ボート; 스노클=snorkel=シュノーケル; 스노클링=snorkeling=シュノーケリング; 웨이크보드=wakeboard=ウェイクボード
카누=canoe=カヌー; 바디보드=bodyboard=ボディボード; 잠수복=wetsuit=ウェットスーツ; 웨트슈트=wetsuit=ウェットスーツ; 다이빙장비=diving gear,scuba gear=ダイビング用品; 암튜브=arm floats,floaties=アームヘルパー
보행기튜브=baby float=ベビー浮き輪; 물놀이튜브=pool float=浮き輪; 풀장=pool,inflatable pool=プール; 간이풀장=inflatable pool,kiddie pool=ビニールプール; 요트=yacht,sailboat=ヨット
스노클링마스크=snorkel mask=シュノーケルマスク; 뗏목=raft=いかだ; 서핑=surfing=サーフィン; 구명뗏목=life raft=救命いかだ; 물갈퀴=swim fins=フィン; 비치볼=beach ball=ビーチボール; 모터보트=motorboat=モーターボート
수영=swimming=水泳; 다이빙=diving=ダイビング; 스쿠버다이빙=scuba diving,scuba=スキューバダイビング
# products-sports-winter
스키=ski,skis=スキー; 스노보드=snowboard=スノーボード; 고글=goggles,ski goggles=ゴーグル; 스키복=ski wear,ski jacket=スキーウェア; 보드복=snowboard jacket,ski wear=スノーボードウェア
썰매=sled=そり; 스케이트=ice skates=スケート靴; 스키폴=ski poles=スキーポール; 눈썰매=sled=そり; 피겨스케이트=figure skates=フィギュアスケート; 스케이트화=ice skates=スケート靴
# products-sports-fishing
낚싯대=fishing rod=釣り竿,ロッド; 낚시대=fishing rod=釣り竿,ロッド; 낚시용품=fishing gear,fishing tackle=釣り具; 낚시장비=fishing gear=釣り具; 릴=fishing reel,reel=リール
미끼=bait,fishing lure=釣り餌,ルアー; 루어=fishing lure=ルアー; 떡밥=bait=練り餌; 낚싯줄=fishing line=釣り糸; 낚시바늘=fishing hook=釣り針; 낚시의자=fishing chair=釣り用椅子
통발=fish trap=仕掛け籠; 뜰채=landing net=たも網; 살림망=keep net=フラシ; 어망=fishing net=漁網; 그물=fishing net=網; 낚시줄=fishing line=釣り糸; 전동릴=electric fishing reel=電動リール
낚시릴=fishing reel=リール,釣りリール; 낚시=fishing=釣り
# products-sports-team
축구공=soccer ball=サッカーボール; 축구화=soccer cleats=サッカースパイク; 풋살화=futsal shoes,indoor soccer shoes=フットサルシューズ; 농구공=basketball=バスケットボール
농구화=basketball shoes=バスケットシューズ,バッシュ; 농구대=basketball hoop=バスケットゴール; 배구공=volleyball=バレーボール; 야구공=baseball=野球ボール; 야구배트=baseball bat=野球バット
글러브=baseball glove,glove=グローブ; 야구글러브=baseball glove=野球グローブ; 골대=goal=ゴール; 공=ball=ボール; 킥판=kickboard=ビート板; 펜싱=fencing=フェンシング; 하키스틱=hockey stick=ホッケースティック
라크로스=lacrosse=ラクロス; 럭비공=rugby ball=ラグビーボール; 미식축구=football=アメフト; 핸드볼=handball=ハンドボール; 족구공=jokgu ball=足球; 야구화=baseball cleats=野球スパイク
농구골대=basketball hoop=バスケットゴール; 축구골대=soccer goal=サッカーゴール; 정강이보호대=shin guards=すね当て; 점수판=scoreboard=スコアボード; 볼링공=bowling ball=ボウリングボール
당구대=pool table=ビリヤード台; 당구큐=pool cue=ビリヤードキュー; 다트판=dartboard,darts=ダーツボード; 다트=darts,dartboard=ダーツ; 응원도구=cheering,fan gear=応援グッズ; 활=bow,archery=弓
양궁=archery=アーチェリー; 검도용품=kendo=剣道用品; 복싱글러브=boxing gloves=ボクシンググローブ; 태권도복=taekwondo uniform=テコンドー着; 도복=martial arts uniform=道着
승마용품=equestrian,horse riding=乗馬用品; 비비탄총=airsoft,BB gun=エアガン; 에어소프트건=airsoft gun=エアガン; 배구=volleyball=バレーボール; 크리켓=cricket=クリケット; 하키=hockey=ホッケー
하키채=hockey stick=ホッケースティック; 소프트볼=softball=ソフトボール; 수구=water polo=水球; 스코어보드=scoreboard=スコアボード; 피구공=dodgeball=ドッジボール; 축구=soccer=サッカー; 풋살=futsal=フットサル
야구=baseball=野球; 농구=basketball=バスケ; 볼링=bowling=ボウリング; 족구=foot volleyball=足球
# products-sports-racquet
라켓=racket,racquet=ラケット; 테니스라켓=tennis racket,tennis racquet=テニスラケット; 테니스공=tennis ball=テニスボール; 배드민턴채=badminton racket=バドミントンラケット
배드민턴라켓=badminton racket=バドミントンラケット; 셔틀콕=shuttlecock=シャトル; 탁구채=table tennis paddle,ping pong paddle=卓球ラケット; 탁구대=ping pong table,table tennis table=卓球台
피클볼패들=pickleball paddle=ピックルボールパドル; 테니스화=tennis shoes=テニスシューズ; 피클볼=pickleball=ピックルボール; 탁구공=ping pong ball=ピンポン球; 스쿼시=squash=スカッシュ
배드민턴화=badminton shoes=バドミントンシューズ; 라켓가방=racket bag=ラケットバッグ; 배드민턴네트=badminton net=バドミントンネット; 탁구=table tennis,ping pong=卓球; 테니스=tennis=テニス
배드민턴=badminton=バドミントン
# products-pets-dog-food
강아지사료=dog food=ドッグフード; 강아지간식=dog treats=犬用おやつ; 개사료=dog food=ドッグフード; 개껌=dog chew=犬用ガム; 강아지껌=dog chew=犬用ガム
사료=pet food,dog food,cat food=ペットフード,ドッグフード,キャットフード
# products-pets-cat-food
고양이사료=cat food=キャットフード; 고양이간식=cat treats=猫用おやつ; 츄르=lickable cat treats,cat treats=ちゅーる
# products-pets-walking
목줄=dog leash,dog collar=リード,首輪; 하네스=dog harness,harness=ハーネス; 리드줄=dog leash,leash=リード; 자동줄=retractable leash=伸縮リード
개모차=dog stroller,pet stroller=ペットカート,犬用カート; 배변봉투=poop bag=うんち袋; 강아지옷=dog clothes,dog sweater=犬服; 애견의류=dog clothes=犬服; 강아지신발=dog shoes,dog boots=犬用靴
인식표=dog tag,pet ID tag=迷子札; 입마개=dog muzzle=口輪; 강아지우비=dog raincoat=犬用レインコート; 이동장=pet carrier=ペットキャリー,キャリーケース; 강아지가방=dog carrier,pet carrier=ペットキャリー
강아지슬링=dog sling,dog carrier=ペットスリング; 애견카시트=dog car seat=犬用ドライブシート; 강아지카시트=dog car seat=犬用ドライブシート
# products-pets-beds
배변패드=pee pad,potty pad=ペットシーツ; 배변판=dog potty,pee pad holder=トイレトレー; 고양이모래=cat litter=猫砂; 고양이화장실=litter box=猫トイレ; 이동장=pet carrier=ペットキャリー,キャリーケース
켄넬=dog crate,kennel=クレート; 개집=dog house=犬小屋; 강아지집=dog house,dog bed=犬小屋,犬用ベッド; 강아지방석=dog bed=犬用ベッド; 강아지침대=dog bed=犬用ベッド; 고양이집=cat house,cat bed=猫ハウス
캣타워=cat tree,cat tower=キャットタワー; 캣휠=cat wheel,cat exercise wheel=キャットホイール; 스크래쳐=cat scratcher,scratching post=爪とぎ; 강아지계단=dog stairs,pet stairs=ドッグステップ
강아지울타리=dog playpen,dog gate=ペットサークル,ペットゲート; 펫도어=pet door,dog door=ペットドア; 애견계단=dog stairs,pet steps=ペットステップ; 반려동물계단=pet steps,dog stairs=ペットステップ
애견울타리=playpen,dog gate=ペットサークル; 강아지안전문=dog gate,pet gate=ペットゲート; 캣도어=cat door,pet door=ペットドア; 해먹방석=cat hammock=猫用ハンモック; 두부모래=tofu cat litter=おからの猫砂
벤토나이트모래=bentonite cat litter,clumping litter=ベントナイト猫砂; 벤토나이트=bentonite=ベントナイト; 배변모래=cat litter=猫砂
# products-pets-grooming
강아지샴푸=dog shampoo=犬用シャンプー; 애견샴푸=dog shampoo=犬用シャンプー; 강아지칫솔=dog toothbrush=犬用歯ブラシ; 강아지치약=dog toothpaste=犬用歯磨き粉; 강아지빗=dog brush=犬用ブラシ
펫드라이룸=pet dryer,pet dry room=ペットドライルーム; 애견미용기=dog clippers,pet grooming kit=犬用バリカン; 강아지발톱깎이=dog nail clipper=犬用爪切り
# products-pets-toys
강아지장난감=dog toy=犬用おもちゃ; 고양이장난감=cat toy=猫用おもちゃ; 고양이낚싯대=cat wand toy,cat teaser=猫じゃらし; 노즈워크=snuffle mat,puzzle toy=ノーズワーク; 노즈워크매트=snuffle mat=ノーズワークマット
캣닢=catnip=またたび,キャットニップ
# products-pets-tech
자동급식기=automatic feeder,automatic pet feeder=自動給餌器; 자동급수기=pet water fountain=自動給水器; 고양이정수기=cat water fountain=猫用給水器; 펫캠=pet camera=ペットカメラ
자동화장실=automatic litter box,self-cleaning litter box=自動猫トイレ; 반려동물위치추적기=pet GPS tracker=ペットGPS; 급수기=pet water fountain=自動給水器; 펫테크=pet tech=ペットテック
# products-pets-health
강아지영양제=dog supplement=犬用サプリ; 고양이영양제=cat supplement=猫用サプリ; 심장사상충약=heartworm prevention=フィラリア予防薬; 구충제=dewormer,flea and tick=駆虫薬
진드기약=flea and tick=ノミダニ駆除薬; 넥카라=recovery collar,dog cone,e-collar=エリザベスカラー; 관절영양제=joint supplement=関節サプリ; 강아지유산균=dog probiotic=犬用乳酸菌
# products-pets-small-pets
어항=aquarium,fish tank=水槽,アクアリウム; 수족관=aquarium=水族館,アクアリウム; 여과기=aquarium filter=ろ過フィルター; 수초=aquatic plants,aquarium plants=水草; 물고기밥=fish food=魚の餌
새장=bird cage=鳥かご; 새모이=bird food,bird seed=鳥の餌; 새먹이=bird food,bird seed=鳥の餌; 햄스터집=hamster cage=ハムスターケージ; 햄스터케이지=hamster cage=ハムスターケージ
토끼사료=rabbit food=ラビットフード; 건초=hay=牧草; 곤충사육키트=insect kit,ant farm=昆虫飼育キット; 개미집=ant farm=アリの巣観察; 도마뱀사육장=reptile terrarium=爬虫類ケージ
파충류용품=reptile supplies=爬虫類用品; 테라리움=terrarium=テラリウム; 쳇바퀴=hamster wheel=回し車; 어항여과기=aquarium filter=水槽フィルター; 곤충=insect=昆虫; 사슴벌레=stag beetle=クワガタ
장수풍뎅이=rhinoceros beetle=カブトムシ; 토끼=rabbit,rabbits,bunny=うさぎ,ウサギ; 병아리=chick,chicks=ひよこ; 수조=aquarium,fish tank=水槽; 열대어=tropical fish=熱帯魚
햄스터=hamster=ハムスター; 앵무새=parrot=インコ,オウム; 고슴도치=hedgehog=ハリネズミ; 금붕어=goldfish=金魚; 물고기=pet fish,fish=魚; 소동물=small pets=小動物; 파충류=reptile=爬虫類; 거북이=turtle=亀
도마뱀=lizard,gecko=トカゲ; 말먹이=horse feed=馬の飼料; 거북=turtle=カメ
# products-pets
강아지=dog,dogs,puppy=犬,愛犬,わんちゃん; 고양이=cat,cats,kitten=猫,愛猫; 반려견=dog,dogs,puppy=犬,愛犬,わんちゃん; 반려묘=cat,cats,kitten=猫,愛猫; 반려동물=pet,pets=ペット; 애완동물=pet,pets=ペット
애완견=dog,dogs,puppy=犬,愛犬,わんちゃん; 애견=dog,dogs,puppy=犬,愛犬,わんちゃん; 펫=pet,pets=ペット; 반려동물용품=pet supplies,pet products=ペット用品
애완용품=pet supplies,pet products=ペット用品; 애견용품=dog supplies,dog products=犬用品,ペット用品; 고양이용품=cat supplies,cat products=猫用品,猫グッズ
펫용품=pet supplies,pet products=ペット用品; 입양=pet adoption,adopt=里親
# products-baby
아기=baby,babies,infant=赤ちゃん,ベビー; 신생아=newborn,newborns=新生児; 유아=toddler,toddlers=幼児; 어린이=kids,children=子ども,子供,キッズ; 아동=kids,children=子ども,子供,キッズ
키즈=kids,children=キッズ,子ども; 육아=parenting,baby,childcare=育児,子育て; 육아용품=baby products,baby gear,baby essentials=ベビー用品,育児グッズ
유아용품=baby products,baby gear=ベビー用品; 아기용품=baby products,baby gear=ベビー用品; 출산용품=newborn essentials,baby essentials=出産準備,ベビー用品
출산선물=baby shower gift,newborn gift=出産祝い; 어린이용품=kids' products,children's products=キッズ用品,子ども用品; 아이=kids,children=子ども
# products-sports
스포츠용품=sports equipment,sporting goods=スポーツ用品; 화살=arrows=矢; 석궁=crossbow=クロスボウ; 국궁=Korean archery=国弓; 당구공=billiard balls=ビリヤードボール
당구채=billiard cue=ビリヤードキュー; 부표=buoy=ブイ; 낙하산=parachute=パラシュート; 패러글라이딩=paragliding=パラグライダー; 행글라이더=hang glider=ハンググライダー
`;
export default words;
