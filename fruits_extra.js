// =====================================================
// ふざけ農園の観察ノート — 追加果物パック (No.22〜No.63 / 全42種追加 → 計63種)
// =====================================================

(function () {
  const EXTRA_FRUITS = [
    // ===================================================
    // 新・ゆるかわ脱力系 (14種: No.22〜No.35)
    // ===================================================
    {
      id: 'hoppe-ringo',
      no: '22',
      name: 'ほっぺ落ちそうりんご',
      category: 'yurukawa',
      rarity: 1,
      sugar: '15度（ほっぺ級）',
      silliness: '★★☆☆☆',
      reaction: '「おいしすぎてほっぺたが…うにゅ〜」',
      note: '自分の甘さにうっとりしすぎて、ほっぺが重力に負けて地面スレスレまで垂れ下がってしまった幸せりんご。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="ほっぺ落ちそうりんご">
          <ellipse cx="60" cy="102" rx="38" ry="8" fill="rgba(58,49,42,0.12)"/>
          <path d="M60 32 Q62 20 68 16" fill="none" stroke="#6c5138" stroke-width="3" stroke-linecap="round"/>
          <path d="M62 22 Q76 14 82 24 Q70 30 62 24" fill="#69a75c" stroke="#3a312a" stroke-width="2.2"/>
          <!-- 本体＋垂れたほっぺ -->
          <path d="M60 34 C40 28 28 44 30 64 C22 72 18 92 32 98 C44 102 52 94 60 92 C68 94 76 102 88 98 C102 92 98 72 90 64 C92 44 80 28 60 34 Z" fill="#f06262" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <ellipse cx="34" cy="84" rx="11" ry="9" fill="#ff9eb0" opacity="0.85"/>
          <ellipse cx="86" cy="84" rx="11" ry="9" fill="#ff9eb0" opacity="0.85"/>
          <path d="M44 58 Q49 63 54 58" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M66 58 Q71 63 76 58" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M55 70 Q60 76 65 70" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'nobiru-younashi',
      no: '23',
      name: 'のび〜る洋なし',
      category: 'yurukawa',
      rarity: 1,
      sugar: '12度（背伸び甘さ）',
      silliness: '★★☆☆☆',
      reaction: '「う〜ん…よく寝たぁ〜…」',
      note: '朝起きるたびにグーンと縦に伸びてしまい、だんだん細長くなってきている洋なし。のびをしている間は機嫌がいい。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="のび〜る洋なし">
          <ellipse cx="60" cy="103" rx="28" ry="7" fill="rgba(58,49,42,0.12)"/>
          <!-- バンザイしてる腕 -->
          <path d="M46 44 Q32 28 36 16" fill="none" stroke="#3a312a" stroke-width="3" stroke-linecap="round"/>
          <path d="M74 44 Q88 28 84 16" fill="none" stroke="#3a312a" stroke-width="3" stroke-linecap="round"/>
          <!-- ひょろ長い洋なし -->
          <path d="M60 22 C49 22 45 36 44 54 C42 70 34 80 38 92 C42 100 78 100 82 92 C86 80 78 70 76 54 C75 36 71 22 60 22 Z" fill="#cde378" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M60 22 L62 12" stroke="#6c5138" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M50 48 Q54 44 58 48" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M62 48 Q66 44 70 48" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
          <ellipse cx="60" cy="59" rx="5" ry="6.5" fill="#f08282" stroke="#3a312a" stroke-width="2"/>
          <text x="86" y="42" font-size="11" fill="#6f6257" font-family="Yomogi, sans-serif">ふぁ〜</text>
        </svg>`
    },
    {
      id: 'kotatsumuri-mikan',
      no: '24',
      name: 'こたつむりみかん',
      category: 'yurukawa',
      rarity: 1,
      sugar: '14度（あったか）',
      silliness: '★★★☆☆',
      reaction: '「コタツごと移動すれば無敵だよね…」',
      note: 'コタツから出たくなさすぎて、ついにコタツ布団を殻にして背負う進化をとげたみかん。移動速度は時速3cm。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="こたつむりみかん">
          <ellipse cx="60" cy="96" rx="46" ry="10" fill="rgba(58,49,42,0.14)"/>
          <!-- みかんの顔（前にちょこん） -->
          <circle cx="34" cy="74" r="18" fill="#f7a440" stroke="#3a312a" stroke-width="2.7"/>
          <path d="M27 72 Q30 75 33 72 M38 72 Q41 75 44 72" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M33 79 Q36 82 39 79" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="26" cy="77" rx="3" ry="1.8" fill="#f07b6e" opacity="0.6"/>
          <!-- コタツ布団の殻 -->
          <path d="M44 88 C42 52 58 38 78 38 C98 38 108 58 104 88 Z" fill="#e86e66" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- チェック柄 -->
          <line x1="60" y1="42" x2="58" y2="88" stroke="#fff0c9" stroke-width="2.4" opacity="0.7"/>
          <line x1="82" y1="40" x2="84" y2="88" stroke="#fff0c9" stroke-width="2.4" opacity="0.7"/>
          <line x1="46" y1="64" x2="103" y2="64" stroke="#fff0c9" stroke-width="2.4" opacity="0.7"/>
          <!-- 天板 -->
          <rect x="52" y="32" width="46" height="9" rx="3" fill="#c4874d" stroke="#3a312a" stroke-width="2.4"/>
          <circle cx="75" cy="28" r="5" fill="#f7a440" stroke="#3a312a" stroke-width="1.8"/>
        </svg>`
    },
    {
      id: 'poke-blueberry',
      no: '25',
      name: 'ぽけ〜っとブルーベリー',
      category: 'yurukawa',
      rarity: 1,
      sugar: '11度（ぼんやり味）',
      silliness: '★★☆☆☆',
      reaction: '「あ…ちょうちょ…」「あ…くも…」',
      note: '3粒そろっていつも空をぽけ〜っと見上げている。たまに1粒だけ転がっていくが、残りの2粒は気づいていない。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="ぽけ〜っとブルーベリー">
          <ellipse cx="60" cy="98" rx="42" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 葉っぱ -->
          <path d="M58 58 Q74 36 90 48 Q78 62 60 62" fill="#77b362" stroke="#3a312a" stroke-width="2.2"/>
          <!-- 左の粒 -->
          <circle cx="36" cy="76" r="19" fill="#5e72b8" stroke="#3a312a" stroke-width="2.7"/>
          <circle cx="31" cy="72" r="2" fill="#fffdf7"/>
          <circle cx="41" cy="72" r="2" fill="#fffdf7"/>
          <circle cx="36" cy="80" r="2.6" fill="#2e3861"/>
          <!-- 右の粒 -->
          <circle cx="84" cy="78" r="18" fill="#4f63a8" stroke="#3a312a" stroke-width="2.7"/>
          <circle cx="79" cy="74" r="2" fill="#fffdf7"/>
          <circle cx="89" cy="74" r="2" fill="#fffdf7"/>
          <circle cx="84" cy="82" r="2.6" fill="#2e3861"/>
          <!-- 真ん中前の粒 -->
          <circle cx="60" cy="80" r="21" fill="#6f84cc" stroke="#3a312a" stroke-width="2.8"/>
          <circle cx="53" cy="75" r="2.3" fill="#fffdf7"/>
          <circle cx="67" cy="75" r="2.3" fill="#fffdf7"/>
          <circle cx="60" cy="84" r="3" fill="#2e3861"/>
          <!-- 飛んでるちょうちょ -->
          <ellipse cx="42" cy="30" rx="7" ry="5" fill="#fff08d" stroke="#3a312a" stroke-width="1.8" transform="rotate(-20 42 30)"/>
          <ellipse cx="52" cy="32" rx="6" ry="4.5" fill="#fff08d" stroke="#3a312a" stroke-width="1.8" transform="rotate(20 52 32)"/>
        </svg>`
    },
    {
      id: 'marumari-biwa',
      no: '26',
      name: 'まるまりびわ',
      category: 'yurukawa',
      rarity: 1,
      sugar: '13度（やさしめ）',
      silliness: '★★☆☆☆',
      reaction: '「びっくりしたら丸くなるタイプです…」',
      note: 'ちょっとした物音でコロンと丸まってしまう臆病なびわ。そっとなでてあげるとゆっくり顔を出してくれる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="まるまりびわ">
          <ellipse cx="60" cy="98" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <path d="M58 34 Q42 18 28 28 Q38 42 56 38" fill="#6b9e56" stroke="#3a312a" stroke-width="2.2"/>
          <circle cx="60" cy="66" r="32" fill="#f7b254" stroke="#3a312a" stroke-width="2.8"/>
          <!-- くるんと丸まり線 -->
          <path d="M40 52 C52 44 72 48 78 62 C82 74 72 86 58 86 C46 86 38 76 42 66" fill="none" stroke="#c97d28" stroke-width="2.4" stroke-linecap="round"/>
          <!-- ちょこんと顔 -->
          <circle cx="53" cy="66" r="2.2" fill="#3a312a"/>
          <circle cx="65" cy="66" r="2.2" fill="#3a312a"/>
          <path d="M57 72 Q59 74 61 72" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="48" cy="70" rx="3.4" ry="2" fill="#f07b6e" opacity="0.55"/>
          <ellipse cx="70" cy="70" rx="3.4" ry="2" fill="#f07b6e" opacity="0.55"/>
        </svg>`
    },
    {
      id: 'yodare-mango',
      no: '27',
      name: 'よだれマンゴー',
      category: 'yurukawa',
      rarity: 2,
      sugar: '17度（とろとろ濃厚）',
      silliness: '★★★☆☆',
      reaction: '「むにゃ…マンゴープリンおかわり…」',
      note: 'おいしそうな夢を見ながらぐっすり寝ているマンゴー。垂れているよだれまで濃厚なマンゴー果汁100%らしい。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="よだれマンゴー">
          <ellipse cx="60" cy="99" rx="38" ry="8" fill="rgba(58,49,42,0.12)"/>
          <path d="M26 70 C24 44 46 30 70 36 C92 42 98 62 92 80 C86 96 54 100 36 92 C28 88 26 78 26 70 Z" fill="#ffb636" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M28 58 C34 38 56 32 76 40 C60 44 44 54 32 72 Z" fill="#f06a56" opacity="0.65"/>
          <!-- 幸せ寝顔 -->
          <path d="M44 64 Q49 69 54 64" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M68 64 Q73 69 78 64" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="61" cy="74" rx="5" ry="4" fill="#d4443f" stroke="#3a312a" stroke-width="2"/>
          <!-- きらきらよだれ -->
          <path d="M65 76 Q70 86 66 93 Q62 86 65 76 Z" fill="#a2dcff" stroke="#3a312a" stroke-width="1.8"/>
          <text x="82" y="34" font-size="11" fill="#6f6257" font-family="Yomogi, sans-serif">むにゃ…</text>
        </svg>`
    },
    {
      id: 'mofumofu-kiwi',
      no: '28',
      name: 'もふもふキウイ',
      category: 'yurukawa',
      rarity: 2,
      sugar: '13度（ふわふわ甘酸っぱ）',
      silliness: '★★★☆☆',
      reaction: '「わんっ！（※果物です）」',
      note: 'うぶ毛が育ちすぎて完全に小型犬みたいになったキウイ。ブラッシングしてあげると葉っぱのしっぽをブンブン振る。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="もふもふキウイ">
          <ellipse cx="60" cy="100" rx="36" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 葉っぱしっぽ -->
          <path d="M88 76 Q106 64 102 52 Q92 58 86 70" fill="#77b362" stroke="#3a312a" stroke-width="2.2"/>
          <!-- もふもふ雲輪郭のキウイ -->
          <path d="M36 44 C26 48 24 62 30 70 C24 80 34 94 46 92 C54 98 68 98 74 92 C88 94 96 80 90 70 C96 60 92 46 82 44 C78 32 64 28 58 34 C50 28 38 34 36 44 Z" fill="#b88a58" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- つぶらな瞳 -->
          <circle cx="49" cy="60" r="3.4" fill="#3a312a"/>
          <circle cx="48" cy="59" r="1.2" fill="#fffdf7"/>
          <circle cx="71" cy="60" r="3.4" fill="#3a312a"/>
          <circle cx="70" cy="59" r="1.2" fill="#fffdf7"/>
          <ellipse cx="60" cy="66" rx="3.2" ry="2.2" fill="#3a312a"/>
          <path d="M54 72 Q57 76 60 72 Q63 76 66 72" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="42" cy="67" rx="4" ry="2.4" fill="#f08c8c" opacity="0.6"/>
          <ellipse cx="78" cy="67" rx="4" ry="2.4" fill="#f08c8c" opacity="0.6"/>
        </svg>`
    },
    {
      id: 'punipuni-lychee',
      no: '29',
      name: 'ぷにぷにライチ',
      category: 'yurukawa',
      rarity: 2,
      sugar: '15度（ぷるん味）',
      silliness: '★★★☆☆',
      reaction: '「つつくと気持ちいいでしょ〜ぷにっ」',
      note: '赤い殻を半分だけ脱いでひょっこり顔を出しているライチ。ほっぺがマシュマロ並みにやわらかく、つい指でつつきたくなる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="ぷにぷにライチ">
          <ellipse cx="60" cy="99" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 半透明の白いぷに本体 -->
          <circle cx="60" cy="60" r="31" fill="#fffdf8" stroke="#3a312a" stroke-width="2.8"/>
          <ellipse cx="48" cy="46" rx="8" ry="4" fill="#eaf6ff" transform="rotate(-25 48 46)"/>
          <!-- 下半分の赤いトゲトゲ殻 -->
          <path d="M28 66 L36 60 L44 68 L52 60 L60 68 L68 60 L76 68 L84 60 L92 66 C92 86 78 96 60 96 C42 96 28 86 28 66 Z" fill="#df5b65" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- ぷに顔 -->
          <circle cx="49" cy="48" r="2.4" fill="#3a312a"/>
          <circle cx="71" cy="48" r="2.4" fill="#3a312a"/>
          <path d="M56 54 Q60 58 64 54" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="42" cy="53" rx="4.5" ry="2.6" fill="#ffb0c0" opacity="0.8"/>
          <ellipse cx="78" cy="53" rx="4.5" ry="2.6" fill="#ffb0c0" opacity="0.8"/>
        </svg>`
    },
    {
      id: 'awatenbou-cherry',
      no: '30',
      name: 'あわてんぼうチェリー',
      category: 'yurukawa',
      rarity: 2,
      sugar: '14度（バタバタ味）',
      silliness: '★★★☆☆',
      reaction: '「わわっ！茎がからまったぁ〜！」',
      note: 'いつも急いでいるせいで双子の茎が知恵の輪みたいに絡まっているチェリー。ほどこうとすると余計に絡まる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="あわてんぼうチェリー">
          <ellipse cx="60" cy="100" rx="38" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- ぐるぐる絡まった茎 -->
          <path d="M38 72 C34 42 74 44 64 26 C52 14 44 36 72 44 C86 48 86 64 82 74" fill="none" stroke="#538f47" stroke-width="3.2" stroke-linecap="round"/>
          <!-- 左チェリー -->
          <circle cx="38" cy="80" r="19" fill="#eb5362" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M31 76 L37 79 L31 82" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M45 76 L39 79 L45 82" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="38" cy="87" r="2.6" fill="#3a312a"/>
          <!-- 右チェリー -->
          <circle cx="82" cy="80" r="19" fill="#f06572" stroke="#3a312a" stroke-width="2.8"/>
          <circle cx="76" cy="78" r="2.6" fill="#fffdf7" stroke="#3a312a" stroke-width="1.8"/>
          <circle cx="88" cy="78" r="2.6" fill="#fffdf7" stroke="#3a312a" stroke-width="1.8"/>
          <path d="M77 86 Q82 82 87 86" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
          <text x="80" y="34" font-size="12" fill="#d4443f" font-family="Yomogi, sans-serif">わわっ!</text>
        </svg>`
    },
    {
      id: 'kumo-muscat',
      no: '31',
      name: '雲にのったマスカット',
      category: 'yurukawa',
      rarity: 3,
      sugar: '17度（ふわふわ上品）',
      silliness: '★★★☆☆',
      reaction: '「お空のおさんぽ、きもちいいよ〜」',
      note: '高級すぎて地面に降りてこなくなったマスカット。ちぎれた雲にちょこんと乗って畑の上をぷかぷか漂っている。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="雲にのったマスカット">
          <!-- ふわふわ雲 -->
          <path d="M22 92 C12 92 12 76 24 74 C28 62 46 60 56 66 C66 58 88 60 92 74 C104 74 106 92 92 92 Z" fill="#fffdf8" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- マスカット粒 -->
          <circle cx="48" cy="46" r="12" fill="#b4e87c" stroke="#3a312a" stroke-width="2.4"/>
          <circle cx="70" cy="46" r="12" fill="#a2de68" stroke="#3a312a" stroke-width="2.4"/>
          <circle cx="40" cy="62" r="12" fill="#a2de68" stroke="#3a312a" stroke-width="2.4"/>
          <circle cx="60" cy="60" r="13" fill="#c3f08f" stroke="#3a312a" stroke-width="2.5"/>
          <circle cx="78" cy="62" r="12" fill="#b4e87c" stroke="#3a312a" stroke-width="2.4"/>
          <!-- にっこり顔 -->
          <circle cx="55" cy="58" r="2" fill="#3a312a"/>
          <circle cx="65" cy="58" r="2" fill="#3a312a"/>
          <path d="M57 63 Q60 66 63 63" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
          <path d="M59 34 Q60 22 68 18" fill="none" stroke="#538f47" stroke-width="2.8" stroke-linecap="round"/>
          <!-- キラキラ -->
          <path d="M96 28 L98 33 L103 35 L98 37 L96 42 L94 37 L89 35 L94 33 Z" fill="#ffd84d" stroke="#3a312a" stroke-width="1.4"/>
        </svg>`
    },
    {
      id: 'ofuro-yuzu',
      no: '32',
      name: 'おふろ上がりゆず',
      category: 'yurukawa',
      rarity: 3,
      sugar: '8度（ぽかぽか柑橘）',
      silliness: '★★★★☆',
      reaction: '「あ〜いい湯だったぁ…牛乳ちょうだい」',
      note: '冬至のゆず湯に入りすぎて自分がいちばんのぼせてしまったゆず。頭にてぬぐいを乗せ、全身からいい香りの湯気が出ている。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="おふろ上がりゆず">
          <ellipse cx="60" cy="99" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 湯気 -->
          <path d="M36 26 Q32 18 38 12 M84 26 Q88 18 82 12" fill="none" stroke="#99a8b8" stroke-width="2.2" stroke-linecap="round"/>
          <!-- ゆず本体 -->
          <circle cx="60" cy="68" r="31" fill="#f7da48" stroke="#3a312a" stroke-width="2.8"/>
          <!-- のぼせ赤ほっぺ -->
          <ellipse cx="42" cy="72" rx="7" ry="4.5" fill="#f06e6e" opacity="0.72"/>
          <ellipse cx="78" cy="72" rx="7" ry="4.5" fill="#f06e6e" opacity="0.72"/>
          <!-- 頭のてぬぐい -->
          <rect x="40" y="30" width="40" height="14" rx="4" fill="#fffdf8" stroke="#3a312a" stroke-width="2.4"/>
          <line x1="42" y1="37" x2="78" y2="37" stroke="#6ab5f5" stroke-width="2"/>
          <!-- 極楽顔 -->
          <path d="M45 64 Q50 68 55 64" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M65 64 Q70 68 75 64" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M55 76 Q60 80 65 76" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'kakurenbo-ichijiku',
      no: '33',
      name: 'かくれんぼイチジク',
      category: 'yurukawa',
      rarity: 3,
      sugar: '15度（こっそり甘い）',
      silliness: '★★★★☆',
      reaction: '「ふっふっふ…完全にかくれたぞ…」',
      note: 'ちっちゃな小石のうしろに隠れて「もういいよ〜」と言っているが、立派なおしりが9割まる見えになっているイチジク。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="かくれんぼイチジク">
          <ellipse cx="60" cy="99" rx="38" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- まる見えのイチジク -->
          <path d="M58 26 C48 26 44 40 34 54 C24 68 28 94 58 94 C88 94 92 68 82 54 C72 40 68 26 58 26 Z" fill="#8d5082" stroke="#3a312a" stroke-width="2.8"/>
          <!-- チラ見してる目 -->
          <circle cx="52" cy="56" r="2.6" fill="#fffdf7"/>
          <circle cx="52" cy="56" r="1.4" fill="#3a312a"/>
          <circle cx="64" cy="56" r="2.6" fill="#fffdf7"/>
          <circle cx="64" cy="56" r="1.4" fill="#3a312a"/>
          <!-- 全然隠れてないちっちゃい石 -->
          <ellipse cx="58" cy="86" rx="18" ry="13" fill="#cfc7bc" stroke="#3a312a" stroke-width="2.5"/>
          <text x="76" y="42" font-size="10.5" fill="#6f6257" font-family="Yomogi, sans-serif">丸見え…</text>
        </svg>`
    },
    {
      id: 'mochimochi-hakuto',
      no: '34',
      name: 'もちもち白桃さま',
      category: 'yurukawa',
      rarity: 4,
      sugar: '20度（神々しい甘さ）',
      silliness: '★★★★☆',
      reaction: '「ほっほっほ…やわらかく生きなさい…」',
      note: '赤い座布団の上に鎮座する伝説の白桃。見ているだけで心がもちもちに癒やされるため、農園の守り神として崇められている。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="もちもち白桃さま">
          <!-- 赤い座布団 -->
          <path d="M22 88 L98 88 L106 102 L14 102 Z" fill="#d94e4e" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- 天使の輪 -->
          <ellipse cx="60" cy="20" rx="18" ry="5" fill="none" stroke="#ffd84d" stroke-width="3.2"/>
          <!-- もちもち白桃本体 -->
          <path d="M60 36 C40 30 28 50 30 72 C32 88 46 92 60 92 C74 92 88 88 90 72 C92 50 80 30 60 36 Z" fill="#fff2f4" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M60 36 Q56 54 62 66" fill="none" stroke="#f0b6c2" stroke-width="2.2" stroke-linecap="round"/>
          <!-- 慈愛の顔 -->
          <path d="M44 64 Q49 69 54 64" fill="none" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M66 64 Q71 69 76 64" fill="none" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M56 75 Q60 79 64 75" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="38" cy="71" rx="5" ry="3" fill="#ffb8c6" opacity="0.8"/>
          <ellipse cx="82" cy="71" rx="5" ry="3" fill="#ffb8c6" opacity="0.8"/>
          <!-- キラキラ -->
          <path d="M18 36 L20 41 L25 43 L20 45 L18 50 L16 45 L11 43 L16 41 Z" fill="#ffd84d" stroke="#3a312a" stroke-width="1.3"/>
          <path d="M100 40 L102 45 L107 47 L102 49 L100 54 L98 49 L93 47 L98 45 Z" fill="#ffd84d" stroke="#3a312a" stroke-width="1.3"/>
        </svg>`
    },
    {
      id: 'nemuri-zakuro',
      no: '35',
      name: 'ねむりの森のざくろ',
      category: 'yurukawa',
      rarity: 4,
      sugar: '19度（宝石の夢）',
      silliness: '★★★★☆',
      reaction: '「みんなですやすや…おやすみなさい…」',
      note: '三日月のゆりかごで眠る伝説のざくろ。中に詰まったルビー色の粒が100粒全員いっせいに寝息をたてている。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="ねむりの森のざくろ">
          <!-- 三日月のゆりかご -->
          <path d="M26 24 C10 48 16 86 44 98 C72 110 100 94 106 72 C84 84 56 80 42 64 C28 48 28 34 26 24 Z" fill="#ffe678" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- ざくろ本体 -->
          <circle cx="64" cy="56" r="24" fill="#d94358" stroke="#3a312a" stroke-width="2.7"/>
          <polygon points="56,33 59,24 64,30 69,24 72,33" fill="#d94358" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- 寝顔 -->
          <path d="M53 56 Q57 60 61 56" fill="none" stroke="#fffdf7" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M67 56 Q71 60 75 56" fill="none" stroke="#fffdf7" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M61 64 Q64 67 67 64" fill="none" stroke="#fffdf7" stroke-width="2" stroke-linecap="round"/>
          <text x="86" y="34" font-size="13" font-weight="bold" fill="#5c9bd6" font-family="Yomogi, sans-serif">zZ</text>
        </svg>`
    },

    // ===================================================
    // 新・ダジャレ・言葉遊び系 (14種: No.36〜No.49)
    // ===================================================
    {
      id: 'arumikan-mikan',
      no: '36',
      name: 'アルミ缶の上のみかん',
      category: 'dajare',
      rarity: 1,
      sugar: '12度（王道ダジャレ味）',
      silliness: '★★★★☆',
      reaction: '「アルミ缶の上にあるみかん！ドヤッ！」',
      note: 'ダジャレ界のレジェンドがそのまま実になってしまった。なぜかアルミ缶ごと土から生えてくるので分別が大変。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="アルミ缶の上のみかん">
          <ellipse cx="60" cy="102" rx="30" ry="7" fill="rgba(58,49,42,0.14)"/>
          <!-- アルミ缶 -->
          <rect x="40" y="54" width="40" height="46" rx="5" fill="#d8dfe6" stroke="#3a312a" stroke-width="2.6"/>
          <rect x="40" y="68" width="40" height="16" fill="#5c9bd6" stroke="#3a312a" stroke-width="2"/>
          <text x="60" y="80" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff" font-family="sans-serif">CAN</text>
          <!-- 上に乗るドヤ顔みかん -->
          <ellipse cx="60" cy="40" rx="22" ry="17" fill="#f7a440" stroke="#3a312a" stroke-width="2.7"/>
          <path d="M60 23 Q68 15 74 21 Q66 26 60 24" fill="#69a75c" stroke="#3a312a" stroke-width="2"/>
          <line x1="49" y1="36" x2="55" y2="39" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="71" y1="36" x2="65" y2="39" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="52" cy="41" r="2" fill="#3a312a"/>
          <circle cx="68" cy="41" r="2" fill="#3a312a"/>
          <path d="M55 47 Q60 51 65 47" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'warisugi-suika',
      no: '37',
      name: 'スイカ割りすぎスイカ',
      category: 'dajare',
      rarity: 1,
      sugar: '14度（パズル仕立て）',
      silliness: '★★★☆☆',
      reaction: '「もう十分割れたから棒しまって！」',
      note: '収穫された瞬間からすでに食べやすく5等分に割れている親切（？）なスイカ。たまに1ピースだけ行方不明になる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="スイカ割りすぎスイカ">
          <ellipse cx="60" cy="100" rx="40" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 割れたピースたち -->
          <path d="M58 56 L28 40 A34 34 0 0 1 68 24 Z" fill="#ef5b6c" stroke="#3a312a" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M64 56 L76 26 A34 34 0 0 1 98 62 Z" fill="#ef5b6c" stroke="#3a312a" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M62 62 L96 70 A34 34 0 0 1 56 96 Z" fill="#ef5b6c" stroke="#3a312a" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M54 62 L50 96 A34 34 0 0 1 24 50 Z" fill="#ef5b6c" stroke="#3a312a" stroke-width="2.5" stroke-linejoin="round"/>
          <!-- 外側の緑皮リングアクセント -->
          <path d="M28 40 A34 34 0 0 1 68 24" fill="none" stroke="#539e47" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M76 26 A34 34 0 0 1 98 62" fill="none" stroke="#539e47" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M96 70 A34 34 0 0 1 56 96" fill="none" stroke="#539e47" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M50 96 A34 34 0 0 1 24 50" fill="none" stroke="#539e47" stroke-width="5.5" stroke-linecap="round"/>
          <!-- 種とクラクラ目 -->
          <circle cx="48" cy="44" r="2" fill="#3a312a"/>
          <circle cx="78" cy="48" r="2" fill="#3a312a"/>
          <circle cx="72" cy="76" r="2" fill="#3a312a"/>
          <circle cx="42" cy="74" r="2" fill="#3a312a"/>
        </svg>`
    },
    {
      id: 'ichigo-ichie',
      no: '38',
      name: 'イチゴ一会',
      category: 'dajare',
      rarity: 1,
      sugar: '15度（わびさび味）',
      silliness: '★★★☆☆',
      reaction: '「お点前、頂戴いたします…」',
      note: '茶道をたしなむ礼儀正しいいちご。「この収穫も一期一会」と毎回正座してお茶をたててくれる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="イチゴ一会">
          <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- いちご本体 -->
          <path d="M32 46 C30 30 46 28 60 30 C74 28 90 30 88 46 C86 70 72 92 60 92 C48 92 34 70 32 46 Z" fill="#ef5b6c" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M40 32 L50 22 L60 30 L70 22 L80 32 L60 35 Z" fill="#69a75c" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- 着物の襟 -->
          <path d="M36 68 L60 88 L84 68 L80 94 L40 94 Z" fill="#6b9e6e" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M46 68 L60 82 L74 68" fill="none" stroke="#fffdf7" stroke-width="3"/>
          <!-- おだやかな顔 -->
          <path d="M46 52 Q50 56 54 52" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M66 52 Q70 56 74 52" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
          <!-- 抹茶茶碗 -->
          <path d="M74 84 L98 84 L94 98 L78 98 Z" fill="#4f6b47" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
          <ellipse cx="86" cy="84" rx="11" ry="3.5" fill="#9cd366" stroke="#3a312a" stroke-width="1.8"/>
        </svg>`
    },
    {
      id: 'bananice',
      no: '39',
      name: 'バナナイス',
      category: 'dajare',
      rarity: 1,
      sugar: '14度（ポジティブ味）',
      silliness: '★★★☆☆',
      reaction: '「ナイス収穫！きみ、最高バナナイス！」',
      note: 'どんな些細なことでも全力で褒めてくれる自己肯定感爆上げバナナ。落ち込んだ日は畑に植えておくと元気がでる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="バナナイス">
          <ellipse cx="60" cy="100" rx="30" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- バナナ本体 -->
          <path d="M52 22 L62 22 L64 32 C78 48 80 76 64 94 C56 100 44 100 38 94 C50 76 50 52 44 34 Z" fill="#f9dc5c" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- キラッとウインク -->
          <circle cx="54" cy="54" r="2.6" fill="#3a312a"/>
          <path d="M63 54 Q67 50 71 54" fill="none" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M53 64 Q61 73 69 64 Z" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
          <!-- サムズアップ手 -->
          <path d="M74 68 L88 68 L88 54 C88 50 94 50 94 56 L94 64 L100 64 C104 64 104 78 96 78 L74 78 Z" fill="#fffdf7" stroke="#3a312a" stroke-width="2.3" stroke-linejoin="round"/>
          <text x="72" y="42" font-size="12" font-weight="bold" fill="#d4443f" font-family="Yomogi, sans-serif">NICE!</text>
        </svg>`
    },
    {
      id: 'kurikkuri-kuri',
      no: '40',
      name: 'くりっくり栗',
      category: 'dajare',
      rarity: 1,
      sugar: '14度（ほくほく）',
      silliness: '★★★☆☆',
      reaction: '「おめめ、くりっくりでしょ？（キラッ☆）」',
      note: '少女漫画から飛び出してきたかのように瞳が星でキラキラしている栗。見つめられると焼き栗にしづらいのが欠点。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="くりっくり栗">
          <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 栗本体 -->
          <path d="M60 24 C46 38 26 54 28 76 C30 92 44 96 60 96 C76 96 90 92 92 76 C94 54 74 38 60 24 Z" fill="#9c5530" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M32 82 Q60 76 88 82 C86 93 74 96 60 96 C46 96 34 93 32 82 Z" fill="#d9c3a3" stroke="#3a312a" stroke-width="2.2"/>
          <!-- 超キラキラ少女漫画おめめ -->
          <ellipse cx="47" cy="64" rx="8.5" ry="10" fill="#2a1d18"/>
          <circle cx="44" cy="60" r="3.4" fill="#ffffff"/>
          <circle cx="50" cy="68" r="1.8" fill="#ffffff"/>
          <ellipse cx="73" cy="64" rx="8.5" ry="10" fill="#2a1d18"/>
          <circle cx="70" cy="60" r="3.4" fill="#ffffff"/>
          <circle cx="76" cy="68" r="1.8" fill="#ffffff"/>
          <path d="M57 75 Q60 78 63 75" fill="none" stroke="#fffdf7" stroke-width="2" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'budou-ka',
      no: '41',
      name: 'ぶどう（武道）家',
      category: 'dajare',
      rarity: 2,
      sugar: '14度（黒帯クラス）',
      silliness: '★★★★☆',
      reaction: '「押忍！！今日も一房、鍛錬あるのみ！」',
      note: '空手着と黒帯をしめたストイックなぶどう。1粒1粒が瓦を割れるほど硬い……わけではなく、普通にジューシー。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="ぶどう家">
          <ellipse cx="60" cy="102" rx="32" ry="7" fill="rgba(58,49,42,0.12)"/>
          <!-- ぶどう頭 -->
          <circle cx="50" cy="42" r="11" fill="#8d5fad" stroke="#3a312a" stroke-width="2.4"/>
          <circle cx="70" cy="42" r="11" fill="#8d5fad" stroke="#3a312a" stroke-width="2.4"/>
          <circle cx="60" cy="48" r="13" fill="#9e6ec0" stroke="#3a312a" stroke-width="2.5"/>
          <!-- 鉢巻と真剣顔 -->
          <rect x="46" y="38" width="28" height="5" fill="#fffdf7" stroke="#3a312a" stroke-width="1.8"/>
          <circle cx="55" cy="48" r="2" fill="#3a312a"/>
          <circle cx="65" cy="48" r="2" fill="#3a312a"/>
          <line x1="56" y1="54" x2="64" y2="54" stroke="#3a312a" stroke-width="2"/>
          <!-- 空手着 -->
          <path d="M38 60 L82 60 L88 96 L32 96 Z" fill="#fffdf7" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M50 60 L60 76 L70 60" fill="none" stroke="#3a312a" stroke-width="2.2"/>
          <!-- 黒帯 -->
          <rect x="36" y="76" width="48" height="7" fill="#3a312a"/>
          <path d="M58 83 L50 96 M62 83 L70 96" stroke="#3a312a" stroke-width="4" stroke-linecap="round"/>
          <text x="82" y="38" font-size="12" font-weight="bold" fill="#3a312a" font-family="Yomogi, sans-serif">押忍!</text>
        </svg>`
    },
    {
      id: 'pain-ja-nai',
      no: '42',
      name: 'パイン（飴じゃない）',
      category: 'dajare',
      rarity: 2,
      sugar: '16度（甘酸っぱ本物）',
      silliness: '★★★★☆',
      reaction: '「だから飴じゃなくて本物のパインですって！」',
      note: 'なぜか体のまんなかに大きな穴があいており、誰に見せても「パインアメだ！」と言われて毎回ちょっとムッとしている。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="パイン飴じゃない">
          <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 葉っぱ -->
          <path d="M48 36 L40 16 L54 30 L60 12 L66 30 L80 16 L72 36 Z" fill="#69a75c" stroke="#3a312a" stroke-width="2.3" stroke-linejoin="round"/>
          <!-- ドーナツ型パイン -->
          <circle cx="60" cy="66" r="32" fill="#f9d248" stroke="#3a312a" stroke-width="2.8"/>
          <circle cx="60" cy="66" r="11" fill="#fcf7eb" stroke="#3a312a" stroke-width="2.5"/>
          <!-- ムッとした顔 -->
          <line x1="41" y1="54" x2="49" y2="57" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="79" y1="54" x2="71" y2="57" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="45" cy="61" r="2.2" fill="#3a312a"/>
          <circle cx="75" cy="61" r="2.2" fill="#3a312a"/>
          <path d="M54 84 Q60 80 66 84" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'mokuromi-melon',
      no: '43',
      name: 'メロン（目論見）',
      category: 'dajare',
      rarity: 2,
      sugar: '15度（企み味）',
      silliness: '★★★★☆',
      reaction: '「ククク…計画どおり甘く育ったぞ…」',
      note: 'いつも何か悪いことを目論んでニヤニヤしているメロン。ただし企みの中身は「今夜こそ高級フルーツ皿のど真ん中に乗る」程度。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="メロン目論見">
          <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <path d="M60 36 L60 22 M48 22 L72 22" stroke="#6c5138" stroke-width="3" stroke-linecap="round"/>
          <circle cx="60" cy="66" r="31" fill="#9fd179" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M36 52 Q60 64 84 52 M36 80 Q60 92 84 80" fill="none" stroke="#d9ecc4" stroke-width="2"/>
          <!-- ニヤリ目論見顔 -->
          <path d="M40 56 L54 62 M80 56 L66 62" stroke="#3a312a" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="48" cy="64" r="2.6" fill="#3a312a"/>
          <circle cx="72" cy="64" r="2.6" fill="#3a312a"/>
          <path d="M46 75 Q60 84 74 73" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
          <text x="78" y="34" font-size="11" fill="#5e4b7a" font-family="Yomogi, sans-serif">ニヤリ…</text>
        </svg>`
    },
    {
      id: 'kaki-koshu',
      no: '44',
      name: 'カキ（夏期）講習の柿',
      category: 'dajare',
      rarity: 2,
      sugar: '14度（偏差値68）',
      silliness: '★★★★☆',
      reaction: '「秋まで待てない！夏から猛勉強だ！」',
      note: 'ハチマキを巻いて夏期講習に通い詰める真面目な柿。秋が旬なのに夏のあいだに予習を終えている優等生。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="夏期講習の柿">
          <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 柿本体 -->
          <ellipse cx="60" cy="68" rx="33" ry="27" fill="#f07d34" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M44 43 L60 36 L76 43 L60 47 Z" fill="#69a75c" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- 合格ハチマキ -->
          <rect x="29" y="48" width="62" height="11" rx="3" fill="#fffdf7" stroke="#3a312a" stroke-width="2.2"/>
          <text x="60" y="57" text-anchor="middle" font-size="9" font-weight="bold" fill="#d4443f" font-family="sans-serif">必勝</text>
          <!-- 気合顔 -->
          <circle cx="48" cy="69" r="2.6" fill="#3a312a"/>
          <circle cx="72" cy="69" r="2.6" fill="#3a312a"/>
          <path d="M55 78 Q60 75 65 78" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
          <!-- 鉛筆 -->
          <line x1="84" y1="86" x2="102" y2="62" stroke="#f7d654" stroke-width="5" stroke-linecap="round"/>
          <line x1="84" y1="86" x2="102" y2="62" stroke="#3a312a" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'mango-bango',
      no: '45',
      name: 'マンゴー（万剛）',
      category: 'dajare',
      rarity: 3,
      sugar: '18度（天下無双）',
      silliness: '★★★★☆',
      reaction: '「我こそは果物界の猛将・万剛なり！」',
      note: '立派な兜をかぶった戦国武将系マンゴー。見た目はめちゃくちゃ強そうだが、包丁をあてるとスッと切れる優しさがある。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="マンゴー万剛">
          <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- マンゴー本体 -->
          <ellipse cx="60" cy="70" rx="30" ry="26" fill="#ffad33" stroke="#3a312a" stroke-width="2.8"/>
          <!-- 戦国兜 -->
          <path d="M26 58 C28 34 44 28 60 28 C76 28 92 34 94 58 L84 54 L60 50 L36 54 Z" fill="#42424a" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- 金のクワガタ前立て -->
          <path d="M60 36 L34 14 L46 34 M60 36 L86 14 L74 34" fill="none" stroke="#ffd84d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="60" cy="39" r="8" fill="#ffd84d" stroke="#3a312a" stroke-width="2"/>
          <text x="60" y="43" text-anchor="middle" font-size="10" font-weight="bold" fill="#3a312a">万</text>
          <!-- 凛々しい顔 -->
          <line x1="42" y1="64" x2="53" y2="67" stroke="#3a312a" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="78" y1="64" x2="67" y2="67" stroke="#3a312a" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="48" cy="70" r="2.4" fill="#3a312a"/>
          <circle cx="72" cy="70" r="2.4" fill="#3a312a"/>
          <path d="M53 81 Q60 77 67 81" fill="none" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'lemon-reimon',
      no: '46',
      name: 'レモン（礼門）',
      category: 'dajare',
      rarity: 3,
      sugar: '4度（ありがたい酸味）',
      silliness: '★★★★☆',
      reaction: '「さあ、ありがたくくぐるがよい…酸っぱいぞ」',
      note: '朱塗りの立派な門と一体化してしまったレモン。くぐるとビタミンCのご利益があると言われ、近所の果物がお参りに来る。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="レモン礼門">
          <ellipse cx="60" cy="102" rx="42" ry="7" fill="rgba(58,49,42,0.12)"/>
          <!-- 朱塗りの門 -->
          <rect x="26" y="42" width="12" height="58" fill="#e04f44" stroke="#3a312a" stroke-width="2.5"/>
          <rect x="82" y="42" width="12" height="58" fill="#e04f44" stroke="#3a312a" stroke-width="2.5"/>
          <path d="M16 32 Q60 44 104 32 L100 44 L20 44 Z" fill="#e04f44" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="24" y="54" width="72" height="8" fill="#e04f44" stroke="#3a312a" stroke-width="2.2"/>
          <!-- 中央にぶら下がるレモン提灯 -->
          <ellipse cx="60" cy="76" rx="18" ry="15" fill="#f9e45b" stroke="#3a312a" stroke-width="2.6"/>
          <text x="60" y="81" text-anchor="middle" font-size="14" font-weight="bold" fill="#3a312a" font-family="Yomogi, sans-serif">礼</text>
        </svg>`
    },
    {
      id: 'ringo-wagomu',
      no: '47',
      name: 'りんご（輪ゴム）',
      category: 'dajare',
      rarity: 3,
      sugar: '15度（ぎゅっと凝縮）',
      silliness: '★★★★★',
      reaction: '「くびれが…ちょっとキツいけどオシャレでしょ？」',
      note: 'まんなかを輪ゴムでギュッと縛られてくびれができた激レアりんご。縛られたぶん甘みがギュギュッと凝縮されているらしい。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="りんご輪ゴム">
          <ellipse cx="60" cy="101" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <path d="M60 28 Q62 18 68 14" fill="none" stroke="#6c5138" stroke-width="3" stroke-linecap="round"/>
          <path d="M62 20 Q76 13 82 22 Q70 28 62 22" fill="#69a75c" stroke="#3a312a" stroke-width="2.2"/>
          <!-- 輪ゴムでくびれた砂時計りんご -->
          <path d="M60 32 C38 24 24 40 30 56 C34 64 42 66 42 68 C42 70 30 76 30 86 C30 98 48 98 60 94 C72 98 90 98 90 86 C90 76 78 70 78 68 C78 66 86 64 90 56 C96 40 82 24 60 32 Z" fill="#eb5353" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- 茶色の輪ゴム -->
          <path d="M38 66 Q60 73 82 66" fill="none" stroke="#d49b4b" stroke-width="6" stroke-linecap="round"/>
          <path d="M38 66 Q60 73 82 66" fill="none" stroke="#3a312a" stroke-width="1.8" stroke-linecap="round"/>
          <!-- ぷくっと顔 -->
          <circle cx="49" cy="48" r="2.6" fill="#3a312a"/>
          <circle cx="71" cy="48" r="2.6" fill="#3a312a"/>
          <path d="M56 56 Q60 59 64 56" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="42" cy="53" rx="4" ry="2.2" fill="#ff9eb0" opacity="0.7"/>
          <ellipse cx="78" cy="53" rx="4" ry="2.2" fill="#ff9eb0" opacity="0.7"/>
        </svg>`
    },
    {
      id: 'peach-pitch',
      no: '48',
      name: 'ピーチ（必殺ピッチ）',
      category: 'dajare',
      rarity: 4,
      sugar: '18度（時速165km）',
      silliness: '★★★★★',
      reaction: '「受け取れるか！？必殺・完熟ストレート！」',
      note: '炎をまとった剛速球を投げ込む伝説の桃ピッチャー。キャッチすると甘くてジューシーな香りが球場いっぱいに広がる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="ピーチ必殺ピッチ">
          <!-- 炎の軌跡 -->
          <path d="M12 68 Q34 46 58 58 Q36 74 14 82 Z" fill="#ff9f43" stroke="#3a312a" stroke-width="2" stroke-linejoin="round"/>
          <path d="M22 68 Q40 56 54 64 Q38 72 22 76 Z" fill="#ffe666"/>
          <!-- 桃本体 -->
          <path d="M74 36 C56 30 44 48 46 70 C48 88 60 96 74 94 C88 96 100 88 102 70 C104 48 92 30 74 36 Z" fill="#ffb3c6" stroke="#3a312a" stroke-width="2.8"/>
          <!-- 野球帽 -->
          <path d="M50 42 C54 24 94 24 98 42 Z" fill="#4c8bc7" stroke="#3a312a" stroke-width="2.5"/>
          <path d="M40 42 L84 42" stroke="#3a312a" stroke-width="3.4" stroke-linecap="round"/>
          <!-- 熱血顔 -->
          <line x1="60" y1="56" x2="70" y2="59" stroke="#3a312a" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="88" y1="56" x2="78" y2="59" stroke="#3a312a" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="65" cy="63" r="2.4" fill="#3a312a"/>
          <circle cx="83" cy="63" r="2.4" fill="#3a312a"/>
          <ellipse cx="74" cy="74" rx="6" ry="5" fill="#d4443f" stroke="#3a312a" stroke-width="2"/>
        </svg>`
    },
    {
      id: 'dorian-ikarian',
      no: '49',
      name: 'ドリアン（怒りあん）',
      category: 'dajare',
      rarity: 4,
      sugar: '21度（ツンデレ王様）',
      silliness: '★★★★★',
      reaction: '「においって言うな！！これは高貴な香りだ！！」',
      note: 'いつもプンプン怒っている伝説の果物の王様。トゲトゲで怖そうだが、中身はカスタードみたいに甘くて優しいツンデレ。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="ドリアン怒りあん">
          <ellipse cx="60" cy="102" rx="34" ry="8" fill="rgba(58,49,42,0.14)"/>
          <!-- トゲトゲ輪郭 -->
          <polygon points="60,20 70,30 84,24 84,38 98,42 90,54 102,66 90,76 94,90 78,90 72,102 60,94 48,102 42,90 26,90 30,76 18,66 30,54 22,42 36,38 36,24 50,30" fill="#8dbd53" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- 怒り顔 -->
          <line x1="42" y1="52" x2="54" y2="59" stroke="#3a312a" stroke-width="3" stroke-linecap="round"/>
          <line x1="78" y1="52" x2="66" y2="59" stroke="#3a312a" stroke-width="3" stroke-linecap="round"/>
          <circle cx="48" cy="63" r="2.8" fill="#3a312a"/>
          <circle cx="72" cy="63" r="2.8" fill="#3a312a"/>
          <path d="M48 78 Q60 70 72 78" fill="none" stroke="#3a312a" stroke-width="2.8" stroke-linecap="round"/>
          <!-- 怒りマーク -->
          <path d="M84 18 L89 23 L94 18 M84 30 L89 25 L94 30" fill="none" stroke="#d4443f" stroke-width="2.6" stroke-linecap="round"/>
        </svg>`
    },

    // ===================================================
    // 新・シュール系 (14種: No.50〜No.63)
    // ===================================================
    {
      id: 'juden-lemon',
      no: '50',
      name: '充電3%レモン',
      category: 'surreal',
      rarity: 1,
      sugar: '3度（省電力モード）',
      silliness: '★★★★☆',
      reaction: '「だれか…モバイルバッテリー持ってない…？」',
      note: '常にバッテリー残量3%で生きているレモン。見ているだけで自分のスマホの充電も減った気がしてそわそわする。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="充電3%レモン">
          <ellipse cx="60" cy="99" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <ellipse cx="60" cy="64" rx="34" ry="26" fill="#f9e45b" stroke="#3a312a" stroke-width="2.8"/>
          <circle cx="24" cy="64" r="5" fill="#f9e45b" stroke="#3a312a" stroke-width="2.4"/>
          <circle cx="96" cy="64" r="5" fill="#f9e45b" stroke="#3a312a" stroke-width="2.4"/>
          <!-- 赤い3%バッテリー -->
          <rect x="40" y="54" width="38" height="19" rx="3" fill="#fffdf7" stroke="#3a312a" stroke-width="2.3"/>
          <rect x="78" y="59" width="4" height="9" rx="1" fill="#3a312a"/>
          <rect x="43" y="57" width="6" height="13" rx="1" fill="#e53935"/>
          <text x="64" y="68" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#e53935" font-family="sans-serif">3%</text>
          <!-- 焦り汗 -->
          <path d="M84 36 Q80 43 84 46 Q88 43 84 36 Z" fill="#8fd3fe" stroke="#3a312a" stroke-width="1.6"/>
        </svg>`
    },
    {
      id: 'barcode-suika',
      no: '51',
      name: 'バーコード付きスイカ',
      category: 'surreal',
      rarity: 1,
      sugar: '14度（税込1,980円）',
      silliness: '★★★★☆',
      reaction: '「ピッ！お買い上げありがとうございます！」',
      note: 'しま模様がそのままスーパーのバーコードになって生えてきたスイカ。レジに通すとちゃんと「ピッ」と鳴るらしい。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="バーコード付きスイカ">
          <ellipse cx="60" cy="100" rx="36" ry="8" fill="rgba(58,49,42,0.12)"/>
          <circle cx="60" cy="64" r="34" fill="#68b058" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M46 33 Q40 48 42 54 M60 30 L60 52 M74 33 Q80 48 78 54" fill="none" stroke="#2c5e2b" stroke-width="4" stroke-linecap="round"/>
          <!-- バーコードエリア -->
          <rect x="34" y="54" width="52" height="30" rx="3" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
          <g fill="#3a312a">
            <rect x="39" y="58" width="3" height="17"/>
            <rect x="44" y="58" width="1.5" height="17"/>
            <rect x="48" y="58" width="4" height="17"/>
            <rect x="54" y="58" width="2" height="17"/>
            <rect x="59" y="58" width="3.5" height="17"/>
            <rect x="65" y="58" width="1.5" height="17"/>
            <rect x="69" y="58" width="4" height="17"/>
            <rect x="75" y="58" width="2" height="17"/>
            <rect x="79" y="58" width="2.5" height="17"/>
          </g>
          <text x="60" y="82" text-anchor="middle" font-size="7.5" fill="#3a312a" font-family="monospace">¥1,980</text>
        </svg>`
    },
    {
      id: 'kidoku-budo',
      no: '52',
      name: '既読スルーぶどう',
      category: 'surreal',
      rarity: 1,
      sugar: '11度（返信は来週）',
      silliness: '★★★★☆',
      reaction: '「あ、読んだよ（返信するとは言っていない）」',
      note: 'メッセージは0.5秒で既読にするのに、返信はだいたい3日後にスタンプ1個だけ送ってくるマイペースぶどう。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="既読スルーぶどう">
          <ellipse cx="60" cy="100" rx="30" ry="7" fill="rgba(58,49,42,0.12)"/>
          <!-- 既読タグ -->
          <rect x="68" y="18" width="38" height="20" rx="10" fill="#5c9bd6" stroke="#3a312a" stroke-width="2"/>
          <text x="87" y="32" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#fff">既読</text>
          <!-- ぶどう -->
          <circle cx="48" cy="52" r="13" fill="#8d5fad" stroke="#3a312a" stroke-width="2.5"/>
          <circle cx="68" cy="52" r="13" fill="#9a6cb8" stroke="#3a312a" stroke-width="2.5"/>
          <circle cx="40" cy="70" r="13" fill="#9a6cb8" stroke="#3a312a" stroke-width="2.5"/>
          <circle cx="60" cy="70" r="14" fill="#a87ac6" stroke="#3a312a" stroke-width="2.6"/>
          <circle cx="52" cy="87" r="12" fill="#8d5fad" stroke="#3a312a" stroke-width="2.5"/>
          <!-- 無表情 -->
          <circle cx="55" cy="68" r="2" fill="#3a312a"/>
          <circle cx="65" cy="68" r="2" fill="#3a312a"/>
          <line x1="57" y1="74" x2="63" y2="74" stroke="#3a312a" stroke-width="2"/>
          <!-- スマホ -->
          <rect x="74" y="64" width="18" height="28" rx="3" fill="#3a312a"/>
          <rect x="77" y="68" width="12" height="19" fill="#d8f0ff"/>
        </svg>`
    },
    {
      id: 'kaiten-melon',
      no: '53',
      name: '回転ずしメロン',
      category: 'surreal',
      rarity: 1,
      sugar: '15度（一皿330円）',
      silliness: '★★★★☆',
      reaction: '「そろそろ誰か取ってくれないと5周目だよ…」',
      note: 'なぜか回転ずしのお皿に乗った状態で育ってしまったメロン。デザート枠なのかネタ枠なのか本人も悩んでいる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="回転ずしメロン">
          <!-- 回転ずしのお皿 -->
          <ellipse cx="60" cy="88" rx="46" ry="15" fill="#fffdf7" stroke="#3a312a" stroke-width="2.6"/>
          <ellipse cx="60" cy="88" rx="34" ry="10" fill="none" stroke="#e5485a" stroke-width="3" stroke-dasharray="10 6"/>
          <!-- メロン本体 -->
          <circle cx="60" cy="58" r="26" fill="#a8d882" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M60 32 L60 22 M50 22 L70 22" stroke="#6c5138" stroke-width="3" stroke-linecap="round"/>
          <path d="M40 48 Q60 58 80 48 M38 64 Q60 74 82 64" fill="none" stroke="#dfecc8" stroke-width="2"/>
          <circle cx="52" cy="58" r="2.4" fill="#3a312a"/>
          <circle cx="68" cy="58" r="2.4" fill="#3a312a"/>
          <path d="M56 66 Q60 64 64 66" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'shomei-kiwi',
      no: '54',
      name: '証明写真キウイ',
      category: 'surreal',
      rarity: 1,
      sugar: '12度（履歴書サイズ）',
      silliness: '★★★★☆',
      reaction: '「歯を見せずに真顔で撮られました。」',
      note: '3cm×4cmの水色背景にきっちり収まったスーツ姿のキウイ。写りが少し気に入っておらず、撮り直したいと思っている。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="証明写真キウイ">
          <!-- 証明写真フレーム -->
          <rect x="24" y="16" width="72" height="88" rx="4" fill="#a8d8f7" stroke="#3a312a" stroke-width="3"/>
          <!-- スーツの肩 -->
          <path d="M30 102 C32 84 44 80 60 80 C76 80 88 84 90 102 Z" fill="#363c4a" stroke="#3a312a" stroke-width="2.2"/>
          <polygon points="52,80 60,94 68,80" fill="#fffdf7"/>
          <polygon points="58,82 60,94 62,82" fill="#d4443f"/>
          <!-- 真面目キウイ頭 -->
          <ellipse cx="60" cy="56" rx="22" ry="26" fill="#a87b4f" stroke="#3a312a" stroke-width="2.6"/>
          <circle cx="52" cy="54" r="2.4" fill="#3a312a"/>
          <circle cx="68" cy="54" r="2.4" fill="#3a312a"/>
          <line x1="55" y1="65" x2="65" y2="65" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'mosaic-momo',
      no: '55',
      name: 'モザイク桃',
      category: 'surreal',
      rarity: 2,
      sugar: '15度（※自主規制）',
      silliness: '★★★★★',
      reaction: '「べ、別に変なことしてないのにモザイクが！」',
      note: '形があまりにもツヤツヤすぎて勝手に自主規制モザイクがかかってしまった桃。よく見るとただのとてもきれいな桃。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="モザイク桃">
          <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
          <path d="M60 32 Q74 16 88 24 Q78 36 62 34" fill="#77b362" stroke="#3a312a" stroke-width="2.2"/>
          <path d="M60 34 C40 28 26 48 28 70 C30 90 46 96 60 94 C74 96 90 90 92 70 C94 48 80 28 60 34 Z" fill="#ffb8c6" stroke="#3a312a" stroke-width="2.8"/>
          <!-- モザイクブロック -->
          <g stroke="#fffdf7" stroke-width="0.8">
            <rect x="40" y="50" width="10" height="10" fill="#ff9eb0"/>
            <rect x="50" y="50" width="10" height="10" fill="#ffd6de"/>
            <rect x="60" y="50" width="10" height="10" fill="#f5899e"/>
            <rect x="70" y="50" width="10" height="10" fill="#ffc4d0"/>
            <rect x="40" y="60" width="10" height="10" fill="#ffd6de"/>
            <rect x="50" y="60" width="10" height="10" fill="#f07d94"/>
            <rect x="60" y="60" width="10" height="10" fill="#ffb8c6"/>
            <rect x="70" y="60" width="10" height="10" fill="#f5899e"/>
            <rect x="40" y="70" width="10" height="10" fill="#f5899e"/>
            <rect x="50" y="70" width="10" height="10" fill="#ffc4d0"/>
            <rect x="60" y="70" width="10" height="10" fill="#ffd6de"/>
            <rect x="70" y="70" width="10" height="10" fill="#ff9eb0"/>
          </g>
        </svg>`
    },
    {
      id: '404-ichigo',
      no: '56',
      name: '404 Not Found いちご',
      category: 'surreal',
      rarity: 2,
      sugar: '404 Error',
      silliness: '★★★★★',
      reaction: '「いちごの読み込みに失敗しました（再読込して）」',
      note: '畑の通信が不安定なときに育ってしまうエラーいちご。赤い色が途中で読み込み切れず、下半分が画像切れアイコンになっている。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="404いちご">
          <!-- ブラウザウィンドウ枠 -->
          <rect x="20" y="20" width="80" height="80" rx="8" fill="#fffdf7" stroke="#3a312a" stroke-width="2.8"/>
          <line x1="20" y1="36" x2="100" y2="36" stroke="#3a312a" stroke-width="2.2"/>
          <circle cx="30" cy="28" r="3" fill="#eb5353"/>
          <circle cx="40" cy="28" r="3" fill="#f7d654"/>
          <circle cx="50" cy="28" r="3" fill="#69a75c"/>
          <!-- 上半分だけ読み込まれた苺 -->
          <path d="M44 50 L60 44 L76 50 L74 62 L46 62 Z" fill="#ef5b6c" stroke="#3a312a" stroke-width="2.2"/>
          <path d="M48 48 L60 40 L72 48" fill="#69a75c" stroke="#3a312a" stroke-width="2"/>
          <!-- 404文字 -->
          <text x="60" y="84" text-anchor="middle" font-size="18" font-weight="bold" fill="#3a312a" font-family="monospace">404</text>
          <text x="60" y="94" text-anchor="middle" font-size="8" fill="#7a6d61" font-family="monospace">NOT FOUND</text>
        </svg>`
    },
    {
      id: 'nagasugiru-banana',
      no: '57',
      name: '長すぎるバナナ',
      category: 'surreal',
      rarity: 2,
      sugar: '13度（全長1.8m）',
      silliness: '★★★★★',
      reaction: '「枠におさまりきりませんでした…」',
      note: '図鑑のイラスト枠を突き破って上へ伸び続ける規格外バナナ。上のはしっこが今どこにあるのか誰も知らない。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="長すぎるバナナ">
          <ellipse cx="60" cy="104" rx="26" ry="7" fill="rgba(58,49,42,0.12)"/>
          <!-- 画面上端を突き抜けるバナナ -->
          <path d="M46 -6 L74 -6 L76 86 C76 98 68 102 60 102 C52 102 44 98 44 86 Z" fill="#f9dc5c" stroke="#3a312a" stroke-width="2.8"/>
          <line x1="56" y1="-4" x2="56" y2="96" stroke="#e6be32" stroke-width="2"/>
          <!-- 下の方に申し訳程度の顔 -->
          <circle cx="54" cy="78" r="2.2" fill="#3a312a"/>
          <circle cx="66" cy="78" r="2.2" fill="#3a312a"/>
          <line x1="57" y1="86" x2="63" y2="86" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
          <text x="80" y="26" font-size="11" fill="#6f6257" font-family="Yomogi, sans-serif">ながっ…</text>
        </svg>`
    },
    {
      id: 'ojigi-younashi',
      no: '58',
      name: 'おじぎする洋なし',
      category: 'surreal',
      rarity: 2,
      sugar: '13度（誠意の甘さ）',
      silliness: '★★★★☆',
      reaction: '「この度は収穫いただき誠に申し訳ございません！」',
      note: '角度きっかり90度の最敬礼をキープし続けている洋なし。何も悪いことはしていないのにとりあえず謝ってくる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="おじぎする洋なし">
          <ellipse cx="62" cy="100" rx="38" ry="8" fill="rgba(58,49,42,0.12)"/>
          <!-- 90度に曲がった洋なし -->
          <path d="M84 94 C96 94 100 72 90 58 C82 48 64 52 52 54 C36 56 22 52 20 62 C18 72 34 76 50 74 C60 73 62 94 84 94 Z" fill="#cde378" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M20 62 L12 60" stroke="#6c5138" stroke-width="2.8" stroke-linecap="round"/>
          <!-- 90度マーク -->
          <path d="M62 74 L62 84 L72 84" fill="none" stroke="#d4443f" stroke-width="1.8"/>
          <text x="48" y="38" font-size="11" fill="#3a312a" font-family="Yomogi, sans-serif">ペコリ(90°)</text>
        </svg>`
    },
    {
      id: 'sunglass-pine',
      no: '59',
      name: 'サングラスかけすぎパイン',
      category: 'surreal',
      rarity: 3,
      sugar: '15度（チョイ悪味）',
      silliness: '★★★★★',
      reaction: '「まぶしくて前がぜんぜん見えねぇぜ…」',
      note: 'クールさを追求した結果、サングラスを3本重ねがけしてしまったパイン。カッコいいが視界がほぼ真っ暗。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="サングラスかけすぎパイン">
          <ellipse cx="60" cy="102" rx="30" ry="7" fill="rgba(58,49,42,0.12)"/>
          <path d="M44 40 L34 16 L52 32 L60 10 L68 32 L86 16 L76 40 Z" fill="#69a75c" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
          <ellipse cx="60" cy="70" rx="26" ry="30" fill="#f7cf4d" stroke="#3a312a" stroke-width="2.8"/>
          <!-- 3段重ねサングラス -->
          <g fill="#2b2623" stroke="#3a312a" stroke-width="2">
            <rect x="38" y="47" width="19" height="10" rx="3"/>
            <rect x="63" y="47" width="19" height="10" rx="3"/>
            <line x1="57" y1="51" x2="63" y2="51"/>

            <rect x="36" y="60" width="21" height="11" rx="3"/>
            <rect x="63" y="60" width="21" height="11" rx="3"/>
            <line x1="57" y1="65" x2="63" y2="65"/>

            <rect x="38" y="74" width="19" height="10" rx="3"/>
            <rect x="63" y="74" width="19" height="10" rx="3"/>
            <line x1="57" y1="78" x2="63" y2="78"/>
          </g>
          <path d="M54 90 Q60 94 66 90" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'polygon-ringo',
      no: '60',
      name: 'ポリゴンりんご',
      category: 'surreal',
      rarity: 3,
      sugar: '14度（カクカク食感）',
      silliness: '★★★★★',
      reaction: '「頂点数が足りなくてすみません…」',
      note: '1990年代のゲーム機から迷い込んだようなローポリゴンりんご。かじるとシャリッではなく「カクッ」と音がする。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="ポリゴンりんご">
          <polygon points="32,102 60,96 88,102 60,108" fill="rgba(58,49,42,0.14)"/>
          <!-- 角張った茎と葉 -->
          <polygon points="58,34 62,18 66,20 62,34" fill="#6c5138" stroke="#3a312a" stroke-width="2"/>
          <polygon points="64,24 84,18 74,32" fill="#69a75c" stroke="#3a312a" stroke-width="2"/>
          <!-- 三角ポリゴンのりんご -->
          <polygon points="60,36 32,46 44,68" fill="#ff7373" stroke="#3a312a" stroke-width="2"/>
          <polygon points="60,36 44,68 76,68" fill="#eb5353" stroke="#3a312a" stroke-width="2"/>
          <polygon points="60,36 76,68 88,46" fill="#d43f3f" stroke="#3a312a" stroke-width="2"/>
          <polygon points="32,46 36,84 44,68" fill="#e04848" stroke="#3a312a" stroke-width="2"/>
          <polygon points="44,68 36,84 60,96" fill="#c93636" stroke="#3a312a" stroke-width="2"/>
          <polygon points="44,68 60,96 76,68" fill="#db4444" stroke="#3a312a" stroke-width="2"/>
          <polygon points="76,68 60,96 84,84" fill="#b52d2d" stroke="#3a312a" stroke-width="2"/>
          <polygon points="76,68 84,84 88,46" fill="#c93636" stroke="#3a312a" stroke-width="2"/>
        </svg>`
    },
    {
      id: 'timecard-avocado',
      no: '61',
      name: 'タイムカード押すアボカド',
      category: 'surreal',
      rarity: 3,
      sugar: '4度（定時ダッシュ）',
      silliness: '★★★★★',
      reaction: '「ガチャン！08:59セーフ！！今日も耐えた！」',
      note: '毎朝始業1分前にスライディングで打刻する社会派アボカド。定時のチャイムが鳴ると0.2秒で土から退勤する。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="タイムカード押すアボカド">
          <ellipse cx="60" cy="102" rx="38" ry="7" fill="rgba(58,49,42,0.12)"/>
          <!-- タイムレコーダー -->
          <rect x="66" y="46" width="38" height="52" rx="5" fill="#e5e0d5" stroke="#3a312a" stroke-width="2.6"/>
          <rect x="72" y="54" width="26" height="14" rx="2" fill="#2c3539"/>
          <text x="85" y="64" text-anchor="middle" font-size="9" font-weight="bold" fill="#7be067" font-family="monospace">08:59</text>
          <rect x="76" y="34" width="18" height="16" fill="#fff4c2" stroke="#3a312a" stroke-width="2"/>
          <!-- 必死なアボカド -->
          <path d="M40 34 C28 34 20 56 20 74 C20 90 28 98 40 98 C52 98 60 90 60 74 C60 56 52 34 40 34 Z" fill="#4f7942" stroke="#3a312a" stroke-width="2.6"/>
          <path d="M40 40 C31 40 25 58 25 74 C25 87 31 92 40 92 C49 92 55 87 55 74 C55 58 49 40 40 40 Z" fill="#d3e892"/>
          <circle cx="40" cy="74" r="11" fill="#9e6238" stroke="#3a312a" stroke-width="2"/>
          <circle cx="36" cy="72" r="1.8" fill="#3a312a"/>
          <circle cx="44" cy="72" r="1.8" fill="#3a312a"/>
          <circle cx="40" cy="78" r="2.4" fill="#3a312a"/>
          <!-- 伸ばした腕 -->
          <path d="M54 60 L75 44" stroke="#3a312a" stroke-width="3" stroke-linecap="round"/>
        </svg>`
    },
    {
      id: 'mitosu-papaya',
      no: '62',
      name: 'すべてを見通すパパイヤ',
      category: 'surreal',
      rarity: 4,
      sugar: '???度（真理のトロピカル）',
      silliness: '★★★★★',
      reaction: '「おぬし…今夜おやつを食べる未来が見えるぞ…」',
      note: '縦に割ると神秘的な第三の目が開眼する伝説のパパイヤ。冷蔵庫の奥で忘れられている食材の場所をすべて言い当てる。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="すべてを見通すパパイヤ">
          <!-- 神秘の三角オーラ -->
          <polygon points="60,10 106,96 14,96" fill="none" stroke="#ffd84d" stroke-width="2.6" stroke-dasharray="5 3"/>
          <!-- パパイヤ本体 -->
          <path d="M60 22 C42 22 32 48 32 70 C32 90 44 100 60 100 C76 100 88 90 88 70 C88 48 78 22 60 22 Z" fill="#f7a83b" stroke="#3a312a" stroke-width="2.8"/>
          <path d="M60 30 C47 30 40 52 40 70 C40 86 48 92 60 92 C72 92 80 86 80 70 C80 52 73 30 60 30 Z" fill="#ff7c4c" stroke="#3a312a" stroke-width="2"/>
          <!-- すべてを見通す瞳 -->
          <path d="M40 66 Q60 48 80 66 Q60 84 40 66 Z" fill="#fffdf7" stroke="#3a312a" stroke-width="2.5"/>
          <circle cx="60" cy="66" r="9" fill="#3b5998" stroke="#3a312a" stroke-width="2"/>
          <circle cx="60" cy="66" r="4" fill="#1a1a2e"/>
          <circle cx="57" cy="63" r="2" fill="#ffffff"/>
        </svg>`
    },
    {
      id: 'golden-mori',
      no: '63',
      name: '伝説の黄金ふざけ盛り',
      category: 'surreal',
      rarity: 4,
      sugar: '99度（お祝いMAX）',
      silliness: '★★★★★',
      reaction: '「ジャジャーン！！農園オールスター集合だー!!」',
      note: '図鑑の最後を飾る黄金のフルーツバスケット。やる気ゼロみかんや真顔バナナたちがパーティ帽をかぶって大騒ぎしている。',
      svg: `
        <svg viewBox="0 0 120 120" aria-label="伝説の黄金ふざけ盛り">
          <ellipse cx="60" cy="102" rx="42" ry="8" fill="rgba(58,49,42,0.14)"/>
          <!-- 黄金の果物たち -->
          <path d="M74 28 C84 36 88 54 78 68 L66 64 C72 52 70 40 66 32 Z" fill="#ffe04d" stroke="#3a312a" stroke-width="2.4"/>
          <circle cx="44" cy="54" r="18" fill="#ffd23f" stroke="#3a312a" stroke-width="2.5"/>
          <circle cx="66" cy="56" r="17" fill="#ffb833" stroke="#3a312a" stroke-width="2.5"/>
          <!-- 小さなパーティ帽 -->
          <polygon points="44,18 35,38 53,38" fill="#ff7396" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="44" cy="16" r="3.5" fill="#fffdf7" stroke="#3a312a" stroke-width="1.6"/>
          <!-- ミニ顔たち -->
          <circle cx="39" cy="52" r="2" fill="#3a312a"/>
          <circle cx="49" cy="52" r="2" fill="#3a312a"/>
          <path d="M41 58 Q44 61 47 58" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
          <line x1="60" y1="54" x2="65" y2="54" stroke="#3a312a" stroke-width="2"/>
          <line x1="69" y1="54" x2="74" y2="54" stroke="#3a312a" stroke-width="2"/>
          <line x1="63" y1="61" x2="71" y2="61" stroke="#3a312a" stroke-width="2"/>
          <!-- 黄金のかご -->
          <path d="M20 66 L100 66 L88 98 L32 98 Z" fill="#e6a832" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
          <line x1="25" y1="78" x2="95" y2="78" stroke="#3a312a" stroke-width="2"/>
          <line x1="30" y1="89" x2="90" y2="89" stroke="#3a312a" stroke-width="2"/>
          <!-- キラキラ星 -->
          <path d="M18 28 L20 33 L25 35 L20 37 L18 42 L16 37 L11 35 L16 33 Z" fill="#ffd84d" stroke="#3a312a" stroke-width="1.4"/>
          <path d="M98 22 L100 27 L105 29 L100 31 L98 36 L96 31 L91 29 L96 27 Z" fill="#ffd84d" stroke="#3a312a" stroke-width="1.4"/>
        </svg>`
    }
  ];

  if (Array.isArray(window.FRUITS)) {
    window.FRUITS.push(...EXTRA_FRUITS);
  }
})();
