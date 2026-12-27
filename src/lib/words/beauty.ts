// Beauty and health.
// "# market", then 한국어=English,…=日本語,…
const words = `
# products-beauty-base-makeup
쿠션=cushion,throw pillow=クッション; 쿠션팩트=cushion foundation=クッションファンデ; 파운데이션=foundation=ファンデーション; 비비크림=BB cream=BBクリーム; 컨실러=concealer=コンシーラー
파우더=setting powder,powder=フェイスパウダー; 팩트=pressed powder,compact=ファンデーション; 톤업크림=tone-up cream=トーンアップクリーム; 메이크업베이스=primer=化粧下地; 프라이머=primer=化粧下地,プライマー
픽서=setting spray,makeup fixer=メイクキープミスト,フィックスミスト; 메이크업픽서=setting spray=メイクキープミスト; 볼터치=blush=チーク; 볼연지=blush=チーク; 브론저=bronzer=ブロンザー
# products-beauty-skincare
화장품=cosmetics,makeup,skincare=化粧品,コスメ; 기초화장품=skincare=基礎化粧品,スキンケア; 스킨케어=skincare=スキンケア; 천연화장품=natural cosmetics=自然派化粧品; 비건화장품=vegan cosmetics=ヴィーガンコスメ
화장수=toner,skin lotion=化粧水; 미용액=serum,essence=美容液; 녹는실=thread mask=溶ける糸; 얼굴=face=顔; 주름=wrinkles,wrinkle=シワ; 주름살=wrinkles=シワ; 기미=melasma,dark spots=シミ
잡티=blemishes,dark spots=シミ,そばかす; 모공=pores=毛穴; 건조=dry,dryness=乾燥; 노화=aging=老化,エイジング; 각질=dead skin,exfoliating=角質
# products-beauty-cleansing
클렌징=cleanser=クレンジング; 클렌징폼=foam cleanser,face wash=洗顔フォーム,洗顔料; 클렌징오일=cleansing oil=クレンジングオイル; 클렌징워터=micellar water=クレンジングウォーター
클렌징밤=cleansing balm=クレンジングバーム; 클렌징티슈=makeup wipes,cleansing wipes=クレンジングシート; 세안제=face wash,facial cleanser=洗顔料; 폼클렌징=foam cleanser,face wash=洗顔フォーム
메이크업리무버=makeup remover=メイク落とし; 화장솜=cotton pads=コットン; 세안밴드=spa headband=ヘアバンド; 세수=face wash=洗顔
# products-beauty-toner
토너=toner=化粧水; 스킨=toner=化粧水; 토너패드=toner pad=トナーパッド; 미스트=face mist,facial mist=ミスト化粧水
# products-beauty-serum
세럼=serum=美容液,セラム; 에센스=essence,serum=美容液,エッセンス; 앰플=ampoule,serum=アンプル,美容液
# products-beauty-moisturizer
로션=lotion,moisturizer=乳液,ローション; 수분크림=moisturizer,moisturizing cream=保湿クリーム; 크림=cream=クリーム; 아이크림=eye cream=アイクリーム; 보습제=moisturizer=保湿剤
보습크림=moisturizer,moisturizing cream=保湿クリーム; 페이스오일=facial oil,face oil=フェイスオイル
# products-beauty-masks
마스크팩=sheet mask,face mask=シートマスク,フェイスパック; 팩=face mask,sheet mask=フェイスパック; 수면팩=sleeping mask=ナイトパック; 코팩=pore strips,nose strips=毛穴パック
필오프팩=peel-off mask=ピールオフパック
# products-beauty-derma
여드름패치=pimple patch,acne patch=ニキビパッチ; 여드름약=acne treatment=ニキビ薬; 흉터크림=scar cream=傷跡クリーム; 미백크림=brightening cream=美白クリーム
기미크림=dark spot corrector=シミ取りクリーム; 재생크림=recovery cream,cica cream=再生クリーム,シカクリーム; 더마=dermocosmetic,dermatologist-recommended=ダーマコスメ,皮膚科学
더마화장품=dermocosmetic=ダーマコスメ; 아토피=eczema,atopic dermatitis=アトピー; 민감성피부=sensitive skin=敏感肌
# products-beauty-suncare
선크림=sunscreen=日焼け止め; 썬크림=sunscreen=日焼け止め; 자외선차단제=sunscreen=日焼け止め; 선스틱=sunscreen stick=日焼け止めスティック; 선쿠션=sun cushion=UVクッション
선스프레이=sunscreen spray=日焼け止めスプレー; 태닝오일=tanning oil=タンニングオイル,サンオイル; 태닝크림=self tanner=セルフタンニング; 햇빛=sunlight,sun=日光,紫外線; 햇볕=sun=日光; 자외선=UV=紫外線
# products-beauty-makeup
메이크업=makeup=メイク; 화장품세트=makeup set=コスメセット; 브러쉬=makeup brush=メイクブラシ; 브러시=makeup brush,brush=ブラシ; 메이크업브러쉬=makeup brush=メイクブラシ; 퍼프=makeup sponge,puff=パフ
블러셔=blush=チーク; 하이라이터=highlighter=ハイライト; 셰이딩=contour=シェーディング; 화장=makeup=メイク,化粧
# products-beauty-lip
립스틱=lipstick=口紅,リップスティック; 립밤=lip balm=リップクリーム,リップバーム; 립틴트=lip tint=ティントリップ; 틴트=lip tint=ティントリップ,リップティント; 립글로스=lip gloss=リップグロス; 입술=lips,lip=唇,リップ
립제품=lip product,lipstick=リップ; 립=lip=リップ; 립라이너=lip liner=リップライナー; 립펜슬=lip pencil=リップペンシル; 루즈=lipstick=口紅
# products-beauty-eye-makeup
마스카라=mascara=マスカラ; 아이라이너=eyeliner=アイライナー; 속눈썹=false eyelashes,lashes=つけまつげ; 인조속눈썹=false eyelashes,false lashes=つけまつげ; 아이섀도우=eyeshadow=アイシャドウ
섀도우=eyeshadow=アイシャドウ; 아이브로우=eyebrow pencil,brow pencil=アイブロウ; 속눈썹영양제=lash serum,eyelash serum=まつげ美容液; 뷰러=eyelash curler=ビューラー; 팔레트=palette=パレット
아이섀도우팔레트=eyeshadow palette=アイシャドウパレット; 섀도우팔레트=eyeshadow palette=アイシャドウパレット; 아이섀도=eye shadow=アイシャドウ
# products-beauty-haircare
샴푸=shampoo=シャンプー; 린스=conditioner=リンス,コンディショナー; 컨디셔너=conditioner=コンディショナー; 트리트먼트=hair treatment,hair mask=トリートメント; 염색약=hair dye,hair color=ヘアカラー,白髪染め
새치염색약=gray coverage,hair dye=白髪染め; 탈색제=hair bleach=ブリーチ剤; 헤어오일=hair oil=ヘアオイル; 헤어에센스=hair serum=ヘアミルク,ヘアオイル; 헤어팩=hair mask=ヘアパック; 왁스=hair wax=ヘアワックス
헤어왁스=hair wax=ヘアワックス; 포마드=pomade=ポマード; 헤어스프레이=hair spray=ヘアスプレー; 헤어젤=hair gel=ヘアジェル; 드라이샴푸=dry shampoo=ドライシャンプー; 샴푸바=shampoo bar=シャンプーバー,固形シャンプー
빗=comb,hairbrush,hair brush=くし,ヘアブラシ; 헤어롤=hair roller,hair curler=ヘアカーラー; 파마약=perm solution=パーマ液; 헤어캡=shower cap,hair cap=ヘアキャップ
헤어토닉=hair tonic=ヘアトニック; 헤어무스=hair mousse=ヘアムース; 헤어밤=hair balm=ヘアバーム; 헤어미스트=hair mist=ヘアミスト; 모발염색제=hair dye=ヘアカラー,白髪染め
# products-beauty-scalp
탈모샴푸=hair loss shampoo=スカルプシャンプー,育毛シャンプー; 탈모약=hair loss treatment,minoxidil=育毛剤,発毛剤; 발모제=hair growth,minoxidil=発毛剤,育毛剤; 두피케어=scalp care=頭皮ケア
가발=wig=ウィッグ,かつら; 흑채=hair fibers=増毛パウダー; 두피스케일링=scalp scaling,scalp scrub=頭皮スケーリング; 두피염=scalp dermatitis,seborrheic dermatitis=脂漏性皮膚炎; 두피=scalp=頭皮
육모제=hair growth tonic=育毛剤; 양모제=hair growth tonic=育毛剤
# products-beauty-fragrance
향수=perfume,fragrance,cologne=香水,フレグランス; 바디미스트=body mist=ボディミスト; 고체향수=solid perfume=練り香水; 니치향수=niche fragrance=ニッチフレグランス
선물=gift,gifts,present=ギフト,プレゼント,贈り物; 코롱=cologne=コロン; 오데코롱=eau de cologne=オーデコロン; 오드퍼퓸=eau de parfum=オードパルファム; 향료=fragrance,flavoring=香料
침향=agarwood=沈香
# products-beauty-nails
매니큐어=nail polish=マニキュア; 네일팁=press-on nails=ネイルチップ; 네일스티커=nail sticker,nail wraps=ネイルシール; 젤네일=gel nail=ジェルネイル; 네일폴리시=nail polish=マニキュア,ネイルポリッシュ
네일램프=nail lamp=ネイルライト; 손톱영양제=nail strengthener=ネイルオイル,爪美容液; 네일리무버=nail polish remover=除光液; 아세톤=acetone,nail polish remover=除光液; 손톱깎이=nail clipper=爪切り
손톱=nails,fingernails=爪,ネイル; 발톱=toenails,nails=足の爪,爪; 탑코트=top coat=トップコート; 베이스코트=base coat=ベースコート; 큐티클=cuticle=甘皮,キューティクル; 큐티클오일=cuticle oil=キューティクルオイル
젤네일스티커=gel nail strips=ジェルネイルシール
# products-beauty-bath
비누=soap=石鹸,石けん; 수제비누=handmade soap=手作り石鹸; 바디워시=body wash=ボディソープ; 바디클렌저=body wash=ボディソープ; 바디로션=body lotion=ボディローション,ボディミルク
바디크림=body cream,body butter=ボディクリーム; 바디스크럽=body scrub=ボディスクラブ; 바디오일=body oil=ボディオイル; 핸드크림=hand cream=ハンドクリーム; 풋크림=foot cream=フットクリーム
입욕제=bath bomb,bath salts=入浴剤; 배스밤=bath bomb=バスボム; 때타월=exfoliating towel,exfoliating mitt=あかすり; 때수건=exfoliating towel=あかすり
샤워타월=shower towel,loofah=ボディタオル; 샤워볼=loofah=泡立てネット,ボディスポンジ; 데오드란트=deodorant=デオドラント,制汗剤; 손세정제=hand sanitizer,hand soap=ハンドソープ,手指消毒
핸드워시=hand soap,hand wash=ハンドソープ; 손소독제=hand sanitizer=手指消毒液; 바디케어=body care=ボディケア; 발각질제거기=foot file,callus remover=角質リムーバー
각질제거기=callus remover,exfoliator=角質リムーバー; 셀프태닝=self-tanner,self-tanning=セルフタンニング; 족욕제=foot soak=足湯の素; 바스밤=bath bomb=バスボム; 배쓰밤=bath bomb=バスボム
고체비누=bar soap=固形石鹸; 천연비누=natural soap=天然石鹸; 고체샴푸=shampoo bar=固形シャンプー; 바디밀크=body milk=ボディミルク; 바디스프레이=body spray=ボディスプレー; 배스붐=bath bomb=バスボム
샤워젤=shower gel=シャワージェル; 샤워폼=shower foam=シャワーフォーム; 손비누=hand soap=ハンドソープ; 핸드스크럽=hand scrub=ハンドスクラブ; 땀=sweat,deodorant=汗,制汗; 땀냄새=body odor,deodorant=汗臭
체취=body odor=体臭; 샤워=shower=シャワー
# products-beauty-grooming
면도기=razor,shaver=カミソリ,シェーバー; 전기면도기=electric shaver,electric razor=電気シェーバー; 면도날=razor blade=カミソリ,替刃; 면도크림=shaving cream=シェービングクリーム
쉐이빙폼=shaving foam,shaving cream=シェービングフォーム; 셰이빙폼=shaving foam,shaving cream=シェービングフォーム; 제모기=epilator,IPL hair removal=脱毛器
제모크림=hair removal cream=除毛クリーム; 왁싱용품=waxing kit=ブラジリアンワックス,脱毛ワックス; 이발기=hair clippers=バリカン; 바리깡=hair clippers=バリカン; 코털정리기=nose hair trimmer=鼻毛カッター
코털제거기=nose hair trimmer=鼻毛カッター; 눈썹칼=eyebrow razor=眉カミソリ; 발톱깎이=toenail clipper=爪切り; 족집게=tweezers=毛抜き; 귀이개=ear pick,ear wax removal=耳かき
면봉=cotton swab=綿棒; 수염=beard=ひげ,髭; 애프터셰이브=aftershave=アフターシェーブ; 미용도구=grooming tools=美容道具; 제모제=hair removal cream=除毛クリーム
# products-beauty-oral
칫솔=toothbrush,toothbrushes=歯ブラシ; 전동칫솔=electric toothbrush,electric toothbrushes=電動歯ブラシ; 치약=toothpaste=歯磨き粉; 치실=dental floss,floss=デンタルフロス
치간칫솔=interdental brush=歯間ブラシ; 가글=mouthwash=マウスウォッシュ,洗口液; 구강청결제=mouthwash=マウスウォッシュ,洗口液; 구강세정기=water flosser=口腔洗浄器,ジェットウォッシャー
치아미백제=teeth whitening=ホワイトニング; 칫솔살균기=toothbrush sanitizer=歯ブラシ除菌器; 혀클리너=tongue scraper=舌クリーナー,舌ブラシ; 틀니세정제=denture cleaner=入れ歯洗浄剤
칫솔케이스=toothbrush case=歯ブラシケース; 구취제거제=breath freshener,breath spray=口臭ケア; 고체치약=toothpaste tablets=タブレット歯磨き; 이쑤시개=toothpicks=つまようじ
미백치약=whitening toothpaste=ホワイトニング歯磨き粉; 구강스프레이=breath spray,mouth spray=マウススプレー; 교정칫솔=orthodontic toothbrush=矯正用歯ブラシ; 치약분=tooth powder=歯磨き粉
의치=dentures=入れ歯
# products-beauty-devices
고데기=hair straightener,flat iron,curling iron=ヘアアイロン; 고대기=hair straightener,flat iron=ヘアアイロン; 드라이기=hair dryer=ドライヤー; 헤어드라이기=hair dryer=ドライヤー
헤어드라이어=hair dryer=ドライヤー; 피부관리기=facial device,beauty device=美顔器; 미용기기=beauty device=美容機器,美顔器; 뷰티디바이스=beauty device=美顔器,美容機器
갈바닉=galvanic,microcurrent=イオン導入; LED마스크=LED mask,LED face mask=LEDマスク; 진동클렌저=cleansing brush,facial cleansing device=電動洗顔ブラシ; 괄사=gua sha=かっさ
두피마사지기=scalp massager=頭皮マッサージ器,ヘッドスパ
# products-beauty-feminine
생리대=sanitary pad,menstrual pad=ナプキン; 탐폰=tampon=タンポン; 생리컵=menstrual cup=月経カップ; 생리팬티=period underwear=吸水ショーツ; 면생리대=reusable pad,cloth pad=布ナプキン
팬티라이너=panty liner=おりものシート; 여성청결제=feminine wash=デリケートゾーンソープ; 생리=period tracker,menstrual=生理; 생리통=period pain,menstrual cramps=生理痛
# products-beauty-mens
남성화장품=men's skincare=メンズコスメ,メンズスキンケア; 올인원로션=all-in-one moisturizer=オールインワン; 스킨로션=toner and lotion=化粧水,乳液
# products-beauty-inner
이너뷰티=beauty supplement=美容サプリ; 콜라겐=collagen=コラーゲン; 다이어트보조제=weight loss supplement=ダイエットサプリ; 다이어트약=weight loss pill=ダイエットサプリ; 글루타치온=glutathione=グルタチオン
히알루론산=hyaluronic acid=ヒアルロン酸; 콜라겐젤리=collagen jelly=コラーゲンゼリー; 먹는콜라겐=collagen supplement=コラーゲンサプリ; 노폐물=toxins,detox=老廃物; 붓기=swelling,puffiness=むくみ
부종=swelling,edema=むくみ
# products-health-vitamins
영양제=supplement=サプリメント; 비타민=vitamin=ビタミン; 종합비타민=multivitamin=マルチビタミン; 유산균=probiotic=乳酸菌; 프로바이오틱스=probiotic=プロバイオティクス,乳酸菌; 오메가3=omega-3,fish oil=オメガ3
홍삼=red ginseng=紅参,高麗人参; 인삼=ginseng=高麗人参; 건강식품=health food,supplement=健康食品; 건강기능식품=dietary supplement=健康食品,サプリメント; 건기식=dietary supplement=サプリメント
철분제=iron supplement=鉄分サプリ; 칼슘제=calcium supplement=カルシウム; 루테인=lutein=ルテイン; 밀크씨슬=milk thistle=ミルクシスル; 엽산=folic acid,folate=葉酸; 마그네슘=magnesium=マグネシウム
보약=herbal tonic=漢方薬; 녹용=deer antler=鹿茸; 로얄젤리=royal jelly=ローヤルゼリー; 프로폴리스=propolis=プロポリス; 공진단=gongjindan,herbal tonic=拱辰丹,漢方; 새싹보리=barley grass=大麦若葉,青汁
효소=enzyme=酵素; 영양=nutrition=栄養; 면역력=immunity,immune=免疫
# products-health-sports-nutrition
단백질보충제=protein powder=プロテイン; 단백질쉐이크=protein shake=プロテインシェイク; 단백질파우더=protein powder=プロテイン; 프로틴=protein powder,protein shake=プロテイン
프로틴바=protein bar=プロテインバー; 단백질바=protein bar=プロテインバー; 단백질음료=protein drink,protein shake=プロテインドリンク; 크레아틴=creatine=クレアチン; 부스터=pre-workout=プレワークアウト
아미노산=amino acid,BCAA=アミノ酸; 보충제=supplement=サプリメント; 단백질=protein=プロテイン,タンパク質
# products-health-otc
약=medicine,medication=お薬,医薬品; 상비약=over-the-counter,first aid=常備薬; 일반의약품=over-the-counter=市販薬; 진통제=pain reliever,painkiller=鎮痛剤,痛み止め
두통약=pain reliever,headache medicine=頭痛薬; 감기약=cold medicine=風邪薬; 해열제=fever reducer=解熱剤; 소화제=digestive aid,antacid=胃腸薬; 위장약=antacid=胃薬,胃腸薬
지사제=anti-diarrheal=下痢止め; 변비약=laxative=便秘薬; 멀미약=motion sickness=酔い止め; 파스=pain relief patch,pain patch=湿布; 밴드=bandage,adhesive bandage=絆創膏
반창고=bandage,adhesive bandage=絆創膏; 붕대=bandage,gauze=包帯; 연고=ointment=軟膏; 소독약=antiseptic=消毒液; 구급상자=first aid kit=救急箱; 구급함=first aid kit=救急箱
비염약=allergy medicine=鼻炎薬; 수면제=sleep aid=睡眠改善薬; 무좀약=antifungal,athlete's foot=水虫薬; 임신테스트기=pregnancy test=妊娠検査薬; 콘돔=condom=コンドーム
마스크=face mask,respirator=マスク; 치질약=hemorrhoid treatment=痔の薬; 약통=pill organizer,pill box=ピルケース,薬ケース; 약케이스=pill organizer,pill box=ピルケース,薬ケース
감기=cold,colds,flu=風邪; 기침=cough=咳; 두통=headache,headaches,migraine=頭痛; 소화=digestion=消化; 멀미=motion sickness=乗り物酔い,酔い止め; 잇몸약=gum disease medicine=歯茎の薬
항생제=antibiotics=抗生物質; 아스피린=aspirin=アスピリン; 진정제=sedative=鎮静剤; 의약품=medicines=医薬品; 약제=medicine=薬剤; 피임약=birth control pills=ピル,避妊薬
바셀린=petroleum jelly,Vaseline=ワセリン; 좌약=suppository=坐薬; 소염제=anti-inflammatory=消炎剤; 해독제=antidote=解毒剤; 항체=antibody=抗体; 마취제=anesthetic=麻酔薬
스테로이드=steroid=ステロイド; 이뇨제=diuretic=利尿剤; 설사약=diarrhea medicine=下痢止め; 기침약=cough medicine=咳止め; 제산제=antacid=制酸剤; 항암제=anticancer drug=抗がん剤
항히스타민제=antihistamine=抗ヒスタミン剤; 항균제=antibacterial=抗菌剤; 줄기세포=stem cells=幹細胞; 신약=new drugs=新薬; 신약개발=drug discovery=新薬開発; 바이오의약품=biologics=バイオ医薬品
생약=herbal medicine=生薬; 상처=wound care=傷; 화상연고=burn ointment=やけど薬; 알레르기=allergy=アレルギー; 금연=quit smoking=禁煙; 변비=constipation=便秘; 응급처치=first aid=応急処置
몸살=body aches,flu=風邪,体のだるさ; 약품=medicine=薬,医薬品; 치료제=treatment,medicine=治療薬; 두드러기=hives=じんましん; 물집=blister,blisters=水ぶくれ; 코피=nosebleed=鼻血
졸음=drowsiness,sleepiness=眠気
# products-health-monitors
체온계=thermometer=体温計; 체중계=scale,bathroom scale=体重計; 인바디=body composition scale,body fat scale=体組成計; 혈압계=blood pressure monitor=血圧計
혈당계=glucose meter,glucose monitor=血糖値測定器,血糖測定器; 혈당측정기=glucose meter,glucose monitor=血糖値測定器,血糖測定器; 연속혈당측정기=continuous glucose monitor,CGM=持続血糖測定器
산소포화도측정기=pulse oximeter=パルスオキシメーター; 의료기기=medical device=医療機器; 건강측정기=health monitor=健康測定器; 체지방계=body fat scale=体脂肪計; 음주측정기=breathalyzer=アルコールチェッカー
심전도=ECG,EKG=心電図; 청진기=stethoscope=聴診器; 배란테스트기=ovulation test=排卵検査薬; 유전자검사키트=DNA test kit=遺伝子検査キット; 자가검사키트=home test kit,at-home test=検査キット
진단키트=test kit,home test=検査キット; 심전계=ECG monitor=心電計; 맥박계=pulse meter=脈拍計; 산소포화도=blood oxygen=血中酸素; 생체신호=vital signs=バイタルサイン; 인슐린=insulin=インスリン
바이오센서=biosensor=バイオセンサー; 혈압측정기=blood pressure monitor=血圧計; 체지방측정기=body composition scale=体組成計; 체온측정기=thermometer=体温計; 스트레스측정기=stress monitor=ストレス測定器
혈당=blood sugar,glucose=血糖; 당뇨=diabetes=糖尿病; 체중=weight=体重; 혈압=blood pressure=血圧; 체온=body temperature=体温; 맥박=pulse,heart rate=脈拍; 심박수=heart rate=心拍数
# products-health-massage
안마기=massager=マッサージ機,マッサージャー; 마사지기=massager=マッサージ機,マッサージャー; 마사지건=massage gun=マッサージガン; 안마의자=massage chair=マッサージチェア; 발마사지기=foot massager=フットマッサージャー
목마사지기=neck massager=ネックマッサージャー; 어깨마사지기=neck massager,shoulder massager=首肩マッサージャー; 저주파마사지기=TENS unit,EMS=低周波治療器,EMS
찜질팩=heating pad,hot pack=温熱パッド,ホットパック; 찜질기=heating pad=温熱治療器,温熱パッド; 핫팩=hand warmer,heat pack=カイロ; 손난로=hand warmer=カイロ; 아이스팩=ice pack=保冷剤,アイスパック
족욕기=foot bath,foot spa=フットバス; 좌훈기=steam seat=よもぎ蒸し; 자세교정기=posture corrector=姿勢矯正; 보호대=brace,support=サポーター; 무릎보호대=knee brace,knee sleeve=膝サポーター
손목보호대=wrist brace,wrist support=手首サポーター; 허리보호대=back brace=腰サポーター,腰痛ベルト; 복대=back brace,belly band=腹帯,腰痛ベルト
압박스타킹=compression socks,compression stockings=着圧ソックス; 휠체어=wheelchair=車椅子; 지팡이=cane,walking stick=杖,ステッキ; 목발=crutch,crutches=松葉杖
보행기=walker,rollator=歩行器,歩行車; 실버카=rollator,walker=シルバーカー; 의족=prosthetic leg=義足; 보행보조기=walker,rollator=歩行器; 효자손=back scratcher=孫の手
종아리마사지기=calf massager=ふくらはぎマッサージャー; 반신욕기=portable sauna=足温器; 온열기=heating pad=温熱器; 부항=cupping=カッピング; 지압매트=acupressure mat=指圧マット
적외선조사기=infrared lamp,red light therapy=赤外線治療器; 무릎=knee=膝; 발목=ankle=足首; 손목=wrist=手首; 어깨=shoulder=肩; 목통증=neck pain=首の痛み; 근육=muscle,muscles=筋肉
근육통=muscle pain,sore muscles=筋肉痛; 피곤=fatigue,tiredness=疲れ
# products-health-sleep
안대=sleep mask,eye mask=アイマスク; 수면안대=sleep mask,eye mask=アイマスク; 귀마개=earplugs=耳栓; 코골이방지기=anti-snoring=いびき防止; 코골이밴드=anti-snoring,nasal strips=いびき防止
수면용품=sleep aid,sleep product=睡眠グッズ; 경추베개=cervical pillow,neck pillow=首枕,ストレートネック枕; 백색소음기=white noise machine=ホワイトノイズマシン
수면유도제=sleep aid,melatonin=睡眠サプリ,睡眠改善薬; 수면영양제=sleep supplement,sleep aid=睡眠サプリ; 슬립테크=sleep tech=スリープテック; 수면=sleep=睡眠; 잠=sleep=睡眠; 숙면=sleep=睡眠
불면증=insomnia=不眠; 불면=insomnia,sleep=不眠; 낮잠=nap=昼寝; 백색소음=white noise=ホワイトノイズ,環境音; 코골이=snoring,anti-snoring=いびき; 악몽=nightmare,nightmares=悪夢
새소리=bird sounds,nature sounds=鳥の声,自然音; 빗소리=rain sounds=雨音
# products-health-vision
안약=eye drops=目薬; 인공눈물=artificial tears,eye drops=人工涙液,目薬; 눈마사지기=eye massager=アイマッサージャー,目元マッサージャー; 온열안대=heated eye mask=ホットアイマスク
눈영양제=eye supplement,eye vitamins=目のサプリ; 눈건강=eye health=目の健康; 눈관리=eye care=アイケア; 눈피로=eye strain=眼精疲労
# products-health-contacts
렌즈=contact lens,contact lenses,contacts=コンタクトレンズ; 콘택트렌즈=contact lens,contact lenses,contacts=コンタクトレンズ; 컬러렌즈=colored contacts=カラコン
서클렌즈=circle lenses,colored contacts=サークルレンズ,カラコン; 렌즈세척액=contact lens solution=コンタクト洗浄液; 렌즈통=contact lens case=コンタクトケース
렌즈세척기=contact lens cleaner=コンタクト洗浄器
# products-health-hangover
숙취해소제=hangover cure,hangover=二日酔い; 숙취해소음료=hangover drink,hangover=二日酔い; 숙취=hangover=二日酔い; 숙취해소=hangover relief,hangover cure=二日酔い対策
숙취해소젤리=hangover jelly=二日酔い対策ゼリー; 숙취해소환=hangover pills=二日酔い対策サプリ
# products-health-hearing
보청기=hearing aid=補聴器; 청각장애인=deaf,hard of hearing=聴覚障害; 난청=hearing loss=難聴
# products-health
네블라이저=nebulizer=ネブライザー,吸入器; 산소발생기=oxygen concentrator=酸素濃縮器; 산소캔=canned oxygen=酸素缶; 알약케이스=pill organizer,pill box=ピルケース
약달력=medication organizer,pill organizer=お薬カレンダー; 저주파치료기=TENS unit,muscle stimulator=低周波治療器; 의료용침대=hospital bed=介護ベッド; 전동침대=adjustable bed=電動ベッド
욕창방지방석=pressure relief cushion=床ずれ防止クッション; 의수=prosthetic arm,prosthetics=義手; 보조기구=assistive device=補助器具,福祉用具; 안전손잡이=grab bar=手すり
성인용기저귀=adult diapers,incontinence=大人用おむつ,介護用おむつ; 요실금팬티=incontinence underwear=尿漏れパンツ; 요실금패드=incontinence pads=尿漏れパッド
거북목교정기=posture corrector=姿勢矯正,ストレートネック; 발목보호대=ankle brace=足首サポーター; 교정밴드=posture corrector=姿勢矯正ベルト
실버용품=senior products,products for seniors=介護用品,シニア用品; 노인용품=senior products,products for seniors=介護用品; 의료용품=medical supplies=医療用品
의료기구=medical instruments=医療器具; 주사기=syringe=注射器; 주사침=injection needle=注射針; 거즈=gauze=ガーゼ; 지혈=hemostasis=止血; 지혈제=hemostatic=止血剤; 의수족=prosthetic limbs=義肢
보조기=orthosis,brace=補助器具,装具; 수술복=surgical gown=手術着; 흡입기=inhaler=吸入器; 심장제세동기=defibrillator=除細動器,AED; 제세동기=defibrillator=除細動器,AED
인공심장=artificial heart=人工心臓; 부항기=cupping set=カッピング; 쑥뜸기=moxibustion device=お灸; 수액=IV fluid=点滴; 메스=scalpel=メス; 헬스케어=healthcare=ヘルスケア
헬스테크=health tech=ヘルステック; 바이오헬스=biohealth=バイオヘルス; 재활기구=rehabilitation equipment=リハビリ機器; 재활기기=rehabilitation equipment=リハビリ機器
# products-beauty
미용용품=beauty tools,beauty supplies=美容グッズ; 뷰티=beauty=ビューティー,美容; K뷰티=K-beauty,Korean skincare=韓国コスメ; 코스메틱=cosmetics=コスメ
`;
export default words;
