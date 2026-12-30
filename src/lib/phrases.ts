import { phraseOf } from "./grammar.ts";
import { negationOf } from "./negation.ts";

export type AbroadLanguage = "en" | "ja";
export type Terms = Record<AbroadLanguage, string[]>;

// Descriptions rather than nouns: 빨리 마르는 is "quick-dry" abroad, 씨 없는 "seedless".
// One a line, the first that fits wins: Korean pattern = English, … = Japanese, …
const table = (text: string): [RegExp, Terms][] =>
  text.trim().split("\n").map((line) => {
    const [korean, en, ja] = line.split(" = ");
    return [new RegExp(korean), { en: en.split(","), ja: ja.split(",") }];
  });

/** What a thing is like or does. */
const TRAITS = table(String.raw`
(스스로|자동으로|알아서) ?물 ?(을 )?(주|줘) = self-watering = 自動水やり,自動給水,セルフウォータリング
양 ?(이 )?많은 = heavy flow = 多い日
돌 ?(이 )?지난 = one-year-old,1-year-old,12 months = 1歳
당 ?(을 )?(줄|낮) = low sugar,low-sugar,cut sugar = 糖質オフ,糖質制限,低糖質
(스스로|저절로|자동으로|알아서) ?청소 = self-cleaning = 自動洗浄,自動お掃除
(스스로|자동으로) ?꺼지 = auto shut-off,automatic shut-off = 自動オフ,自動消灯
데워지 = self-heating,heated = 自動で温まる,加熱式
물에 녹 = water-soluble,dissolvable,dissolves = 水に溶ける
물에 뜨 = floating,floats = 水に浮く
잘 ?드는 = sharp,sharpest = よく切れる,切れ味
잘 굴러 = smooth-rolling,smooth rolling,rolls smoothly = スムーズ,走行性
뚫 = unclog,unclogging,drain cleaning = 詰まり
막힌 = clogged,blocked = 詰まり
막히는 = traffic,congested = 渋滞,混雑
낮에 = daytime,daycare = 日中,昼間
잠[겼긴] = locked out,lockout = 鍵開け,閉め出し
물어뜯 = aggressive chewers,heavy chewers,chewers = 噛み癖,よく噛む
남은|남는 = leftover,surplus,unused,spare = 余った,残り,使わない
버려[진지]|버린|버리는 = discarded,reclaimed,upcycled = 廃棄,捨てられ
흩어진 = scattered,all in one place = 散らばった,バラバラ
모르는 = beginners,no experience = 初心者,知識がなくても
홀로 (지내|사는|계) = living alone = 一人暮らし,独居
목 ?(이 )?아[프픈플] = neck pain,sore neck = 首の痛み,首が痛い,首こり
허리 ?(가 )?아[프픈플] = back pain,bad back = 腰痛
키 ?(가 )?작은 = petite,short people = 小柄,低身長
키 ?(가 )?큰 = tall people,for tall = 高身長,背が高い
키 ?(가 )?크는 = growth,grow taller = 身長,成長
발 ?볼|볼 ?(이 )?넓은 = wide feet,wide fit,wide width = 幅広
발 ?(이 )?큰 = big feet,large sizes = 大きいサイズ
손 ?(이 )?작은 = small hands = 手が小さい
살 ?(이 )?빠지 = weight loss,slimming = ダイエット,痩せる
잠 ?(이 )?(잘 )?오|잘 자 = sleep,sleep aid = 眠れる,安眠,快眠
비 ?오는 = rainy days,rain = 雨の日
눈 ?오는 = snow,snowy = 雪の日
먹을 수 있 = edible = 食べられる
(씻|빨|세탁할|물세탁할) ?수 있|씻을 수 있 = washable,machine-washable = 洗える,丸洗い
접을 수 있|접히|접는 = folding,foldable,collapsible = 折りたたみ,折り畳み
다시 쓰|다시 쓸|여러 번 쓰|재사용 = reusable,refillable = 繰り返し使える,再利用
들고 다니|가지고 다니|갖고 다니|휴대하기 = portable,travel-size,on the go = 持ち運び,携帯
차고 다니|몸에 차 = wearable = 装着,ウェアラブル
혼자 (사는|살) = living alone,small apartment = 一人暮らし
혼자 = solo,for one = 一人で,ひとり
집에서 = at home,at-home = 自宅で,おうちで
찾아가|찾아오|방문하 = mobile,at-home,in-home,house call = 出張,訪問
직접 만드|직접 만들 = make your own,DIY,do-it-yourself = 手作り,DIY
한 ?손으로 = one-handed,one hand = 片手
한 ?번에 = all-in-one,at once = 一度に,オールインワン
오래 = long-lasting,durable = 長持ち
함께|같이 = together,with friends,group = 一緒に
빌려|빌리 = rental,rent = レンタル,借りる
나눠|나누어|나누는 = shared,sharing,split = シェア
색 ?(이 )?(변하|바뀌) = color-changing,changes color = 色が変わる
소리 ?(가 )?나 = musical,with sound = 音が出る
빛나|빛이 나|반짝 = light-up,glowing,glow = 光る
순한|순하 = gentle,sensitive,hypoallergenic,mild = 低刺激,敏感肌,肌にやさしい
마르 = quick-dry,quick-drying,fast-drying = 速乾,乾きやすい
편한|편안 = comfortable,comfort = 快適,楽
도톰|두꺼|두툼 = thick,thickest = 厚手,厚い
얇 = thin,slim = 薄型,薄い
부드러 = soft,softest = 柔らか,やわらか
푹신|폭신 = cushioned,plush,soft = ふかふか,ふわふわ
따뜻 = warm,warmest = 暖か,あったか
빠른|빨리|신속 = fast,quick = 速い,早い,スピード
시원 = cooling,breathable = 涼しい,ひんやり
가벼 = lightweight,lightest = 軽い,軽量
튼튼|질긴 = durable,sturdy = 丈夫,耐久
보온 = insulated,keeps drinks hot = 保温
보냉 = insulated,keeps drinks cold = 保冷
바삭 = crispy,crunchy = サクサク,カリカリ
쫄깃|쫀득 = chewy = もちもち
고소한 = nutty,savory = 香ばしい
조용 = quiet,silent = 静か,静音
매운|매콤|얼큰 = spicy = 辛い,激辛
달콤|단맛 = sweet = 甘い
새콤|상큼 = sour,tangy = 酸っぱい
짭짤 = salty,savory = 塩味
진한 = rich,strong,bold = 濃い,濃厚
담백 = light,plain = あっさり
신선|싱싱 = fresh,freshest = 新鮮
맛있 = delicious,tasty,best-tasting = おいしい,美味しい
재미있|재밌 = fun,entertaining = 楽しい,面白い
설레 = romantic,swoon-worthy = ときめく,胸キュン
꾸덕 = thick,fudgy,creamy = 濃厚,ねっとり
깊이 ?있|사려 깊 = in-depth,insightful,thoughtful = 深い,掘り下げ
진지한 = serious = 真剣
젊은 = young,younger = 若い
얇아 = thinning = 薄毛,薄く
(건강|몸)에 좋은|건강한 = healthy,healthier,nutritious = ヘルシー,健康的,体にいい
향기|향 ?(이 )?(나|좋) = scented,fragrant = 香り,いい匂い
촉촉 = moist,hydrating,moisturizing = しっとり,保湿
뽀송 = dry,quick-dry = サラサラ,さらさら
귀여|귀엽 = cute,adorable = かわいい,可愛い
예쁜|이쁜 = pretty,cute,stylish = かわいい,おしゃれ,きれい
멋진|세련 = stylish,sleek = おしゃれ,スタイリッシュ
쉬운|쉽|간단|간편 = easy,easy-to-use,simple = 簡単,使いやすい,手軽
안전한 = safe,safest = 安全
좁은 = small space,small spaces,compact = 狭い,省スペース
넓은 = spacious,wide = 広い
늘어나 = stretchy,stretch,expandable = 伸びる,ストレッチ
썩는|썩어|분해되 = biodegradable,compostable = 生分解,土に還る
녹는 = dissolvable,dissolving = 溶ける
붙이|붙는 = stick-on,adhesive,patch = 貼る
뿌리는 = spray,spray-on = スプレー
바르는 = topical,cream = 塗る
마시|마실 = drinkable,drink = 飲む,飲める
씹 = chewable,gummy = 噛む,チュアブル
입는 = wearable = 着る,ウェアラブル
날아|나는 = flying = 空飛ぶ
말하는 = talking,voice = しゃべる,話す
움직이 = moving,interactive = 動く
추운|추울 = cold weather,winter = 寒い,防寒
더운|더울 = hot weather,cooling = 暑い,暑さ対策
바쁜 = busy = 忙しい
외로운 = lonely,loneliness = 寂しい,孤独
(?<!값)싼|저렴한|값싼 = cheap,affordable,budget = 安い,格安,コスパ
비싼 = luxury,premium,high-end = 高級
무거운|무겁고 = heavy,bulky = 重い,重量
어려운|힘든 = difficult,hard,tough = 難しい,大変
체[했한] = indigestion,upset stomach = 消化不良,胃もたれ
아[프픈플] = pain,painful,sore = 痛み,痛い
작은 = small,mini,compact = 小さい,小型,コンパクト
큰 = large,big,oversized = 大きい,大型
짧은 = short = 短い,ショート
긴 = long = 長い,ロング
밝은 = bright = 明るい
차가운 = cold,iced,chilled = 冷たい
뜨거운 = hot = 熱い
오래된|낡은 = old,vintage = 古い
`);

/** What it does not do: 물에 안 젖는, 미끄러지지 않는. */
const NEGATIVES = table(String.raw`
(땀|습기).*차 = breathable,moisture-wicking,sweat-wicking = 蒸れない,蒸れにくい,通気性
때.*타 = stain-resistant,dirt-resistant = 汚れにくい
(햇빛|햇볕|피부).*타 = sun protection,UV protection = 日焼けしない,日焼け止め
불.*타 = fireproof,flame-resistant,fire-resistant = 燃えない,難燃,不燃
빛.*들어 = blackout,light-blocking = 遮光
털.*붙 = hair-resistant,fur-resistant,pet hair = 毛がつかない,毛がつきにくい
벌레.*(꼬이|생기) = pest-proof,bug-proof,insect-proof = 虫がわかない,虫を寄せ付けない
모기|물리 = mosquito repellent,bug repellent = 蚊に刺されない,虫除け
세균 = antibacterial,antimicrobial = 抗菌
보풀 = pill-resistant,anti-pilling = 毛玉になりにくい,毛玉防止
흘러내리 = non-slip,stay-put = ずれない,ずり落ちない
줄어|줄지 = shrink-resistant,preshrunk = 縮まない,縮みにくい
눌러붙|눌어붙|들러붙 = non-stick,nonstick = 焦げ付かない,くっつかない
튀 = splatter-proof,no-splatter,splash-proof = 飛び散らない,はねない
속.*쓰리|쓰린 = low-acid,gentle on the stomach,stomach-friendly = 胃に優しい
눈.*(시리|시린|맵|매운) = tear-free,no-tears = 目にしみない
티.*나 = undetectable,natural-looking,invisible = バレない,目立たない
담배|피우 = smoke-free,non-smoking = 禁煙,タバコを吸わない
마시 = non-drinking,sober,alcohol-free = お酒を飲まない
어지러|어지럽|멀미 = anti-nausea,motion sickness = 酔わない,酔い止め
떨어지 = stays on,strong adhesive = 剥がれない,落ちない
삐걱 = squeak-free,no squeak,noise-free = きしまない,きしみにくい
연기 = smokeless,smoke-free = 無煙,煙が出ない
허리.*좋 = back pain,bad back = 腰痛
찍히 = no tracking,leak-proof = 足跡がつかない
조이 = no-pull,choke-free,no choke = 苦しくない,締め付けない
뜨는|들뜨 = cake-free,no flaking,seamless = 浮かない,粉吹きしない
생기 = resistant,prevents,prevent = できにくい,防止
고장 = durable,reliable = 壊れない,壊れにくい
배고프|고픈 = filling = 腹持ち
붓 = anti-swelling,compression = むくまない,むくみにくい
뭉치 = clump-free = ダマにならない,固まらない
젖 = waterproof,water-resistant,water resistant = 防水,撥水,濡れない,水に強い
찢 = tear-resistant,rip-resistant,won't tear = 破れにくい,破れない
깨지 = shatterproof,unbreakable,shatter-resistant = 割れない,割れにくい
미끄 = non-slip,slip-resistant,anti-slip = 滑り止め,滑りにくい
뒤집 = windproof,wind-resistant = 耐風,風に強い
김.*서리|서리 = anti-fog,fog-free,fogless = 曇らない,曇り止め,くもり止め
곰팡이 = mold-resistant,mildew-resistant = カビない,カビにくい,防カビ
녹 = melt-proof,rust-proof,rust-resistant = 溶けない,錆びない,錆びにくい
타지|끈적 = non-stick,nonstick = 焦げ付かない,べたつかない
늘어 = non-stretch,keeps its shape = 伸びにくい,型崩れしにくい
구겨|구김 = wrinkle-free,wrinkle-resistant = シワになりにくい,ノーアイロン
맵|매운 = mild,not spicy = 辛くない,甘口
냄새 = odorless,odor-free,odor control = 無臭,防臭,消臭
소음|시끄|소리 = quiet,silent,noiseless = 静音,静か
따가|아프|아픈 = gentle,non-irritating,painless,pain-free = 痛くない,痛くなりにくい,柔らか
먼지 = lint-free,dust-free,low-lint = 紙粉が少ない,ホコリが出にくい
터지 = burst-proof,puncture-proof = 破裂しない,パンクしない
막히 = clog-free,anti-clog,anti-clogging = 詰まらない,詰まりにくい
번지|번짐 = smudge-proof,smudge-free,smear-proof = にじまない,滲まない
지워지 = long-wear,smudge-proof,transfer-proof = 落ちない,落ちにくい
묻 = transfer-proof,stain-resistant = 色移りしない,付かない
식지|식는 = insulated,keeps hot = 冷めない,保温
덥|더운 = breathable,cooling = 暑くない,涼しい
춥|추운 = warm,insulated = 寒くない,暖かい
부러지|휘지|휘는 = unbreakable,durable = 折れない,折れにくい
새지|새는|흘리|쏟아지|쏟|흐르 = leakproof,leak-proof,spill-proof,no-spill = 漏れない,こぼれない
넘어지|쓰러지 = anti-tip,stable = 倒れない,倒れにくい
흔들리 = stable,wobble-free,stabilized = 揺れない,ぐらつかない
엉키|꼬이 = tangle-free,no-tangle = 絡まない,絡まりにくい
살 ?안? ?찌|살찌 = low-calorie,guilt-free = 太らない,低カロリー
취하 = non-alcoholic,alcohol-free = 酔わない,ノンアルコール
변색|바래|변하 = tarnish-resistant,fade-resistant,tarnish-free = 変色しない,色あせない
시들|죽 = preserved,everlasting,low-maintenance = 枯れない,枯れにくい
상하|썩 = shelf-stable,long-lasting = 腐らない,日持ち
무거|무겁 = lightweight = 軽い,軽量
뜨거|뜨겁 = cool-touch,stay-cool = 熱くない
달지|단 = unsweetened,low-sugar,less sweet = 甘くない,甘さ控えめ
짜지|짠 = low-sodium,less salty = 減塩,しょっぱくない
보이 = invisible,hidden,no-show = 見えない,目立たない
비치 = opaque,not see-through = 透けない
잃어버리 = tracker,trackers,anti-loss = なくさない,紛失防止
졸리|졸린 = non-drowsy = 眠くならない
건조하|당기|땅기 = hydrating,non-drying = 乾燥しない,つっぱらない
답답 = breathable,lightweight = 苦しくない
벗겨지 = stays on,non-slip = 脱げない
끊어지 = unbreakable,durable = 切れない
긁히 = scratch-resistant,scratch-proof = 傷がつかない,傷つきにくい
기다리 = no wait,skip the line = 待たない,待ち時間なし
씻|헹구 = no-rinse,rinse-free = 洗い流さない,すすぎ不要
빠지|날리 = non-shedding,low-shedding,lint-free = 抜け毛が少ない,抜けにくい
`);

/** What it does without, where another language has its own word: 씨 없는, 수수료 없는. */
const MISSING = table(String.raw`
^씨(앗)?$ = seedless = 種なし
^뼈$ = boneless = 骨なし
^카페인$ = decaf,caffeine-free = カフェインレス,デカフェ,ノンカフェイン
^날개$ = bladeless = 羽根なし
^연기$ = smokeless,smoke-free = 無煙,煙が出ない
^(줄|선|케이블|전선)$ = cordless,wireless = コードレス,ワイヤレス
^광고$ = ad-free,no ads,without ads = 広告なし
^와이어$ = wireless bra,wire-free,wirefree = ノンワイヤー
^수수료$ = no fee,no fees,commission-free,zero-fee = 手数料無料,手数料なし
^약정$ = no contract,no-contract = 契約期間なし,縛りなし
^보증금$ = no deposit = 敷金なし,保証金なし
^(회원)?가입$ = no sign-up,without signing up = 登録不要
^인터넷$ = offline = オフライン
^전기$ = non-electric,off-grid,without electricity = 電気不要
^물$ = waterless,no-rinse = 水なし,水不要
^불$ = flameless = 火を使わない
^(배터리|건전지)$ = battery-free,without batteries = 電池不要
^(구멍|타공|못)$ = no-drill,drill-free,without drilling = 穴あけ不要,釘不要
^(사람|직원)$ = unmanned,unstaffed,self-service = 無人
^(대기|기다림)$ = no wait,skip the line = 待ち時間なし
^케이지$ = cage-free = ケージフリー
^(봉제선|재봉선)$ = seamless = シームレス,縫い目なし
^(라벨|태그)$ = tagless,label-free = タグなし,ラベルレス
^쓰레기$ = zero-waste,zero waste = ゼロウェイスト,ゴミが出ない
^포장(지)?$ = package-free,zero-waste = 包装なし,量り売り
^통증$ = painless,pain-free = 痛くない,無痛
^(자국|잔여물)$ = residue-free,no-show = 跡が残らない
^향(료)?$ = fragrance-free,unscented = 無香料
^설탕$ = sugar-free,no sugar,unsweetened = 砂糖不使用,無糖,シュガーレス
^(알코올|알콜)$ = alcohol-free,non-alcoholic = ノンアルコール,アルコールフリー
^밀가루$ = flourless,gluten-free = 小麦粉不使用,グルテンフリー
^글루텐$ = gluten-free = グルテンフリー
^(유당|우유|유제품)$ = dairy-free,lactose-free = 乳製品不使用,ラクトースフリー
^(계란|달걀)$ = egg-free = 卵不使用
^(견과류|땅콩)$ = nut-free = ナッツ不使用
^(색소)$ = dye-free,no artificial colors = 着色料不使用,無着色
^방부제$ = preservative-free = 防腐剤不使用
^첨가물$ = additive-free,no additives = 無添加
^(동물)?실험$ = cruelty-free = クルエルティフリー
^자극$ = gentle,non-irritating,hypoallergenic = 低刺激
^끈적임$ = non-greasy,non-sticky = ベタつかない,べたつかない
^번짐$ = smudge-proof,smudge-free = にじまない
^김 ?서림$ = anti-fog,fog-free,fogless = 曇らない,曇り止め,くもり止め
^정전기$ = anti-static,static-free = 静電気防止
^환경호르몬$ = BPA-free = BPAフリー
^플라스틱$ = plastic-free = プラスチックフリー,脱プラ
^탄수화물$ = low-carb,no-carb,zero-carb = 低糖質,糖質オフ
^지방$ = fat-free,low-fat = 無脂肪,低脂肪
^칼로리$ = zero-calorie,calorie-free = カロリーゼロ
^국물$ = brothless,dry noodles = 汁なし
^이자$ = interest-free,0% = 無利子,無利息
^(소음|소리)$ = quiet,silent,noiseless = 静音,静か
^냄새$ = odorless,odor-free,odor control = 無臭,防臭,消臭
^먼지$ = lint-free,dust-free,low-lint = 紙粉が少ない,ホコリが出にくい
^스트레스$ = stress-free = ストレスフリー
^당(분|류)?$ = sugar-free,low-sugar,low sugar = 低糖質,糖質オフ,無糖
^백탁$ = no white cast,without white cast,invisible = 白浮きしない,白浮きなし,白くならない
^조건$ = no minimum,no requirements,unconditional = 条件なし,無条件
^착수금$ = contingency,no upfront,no win no fee = 着手金無料,着手金なし
^(지식|경험)$ = no experience,without experience,beginners = 未経験,知識がなくても,初心者
^장비$ = no equipment,equipment provided = 手ぶら,道具不要
`);

// What describes a noun ends in ㄴ or ㄹ: 마르는, 매운, 안 단, 막힌, 아플.
const DESCRIBES = new Set([4, 8]);

const DIGITS = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
// A number with what it counts: 4인용, 75인치, 1박2일.
const COUNTS: [RegExp, (n: string, word: string) => Terms][] = [
  [/^(\d+)인분$/, (n, w) => ({ en: n === "1" ? ["single-serving", "single serving", "for one"] : [`serves ${n}`, `for ${w}`], ja: [`${n}人前`, `${n}人分`] })],
  [/^(\d+)인용?$/, (n, w) => ({ en: [`${n}-person`, `${w}-person`, `for ${n}`, `for ${w}`], ja: [`${n}人用`, `${n}人`] })],
  [/^(\d+)인승$/, (n, w) => ({ en: [`${n}-seater`, `${n}-passenger`, `${w}-seat`, ...(n === "7" ? ["three-row", "third-row"] : [])], ja: [`${n}人乗り`] })],
  [/^(\d+)명$/, (n) => ({ en: [`${n} people`, `${n} guests`, `${n}-person`], ja: [`${n}名`, `${n}人`] })],
  [/^(\d+)회$/, (n) => ({ en: [`${n} sessions`, `${n}-session`], ja: [`${n}回`] })],
  [/^(\d+)성급$/, (n, w) => ({ en: [`${n}-star`, `${w}-star`], ja: [`${n}つ星`] })],
  [/^(\d+)도어$/, (n, w) => ({ en: [`${n}-door`, `${w}-door`], ja: [`${n}ドア`] })],
  [/^(\d+)[세살]$/, (n, w) => ({ en: [`${n}-year-old`, `${w}-year-old`, `age ${n}`], ja: [`${n}歳`] })],
  [/^(\d+)대$/, (n) => ({ en: [`in your ${n}s`, `in their ${n}s`], ja: [`${n}代`] })],
  [/^(\d+)인치$/, (n) => ({ en: [`${n}-inch`], ja: [`${n}インチ`, `${n}型`, `${n}V型`] })],
  [/^(\d+)분$/, (n, w) => ({ en: [`${n}-minute`, `${w}-minute`], ja: [`${n}分`] })],
  [/^(\d+)시간?$/, (n, w) => ({ en: [`${n}-hour`, `${w}-hour`, ...(n === "24" ? ["24/7"] : [])], ja: [`${n}時間`] })],
  [/^(\d+)박(?:\s?\d+일)?$/, (n, w) => ({ en: n === "1" ? ["overnight", "one-night", "weekend"] : [`${n}-night`, `${w}-night`], ja: [`${n}泊`] })],
  [/^(\d+)일$/, (n, w) => ({ en: n === "1" ? ["daily", "one-day"] : [`${n}-day`, `${w}-day`], ja: [`${n}日`] })],
  [/^(\d+)주$/, (n, w) => ({ en: [`${n}-week`, `${w}-week`], ja: [`${n}週間`] })],
  [/^(\d+)(?:개월|달)$/, (n, w) => ({ en: [`${n}-month`, `${w}-month`], ja: [`${n}ヶ月`, `${n}か月`, `${n}カ月`] })],
  [/^(\d+)년$/, (n, w) => ({ en: [`${n}-year`, `${w}-year`], ja: [`${n}年`] })],
  [/^(\d+)단계$/, (n, w) => ({ en: [`${n}-step`, `${w}-step`, ...(n === "2" ? ["two-factor", "2FA"] : [])], ja: [`${n}段階`, ...(n === "2" ? ["二段階"] : [])] })],
  [/^(\d+)대1$/, (n, w) => ({ en: n === "1" ? ["one-on-one", "1-on-1"] : [`${n}:1`, `${w}-on-one`, "semi-private"], ja: [`${n}対1`, ...(n === "1" ? ["マンツーマン"] : [])] })],
];

/** How another language counts: 4인용 is "4-person" and 4人用. */
export function countAbroad(word: string, language: AbroadLanguage): string[] | null {
  for (const [count, say] of COUNTS) {
    const n = word.match(count)?.[1];
    if (n) return say(n, DIGITS[Number(n)] ?? n)[language];
  }
  return null;
}

/** How another language says a described feature; null for a noun, or when it is unknown. */
export function describeAbroad(
  phrase: string,
  language: AbroadLanguage,
  translate: (noun: string) => string[] | null,
): string[] | null {
  if (!/[가-힣]$/.test(phrase) || !DESCRIBES.has((phrase.charCodeAt(phrase.length - 1) - 0xac00) % 28)) return null;
  const lacking = phrase.match(/^(\S+?)(?:이|가)? (없는|적은|안 (?:들어간|들어가는|넣은|쓴))$/);
  if (lacking) {
    const [, noun, how] = lacking;
    const special = MISSING.find(([re]) => re.test(noun))?.[1][language];
    if (special) return special;
    return translate(noun)?.flatMap((t) =>
      how === "적은"
        ? language === "en" ? [`low-${t}`, `less ${t}`] : [`低${t}`, `${t}控えめ`, `${t}が少ない`]
        : language === "en" ? [`${t}-free`, `no ${t}`, `without ${t}`] : [`${t}不使用`, `${t}なし`, `${t}フリー`, `無${t}`, `${t}のない`],
    ) ?? null;
  }
  const list = negationOf(phrase) ? NEGATIVES : phraseOf(phrase) ? TRAITS : null;
  return list?.find(([re]) => re.test(phrase))?.[1][language] ?? null;
}
