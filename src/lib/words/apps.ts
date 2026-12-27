// What an app is for, and the market its rivals stand in.
// "# market", then 한국어=English,…=日本語,…
const words = `
# software-health-fitness
운동=workout,exercise,fitness=運動,ワークアウト; 러닝=running=ランニング; 달리기=running=ランニング; 조깅=jogging,running=ジョギング; 마라톤=marathon=マラソン
걷기=walking,step counter=ウォーキング,歩数; 만보기=pedometer,step counter=歩数計,万歩計; 산책=walking,walk=散歩; 등산=hiking,trail=登山; 라이딩=cycling=サイクリング
자전거=cycling,bike=サイクリング,自転車; 홈트=home workout=宅トレ,自宅トレーニング; 홈트레이닝=home workout=宅トレ,自宅トレーニング; 헬스=gym,workout=筋トレ,ジム; 근력운동=strength training=筋トレ
스트레칭=stretching=ストレッチ; 요가=yoga=ヨガ; 필라테스=pilates=ピラティス; 수영=swimming=水泳; 체형교정=posture=姿勢; 거북목=posture,neck=ストレートネック,姿勢; 자세=posture=姿勢
건강관리=health tracking,wellness=健康管理; 건강=health=健康; 재활=rehabilitation=リハビリ; 헬스장=gym=ジム; 운동기록=workout tracker=運動記録; 다이빙=diving=ダイビング
클라이밍=climbing=クライミング; 골반=pelvis,posture=骨盤; 허리=back pain=腰痛; 허리통증=back pain=腰痛; 통증=pain=痛み; 물리치료=physical therapy=理学療法,リハビリ
시니어운동=senior fitness=シニア運動; 몸만들기=body transformation,strength training=ボディメイク; 근육키우기=muscle building=筋トレ; 산책시키기=dog walking=犬の散歩
자세교정=posture correction=姿勢矯正; 체형=body shape=体型
# software-health-nutrition
식단=meal planning,diet=食事管理,献立; 다이어트=weight loss,diet=ダイエット; 칼로리=calorie,calories=カロリー; 체중=weight=体重; 영양=nutrition=栄養; 영양제=supplement=サプリ
단식=fasting=断食; 간헐적단식=intermittent fasting=断食,ファスティング; 혈당=blood sugar,glucose=血糖; 당뇨=diabetes=糖尿病; 식사=meal=食事; 음식기록=food log,food diary=食事記録
물마시기=water intake,hydration=水分補給; 비만=obesity,weight loss=肥満; 냉장고=fridge,pantry=冷蔵庫; 유통기한=expiration date,food waste=賞味期限; 음식물쓰레기=food waste=食品ロス
레시피추천=recipe=レシピ; 알레르기=allergy=アレルギー; 채식=vegetarian,vegan=ベジタリアン,ヴィーガン; 비건=vegan=ヴィーガン; 단백질=protein=プロテイン,タンパク質; 저염식=low sodium=減塩; 물=water intake=水分
커피섭취=caffeine=カフェイン; 카페인=caffeine=カフェイン; 술기록=alcohol tracker=飲酒記録; 금주=quit drinking,sober=禁酒,断酒; 금연=quit smoking=禁煙; 담배=quit smoking=禁煙
살빼기=weight loss=ダイエット,減量; 밥먹기=meal tracking=食事記録; 식단짜기=meal planning=献立作成
# software-health-telemedicine
병원=doctor,hospital,clinic=病院; 병원예약=doctor appointment=病院予約; 진료=doctor visit,telehealth=診療; 비대면진료=telehealth,telemedicine=オンライン診療
약=medication,medicine=お薬; 복약=medication reminder,pill reminder=服薬; 약국=pharmacy,pharmacies=薬局; 의사=doctor=医師; 처방전=prescription=処方箋
응급실=emergency room,urgent care=救急; 건강검진=health checkup=健康診断; 임신=pregnancy=妊娠; 생리=period tracker,menstrual=生理; 생리주기=period tracker,menstrual cycle=生理周期
치매=dementia=認知症; 환자=patient=患者; 증상=symptom=症状; 피부=skin=肌; 탈모=hair loss=薄毛; 간병=caregiving=介護; 산모=pregnancy=妊娠; 신생아=newborn,baby tracker=新生児
임산부=pregnancy=妊婦; 아기=baby tracker,baby=赤ちゃん; 예방접종=vaccination=予防接種; 백신접종=vaccination=予防接種; 치과=dentist=歯医者; 피부과=dermatology,dermatologist=皮膚科
한의원=acupuncture,oriental medicine=漢方,鍼灸; 응급=emergency=救急; 헌혈=blood donation=献血; 알약=pill identifier=薬; 상비약=medicine=常備薬
청각장애인=deaf,hard of hearing=聴覚障害; 난임=fertility=不妊,妊活; 배란=ovulation,fertility=排卵; 피임=contraception,birth control=避妊
약먹기=medication reminder,pill reminder=服薬,お薬; 약챙기기=medication reminder,pill reminder=服薬,お薬; 병원찾기=find a doctor=病院検索; 약국찾기=pharmacy finder=薬局検索
의사찾기=find a doctor=病院検索; 병원접수=clinic check-in=病院受付; 접수=clinic check-in,appointment booking=受付; 소아과=pediatrician=小児科; 조기진단=early detection=早期発見
질병=disease=病気; 암진단=cancer detection=がん検出; 검진=health checkup=検診; 약알림=medication reminder=服薬リマインダー; 혈압=blood pressure=血圧; 희귀질환=rare disease=難病
피부질환=skin disease=皮膚疾患; 원격의료=telemedicine=遠隔医療
# software-health-meditation
명상=meditation=瞑想; 수면=sleep=睡眠; 잠=sleep=睡眠; 숙면=sleep=睡眠; 불면증=insomnia=不眠; 감정=mood,emotion=感情,気分; 마음=mindfulness,mental health=心,マインドフルネス
우울=depression=うつ; 우울증=depression=うつ病; 스트레스=stress=ストレス; 불안=anxiety=不安; 심리=mental health,psychology=心理,メンタルヘルス; 심리상담=therapy,counseling=カウンセリング
고민=worries,peer support=悩み; 고민상담=peer support,counseling=悩み相談; 멘탈=mental health=メンタル; 호흡=breathing=呼吸; 백색소음=white noise=ホワイトノイズ,環境音; 힐링=relaxation=癒し
위로=comfort,emotional support=癒し; 코골이=snoring=いびき; 불면=insomnia,sleep=不眠; 낮잠=nap=昼寝; 꿈=dream journal=夢; 꿈일기=dream journal=夢日記; 외로움=loneliness=孤独
자존감=self-esteem=自己肯定感; 번아웃=burnout=燃え尽き; 육아스트레스=parenting stress=育児ストレス; 태교=prenatal=胎教; 자장가=lullaby=子守唄; 감사일기=gratitude journal=感謝日記
# software-productivity-notes
메모=note-taking,notes=メモ; 노트=note-taking,notes=ノート; 필기=note-taking,handwriting=手書き,ノート; 일기=journal,diary=日記; 일기장=journal,diary=日記
다이어리=journal,diary=日記; 기록=journal,tracking,log=記録; 회고=reflection,journal=振り返り; 버킷리스트=bucket list=やりたいことリスト; 독서기록=reading tracker,book tracker=読書記録
독후감=book tracker,reading journal=読書記録; 서재=book tracker,library=本棚; 아이디어=idea=アイデア; 육아일기=baby journal=育児日記; 여행기록=travel journal=旅行記録; 추억=memories=思い出
자서전=autobiography,memoir=自分史; 감정일기=mood journal=感情日記; 성장기록=growth tracker=成長記録; 이유식기록=baby food log=離乳食記録
# software-productivity-todo
할일=to-do,task=ToDo,タスク; 일정=calendar,schedule=スケジュール,予定; 일정관리=calendar,schedule=スケジュール管理; 스케줄=calendar,schedule=スケジュール; 캘린더=calendar=カレンダー
달력=calendar=カレンダー; 시간표=timetable,schedule=時間割; 시간관리=time management=時間管理; 알람=alarm,reminder=アラーム; 알림=reminder,notification=リマインダー,通知
리마인더=reminder=リマインダー; 타이머=timer=タイマー; 뽀모도로=pomodoro=ポモドーロ; 습관=habit=習慣; 루틴=routine,habit=ルーティン; 목표=goal=目標; 목표달성=goal=目標達成; 계획=planner=計画
계획표=planner=計画表; 플래너=planner=プランナー; 집중=focus=集中; 집중력=focus=集中力; 미루기=procrastination=先延ばし; 디데이=countdown=カウントダウン; 기념일=anniversary=記念日; 생일=birthday=誕生日
집안일=chores=家事; 가사분담=chores,household tasks=家事分担; 교대근무=shift work,shift schedule=シフト; 기상=wake up,morning routine=起床
도파민=screen time,digital detox=スマホ依存; 스마트폰중독=screen time,digital detox=スマホ依存; 디지털디톡스=digital detox,screen time=デジタルデトックス; 가족일정=family calendar=家族カレンダー
커플일정=couple calendar=カップルカレンダー; 육아=parenting,baby tracker=育児; 살림=chores,household=家事; 청소일정=cleaning schedule=掃除; 출근=commute,work schedule=出勤
학교일정=school schedule=学校; 급식=school lunch=給食; 여행준비=packing list=旅行準備; 준비물=packing list,checklist=持ち物; 체크리스트=checklist=チェックリスト
약속=appointments,scheduling=約束,予定; 약속잡기=scheduling,meeting scheduler=日程調整; 일정조율=meeting scheduler,scheduling=日程調整; 자기계발=self-improvement=自己啓発
챌린지=challenge=チャレンジ; 계획세우기=planner,planning=計画,プランナー; 계획짜기=planner,planning=計画,プランナー; 습관만들기=habit tracker=習慣化; 습관기르기=habit tracker=習慣化
습관고치기=break bad habits=習慣改善; 목표세우기=goal setting=目標設定; 시간나누기=time blocking=タイムブロッキング
# software-productivity-projects
프로젝트=project management=プロジェクト管理; 협업=collaboration=コラボレーション; 업무=work management,task=業務; 업무관리=work management,project management=業務管理
팀플=group project,team project=グループワーク; 팀프로젝트=group project,team project=グループワーク; 조별과제=group project=グループワーク; 간트차트=Gantt chart=ガントチャート
이슈=issue tracking=課題管理; 이슈관리=issue tracking=課題管理; 프로젝트관리=project management=プロジェクト管理
# software-productivity-office
문서=document=ドキュメント,文書; 엑셀=Excel,spreadsheet=エクセル,表計算; 피디에프=PDF=PDF; PDF=PDF=PDF; 발표=presentation=プレゼン; 발표자료=presentation,slides=プレゼン資料
프레젠테이션=presentation=プレゼン; 스프레드시트=spreadsheet=スプレッドシート; 서식=template,form=テンプレート; 설문조사=survey=アンケート; 오피스=office suite=オフィスソフト; 설문=survey=アンケート
양식=form,template=フォーム,テンプレート; 보고서=report=レポート; 파워포인트=PowerPoint=パワーポイント; PPT=PowerPoint,presentation=パワポ,PowerPoint; 피피티=PowerPoint,presentation=パワポ
# software-productivity-storage
파일=file sharing,file=ファイル; 파일공유=file sharing=ファイル共有; 파일전송=file transfer=ファイル転送; 백업=backup=バックアップ; 클라우드=cloud storage=クラウドストレージ
사진정리=photo organizer,photo storage=写真整理; 사진공유=photo sharing=写真共有
# software-productivity-groupware
사내=workplace,employee=社内; 그룹웨어=groupware=グループウェア; 전자결재=approval workflow=電子決裁,ワークフロー; 재택근무=remote work=テレワーク,リモートワーク
사내메신저=business messenger,team chat=ビジネスチャット; 화이트보드=online whiteboard=ホワイトボード
# software-productivity-esign
전자계약=e-signature,electronic signature=電子契約; 전자서명=e-signature,electronic signature=電子署名; 계약서=contract,e-signature=契約書; 근로계약서=employment contract=雇用契約書
차용증=promissory note,loan agreement=借用書; 서명=signature=署名; 전자투표=online voting,electronic voting=電子投票,オンライン投票; 온라인투표=online voting=オンライン投票
전자문서=electronic documents=電子文書
# software-finance-budgeting
가계부=budgeting,expense tracker=家計簿; 용돈=allowance,pocket money=お小遣い; 용돈기입장=allowance tracker=お小遣い帳; 지출=expense,spending=支出; 소비=spending=消費,支出
지출관리=expense tracker,budgeting=支出管理; 영수증=receipt=レシート; 저축=saving,savings=貯金; 저금=saving,savings=貯金; 절약=saving money=節約; 돈=money=お金
돈관리=money management,budgeting=お金の管理; 자산관리=money management,net worth=資産管理; 재테크=personal finance=資産運用; 정산=split expenses,bill splitting=割り勘,精算
더치페이=bill splitting,split expenses=割り勘; 고정비=recurring expenses,subscriptions=固定費; 구독관리=subscription tracker,subscription manager=サブスク管理
짠테크=saving money,cashback=ポイ活,節約; 앱테크=earn money,rewards=ポイ活; 포인트적립=rewards,cashback=ポイ活; 가족통장=family budget=家計; 데이트통장=couple budget=カップル家計
물가=prices,cost of living=物価; 전기요금=electricity bill=電気代; 공과금=utility bills=公共料金; 구독=subscription management=サブスク管理; 회비=dues,group expenses=会費
총무=group expenses,split bills=割り勘,幹事; 빚=debt payoff=借金; 용돈관리=allowance=お小遣い; 돈모으기=save money,savings=貯金; 돈아끼기=save money=節約; 돈쓰기=spending=支出管理
용돈모으기=allowance,savings=お小遣い; 돈나누기=split expenses=割り勘
# software-finance-accounting
회계=accounting=会計; 장부=bookkeeping=帳簿; 매출=sales,revenue=売上; 매출관리=sales tracking=売上管理; 세금계산서=invoice=請求書,インボイス; 견적서=quote,estimate=見積書; 청구서=invoice=請求書
경비=expense=経費; 경비처리=expense management=経費精算
# software-finance-tax
세금=tax=税金; 종합소득세=tax filing,tax return=確定申告; 연말정산=tax filing,tax return=年末調整; 세금환급=tax refund=税金還付; 환급=refund=還付; 부가세=VAT,sales tax=消費税; 세무=tax=税務
# software-finance-erp
재고관리=inventory management=在庫管理; 재고=inventory=在庫; ERP=ERP=ERP; 이알피=ERP=ERP; 생산관리=production management=生産管理; 발주=ordering,procurement=発注
물류=logistics=物流; 물류관리=logistics management=物流管理; 공장=factory=工場; 창고=warehouse=倉庫; 창고관리=warehouse management=倉庫管理; RFID=RFID=RFID
스마트공장=smart factory=スマートファクトリー; 제조=manufacturing=製造; 공급망=supply chain=サプライチェーン; 자재관리=materials management=資材管理; 자재=materials=資材
납품=delivery to clients=納品; 식자재=food supplies=食材; 원가=cost=原価; 원가관리=cost management=原価管理; 입출고=stock in and out=入出庫; 품질관리=quality control=品質管理
# software-lifestyle-navigation
지도=map,maps=地図; 길찾기=directions,navigation=経路検索,乗換案内; 내비게이션=navigation,GPS=ナビ; 네비게이션=navigation,GPS=ナビ; 내비=navigation=ナビ
대중교통=public transit,public transportation=公共交通,乗換案内; 버스=bus=バス; 지하철=subway=地下鉄; 막차=last train=終電; 주차=parking=駐車,駐車場; 주차장=parking=駐車場
화장실=restroom,toilet=トイレ; 위치=location=位置情報; 위치공유=location sharing=位置共有; 위치추적=location tracking,GPS tracking=位置追跡,見守り; 주유소=gas station=ガソリンスタンド
기름값=gas prices=ガソリン価格; 충전소=charging station=充電スタンド; 산책로=walking trail=散歩コース; 산책길=walking trail=散歩コース; 등산로=hiking trail=登山ルート
휠체어=wheelchair,accessible=車椅子,バリアフリー; 배리어프리=accessible,accessibility=バリアフリー; 흡연구역=smoking area=喫煙所; 쓰레기통=trash can=ゴミ箱
안심귀가=walk home safely,personal safety=防犯,帰宅; 귀가=walk home safely,personal safety=帰宅; 카페찾기=find cafes=カフェ検索; 맛집지도=restaurant map=グルメマップ
자전거길=bike route=サイクリングロード; 도보여행=walking tour=街歩き; 카페=cafe,coffee shop=カフェ; 기차=train=電車,列車; 버스시간=bus times,transit=バス時刻; 날씨=weather=天気
미세먼지=air quality=PM2.5,大気; 재난=disaster,emergency alerts=災害; 안전=safety=安全,防犯; 분실물=lost and found,lost items=落とし物,紛失; 실종=missing person=行方不明
장애인=accessibility,disabled=障害者,バリアフリー; 시각장애인=visually impaired,blind=視覚障害; 자전거도로=bike routes=自転車ルート; 놀이터=playground=公園,遊び場; 공원=park=公園
무료주차=free parking=無料駐車場; 주차공유=parking spot sharing,parking space rental=駐車場シェア; 주차장공유=parking spot sharing,parking space rental=駐車場シェア
화장실찾기=bathroom finder,restroom finder=トイレ検索,トイレマップ; 주차장찾기=parking finder=駐車場検索; 주차자리찾기=parking finder=駐車場検索; 맛집찾기=restaurant finder=グルメ検索,お店探し
식당찾기=restaurant finder=グルメ検索,お店探し; 길알리기=directions=道案内; 위치인식=location tracking=位置情報; 실내위치=indoor positioning=屋内測位; 낚시포인트=fishing spots=釣り場
차박지=car camping spots=車中泊スポット; 안전귀가=safe walk home=見守り; 휠체어경로=wheelchair routes=車椅子ルート; 관광안내=tour guide=観光案内; 유적=historic sites=遺跡
문화재=cultural heritage=文化財; 상권=commercial district=商圏; 상권분석=location analysis=商圏分析; 미아=missing child=迷子; 치안=neighborhood safety=治安; GPS=GPS=GPS
사진명소=photo spots=フォトスポット; 포토스팟=photo spots=フォトスポット; 장소추천=place recommendations=スポット検索; 장소=places=スポット; 핫플=hot spots=人気スポット; 핫플레이스=hot spots=人気スポット
이동지원=transport assistance=移動支援; 시각장애=visually impaired=視覚障害; 교통약자=people with reduced mobility=交通弱者
# software-lifestyle-translation
번역=translation,translate=翻訳; 번역기=translator,translation=翻訳; 통역=interpreter,translation=通訳; 메뉴판번역=menu translation=メニュー翻訳; 수어=sign language=手話
수화=sign language=手話; 사투리=dialect=方言; 점자=braille=点字; 외국인관광객=tourists,translation=観光客,翻訳; 다국어=multilingual=多言語; 자막번역=subtitle translation=字幕翻訳
문서번역=document translation=文書翻訳
# software-lifestyle-search
검색=search=検索; 검색엔진=search engine=検索エンジン; 이미지검색=image search=画像検索; 식물식별=plant identification=植物判定; 식물=plant identification,plant care=植物
화분=plant care=植物,植木; 새=bird identification=鳥; 곤충=insect identification=昆虫; 버섯=mushroom identification=きのこ; 정책=policy,government programs=政策
지원금=grants,subsidies=補助金,助成金; 정부지원금=government grants=補助金; 공공서비스=public services=公共サービス; 복지혜택=welfare benefits=福祉給付; 보조금=subsidies=補助金
# software-lifestyle-realestate
부동산=real estate=不動産; 방=apartment,room=部屋,賃貸; 원룸=studio apartment,apartment=ワンルーム; 자취방=apartment,rental=賃貸,一人暮らし
방구하기=apartment search,apartment hunting=部屋探し; 전세=rental,lease=賃貸; 월세=rent,rental=家賃,賃貸; 집=home,house=住まい,住宅; 집구하기=house hunting,home search=家探し
아파트=apartment=マンション; 룸메이트=roommate=ルームメイト; 매물=listing=物件; 빈집=vacant house=空き家; 청약=housing subscription=住宅抽選; 상가=commercial property=店舗物件; 임대=rental=賃貸
집사기=home buying,buy a house=家を買う,住宅購入; 집팔기=sell a house,home selling=家を売る,不動産売却; 집찾기=house hunting,home search=家探し
방찾기=apartment hunting,apartment search=部屋探し; 집알아보기=house hunting=家探し; 방알아보기=apartment hunting=部屋探し; 집내놓기=sell a house=不動産売却; 방내놓기=find a tenant=入居者募集
룸메이트구하기=roommate finder=ルームメイト募集; 룸메이트찾기=roommate finder=ルームメイト募集; 실거래가=real estate prices=成約価格; 토지=land=土地
# software-ecommerce-shopping
쇼핑=shopping=ショッピング,通販; 최저가=lowest price,price comparison=最安値; 가격비교=price comparison=価格比較; 할인=discount,deal=割引,セール; 할인정보=deals,discounts=セール情報
쿠폰=coupon=クーポン; 특가=deals=セール; 공동구매=group buying=共同購入; 패션=fashion=ファッション; 옷=clothes,clothing=洋服; 코디=outfit,style=コーデ; 옷장=closet,wardrobe=クローゼット
옷추천=outfit,style=コーデ; 신발=shoes=靴; 명품=luxury=ブランド品; 화장품=beauty,cosmetics=コスメ; 선물=gift=ギフト,プレゼント; 선물하기=gift,send gifts=ギフト
인테리어=home decor,interior design=インテリア; 가구=furniture=家具; 농산물=produce,farm=農産物; 직거래=direct from farm,peer to peer=産直,直売
산지직송=direct from farm,farm to table=産直; 마감할인=surplus food,food waste=フードロス,見切り品; 떨이=surplus food=フードロス; 전통시장=local market=市場
편의점=convenience store=コンビニ; 마트=grocery,supermarket=スーパー; 식품=food,grocery=食品; 핸드메이드=handmade=ハンドメイド; 수공예품=handmade,crafts=ハンドメイド
굿즈=merch,merchandise=グッズ; 한정판=limited edition=限定品; 리뷰=review=口コミ,レビュー; 상품권=gift card=ギフト券,商品券; 와인=wine=ワイン; 술=alcohol,liquor=お酒
향수=perfume,fragrance=香水; 커피=coffee=コーヒー; 전자제품=electronics=家電; 가전=home appliances=家電; 안경=glasses,eyewear=メガネ; 주얼리=jewelry=ジュエリー; 과일=fruit=果物,フルーツ
반려동물용품=pet supplies=ペット用品; 의류=clothes,fashion=ファッション,服; 빵=bakery,bread=パン; 빵집=bakery,bakeries=パン屋; 집꾸미기=home decor,interior design=部屋作り,インテリア
방꾸미기=room decor,interior design=部屋作り,インテリア; 옷사기=clothes shopping=服を買う; 선물고르기=gift ideas,gift finder=プレゼント選び; 선물보내기=send gifts,gift delivery=ギフトを贈る
물건사기=shopping=買い物; 농산물직거래=farm direct=産直; 특산품=local specialties=特産品; 특산물=local specialties=特産品; 수공예=handmade=ハンドメイド
# software-ecommerce-secondhand
중고=secondhand,used=中古; 중고거래=secondhand marketplace=フリマ; 나눔=give away,free stuff=譲渡; 무료나눔=give away,free stuff=無料譲渡; 교환=swap,exchange=交換
물물교환=swap,barter=物々交換; 대여=rental,rent=レンタル,貸し借り; 빌려쓰기=rent,borrow=貸し借り; 공유=sharing=シェア; 물건공유=sharing,borrow=シェア,貸し借り; 리셀=resale=リセール
책교환=book swap=本の交換; 중고책=used books=古本; 육아용품=baby gear=ベビー用品; 벼룩시장=flea market=フリマ; 포토카드=photocard,trading cards=トレカ; 티켓양도=ticket resale=チケット譲渡
기프티콘=gift card,gift voucher=ギフト券; 렌탈=rental,rent=レンタル; 임대=rental,rent=レンタル; 빌리기=borrow,rent=借りる,レンタル; 경매=auction=オークション; 공구=tools=工具
우산=umbrella sharing,umbrella=傘; 아이옷=kids clothes=子供服; 장난감=toys=おもちゃ; 명품대여=luxury rental,bag rental=ブランドレンタル; 옷대여=clothing rental=服レンタル,ファッションレンタル
책대여=book rental,library=本レンタル; 물건팔기=sell used items,sell stuff=不用品販売,フリマ; 옷팔기=sell clothes=古着販売,フリマ; 물건나누기=give away,free stuff=譲渡
중고명품=secondhand luxury,pre-owned luxury=ブランド古着; 중고폰=used phone=中古スマホ; 중고차=used car=中古車
# software-ecommerce-pos
포스=POS,point of sale=POSレジ; 매장관리=store management,POS=店舗管理; 주문=ordering=注文,オーダー; 테이블오더=table ordering=テーブルオーダー; 무인매장=unmanned store,self-checkout=無人店舗
키오스크=kiosk=キオスク,券売機; 가게운영=small business,store management=店舗経営; 자영업자=small business=自営業者,個人事業主; 사장님=small business=店長,経営者
카드결제=card payment,card reader=カード決済; 카드단말기=card reader=カードリーダー
# software-ecommerce-platforms
쇼핑몰=online store,ecommerce=ネットショップ,ECサイト; 쇼핑몰제작=online store,ecommerce platform=ネットショップ作成; 스마트스토어=online store=ネットショップ; 온라인판매=sell online=ネット販売
라이브커머스=live commerce,live shopping=ライブコマース; 오픈마켓=online marketplace=オンラインモール; 입점=selling on marketplaces=出店; 전자상거래=e-commerce=電子商取引
이커머스=e-commerce=EC; 드랍쉬핑=dropshipping=ドロップシッピング; 드롭쉬핑=dropshipping=ドロップシッピング; 드랍시핑=dropshipping=ドロップシッピング
# software-ecommerce-sitebuilders
홈페이지=website builder,website=ホームページ作成; 홈페이지제작=website builder=ホームページ作成; 웹사이트제작=website builder=ホームページ作成; 랜딩페이지=landing page=ランディングページ
포트폴리오=portfolio=ポートフォリオ; 빌더=website builder=ホームページ作成; 웹사이트빌더=website builder=ホームページ作成ツール
# software-social-networks
커뮤니티=community,social network=コミュニティ; 모임=meetup,group=集まり,サークル; 소모임=meetup,group=サークル; 동호회=club,meetup=サークル; 동네=neighborhood,local=近所,地域
이웃=neighbor=ご近所; 친구=friend,friends=友達; 친구만들기=make friends=友達作り; 취미=hobby,hobbies=趣味; 취미모임=hobby group,meetup=趣味サークル
SNS=social media,social network=SNS; 소셜=social=ソーシャル; 팬=fan,fandom=ファン; 덕질=fandom=推し活; 아이돌=K-pop,idol=アイドル,推し; 육아=parenting=育児,子育て; 엄마=mom=ママ
자취생=living alone=一人暮らし; 외국인=foreigner,expat=外国人; 유학생=international student=留学生; 여행동행=travel buddy,travel companion=旅行仲間; 동행=companion,buddy=同行者
운동친구=workout buddy=運動仲間; 스터디=study group=勉強会; 독서모임=book club=読書会; 반려인=pet owner=飼い主; 은퇴=retirement=定年,シニア; 은퇴자=retiree=定年退職者,シニア; 익명=anonymous=匿名
투표=poll,vote=投票; 자랑=show off,social network=自慢; 봉사=volunteer=ボランティア; 봉사활동=volunteer=ボランティア; 기부=donation,charity=寄付; 강아지=dog owners,dogs=犬
고양이=cat owners,cats=猫; 반려동물=pet owners,pets=ペット; 반려견=dog owners,dogs=犬; 반려묘=cat owners,cats=猫; 대학생=college students=大学生; 군대=military=軍隊
군인=military=軍人; 이민자=immigrants=移民; 종교=faith,religious=宗教; 동창=classmates=同窓会; 노인=seniors=高齢者; 시니어=seniors=シニア; 어르신=seniors=高齢者
부모님=parents,elderly parents=親; 할머니=grandparents,seniors=祖母,高齢者; 청소년=teens=10代; 환경=eco-friendly,sustainability=環境,エコ; 탄소=carbon footprint=カーボン,CO2
제로웨이스트=zero waste=ゼロウェイスト; 낚시=fishing=釣り; 골프=golf=ゴルフ; 테니스=tennis=テニス; 축구=soccer=サッカー; 풋살=futsal=フットサル; 야구=baseball=野球; 농구=basketball=バスケ
배드민턴=badminton=バドミントン; 볼링=bowling=ボウリング; 댄스=dance=ダンス; 악기=instrument,music lessons=楽器; 밴드=band=バンド; 여행친구=travel buddy,travel companion=旅仲間
친구사귀기=make friends,meet new people=友達作り; 친구찾기=find friends=友達探し; 친구구하기=find friends=友達探し; 사람만나기=meet people=出会い; 이야기나누기=chat,talk=おしゃべり,雑談
고민나누기=peer support=悩み相談; 펜팔=pen pal=ペンパル,文通; 재능기부=skill sharing=スキルシェア; 품앗이=neighbors helping=助け合い; 팬덤=fandom=ファンダム; 다문화=multicultural=多文化
한부모=single parents=ひとり親; 이주민=migrants=移民; 자조모임=support group=自助グループ
# software-social-messaging
채팅=chat,messaging=チャット; 메신저=messenger,messaging app=メッセンジャー; 메시지=messaging,message=メッセージ; 편지=letter=手紙; 전화=call=電話; 통화=calling,voice call=通話
랜덤채팅=random chat=ランダムチャット; 가족대화=family chat=家族; 가족=family=家族; 안부=check-in,check on=見守り,安否; 안부전화=check-in call=見守り電話; 예약메시지=scheduled message=予約送信
# software-social-video
화상회의=video conferencing,video meeting=ビデオ会議,Web会議; 화상통화=video call=ビデオ通話; 웨비나=webinar=ウェビナー; 세미나=webinar,online seminar=ウェビナー,オンラインセミナー
화상수업=online class=オンライン授業; 화상강의=online lecture=オンライン講義; 화상상담=video consultation=ビデオ相談; 화상면접=video interview=ビデオ面接
# software-social-dating
소개팅=dating,blind date=マッチング,出会い; 데이팅=dating=マッチング,出会い; 연애=dating,relationship=恋愛; 데이트=date,dating=デート; 데이트코스=date ideas=デートコース; 커플=couple=カップル
연인=couple=恋人,カップル; 이상형=match,ideal type=理想のタイプ; 만남=dating,meet=出会い; 결혼=marriage=結婚,婚活; 돌싱=divorced dating=再婚,バツイチ; 궁합=compatibility=相性
애인만들기=dating=恋人探し; 애인찾기=dating=恋人探し; 짝찾기=matchmaking,dating=婚活,恋人探し; 사람소개하기=matchmaking=紹介
# software-hr-jobs
일자리=job,job search=仕事,求人; 알바=part-time job=アルバイト,バイト; 아르바이트=part-time job=アルバイト,バイト; 단기알바=gig,temp job=単発バイト,スポットワーク; 구인=job,hiring=求人
구직=job search=仕事探し; 구인구직=job board,job search=求人; 채용=job,hiring=求人,採用; 채용공고=job listing=求人情報; 취업=job search=就職; 취업준비=job search,job seeker=就活
취준생=job seeker=就活生; 이력서=resume=履歴書; 자소서=cover letter=エントリーシート,志望動機; 자기소개서=cover letter=エントリーシート,志望動機; 이직=job change,career change=転職; 면접=interview=面接
면접준비=interview prep=面接対策; 인턴=internship=インターン; 노인일자리=jobs for seniors=シニア求人; 시니어일자리=jobs for seniors=シニア求人; 부업=side hustle=副業; 커리어=career=キャリア
멘토=mentor=メンター; 멘토링=mentoring=メンタリング; 공모전=contest,competition=コンテスト; 대외활동=extracurricular=課外活動; 연봉=salary=年収; 프리랜서=freelance=フリーランス
일감=gigs,freelance jobs=仕事,案件; 퇴사=quitting,career change=退職,転職; 은퇴후일자리=jobs for seniors=シニア求人; 경력단절=returnship,career break=ブランク
외국인일자리=jobs for foreigners=外国人求人; 농촌일손=farm work=農業バイト; 농사=farming=農業; 건설일용직=day labor=日雇い; 일용직=day labor=日雇い,日払い; 알바구하기=part-time jobs=バイト探し
알바찾기=part-time jobs=バイト探し; 일자리구하기=job search=仕事探し; 일자리찾기=job search=仕事探し; 일구하기=job search=仕事探し; 일찾기=job search=仕事探し; 사람구하기=hiring=求人
직원구하기=hiring staff=求人,スタッフ募集; 알바생구하기=hiring part-time staff=アルバイト募集; 돈벌기=make money,side hustle=副業,お小遣い稼ぎ; 긱워크=gig work=ギグワーク; 인재=talent=人材
# software-hr-ats
채용관리=applicant tracking,ATS=採用管理; 인재채용=recruiting=採用; 역량검사=aptitude test,assessment=適性検査
# software-hr-hris
인사관리=HR,HRIS=人事管理; 근태=time tracking,attendance=勤怠; 근태관리=time tracking,attendance=勤怠管理; 출퇴근=time tracking,commute=勤怠,通勤
출퇴근기록=time clock,time tracking=勤怠管理; 직원관리=employee management=従業員管理; 근무표=shift schedule=シフト表; 연차=PTO,leave management=有給管理
사내교육=employee training=社員研修; 복지=employee benefits=福利厚生; 성과관리=performance management=人事評価; 인사평가=performance review=人事評価; 평가=performance review=評価
# software-hr-payroll
급여=payroll=給与; 급여계산=payroll=給与計算; 월급=payroll,salary=給料; 시급=hourly wage=時給; 주휴수당=payroll=給与計算
# software-education-study
공부=study,studying=勉強; 학습=learning,study=学習; 시험=exam,test prep=試験; 암기=flashcards,memorization=暗記; 퀴즈=quiz=クイズ
문제풀이=practice questions,homework help=問題集,過去問; 수학=math=算数,数学; 수능=college entrance exam=大学受験; 입시=college admissions=受験; 자격증=certification=資格
공무원시험=civil service exam=公務員試験; 운전면허=driver's test,driving test=運転免許; 과제=homework,assignment=課題; 숙제=homework=宿題; 한글=Korean alphabet,Hangul=ハングル
한글공부=learn to read=文字の学習; 역사=history=歴史; 과학=science=科学,理科; 한자=Chinese characters,hanja=漢字; 책=book,reading=読書,書籍; 독서=reading,book=読書
책추천=book recommendations=本のおすすめ; 교육=education,learning=教育; 어린이교육=kids learning=子供の教育,知育; 아이교육=kids learning=子供の教育,知育
유아교육=preschool learning,kids learning=幼児教育,知育; 문해력=literacy,reading comprehension=読解力; 상식=trivia=雑学; 두뇌훈련=brain training=脳トレ
치매예방=brain training=脳トレ,認知症予防; 노인교육=senior learning=シニア学習; 경제공부=learn finance=経済学習; 금융교육=financial literacy=金融教育; 논문=research paper=論文
스터디카페=study cafe=自習室; 시니어교육=senior learning=シニア学習; 어린이=kids=子ども; 아이학습=kids learning=子ども学習; 초등학생=elementary=小学生; 중학생=middle school=中学生
고등학생=high school=高校生; 학생=students=学生; 대학교=college=大学; 학교=school=学校; 과학실험=science experiments=科学実験; 피아노=piano=ピアノ; 기타=guitar=ギター; 천문=astronomy=天文
별=stargazing,astronomy=星; 우주=space,astronomy=宇宙; 성교육=sex education=性教育; 안전교육=safety training=安全教育; 정치=politics=政治; 선거=election=選挙; 법=law=法律
문제풀기=practice questions,quiz=問題演習; 문제만들기=quiz maker=問題作成; 숙제하기=homework help=宿題; 풀이=solutions,homework help=解き方; 대학원생=graduate students=大学院生
인지훈련=cognitive training,brain training=脳トレ; 기억력=memory training=記憶力
# software-education-languages
영어=English=英語; 영어회화=English conversation=英会話; 영어공부=learn English=英語学習; 회화=conversation,speaking=会話; 단어=vocabulary=単語; 단어장=vocabulary,flashcards=単語帳
영단어=English vocabulary=英単語; 외국어=language,language learning=外国語; 언어=language,language learning=語学; 어학=language learning=語学; 언어교환=language exchange=言語交換
일본어=Japanese=日本語; 중국어=Chinese,Mandarin=中国語; 스페인어=Spanish=スペイン語; 프랑스어=French=フランス語; 한국어=Korean=韓国語; 발음=pronunciation=発音; 문법=grammar=文法; 토익=TOEIC=TOEIC
리스닝=listening=リスニング; 스피킹=speaking=スピーキング; 쉐도잉=shadowing=シャドーイング; 단어외우기=vocabulary,flashcards=単語暗記; 영어배우기=learn English=英語学習; 한국어배우기=learn Korean=韓国語学習
외국어배우기=language learning=語学学習; 토플=TOEFL=TOEFL; JLPT=JLPT=JLPT; HSK=HSK=HSK
# software-education-lms
온라인강의=online course,LMS=オンライン講座; 강의=course,lecture=講座,講義; 교육관리=learning management,LMS=学習管理; 클래스관리=classroom management=クラス管理
수업관리=class management=授業管理
# software-industry-booking
예약=booking,appointment=予約; 예약관리=booking,appointment scheduling=予約管理; 미용실=hair salon=美容室; 미용실예약=salon booking=美容室予約; 네일샵=nail salon=ネイルサロン
식당예약=restaurant reservation=レストラン予約; 맛집예약=restaurant reservation=レストラン予約; 식당=restaurant=レストラン,飲食店; 맛집=restaurant=グルメ; 웨이팅=waitlist=順番待ち,待ち時間
대기=waitlist,queue=順番待ち; 줄서기=waitlist,queue=順番待ち; 고객관리=client management,CRM=顧客管理; 단골=regulars,loyalty=常連; 단골관리=loyalty program=常連管理
공간대여=space rental=レンタルスペース; 회의실예약=meeting room booking=会議室予約; 헬스장예약=gym booking=ジム予約; 체육관=gym,sports facility=体育館; 운동시설=sports facility=運動施設
원데이클래스=workshop,class booking=体験教室,ワークショップ; 회원관리=membership management=会員管理; 헬스장이용권=gym day pass,gym membership=ジム会員; 이용권=day pass,membership=利用券
마사지=massage booking=マッサージ予約; 병원대기=waitlist=待ち時間; 스튜디오예약=studio booking=スタジオ予約; 연습실=practice room,rehearsal studio=練習室,スタジオ; 파티룸=party room=パーティールーム
골프장=golf tee time=ゴルフ場予約; 테니스장=tennis court booking=テニスコート予約; 축구장=soccer field booking=サッカー場予約; 풋살장=futsal court booking=フットサル予約; 사진관=photo studio=写真館
스터디룸=study room=自習室; 공유주방=shared kitchen=シェアキッチン; 화장실청소=cleaning=清掃; 포인트적립=loyalty points=ポイントカード; 적립=loyalty points=ポイント; 노쇼=no-show=無断キャンセル
# software-industry-academy
학원=academy,tutoring center=塾,スクール; 학원관리=school management,tutoring management=塾管理; 출결=attendance=出欠; 출석=attendance=出席; 출석체크=attendance=出席確認
어린이집=daycare=保育園; 알림장=parent communication=連絡帳; 학부모=parent=保護者; 교습소=tutoring center=学習塾; 공부방=tutoring center=学習塾; 원생=students=生徒
원생관리=student management=生徒管理; 어린이집관리=daycare management=保育園管理
# software-industry-medical
병원관리=practice management=クリニック経営支援; 전자차트=EHR,electronic health record=電子カルテ; 요양원관리=long-term care software=介護ソフト; EMR=EMR=電子カルテ
개원=opening a clinic=開業; 의원=clinic=クリニック; 의료기관=medical practice,healthcare facility=医療機関; 의료기기=medical device=医療機器; 의료영상=medical imaging=医用画像
임상시험=clinical trials=治験; 의무기록=medical records=カルテ; 판독=image reading=読影; 치과관리=dental practice management=歯科管理
# software-industry-realestate
임대관리=property management=賃貸管理; 건물관리=property management,building management=ビル管理; 관리비=maintenance fee,HOA=管理費; 아파트관리=property management,HOA=マンション管理
층간소음=noise complaint,noisy neighbors=騒音トラブル; 이웃갈등=neighbor disputes=近隣トラブル; 전세사기=rental scam=賃貸詐欺; 임대차=lease,tenant=賃貸借; 세입자=tenant=借主
집주인=landlord=大家; 공인중개사=real estate agent,realtor=不動産仲介; 매물관리=listing management=物件管理; 재개발=redevelopment=再開発; 재건축=reconstruction=建て替え
빌딩관리=building management=ビル管理; 공실=vacancy=空室; 등기부등본=property registry=登記簿; 조합원=union members=組合員
# software-industry-construction
시공=construction=施工; 현장관리=construction management,jobsite=現場管理; 공사=construction=工事; 건설=construction=建設; 안전관리=safety management=安全管理
건설현장=construction site=建設現場; 공사현장=construction site=工事現場; 산업안전=workplace safety=労働安全; 공정관리=schedule management=工程管理; 도면=drawings,blueprints=図面
공사일지=construction daily log=工事日報; 건축현장=construction site=建築現場
# software-industry-fieldservice
방문수리=field service=出張修理; 출장=business trip,field service=出張; AS=field service,repair=アフターサービス; 현장=field service=現場; 시설관리=facility management=施設管理
설비관리=equipment maintenance=設備管理; 유지보수=maintenance=メンテナンス; 현장점검=field inspection=現場点検; 시설점검=facility inspection=施設点検
# software-creative-photo
사진=photo=写真; 사진보정=photo editing=写真加工; 사진편집=photo editing=写真編集,写真加工; 보정=photo editing,retouch=写真加工; 필터=filter=フィルター; 셀카=selfie=自撮り; 카메라=camera=カメラ
프로필사진=profile picture,headshot=プロフィール写真; 증명사진=ID photo,passport photo=証明写真; 네컷사진=photo booth=プリクラ; 흑백사진=black and white photo=白黒写真
사진복원=photo restoration=写真復元; 앨범=photo album,photos=アルバム; 가족사진=family photos=家族写真; 아기사진=baby photos=子ども写真; 사진인화=photo printing=写真プリント
사진찍기=camera app,photo app=カメラアプリ,写真; 사진꾸미기=photo editor=写真加工; 사진고치기=photo editor=写真加工; 사진지우기=remove objects from photos=写真 消去
# software-creative-videoediting
영상편집=video editing=動画編集; 동영상편집=video editing=動画編集; 영상=video=動画; 동영상=video=動画; 브이로그=vlog=Vlog; 숏폼=short-form video=ショート動画; 자막=subtitle,caption=字幕
유튜브=YouTube=YouTube; 움짤=GIF=GIF; 영상만들기=video maker,video editor=動画作成; 동영상만들기=video maker,video editor=動画作成; 영상찍기=video recording=動画撮影
# software-creative-drawing
그림=drawing=お絵描き,イラスト; 그림그리기=drawing=お絵描き; 드로잉=drawing=ドローイング,お絵描き; 컬러링=coloring=塗り絵; 웹툰제작=comic creation,webtoon creator=漫画制作; 캐릭터=character=キャラクター
그림배우기=learn to draw=イラスト練習; 애니메이션=animation=アニメーション; 웹툰그리기=webtoon drawing=漫画制作
# software-creative-graphics
디자인=design,graphic design=デザイン; 포스터=poster=ポスター; 카드뉴스=social media graphics=SNS画像; 썸네일=thumbnail=サムネイル; 로고=logo=ロゴ; 초대장=invitation=招待状
청첩장=wedding invitation=結婚式招待状; 모바일청첩장=digital wedding invitation=Web招待状; 명함=business card=名刺; 이모티콘=emoji,sticker=スタンプ,絵文字; 배경화면=wallpaper=壁紙
전단지=flyer=チラシ; 메뉴판=menu=メニュー表; 로고만들기=logo maker=ロゴ作成; 포스터만들기=poster maker=ポスター作成; 명함만들기=business card maker=名刺作成; 초대장만들기=invitation maker=招待状作成
청첩장만들기=wedding invitation maker=結婚式招待状作成; 카드만들기=card maker=カード作成
# software-creative-3d
3D=3D modeling,3D=3D; 가상인테리어=3D home design,room planner=間取り,3Dインテリア; 도면=floor plan=図面,間取り; 평면도=floor plan=間取り図; 모델링=3D modeling=3Dモデリング
에셋=game assets=アセット; 인테리어디자인=interior design=インテリアデザイン; 공간디자인=interior design=空間デザイン
# software-entertainment-webtoon
웹툰=webtoon,webcomic=ウェブトゥーン,漫画アプリ; 웹소설=web novel=Web小説; 만화=comic,manga=漫画,マンガ; 소설=novel=小説
# software-entertainment-musicstreaming
음악=music=音楽; 노래=song,music=歌,音楽; 음원=music=音源; 플레이리스트=playlist=プレイリスト; 가사=lyrics=歌詞; 음악추천=music recommendations=音楽のおすすめ
# software-entertainment-videostreaming
영화=movie=映画; 드라마=drama,TV show=ドラマ; 예능=variety show=バラエティ; OTT=streaming service=動画配信; 영화추천=movie recommendations=映画のおすすめ; 영상시청=streaming=動画視聴
# software-entertainment-live
라이브=live streaming=ライブ配信; 방송=live streaming,broadcast=配信; 스트리밍=streaming=配信; 라이브방송=live streaming=ライブ配信; 인터넷방송=live streaming=ライブ配信
버스킹=busking,street performance=路上ライブ
# software-ai-assistants
챗봇=chatbot=チャットボット; 인공지능=AI=AI,人工知能; 비서=assistant=秘書,アシスタント; AI비서=AI assistant=AIアシスタント; 대화상대=AI companion,chat companion=話し相手
말동무=AI companion,companion=話し相手; 가상친구=AI companion,virtual friend=AI友達; 캐릭터챗=character chat=キャラクターチャット; 대화=chat,conversation=会話,チャット
캐릭터대화=character chat=キャラクターチャット; 프롬프트=prompt,prompts=プロンプト
# software-ai-writing
글쓰기=writing=文章作成,ライティング; 글=writing=文章; 블로그글쓰기=blog writing=ブログ記事作成; 맞춤법=grammar checker,spelling=誤字脱字,文章校正; 카피라이팅=copywriting=コピーライティング; 대본=script=台本
시나리오=screenplay,script=シナリオ; 시쓰기=poetry,writing=詩を書く; 소설쓰기=novel writing,story writing=小説執筆; 자소서쓰기=resume writer,cover letter=志望動機
편지쓰기=letter writing=手紙を書く; 카피=copywriting,ad copy=コピーライティング; 첨삭=proofreading,essay feedback=添削
# software-ai-image
이미지생성=image generation,AI image=画像生成; 그림생성=AI art,image generation=画像生成; AI그림=AI art=AIイラスト; 가상피팅=virtual try-on=バーチャル試着; 타투=tattoo design=タトゥー
헤어스타일=hairstyle=髪型; 가상성형=virtual makeover=美容シミュレーション; 그림만들기=AI art,AI image=画像生成; 프로필사진=profile picture,headshot=プロフィール写真; 이미지=image,images=画像
아트=art=アート; 상품사진=product photo=商品写真
# software-ai-video
영상제작=video creation,video generation=動画制作; 영상생성=video generation,AI video=動画生成; 아바타=avatar=アバター; 숏폼=short-form video,shorts=ショート動画
동영상제작=video creation,video generator=動画制作,動画生成; 교육용영상=educational video=教育動画; 광고영상=ad video=広告動画
# software-ai-audio
음성=voice,speech=音声; 음성인식=speech recognition,voice recognition=音声認識; 목소리=voice=声; 더빙=dubbing=吹き替え; TTS=text to speech=音声読み上げ
음성변환=text to speech,voice changer=音声変換; 책읽어주기=read aloud,text to speech=読み聞かせ,音声読み上げ; 작곡=music creation,AI music=作曲
노래만들기=music maker,AI music=作曲,音楽生成; 음악만들기=music maker,AI music=作曲,音楽生成; 목소리바꾸기=voice changer=ボイスチェンジャー; 받아쓰기=transcription,dictation=文字起こし
전사=transcription=文字起こし; 오디오=audio=オーディオ,音声; 녹음=recording,transcription=録音
# software-ai-automation
자동화=automation=自動化; 업무자동화=workflow automation=業務自動化; 매크로=macro=マクロ; RPA=RPA,process automation=RPA
# software-ai-meetings
회의록=meeting notes,meeting minutes=議事録; 녹음=recording=録音; 회의=meeting=会議; 녹취=transcription=文字起こし; 받아쓰기=transcription=文字起こし; 요약=summary,summarize=要約
회의요약=meeting summary=会議要約; 강의녹음=lecture recording=講義録音
# software-development-nocode
노코드=no-code=ノーコード; 앱만들기=app builder=アプリ作成; 앱제작=app builder=アプリ作成
# software-education
코딩교육=learn to code,coding for kids=プログラミング学習; 코딩=learn to code,coding=プログラミング; 피아노배우기=learn piano=ピアノ練習; 기타배우기=learn guitar=ギター練習
노래배우기=singing practice=ボイトレ; 코딩배우기=learn to code=プログラミング学習; 한글배우기=learn to read=ひらがな練習; 취미클래스=hobby classes=趣味の講座; 원데이클래스=one-day class=ワンデーレッスン
온라인클래스=online classes=オンライン講座; 향토사=local history=郷土史; 역사=history=歴史
# software-marketing-crm
CRM=CRM=CRM; 영업=sales=営業; 영업관리=sales,CRM=営業管理; 명함관리=business card scanner=名刺管理
# software-marketing-social
인스타그램=Instagram=インスタグラム,Instagram; 인스타=Instagram=インスタ; SNS관리=social media management=SNS管理; 인플루언서=influencer=インフルエンサー; 해시태그=hashtag=ハッシュタグ
마케팅=marketing=マーケティング; 홍보=promotion,marketing=宣伝,集客; 가게홍보=local marketing=店舗集客
# software-marketing-email
이메일=email=メール; 뉴스레터=newsletter=ニュースレター,メルマガ; 메일=email=メール
# software-marketing-messaging
문자=text message,SMS=SMS,ショートメッセージ; 문자발송=bulk SMS,text message=SMS配信; 알림톡=business messaging=LINE配信,メッセージ配信
# software-marketing-ads
광고=advertising,ads=広告; 전단지광고=local ads=チラシ
# software-security-passwords
비밀번호=password=パスワード; 비밀번호관리=password manager=パスワード管理
# software-security-antivirus
보안=security=セキュリティ; 백신=antivirus=ウイルス対策; 해킹=hacking,security=ハッキング; 바이러스=virus,antivirus=ウイルス; 사이버보안=cybersecurity=サイバーセキュリティ; 악성코드=malware=マルウェア
# software-security-spam
스팸=spam=スパム,迷惑電話; 스팸차단=spam blocker,call blocker=迷惑電話ブロック; 보이스피싱=phone scam,vishing=振り込め詐欺,特殊詐欺; 스미싱=smishing,phishing=スミッシング,フィッシング; 사기=scam,fraud=詐欺
사기방지=scam protection,fraud prevention=詐欺対策; 전화차단=call blocker=着信拒否; 발신자확인=caller ID=発信者番号; 사칭=impersonation scam=なりすまし; 피싱=phishing=フィッシング
중고사기=marketplace scams=詐欺; 몰카=hidden camera detector=盗撮; 불법촬영=hidden camera detector=盗撮; 스토킹=stalking,personal safety=ストーカー; 호신=personal safety=防犯
번호=phone number,caller ID=電話番号; 모르는번호=unknown caller=知らない番号; 딥페이크=deepfake detection=ディープフェイク
# software-security-identity
인증=authentication=認証; 본인인증=identity verification=本人確認; 신분증=ID card,digital ID=身分証; 모바일신분증=digital ID,mobile ID=デジタル身分証
IAM=IAM,identity management=IAM,ID管理; 접근관리=access management=アクセス管理; 접근=access management=アクセス管理
# software-data-bi
데이터=data=データ; 데이터분석=data analysis,analytics=データ分析; 통계=statistics,analytics=統計; 대시보드=dashboard=ダッシュボード; 위성영상=satellite imagery=衛星画像
수요예측=demand forecasting=需要予測; 빅데이터=big data=ビッグデータ; 예측=forecasting,prediction=予測; 시장조사=market research=市場調査; 여론조사=opinion poll=世論調査
매출분석=sales analysis=売上分析
# services-food
배달=food delivery,delivery=デリバリー,出前; 음식배달=food delivery=フードデリバリー,出前; 음식=food=料理,食べ物; 도시락=lunch,meal delivery=お弁当; 반찬=side dishes=おかず,惣菜
장보기=grocery delivery,grocery=買い物,ネットスーパー; 밀키트=meal kit=ミールキット; 집밥=home cooking,home-cooked=家庭料理
# services-travel-rideshare
택시=taxi,ride-hailing=タクシー; 대리운전=designated driver=運転代行; 카풀=carpool=相乗り; 합승=ride sharing=相乗り; 킥보드=e-scooter,scooter sharing=電動キックボード
따릉이=bike sharing=シェアサイクル; 셔틀버스=shuttle bus=送迎バス; 펫택시=pet taxi=ペットタクシー; 이동지원=accessible ride=移動支援
# services-travel-car-rental
렌터카=car rental=レンタカー; 렌트카=car rental=レンタカー; 카셰어링=car sharing=カーシェア; 차량공유=car sharing=カーシェア
# services-travel-booking
여행=travel=旅行; 여행계획=trip planner=旅行計画; 여행일정=trip planner,itinerary=旅行計画; 여행코스=itinerary=旅行プラン; 숙소=accommodation,hotel=宿; 숙소예약=hotel booking=ホテル予約
숙박=accommodation=宿泊; 호텔=hotel=ホテル; 펜션=vacation rental=ペンション; 항공권=flight,airfare=航空券; 관광=sightseeing=観光; 관광지=tourist attraction=観光地; 투어=tour=ツアー
캠핑=camping=キャンプ; 캠핑장=campground,campsite=キャンプ場; 캠핑장예약=campground booking=キャンプ場予約; 축제=festival=お祭り,フェス; 티켓=ticket=チケット
액티비티=activities,activity=アクティビティ; 공연=performance tickets,tickets=公演,チケット; 콘서트=concert tickets=コンサート; 전시회=exhibitions=展覧会; 전시=exhibitions=展覧会
뮤지컬=musicals=ミュージカル; 체험=experiences,activities=体験; 농촌체험=farm stay=農業体験; 배낭여행=backpacking=バックパッカー; 해외여행=international travel=海外旅行
국내여행=domestic travel=国内旅行; 등산여행=hiking trips=登山; 섬=islands=島; 캠핑카=camper van,RV rental=キャンピングカー; 비행기=flights=飛行機; 사진명소=photo spots=フォトスポット
포토스팟=photo spots=フォトスポット; 장소추천=place recommendations=スポット検索
# services-financial-investing
주식=stock,investing=株,株式; 투자=investing=投資; 펀드=fund=投資信託; 모의투자=paper trading,stock simulator=デモトレード; ETF=ETF=ETF; 조각투자=fractional investing=小口投資
크라우드펀딩=crowdfunding=クラウドファンディング; 배당금=dividend=配当; 돈불리기=investing=資産運用; 주식배우기=learn investing=株の勉強
# services-financial-crypto
코인=crypto=仮想通貨; 가상화폐=crypto=仮想通貨; 암호화폐=crypto=仮想通貨; 비트코인=Bitcoin=ビットコイン
# services-financial-insurance
보험=insurance=保険; 보험비교=insurance comparison=保険比較; 보험금=insurance claim=保険金; 보험금청구=insurance claim=保険金請求
# services-financial-loans
대출=loan=ローン; 대출비교=loan comparison=ローン比較; 신용점수=credit score=信用スコア; 금리비교=interest rate comparison=金利比較
# services-financial-payments
결제=payment=決済; 송금=money transfer,send money=送金; 간편결제=mobile payment=スマホ決済; 포인트=points,rewards=ポイント; 지역화폐=local currency=地域通貨
멤버십카드=loyalty card,membership card=ポイントカード
# services-care-babysitting
베이비시터=babysitter=ベビーシッター; 아이돌봄=babysitting,childcare=子どもの預かり; 돌봄=care,caregiving=ケア,見守り; 등하원=school pickup=送迎; 아이=kids,children=子ども; 놀이=play=遊び
맞벌이부부=working parents=共働き; 아기돌봄=babysitter=ベビーシッター; 방과후=after school=放課後; 아이돌보기=babysitting,childcare=子どもの見守り,ベビーシッター
아기돌보기=babysitting,childcare=赤ちゃんのお世話,ベビーシッター; 아이맡기기=babysitting,childcare=一時預かり,託児
# services-care-homecare
간병인=caregiver=介護士; 요양=senior care=介護; 요양보호사=caregiver=ヘルパー; 노인돌봄=senior care=高齢者見守り; 독거노인=seniors living alone=一人暮らしの高齢者; 병원동행=medical escort=通院付き添い
치매노인=dementia care=認知症; 노부모=elderly parents=高齢の親; 고독사=elderly living alone=孤独死
# services-care-senior
요양원=nursing home=老人ホーム; 요양병원=nursing home=療養型病院
# services-care-funeral
장례=funeral=葬儀; 추모=memorial=追悼; 유언장=will=遺言書; 유언=will=遺言; 상조=funeral plan=互助会; 묘지=cemetery=お墓
# services-pets-boarding
강아지산책=dog walking=犬の散歩; 산책대행=dog walking=犬の散歩代行; 펫시터=pet sitter=ペットシッター; 펫시팅=pet sitting=ペットシッター; 유기견=rescue dog,dog adoption=保護犬
강아지친구=dog playdate,dog friends=犬友; 강아지호텔=dog boarding=ペットホテル; 애견호텔=dog boarding=ペットホテル; 강아지산책대행=dog walking=犬の散歩代行; 펫호텔=pet hotel=ペットホテル
강아지유치원=dog daycare=犬の保育園; 유기묘=rescue cats,cat adoption=保護猫; 입양=pet adoption,adopt=里親; 강아지입양=dog adoption=里親; 실종동물=lost pets=迷子ペット
강아지맡기=dog boarding,dog sitting=犬の預かり,ペットホテル; 강아지맡기기=dog boarding,dog sitting=犬の預かり,ペットホテル; 고양이맡기기=cat boarding,cat sitting=猫の預かり,ペットホテル
반려동물맡기기=pet boarding,pet sitting=ペットの預かり,ペットホテル; 강아지돌보기=dog sitting=犬のお世話,ペットシッター; 고양이돌보기=cat sitting=猫のお世話,ペットシッター
반려동물돌보기=pet sitting=ペットのお世話,ペットシッター
# services-pets-vets
동물병원=vet=動物病院; 강아지건강=dog health=犬の健康; 고양이건강=cat health=猫の健康; 반려동물건강=pet health=ペットの健康
# services-pets-training
강아지훈련=dog training=犬のしつけ; 훈련=training=しつけ
# services-home-cleaning
청소=cleaning=掃除; 가사도우미=housekeeper=家事代行; 정리수납=home organizing=整理収納; 정리=organizing,declutter=片付け,整理; 분리수거=recycling=ゴミ分別; 재활용=recycling=リサイクル
폐기물=junk removal,waste=不用品回収; 화장실청소=bathroom cleaning=トイレ掃除; 입주청소=move-in cleaning=入居クリーニング; 쓰레기수거=trash pickup,junk removal=ゴミ回収
대형폐기물=junk removal,bulk waste=粗大ごみ; 폐가구=furniture removal=粗大ごみ; 헌옷수거=clothes pickup,clothing donation=古着回収; 플라스틱=plastic recycling=プラスチック
페트병=bottle recycling=ペットボトル
# services-home-laundry
세탁=laundry=クリーニング,洗濯; 빨래=laundry=洗濯; 세탁소=dry cleaner=クリーニング店
# services-home-remodeling
집수리=home repair,handyman=住宅修繕; 인테리어업체=interior contractor,remodeling=リフォーム会社; 인테리어견적=remodeling quote=リフォーム見積もり
# services-auto-wash
세차=car wash=洗車
# services-auto-repair
차량관리=car maintenance=車の管理; 자동차관리=car maintenance=車の管理; 차계부=car maintenance log,mileage tracker=車の維持費管理; 정비=car repair,auto repair=整備; 자동차=car=自動車,クルマ
오토바이=motorcycle=バイク; 전동킥보드수리=scooter repair=キックボード修理
# services-auto-dealers
중고차=used car=中古車
# services-auto-ev-charging
전기차=EV,electric vehicle=電気自動車; 전기차충전=EV charging=EV充電; 전기차충전소=EV charging station=EV充電スタンド
# services-logistics-courier
택배=package tracking,parcel=宅配便; 배송조회=package tracking=配送状況; 퀵서비스=courier=バイク便
# services-logistics-moving
이사=moving=引っ越し; 용달=moving truck=軽貨物
# services-logistics-storage
짐보관=luggage storage=荷物預かり; 물품보관=storage=荷物預かり; 짐맡기=luggage storage=荷物預かり; 짐맡기기=luggage storage=荷物預かり
# services-freelance
심부름=errand,task=お使い代行,便利屋; 외주=freelance,outsourcing=外注; 프리랜서=freelancer=フリーランス; 재능공유=skill sharing=スキルシェア; 재능=skill,talent=スキル,特技
대행=agency,service=代行; 해주세요=errand,task=便利屋; 가구조립=furniture assembly=家具組立; 줄서기대행=line sitting=行列代行; 역할대행=rent a friend=代行; 디자이너=designers=デザイナー
개발자=developers=開発者; 번역가=translators=翻訳者; 성우=voice actors=声優
# services-education-tutoring
과외=tutoring=家庭教師; 과외선생님=tutor=家庭教師; 튜터=tutor=チューター; 레슨=lesson=レッスン
# services-legal
법률=legal=法律; 법률상담=legal advice=法律相談; 변호사=lawyer=弁護士; 소송=lawsuit=訴訟; 내용증명=demand letter,certified letter=内容証明; 저작권=copyright=著作権; 이혼=divorce=離婚
상속=inheritance,estate=相続; 층간소음분쟁=noise dispute=騒音トラブル; 분쟁=dispute=紛争
# services-events-wedding
웨딩=wedding=結婚式; 결혼준비=wedding planning=結婚準備; 결혼식=wedding=結婚式
# services-events-photography
사진작가=photographer=カメラマン; 촬영=photoshoot,photography=撮影
# services-events-florists
꽃=flowers,flower=お花; 꽃배달=flower delivery=フラワーギフト; 꽃보내기=flower delivery=フラワーギフト,花を贈る
# services-beauty-hair
헤어스타일=hairstyle=ヘアスタイル,髪型; 머리=hairstyle=ヘアスタイル,髪型; 퍼스널컬러=personal color analysis=パーソナルカラー診断; 메이크업=makeup=メイク
# services-telecom-mvno
요금제=phone plan=料金プラン; 알뜰폰=prepaid phone plan,MVNO=格安SIM
# content-gaming-mobile
게임=game=ゲーム; 퍼즐=puzzle=パズル; 퍼즐게임=puzzle game=パズルゲーム; 보드게임=board game=ボードゲーム; 방탈출=escape room=脱出ゲーム; 키우기=idle game,virtual pet=育成ゲーム
가상펫=virtual pet=育成ゲーム; 증강현실=augmented reality,AR=AR,拡張現実; 퀴즈게임=quiz game,trivia=クイズゲーム; 숨바꼭질=hide and seek=かくれんぼ; 끝말잇기=word game=しりとり
마피아게임=mafia game=人狼
# content-recipes
레시피=recipe=レシピ; 요리=cooking,recipe=料理,レシピ; 냉장고파먹기=recipes by ingredient,use up leftovers=冷蔵庫の残り物レシピ; 메뉴고르기=what to eat,meal ideas=献立,メニュー決め
요리배우기=learn to cook,cooking classes=料理教室,料理を学ぶ; 밥하기=cooking=自炊; 반찬만들기=side dish recipes=おかず作り
# content-podcasts
팟캐스트=podcast=ポッドキャスト; 라디오=radio=ラジオ
# content-news
뉴스=news=ニュース; 뉴스요약=news summary=ニュース要約; 신문=newspaper=新聞
# content-books
오디오북=audiobook=オーディオブック; 전자책=ebook=電子書籍
# content-webtoons
웹툰추천=webtoon recommendations=おすすめ漫画
# activities-spiritual
운세=fortune telling,horoscope=占い; 사주=fortune telling,astrology=四柱推命,占い; 타로=tarot=タロット; 별자리=horoscope,astrology=星座占い; 점=fortune telling=占い
꿈해몽=dream interpretation=夢占い; 기도=prayer=祈り; 성경=Bible=聖書; 관상=face reading=人相占い
# content-online
책읽기=reading,ebooks=読書,電子書籍; 책듣기=audiobook=オーディオブック; 책찾기=book discovery=本探し; 책빌리기=book rental,library=本のレンタル; 소설읽기=reading novels=小説を読む
블로그=blog,blogging=ブログ; 오디오북=audiobook,audiobooks=オーディオブック; 콘텐츠=content=コンテンツ; 아티클=article,articles=記事; 칼럼=columns=コラム; 잡지=magazine=雑誌; 매거진=magazine=雑誌
웹진=web magazine=ウェブマガジン
# software-lifestyle
소음측정=noise meter,decibel meter,sound meter=騒音計,騒音測定; 거리측정=distance measure=距離測定; 물건찾기=lost item finder,item tracker=落とし物,紛失防止
분실물찾기=lost and found=落とし物; 옷입기=outfit planner=コーデ,服装; 옷고르기=outfit planner=コーデ,服装; 옷추천하기=outfit planner=コーデ,服装; 날씨알리기=weather app=天気アプリ
# products-home-garden
식물키우기=plant care=植物を育てる,観葉植物; 식물=plant care,houseplant=植物,観葉植物
# digital-identities
인증서=digital certificate=電子証明書; 본인인증=identity verification=本人確認; 간편인증=quick authentication=簡単認証; OTP=OTP,authenticator=OTP,ワンタイムパスワード
신원=identity=ID,身元; 위조방지=anti-counterfeiting=偽造防止; 증명서=certificate=証明書; 자격증명=credentials=資格証明; 이력추적=traceability=トレーサビリティ; 정품인증=authenticity check=真贋鑑定
신분증=ID card=身分証; 모바일신분증=mobile ID=モバイル身分証
# digital-metaverse
메타버스=metaverse=メタバース; 가상세계=virtual world=仮想世界; 아바타=avatar=アバター
# software-ai-coding
코드=code=コード; 코드리뷰=code review=コードレビュー; 코드생성=code generation=コード生成
# software-data-webanalytics
웹분석=web analytics=アクセス解析; 프로덕트분석=product analytics=プロダクト分析; 히트맵=heatmap=ヒートマップ; MMP=mobile attribution,MMP=MMP
성과측정=attribution,performance tracking=効果測定
# software-development-databases
DBMS=DBMS,database=DBMS; 데이터베이스=database=データベース
# software-development-devops
인프라=infrastructure=インフラ; 배포=deployment,CI/CD=デプロイ
# software-development-monitoring
APM=APM,application monitoring=APM; 모니터링=monitoring=監視,モニタリング; 로그=logs,logging=ログ
# software-ecommerce-multichannel
재고=inventory=在庫; 재고관리=inventory management=在庫管理; 셀러=seller,sellers=セラー,出品者; 상품등록=product listing=商品登録; 위탁판매=consignment selling=委託販売
역직구=cross-border e-commerce=越境EC; 수출=export=輸出; 도매=wholesale=卸売
# software-extensions
확장프로그램=browser extension=拡張機能; 확장=browser extension=拡張機能
# software-lifestyle-pc-utilities
플레이어=media player=プレイヤー; 동영상플레이어=video player=動画プレイヤー; 압축=file compression,zip=圧縮,解凍; 뷰어=image viewer=ビューア; 이미지뷰어=image viewer=画像ビューア
녹화=screen recording=録画; 화면녹화=screen recorder=画面録画; 캡처=screen capture,screenshot=キャプチャ,スクリーンショット; 화면캡처=screen capture=画面キャプチャ
# software-marketing-seo
키워드=keyword,keywords=キーワード; 검색량=search volume=検索ボリューム; 검색최적화=SEO=SEO; SEO=SEO=SEO
# software-support
고객센터=customer support,help desk=カスタマーサポート,コールセンター; 고객지원=customer support=カスタマーサポート; 고객상담=customer service=顧客対応; 고객문의=customer inquiries=問い合わせ
상담채팅=live chat=チャットサポート; 챗봇=chatbot=チャットボット; 문의=inquiries=問い合わせ; 원격상담=remote consultation=遠隔相談; 원격지원=remote support=リモートサポート
민원=complaints,inquiries=問い合わせ; 콜센터=call center=コールセンター
# software-health
헬스케어=healthcare,health app=ヘルスケア; 헬스테크=health tech=ヘルステック; 디지털치료제=digital therapeutics=デジタル治療
# products-electronics-smarthome
사물인터넷=IoT=IoT; IoT=IoT=IoT; 홈오토메이션=home automation=ホームオートメーション
# digital-nfts
NFT=NFT=NFT
# services-education-online
취미클래스=hobby classes=趣味の講座; 원데이클래스=one-day class=ワンデーレッスン; 온라인클래스=online classes=オンライン講座; 취미강의=hobby classes=趣味の講座; 취미레슨=hobby classes=趣味のレッスン
`;
export default words;
