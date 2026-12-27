// Electronics, stationery, vehicles and instruments.
// "# market", then 한국어=English,…=日本語,…
const words = `
# products-electronics-phones
스마트폰=smartphone=スマートフォン,スマホ; 핸드폰=smartphone,phone=スマートフォン,スマホ; 휴대폰=smartphone,phone=スマートフォン,スマホ; 폰=phone,smartphone=スマホ
휴대전화=smartphone,cell phone=スマートフォン,携帯電話; 효도폰=senior phone,phone for seniors=シニア向けスマホ; 키즈폰=kids phone,phone for kids=キッズケータイ; 폴더폰=flip phone=ガラケー
태블릿=tablet=タブレット; 태블릿PC=tablet=タブレット; 중고폰=refurbished phone,used phone=中古スマホ; 전화기=telephone,phone=電話機; 폴더블폰=foldable phone=折りたたみスマホ
# products-electronics-computers
노트북=laptop=ノートパソコン,ノートPC; 컴퓨터=computer,PC=パソコン,PC; 데스크탑=desktop=デスクトップ; 조립컴퓨터=custom PC,prebuilt PC=BTOパソコン,自作PC; 미니PC=mini PC=ミニPC
크롬북=Chromebook=Chromebook; 맥북=MacBook=MacBook; 일체형PC=all-in-one PC,all-in-one computer=一体型PC; PC=PC,desktop=パソコン; 조립PC=custom PC,PC build=自作PC,BTOパソコン
반도체=semiconductor=半導体; 전자부품=electronic components=電子部品; 회로기판=circuit board=基板; 산업용컴퓨터=industrial computer=産業用コンピューター; 서버컴퓨터=server=サーバー
# products-electronics-audio
이어폰=earphones,earbuds=イヤホン; 헤드폰=headphones=ヘッドホン; 헤드셋=headset=ヘッドセット; 골전도이어폰=bone conduction headphones=骨伝導イヤホン
이어폰케이스=earbud case,AirPods case=イヤホンケース; 이어팁=ear tips=イヤーピース; 마이크=microphone,mic=マイク; 녹음기=voice recorder=ボイスレコーダー,録音機; 엠피쓰리=MP3 player=MP3プレーヤー
이어버드=earbuds=イヤホン; 전축=record player=ステレオ; 워크맨=portable music player=ポータブルプレーヤー; 메가폰=megaphone=メガホン
# products-electronics-speakers
스피커=speaker=スピーカー; 블루투스스피커=Bluetooth speaker=Bluetoothスピーカー; 사운드바=soundbar,sound bar=サウンドバー; 앰프=amplifier,amp=アンプ
턴테이블=turntable,record player=レコードプレーヤー,ターンテーブル; 라디오=radio=ラジオ; 노래방마이크=karaoke microphone=カラオケマイク; 오디오=audio,stereo=オーディオ; 노래방기계=karaoke machine=カラオケ機器
노래방기기=karaoke machine=カラオケ機器; 오디오믹서=audio mixer=ミキサー; 디제잉장비=DJ controller=DJ機材; 확성기=megaphone=拡声器,メガホン; 무전기=walkie-talkie,two-way radio=トランシーバー
엘피=vinyl,vinyl record=レコード; LP판=vinyl record,vinyl=レコード; 시디=CD=CD; 카세트=cassette=カセット; 음향기기=audio equipment=音響機器
# products-electronics-cameras
카메라=camera=カメラ; 디지털카메라=digital camera=デジタルカメラ,デジカメ; 필름카메라=film camera=フィルムカメラ; 즉석카메라=instant camera=インスタントカメラ,チェキ
폴라로이드=Polaroid,instant camera=ポラロイド,インスタントカメラ; 삼각대=tripod=三脚; 짐벌=gimbal=ジンバル; 카메라렌즈=camera lens,camera lenses=カメラレンズ; 카메라가방=camera bag=カメラバッグ
캠코더=camcorder=ビデオカメラ; 링라이트=ring light=リングライト; 쌍안경=binoculars=双眼鏡; 망원경=telescope=望遠鏡; 현미경=microscope=顕微鏡; 필름=film=フィルム
내시경카메라=borescope,endoscope camera=内視鏡カメラ; 단안경=monocular=単眼鏡; 소프트박스=softbox=ソフトボックス; 반사판=reflector=レフ板; 촬영조명=studio lighting,softbox=撮影照明
촬영배경지=backdrop=撮影背景; 천체망원경=telescope=天体望遠鏡; 필름스캐너=film scanner=フィルムスキャナー; 사진첩=photo album=アルバム; 영사기=film projector=映写機; 확대경=magnifying glass=ルーペ,拡大鏡
줌렌즈=zoom lens=ズームレンズ; 열화상카메라=thermal camera=サーモグラフィーカメラ; 헬리캠=camera drone=ドローンカメラ; 사진기=camera=カメラ
# products-electronics-drones
드론=drone=ドローン; 액션캠=action camera,action cam=アクションカメラ; 바디캠=body camera=ボディカメラ; 무인항공기=drone,UAV=無人航空機,ドローン; 멀티콥터=multicopter,drone=マルチコプター
무인기=drone=無人機
# products-electronics-wearables
스마트워치=smartwatch,smart watch=スマートウォッチ; 스마트밴드=fitness tracker,smart band=スマートバンド,活動量計; 스마트링=smart ring=スマートリング; 스마트글래스=smart glasses=スマートグラス
스마트안경=smart glasses=スマートグラス; 워치스트랩=watch band,watch strap=スマートウォッチバンド; 만보계=pedometer,step counter=歩数計; 키즈워치=kids smartwatch=キッズウォッチ
위치추적기=GPS tracker=GPSトラッカー,見守りGPS; 워치=watch=腕時計; 만보기=pedometer=歩数計; 보수계=pedometer=歩数計
# products-electronics-gaming
게임기=game console,gaming console=ゲーム機; 콘솔게임기=game console=ゲーム機; 휴대용게임기=handheld console,handheld gaming=携帯ゲーム機; 그래픽카드=graphics card,GPU=グラフィックボード
게임패드=game controller,controller=ゲームコントローラー; 조이스틱=joystick,arcade stick=アケコン,ジョイスティック; 게이밍마우스=gaming mouse=ゲーミングマウス; 게이밍키보드=gaming keyboard=ゲーミングキーボード
게이밍모니터=gaming monitor=ゲーミングモニター; VR기기=VR headset=VRヘッドセット,VRゴーグル; CPU=CPU,processor=CPU; 게이밍주변기기=gaming peripherals=ゲーミングデバイス
# products-electronics-smarthome
스마트홈=smart home=スマートホーム; 도어락=smart lock,door lock=スマートロック; 디지털도어락=smart lock,electronic lock=スマートロック,電子錠; 초인종=doorbell=ドアベル,インターホン
인터폰=intercom=インターホン; 홈캠=home security camera,indoor camera=見守りカメラ; CCTV=security camera,CCTV=防犯カメラ; 씨씨티비=security camera=防犯カメラ
방범창=window security=防犯窓; AI스피커=smart speaker=スマートスピーカー; 인공지능스피커=smart speaker=スマートスピーカー; 스마트플러그=smart plug=スマートプラグ; 월패드=smart home hub=スマートホームハブ
화재경보기=smoke detector,fire alarm=火災報知器; 가스감지기=gas detector=ガス警報器; 도난경보기=burglar alarm,security alarm=防犯アラーム; 호신용품=self-defense,personal alarm=防犯グッズ
호신용경보기=personal alarm=防犯ブザー; 호루라기=whistle=ホイッスル; 분실방지태그=item tracker,AirTag,Bluetooth tracker=スマートタグ,紛失防止タグ; 스마트스피커=smart speaker=スマートスピーカー
사물인터넷기기=IoT devices=IoT機器; 스마트센서=smart sensor=スマートセンサー; 전기세=electricity bill,energy saving=電気代; 전기요금=electricity bill=電気代; 가스비=gas bill=ガス代
난방비=heating cost,heating bill=暖房費
# products-electronics-tvs
티비=TV,television=テレビ; 텔레비전=TV,television=テレビ; TV=TV,television=テレビ; 모니터=monitor=モニター,ディスプレイ; 휴대용모니터=portable monitor=モバイルモニター
디지털액자=digital photo frame=デジタルフォトフレーム; 리모컨=remote control,universal remote=リモコン; 셋톱박스=set-top box,streaming device=セットトップボックス
전광판=LED display,digital signage=デジタルサイネージ; 안테나=antenna=アンテナ; TV거치대=TV stand,TV mount=テレビスタンド; 티비거치대=TV stand,TV mount=テレビスタンド; 벽걸이거치대=wall mount=壁掛け金具
사이니지=digital signage=デジタルサイネージ; 티브이=tv,tvs,television=テレビ
# products-electronics-networking
공유기=router,Wi-Fi router=ルーター; 와이파이공유기=router,Wi-Fi router=Wi-Fiルーター; 와이파이증폭기=Wi-Fi extender=中継機; 포켓와이파이=portable hotspot,mobile hotspot=ポケットWi-Fi
랜선=ethernet cable=LANケーブル; 와이파이=Wi-Fi=Wi-Fi; 메시와이파이=mesh Wi-Fi=メッシュWi-Fi
# products-electronics-printers
프린터=printer=プリンター; 복합기=all-in-one printer=複合機; 스캐너=scanner=スキャナー; 포토프린터=photo printer=フォトプリンター; 라벨프린터=label printer,label maker=ラベルプリンター
라벨기=label maker=ラベルライター; 3D프린터=3D printer=3Dプリンター; 잉크=ink,ink cartridge=インク; 토너카트리지=toner cartridge=トナー; 복사기=copier,photocopier=コピー機
팩스=fax machine,fax=ファックス; 사진인화=photo printing=写真プリント; 3D=3D modeling,3D=3D
# products-electronics-storage
외장하드=external hard drive=外付けHDD; SSD=SSD=SSD; USB=USB flash drive,flash drive=USBメモリ; 유에스비=USB flash drive,flash drive=USBメモリ
메모리카드=memory card,SD card=メモリーカード,SDカード; NAS=NAS=NAS; 램=RAM=メモリ; 메모리=RAM,memory=メモリ; 서버=server=サーバー; 외장SSD=external SSD,portable SSD=外付けSSD
# products-electronics-power
충전기=charger=充電器; 보조배터리=power bank,portable charger=モバイルバッテリー; 무선충전기=wireless charger=ワイヤレス充電器; 케이블=cable=ケーブル; 충전케이블=charging cable=充電ケーブル
충전선=charging cable=充電ケーブル; 어댑터=adapter=アダプター,変換プラグ; 건전지=battery,AA battery=乾電池; 배터리=battery=バッテリー,電池; 파워뱅크=power station,power bank=ポータブル電源
캠핑배터리=portable power station=ポータブル電源; 충전거치대=charging stand,charging station=充電スタンド; 돼지코=travel adapter,plug adapter=変換プラグ; 충전=charging,charger=充電
전지=battery,pruning=電池,剪定; 이차전지=rechargeable battery=二次電池; 2차전지=rechargeable battery=二次電池; 축전지=storage battery=蓄電池; 전기저장장치=energy storage system=蓄電システム
연료전지=fuel cell=燃料電池; 태양전지=solar cell=太陽電池; 변압기=transformer=変圧器
# products-electronics-ereaders
전자책리더기=e-reader,ebook reader=電子書籍リーダー; 이북리더기=e-reader,ebook reader=電子書籍リーダー
# products-electronics-projectors
프로젝터=projector=プロジェクター; 빔프로젝터=projector=プロジェクター; 빔=projector=プロジェクター; 스크린=projector screen,screen=スクリーン
# products-electronics-peripherals
키보드=keyboard=キーボード; 기계식키보드=mechanical keyboard=メカニカルキーボード; 키캡=keycap=キーキャップ; 마우스=mouse=マウス; 마우스패드=mouse pad=マウスパッド; 장패드=desk mat=デスクマット
웹캠=webcam=ウェブカメラ; 노트북거치대=laptop stand=ノートパソコンスタンド; 노트북쿨러=laptop cooling pad=ノートPCクーラー; 터치펜=stylus,stylus pen=タッチペン,スタイラスペン
스타일러스펜=stylus,stylus pen=スタイラスペン; 펜타블렛=drawing tablet,pen tablet=ペンタブ,ペンタブレット; 허브=USB hub,hub=USBハブ; 사생활보호필름=privacy screen,privacy filter=のぞき見防止フィルム
HDMI분배기=HDMI splitter=HDMI分配器; 프레젠터=presentation clicker=プレゼンター; 레이저포인터=laser pointer=レーザーポインター; 바코드스캐너=barcode scanner=バーコードリーダー
손목받침대=wrist rest=リストレスト
# products-electronics-phone-accessories
케이스=case=ケース; 폰케이스=phone case=スマホケース; 핸드폰케이스=phone case=スマホケース; 휴대폰케이스=phone case=スマホケース; 그립톡=phone grip,PopSocket=スマホグリップ
스마트톡=phone grip,PopSocket=スマホグリップ; 보호필름=screen protector=保護フィルム; 액정필름=screen protector=保護フィルム; 거치대=stand,mount,holder=スタンド,ホルダー
핸드폰거치대=phone stand,phone holder=スマホスタンド; 폰거치대=phone stand,phone holder=スマホスタンド; 셀카봉=selfie stick=自撮り棒
폰스트랩=phone strap,phone lanyard=スマホストラップ,スマホショルダー; 스마트폰렌즈=phone lens=スマホレンズ; 맥세이프=MagSafe=MagSafe
# products-office-pens
필기구=pen,writing instrument=筆記具; 볼펜=ballpoint pen=ボールペン; 펜=pen=ペン; 만년필=fountain pen=万年筆; 형광펜=highlighter=蛍光ペン; 샤프=mechanical pencil=シャープペンシル,シャーペン
샤프펜슬=mechanical pencil=シャープペンシル; 샤프심=pencil lead=シャー芯; 연필=pencil=鉛筆; 연필깎이=pencil sharpener=鉛筆削り; 지우개=eraser=消しゴム; 필통=pencil case=筆箱,ペンケース
사인펜=marker,felt-tip pen=サインペン; 매직펜=permanent marker=油性マーカー; 보드마카=whiteboard marker,dry erase marker=ホワイトボードマーカー; 수정테이프=correction tape=修正テープ
분필=chalk=チョーク; 붓펜=brush pen=筆ペン; 젤펜=gel pen=ジェルペン; 펜촉=pen nibs=ペン先; 연필심=pencil leads=鉛筆の芯; 컬러펜=colored pens=カラーペン
# products-office-notebooks
노트=notebook=ノート; 공책=notebook=ノート; 연습장=notebook,notepad=ノート; 메모지=notepad,memo pad=メモ帳; 메모장=notepad,memo pad=メモ帳; 다이어리=diary,diaries,journal=手帳,日記帳
일기장=diary,diaries,journal=日記帳; 플래너=planner=手帳,プランナー; 스케줄러=planner=スケジュール帳; 달력=calendar=カレンダー; 캘린더=calendar=カレンダー; 스티커=sticker=シール,ステッカー
앨범=photo album=アルバム; 포토북=photo book=フォトブック; 바인더=binder=バインダー; 엽서=postcard=ポストカード,はがき; 편지지=stationery,letter paper=便箋; 카드=greeting card,card=カード
스크랩북=scrapbook=スクラップブック; 가계부책=budget planner=家計簿; 수첩=pocket notebook=手帳; 방명록=guest book=芳名帳; 메모=note-taking,notes=メモ
필기=note-taking,handwriting=手書き,ノート; 일기=journal,diary=日記; 버킷리스트=bucket list=やりたいことリスト; 독후감=book tracker,reading journal=読書記録
일정=calendar,schedule=スケジュール,予定; 스케줄=calendar,schedule=スケジュール; 계획=planner=計画; 계획표=planner=計画表; 습관=habit=習慣; 단어장=vocabulary,flashcards=単語帳
필사=handwriting,transcription=写経,書き写し
# products-office-desk
문구=stationery=文房具,ステーショナリー; 문구류=stationery=文房具,ステーショナリー; 문구용품=stationery,office supplies=文房具; 학용품=school supplies=学用品,文房具
사무용품=office supplies=事務用品,オフィス用品; 가위=scissors=はさみ; 커터칼=utility knife,box cutter=カッターナイフ; 자=ruler=定規; 테이프=tape,adhesive tape=テープ
마스킹테이프=washi tape,masking tape=マスキングテープ; 스테이플러=stapler=ホッチキス; 호치키스=stapler=ホッチキス; 펀치=hole punch=穴あけパンチ; 클립=paper clip=クリップ; 집게클립=binder clip=ダブルクリップ
압정=push pin,thumbtack=画鋲; 파일=file folder,document folder=ファイル; 클리어파일=clear file,document folder=クリアファイル; 서류함=file organizer,file cabinet=書類ケース
독서대=book stand=書見台,ブックスタンド; 책갈피=bookmark=しおり; 북마크=bookmark=しおり; 계산기=calculator=電卓; 풀=glue,glue stick=のり; 딱풀=glue stick=スティックのり
포스트잇=sticky notes,Post-it=付箋; 도장=stamp,seal=印鑑,はんこ; 스탬프=stamp=スタンプ; 봉투=envelope=封筒; 돈봉투=money envelope=お金封筒; 화이트보드=whiteboard=ホワイトボード
칠판=chalkboard,blackboard=黒板; 게시판=bulletin board=掲示板; 연필꽂이=pen holder,pencil holder=ペン立て; 펜꽂이=pen holder=ペン立て; 책상정리함=desk organizer=デスクオーガナイザー
모니터받침대=monitor stand,monitor riser=モニター台; 모니터암=monitor arm=モニターアーム; 문서파쇄기=paper shredder,shredder=シュレッダー; 파쇄기=paper shredder,shredder=シュレッダー
코팅기=laminator=ラミネーター; 명찰=name tag,name badge=名札; 명패=desk nameplate=ネームプレート; 타이머=timer=タイマー; 뽀모도로타이머=pomodoro timer=ポモドーロタイマー; 라벨=label=ラベル
스티커용지=sticker paper=シール用紙; 종이=paper=用紙,紙製品; 복사용지=copy paper,printer paper=コピー用紙; A4용지=copy paper,printer paper=コピー用紙; 색종이=origami paper=折り紙
포장지=wrapping paper=包装紙; 포장용품=packaging supplies=梱包資材; 선물상자=gift box=ギフトボックス; 리본=ribbon=リボン; 지구본=globe=地球儀; 폴더=folder=フォルダー; 자석=magnet=磁石,マグネット
마그넷=magnet=マグネット; 코르크보드=cork board=コルクボード; 클립보드=clipboard=クリップボード; 타자기=typewriter=タイプライター; 돈통=cash box=手提げ金庫; 문진=paperweight=文鎮
제본기=binding machine=製本機; 문서세단기=paper shredder=シュレッダー; 포장박스=packaging box=梱包箱; 에어캡=bubble wrap=プチプチ; 완충재=packaging,cushioning=緩衝材; 포장재=packaging=梱包材
친환경포장재=sustainable packaging,eco-friendly packaging=エコ包装; 편지봉투=envelope=封筒; 라벨지=labels,label sheets=ラベルシール; 이름표=name tag,name labels=名札
네임스티커=name labels=お名前シール; 스마트스토어포장=e-commerce packaging,packaging=通販用梱包材; 발받침=footrest=フットレスト; 발받침대=footrest=フットレスト
데스크테리어=desk setup,desk accessories=デスク周り; 색인=index tabs=インデックス; 압핀=push pins=押しピン; 각도기=protractor=分度器; 삼각자=set square=三角定規; 눈금자=ruler=定規
책받침=plastic desk pad=下敷き; 수정액=correction fluid=修正液; 인장=seal=印鑑; 인주=ink pad=朱肉; 명함첩=business card holder=名刺入れ; 천공기=hole punch=穴あけパンチ; 지구의=globe=地球儀
화이트보드펜=whiteboard marker=ホワイトボードマーカー; 전표=slips=伝票; 영수증용지=receipt paper=レシート用紙; 감열지=thermal paper=感熱紙; 사무기기=office equipment=事務機器
사무자동화기기=office equipment=OA機器; 뽀모도로=pomodoro=ポモドーロ
# products-office-art
미술용품=art supplies=画材; 물감=paint,watercolor=絵の具; 수채화물감=watercolor paint=水彩絵の具; 크레파스=crayon,oil pastel=クレヨン,クレパス; 크레용=crayon=クレヨン; 색연필=colored pencil=色鉛筆
붓=paintbrush,paint brush=絵筆; 팔레트=palette=パレット; 스케치북=sketchbook=スケッチブック; 캔버스=canvas=キャンバス; 이젤=easel=イーゼル; 찰흙=clay,modeling clay=粘土
점토=clay,modeling clay=粘土; 클레이=clay,modeling clay=粘土; 컬러링북=coloring book=塗り絵; 색칠공부=coloring book=塗り絵; DIY키트=DIY kit,craft kit=DIYキット,手作りキット
만들기키트=craft kit=手作りキット,工作キット; 뜨개실=yarn=毛糸; 털실=yarn=毛糸; 실=yarn,thread=毛糸,縫い糸; 뜨개질키트=knitting kit,crochet kit=編み物キット; 뜨개질=knitting,crochet=編み物
뜨개바늘=knitting needles,crochet hook=編み針; 자수키트=embroidery kit=刺繍キット; 십자수=cross stitch=クロスステッチ; 바느질=sewing=裁縫; 바늘=sewing needle=縫い針
반짇고리=sewing kit=裁縫セット; 재봉틀=sewing machine=ミシン; 미싱=sewing machine=ミシン; 원단=fabric=生地,布地; 천=fabric,cloth=生地,布; 비즈=beads=ビーズ; 레진=resin,epoxy resin=レジン
도안=pattern=図案; 서예용품=calligraphy=書道用品; 먹=ink stick=墨; 페이퍼크래프트=papercraft=ペーパークラフト; 모자이크=mosaic=モザイク; 펠트=felt=フェルト; 양모펠트=needle felting=羊毛フェルト
파스텔=pastels=パステル; 오일파스텔=oil pastels=オイルパステル; 조각도=carving knife,linocut=彫刻刀; 에어브러시=airbrush=エアブラシ; 우드버닝=wood burning,pyrography=ウッドバーニング
공예키트=craft kit=クラフトキット; 레진아트=resin art,resin=レジン; 먹물=ink=墨汁; 화선지=rice paper=半紙; 도화지=drawing paper=画用紙; 지점토=paper clay=紙粘土; 석고=plaster=石膏
지퍼=zipper=ファスナー; 액자틀=picture frame=額縁; 마카=art marker,markers=マーカー; 패브릭=fabric=生地,ファブリック; 동양화=East Asian painting=東洋画,水墨画; 서양화=oil painting=洋画
한국화=Korean painting=韓国画; 수채화=watercolor=水彩画; 유화=oil painting=油絵; 수묵화=ink painting=水墨画; 직물=fabric,textile=織物; 옷감=fabric=生地; 면직물=cotton fabric=綿織物
부직포=non-woven fabric=不織布; 삼베=hemp cloth=麻布; 자수=embroidery=刺繍; 코바늘=crochet hook=かぎ針; 핀쿠션=pin cushion=ピンクッション; 똑딱단추=snap buttons=スナップボタン
섬유=textile,fiber=繊維; 벼루=inkstone=硯; 한지=hanji,Korean paper=韓紙; 골판지=corrugated cardboard=段ボール; 판지=cardboard=厚紙; 판화=printmaking=版画; 콜라주=collage=コラージュ
데칼코마니=decal=デカルコマニー; 제도용구=drafting tools=製図用具; 종이접기=origami=折り紙; 컬러링=coloring=塗り絵; 가죽=leather,leathercraft=革,レザークラフト
# products-music
악기=musical instrument=楽器; 기타=guitar=ギター; 통기타=acoustic guitar=アコースティックギター; 일렉기타=electric guitar=エレキギター; 베이스기타=bass guitar=ベースギター; 우쿨렐레=ukulele=ウクレレ
피아노=piano=ピアノ; 디지털피아노=digital piano=電子ピアノ; 전자피아노=digital piano=電子ピアノ; 바이올린=violin=バイオリン; 첼로=cello=チェロ; 드럼=drum,drums=ドラム; 전자드럼=electronic drum=電子ドラム
플루트=flute=フルート; 색소폰=saxophone=サックス; 하모니카=harmonica=ハーモニカ; 리코더=recorder=リコーダー; 오카리나=ocarina=オカリナ; 칼림바=kalimba=カリンバ; 신디사이저=synthesizer=シンセサイザー
가야금=gayageum=伽耶琴; 장구=janggu,drum=チャング; 북=drum=太鼓; 악보=sheet music=楽譜; 메트로놈=metronome=メトロノーム; 기타줄=guitar strings=ギター弦; 아코디언=accordion=アコーディオン
트럼펫=trumpet=トランペット; 트롬본=trombone=トロンボーン; 호른=French horn=ホルン; 튜바=tuba=チューバ; 타악기=percussion=打楽器,パーカッション; 심벌즈=cymbals,cymbal=シンバル
실로폰=xylophone,glockenspiel=木琴,鉄琴; 징=gong=銅鑼; 캐스터네츠=castanets=カスタネット; 카혼=cajon=カホン; 트라이앵글=triangle=トライアングル; 탬버린=tambourine=タンバリン; 하프=harp=ハープ
콘트라베이스=double bass,upright bass=コントラバス; 비올라=viola=ビオラ; 바순=bassoon=ファゴット; 클라리넷=clarinet=クラリネット; 멜로디언=melodica=鍵盤ハーモニカ; 꽹과리=kkwaenggwari=ケンガリ
거문고=geomungo=コムンゴ; 해금=haegeum=ヘグム; 단소=bamboo flute=笛; 핸드팬=handpan=ハンドパン; 피크=guitar pick=ピック; 보면대=music stand=譜面台; 튜너=tuner=チューナー
드럼스틱=drumsticks=ドラムスティック; 드럼패드=drum pad=ドラムパッド; 이펙터=effects pedal,guitar pedal=エフェクター; 기타앰프=guitar amp=ギターアンプ; 마스터키보드=MIDI keyboard=MIDIキーボード
신디=synthesizer,synth=シンセサイザー; 재즈=jazz=ジャズ; 클래식=classical music=クラシック; 조율=tuning=調律; 피아노조율=piano tuning=ピアノ調律; 레코드=vinyl records=レコード
트럼본=trombone=トロンボーン; 오보에=oboe=オーボエ; 만돌린=mandolin=マンドリン; 밴조=banjo=バンジョー; 마림바=marimba=マリンバ; 팀파니=timpani=ティンパニ; 핸드벨=handbell=ハンドベル
싱잉볼=singing bowl=シンギングボウル; 오르간=organ=オルガン; 피콜로=piccolo=ピッコロ; 지휘봉=conductor's baton=指揮棒; 케이팝=K-pop=K-POP; K팝=K-pop=K-POP; 힙합=hip hop=ヒップホップ
# products-vehicles-accessories
블랙박스=dash cam,dashcam=ドライブレコーダー; 와이퍼=wiper blade,windshield wiper=ワイパー; 차량용품=car accessories=カー用品; 자동차용품=car accessories=カー用品
차량용거치대=car phone mount,car phone holder=車載ホルダー; 차량방향제=car air freshener=車用芳香剤; 차량용방향제=car air freshener=車用芳香剤; 차량용충전기=car charger=車載充電器
차량용청소기=car vacuum=車用掃除機; 세차용품=car wash supplies,car cleaning=洗車用品; 자동차왁스=car wax=カーワックス; 자동차시트커버=car seat cover=シートカバー; 카매트=car floor mats=フロアマット
자동차매트=car floor mats=フロアマット; 선팅필름=window tint=カーフィルム; 썬팅필름=window tint=カーフィルム; 핸들커버=steering wheel cover=ハンドルカバー; 하이패스=toll pass=ETC車載器
내비게이션=car navigation,GPS navigation=カーナビ; 네비게이션=car navigation,GPS navigation=カーナビ; 점프스타터=jump starter=ジャンプスターター
타이어공기주입기=tire inflator=空気入れ,エアコンプレッサー; 트렁크정리함=trunk organizer=トランク収納; 햇빛가리개=sunshade,windshield sunshade=サンシェード; 엔진오일=engine oil,motor oil=エンジンオイル
요소수=diesel exhaust fluid=アドブルー; 스노우체인=snow chains=タイヤチェーン; 차량용냉장고=car fridge,portable car refrigerator=車載冷蔵庫; 차량용공기청정기=car air purifier=車用空気清浄機
자동차시트=car seat cover=シートカバー; 후방카메라=backup camera=バックカメラ; 자동차부품=car parts,auto parts=自動車部品; 루프박스=roof box=ルーフボックス; 캐리어랙=roof rack=ルーフキャリア
안전삼각대=warning triangle=三角表示板; 졸음방지=drowsiness,anti-sleep=居眠り防止; 졸음운전=drowsy driving=居眠り運転; 졸음운전방지=drowsy driving alert=居眠り運転防止
백미러=rearview mirror=バックミラー; 룸미러=rearview mirror=ルームミラー; 계기판=dashboard=ダッシュボード; 머플러튜닝=exhaust tuning=マフラー交換; 튜닝=car tuning=チューニング
자동차튜닝=car tuning=自動車チューニング; 헤드라이트=headlights=ヘッドライト; 전조등=headlights=ヘッドライト; 브레이크디스크=brake discs=ブレーキディスク; 카시트커버=car seat cover=カーシートカバー
# products-vehicles-cars
자동차=car=自動車,クルマ; 승용차=car,sedan=乗用車; 경차=kei car,city car=軽自動車; 세단=sedan=セダン; 스포츠카=sports car=スポーツカー; 차=tea=お茶
자율주행차=self-driving car,autonomous vehicle=自動運転車; 비행자동차=flying car=空飛ぶ車; 드론택시=air taxi=空飛ぶタクシー; 수소차=hydrogen car=水素自動車; 미니밴=minivans=ミニバン
자가용=car,private car=自家用車
# products-vehicles-suvs
SUV=SUV=SUV; 캠핑카=camper van,RV=キャンピングカー; 승합차=van,minivan=ワゴン車,ミニバン; 트럭=truck,pickup truck=トラック; 화물차=truck=トラック
# products-vehicles-ev
전기차=electric vehicle,EV,electric car=電気自動車,EV; 전기자동차=electric vehicle,EV,electric car=電気自動車,EV; 전기트럭=electric truck=電気トラック; 전기SUV=electric SUV=電気SUV
# products-vehicles-micromobility
전기자전거=electric bike,e-bike=電動アシスト自転車,電動自転車; 전동킥보드=electric scooter,e-scooter=電動キックボード; 전동스쿠터=electric scooter,mobility scooter=電動スクーター
전동휠=electric unicycle=電動一輪車; 전동휠체어=electric wheelchair,power wheelchair=電動車椅子; 사륜바이크=ATV=バギー,四輪バギー; 세발자전거=tricycle=三輪車
전동카트=golf cart,electric cart=電動カート; 세그웨이=segway=セグウェイ; 일륜차=wheelbarrow=一輪車; 개인형이동장치=personal mobility devices=パーソナルモビリティ
# products-vehicles-motorcycles
오토바이=motorcycle,motorbike=バイク,オートバイ; 스쿠터=scooter,moped=スクーター; 바이크=motorcycle,motorbike=バイク; 오토바이헬멧=motorcycle helmet=バイク用ヘルメット
배달통=delivery box=デリバリーボックス; 전기오토바이=electric motorcycle=電動バイク
# products-vehicles-tires
타이어=tire=タイヤ; 휠=wheel=ホイール; 스노우타이어=winter tire,snow tire=スタッドレスタイヤ; 겨울용타이어=winter tire,snow tire=スタッドレスタイヤ; 바퀴=wheels,wheel=ホイール,車輪
# products-office
문구점=stationery store=文具店; 문방구=stationery store=文房具店; 복사=copy,photocopy=コピー; 서류=documents,paperwork=書類; 문서=document,documents=文書; 우편=mail,postal=郵便
# products-electronics
전자기기=electronic devices=電子機器; 전자제품=electronics=電化製品,電子製品; 서비스로봇=service robot=サービスロボット; 산업용로봇=industrial robot=産業用ロボット
전자사전=electronic dictionary=電子辞書
# products-vehicles
덤프트럭=dump trucks=ダンプカー; 캐러밴=caravans=キャンピングトレーラー; 트레일러=trailers=トレーラー; 구급차=ambulances=救急車; 소방차=fire trucks=消防車; 특장차=special purpose vehicles=特装車
선박=ships,boats=船舶; 항공기=aircraft=航空機; 헬리콥터=helicopters=ヘリコプター; 경비행기=light aircraft=軽飛行機; 전기버스=electric buses=電気バス; 냉동탑차=refrigerated trucks=冷凍車
푸드트럭제작=food truck building=キッチンカー製作
`;
export default words;
