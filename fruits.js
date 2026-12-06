// =====================================================
// ふざけ農園の観察ノート — 果物データ & 手描き風SVGアート (全21種)
// =====================================================

window.CARE_ITEMS = {
  water: {
    id: 'water',
    name: 'ふつうの水',
    icon: '💧',
    desc: 'ゆるかわ多め',
    growMs: 5000,
    categoryWeights: { yurukawa: 55, dajare: 25, surreal: 20 },
    rarityWeights: { 1: 56, 2: 28, 3: 13, 4: 3 },
    speech: ['じゃばじゃば…', 'ごくごく…', 'しっとり〜']
  },
  energy: {
    id: 'energy',
    name: '謎のエナドリ',
    icon: '⚡',
    desc: 'シュール・速い',
    growMs: 3600,
    categoryWeights: { yurukawa: 15, dajare: 20, surreal: 65 },
    rarityWeights: { 1: 42, 2: 33, 3: 19, 4: 6 },
    speech: ['シュワワワ!!', 'みなぎってきた…', '目がさえた!!']
  },
  pun: {
    id: 'pun',
    name: 'ダジャレ',
    icon: '💬',
    desc: 'ダジャレ多め',
    growMs: 4600,
    categoryWeights: { yurukawa: 20, dajare: 65, surreal: 15 },
    rarityWeights: { 1: 45, 2: 32, 3: 18, 4: 5 },
    speech: ['「ふとんがふっとんだ」', '「アルミ缶の上にあるミカン」', '「すいかをすいかに…」']
  },
  rainbow: {
    id: 'rainbow',
    name: 'きまぐれ虹じょうろ',
    icon: '🌈',
    desc: '激レア・伝説UP!',
    growMs: 3200,
    categoryWeights: { yurukawa: 34, dajare: 33, surreal: 33 },
    rarityWeights: { 1: 8, 2: 27, 3: 40, 4: 25 },
    speech: ['キラキラキラ〜✨', 'すごい気配がする！', 'まぶしい！！']
  }
};

window.CATEGORY_LABELS = {
  yurukawa: 'ゆるかわ脱力',
  dajare: 'ダジャレ系',
  surreal: 'シュール系'
};

window.RARITY_LABELS = {
  1: { stars: '★', name: 'ふつう', className: 'rarity-1' },
  2: { stars: '★★', name: 'ちょっとレア', className: 'rarity-2' },
  3: { stars: '★★★', name: '激レア', className: 'rarity-3' },
  4: { stars: '★★★★', name: 'でんせつ', className: 'rarity-4' }
};

// 畑の状態イラスト (木枠の土にそのままなじむ手描き風SVG)
window.PLOT_SVGS = {
  empty: `
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <ellipse cx="60" cy="84" rx="46" ry="16" fill="#704a26" opacity="0.45"/>
      <ellipse cx="60" cy="81" rx="42" ry="13" fill="#8b5e34" stroke="#4a321c" stroke-width="2.2" stroke-dasharray="6 4"/>
      <path d="M36 81 Q48 76 60 81 Q72 86 84 81" fill="none" stroke="#684321" stroke-width="2" stroke-linecap="round"/>
      <g class="svg-bob-soft">
        <circle cx="60" cy="48" r="15" fill="#fffdf6" stroke="#3a312a" stroke-width="2.4"/>
        <path d="M60 40 L60 56 M52 48 L68 48" stroke="#69a75c" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </svg>`,
  planted: `
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <ellipse cx="60" cy="85" rx="46" ry="15" fill="#633f1e" opacity="0.5"/>
      <path d="M24 84 Q60 54 96 84 Z" fill="#9a6b3d" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M40 82 Q60 66 80 82" fill="#82552b" opacity="0.5"/>
      <g class="svg-wiggle">
        <ellipse cx="60" cy="68" rx="8.5" ry="11" fill="#f5dca8" stroke="#3a312a" stroke-width="2.4" transform="rotate(-10 60 68)"/>
        <circle cx="57" cy="67" r="1.6" fill="#3a312a"/>
        <circle cx="63" cy="68" r="1.6" fill="#3a312a"/>
        <path d="M58 72 Q60 74 62 72" fill="none" stroke="#3a312a" stroke-width="1.6" stroke-linecap="round"/>
      </g>
      <g class="svg-bob-soft">
        <path d="M66 38 Q86 24 98 36 Q102 46 86 48 L75 53 L78 46 Q64 44 66 38 Z" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
        <path d="M82 32 Q78 39 82 42 Q86 39 82 32 Z" fill="#5c9bd6" stroke="#3a312a" stroke-width="1.5"/>
      </g>
    </svg>`,
  growing1: `
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <ellipse cx="60" cy="86" rx="46" ry="14" fill="#5e3b1b" opacity="0.52"/>
      <path d="M24 85 Q60 62 96 85 Z" fill="#7c522c" stroke="#3a312a" stroke-width="2.5" stroke-linejoin="round"/>
      <g class="svg-sway">
        <path d="M60 76 Q58 55 60 40" fill="none" stroke="#47873c" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M60 52 Q36 36 38 50 Q42 62 60 56" fill="#82c96e" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M60 50 Q84 34 82 48 Q78 60 60 54" fill="#9de086" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="32" cy="34" r="3.4" fill="#6ab5f5" stroke="#3a312a" stroke-width="1.4"/>
        <circle cx="88" cy="30" r="2.8" fill="#6ab5f5" stroke="#3a312a" stroke-width="1.4"/>
      </g>
    </svg>`,
  growing2: `
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <ellipse cx="60" cy="87" rx="46" ry="14" fill="#5e3b1b" opacity="0.52"/>
      <path d="M24 86 Q60 64 96 86 Z" fill="#7c522c" stroke="#3a312a" stroke-width="2.5" stroke-linejoin="round"/>
      <g class="svg-sway">
        <path d="M60 78 Q56 52 61 32" fill="none" stroke="#47873c" stroke-width="4" stroke-linecap="round"/>
        <path d="M60 62 Q28 46 33 61 Q40 74 60 66" fill="#77bf65" stroke="#3a312a" stroke-width="2.4"/>
        <path d="M61 58 Q92 42 87 58 Q80 70 61 62" fill="#95db7e" stroke="#3a312a" stroke-width="2.4"/>
        <ellipse cx="61" cy="31" rx="16" ry="15" fill="#ffe77a" stroke="#3a312a" stroke-width="2.6"/>
        <text x="54" y="38" font-size="18" font-weight="bold" fill="#3a312a" font-family="Yomogi, sans-serif">?</text>
        <path d="M34 24 L41 29 M86 22 L79 28" stroke="#e2524c" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </svg>`,
  ready: `
    <svg viewBox="0 0 120 110" aria-hidden="true">
      <ellipse cx="60" cy="88" rx="46" ry="14" fill="#5e3b1b" opacity="0.55"/>
      <ellipse cx="60" cy="60" rx="38" ry="32" fill="#fff199" opacity="0.55"/>
      <path d="M24 87 Q60 68 96 87 Z" fill="#7c522c" stroke="#3a312a" stroke-width="2.5" stroke-linejoin="round"/>
      <g class="svg-ready-bounce">
        <path d="M30 78 Q18 48 42 54" fill="#7bc468" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M90 78 Q102 48 78 54" fill="#96de80" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M36 82 C32 42 46 34 60 34 C74 34 88 42 84 82 Z" fill="#fff078" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="51" cy="57" r="3" fill="#3a312a"/>
        <circle cx="69" cy="57" r="3" fill="#3a312a"/>
        <ellipse cx="44" cy="63" rx="4" ry="2.2" fill="#f38282" opacity="0.65"/>
        <ellipse cx="76" cy="63" rx="4" ry="2.2" fill="#f38282" opacity="0.65"/>
        <path d="M54 65 Q60 71 66 65" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M60 8 L60 21 M28 19 L37 28 M92 19 L83 28" stroke="#e2524c" stroke-width="3" stroke-linecap="round"/>
        <path d="M18 42 L27 44 M102 42 L93 44" stroke="#f2a22c" stroke-width="2.8" stroke-linecap="round"/>
      </g>
    </svg>`
};

// 全21種のふざけた果物図鑑データ
window.FRUITS = [
  // ========================
  // ゆるかわ・脱力系 (7種)
  // ========================
  {
    id: 'yaruki-mikan',
    no: '01',
    name: 'やる気ゼロみかん',
    category: 'yurukawa',
    rarity: 1,
    sugar: '7度（甘くするのも面倒）',
    silliness: '★★☆☆☆',
    reaction: '「はぁ〜…収穫されちゃったかぁ…」',
    note: '皮をむく気力も、むかれる気力もない脱力みかん。コタツの近くに転がしておくとそのまま春まで1ミリも動かない。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="やる気ゼロみかん">
        <ellipse cx="60" cy="96" rx="46" ry="10" fill="rgba(58,49,42,0.12)"/>
        <path d="M18 82 C16 58 34 50 60 52 C88 50 106 60 102 82 C98 96 80 98 60 98 C38 98 20 96 18 82 Z" fill="#f7a440" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
        <ellipse cx="40" cy="65" rx="9" ry="4" fill="#ffd28a" opacity="0.7" transform="rotate(-10 40 65)"/>
        <path d="M60 52 Q61 44 64 42" fill="none" stroke="#538f47" stroke-width="3" stroke-linecap="round"/>
        <path d="M62 44 Q80 42 84 54 Q70 55 62 47" fill="#77b362" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- 脱力顔 -->
        <line x1="40" y1="73" x2="50" y2="75" stroke="#3a312a" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="70" y1="75" x2="80" y2="73" stroke="#3a312a" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M54 83 Q60 80 66 83" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        <ellipse cx="36" cy="80" rx="5" ry="2.8" fill="#f07b6e" opacity="0.55"/>
        <ellipse cx="84" cy="80" rx="5" ry="2.8" fill="#f07b6e" opacity="0.55"/>
        <!-- ためいき -->
        <path d="M84 40 Q94 34 92 26 Q98 22 104 28" fill="none" stroke="#8a7c70" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 3"/>
        <text x="16" y="38" font-size="11" fill="#7b6d61" font-family="Yomogi, sans-serif">だる〜…</text>
      </svg>`
  },
  {
    id: 'neoki-ichigo',
    no: '02',
    name: '寝起きいちご',
    category: 'yurukawa',
    rarity: 1,
    sugar: '11度（昼から本気出す）',
    silliness: '★★☆☆☆',
    reaction: '「んぁ…いま何時…？」',
    note: '朝摘みされるとめちゃくちゃ機嫌が悪い。ヘタが寝ぐせで爆発しているのがチャームポイントで、水で顔を洗うと目が覚める。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="寝起きいちご">
        <ellipse cx="60" cy="100" rx="30" ry="8" fill="rgba(58,49,42,0.12)"/>
        <path d="M30 48 C28 32 46 30 60 32 C76 30 92 34 90 50 C88 74 73 98 60 98 C46 98 32 74 30 48 Z" fill="#ef5b6c" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- 寝ぐせ爆発ヘタ -->
        <path d="M40 36 L26 22 L48 30 L52 10 L62 28 L78 12 L72 30 L94 24 L78 38 L62 35 Z" fill="#69a75c" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- 種 -->
        <circle cx="40" cy="54" r="1.7" fill="#ffe79e"/>
        <circle cx="80" cy="54" r="1.7" fill="#ffe79e"/>
        <circle cx="44" cy="76" r="1.7" fill="#ffe79e"/>
        <circle cx="76" cy="76" r="1.7" fill="#ffe79e"/>
        <circle cx="60" cy="86" r="1.7" fill="#ffe79e"/>
        <!-- 寝ぼけ顔 -->
        <path d="M43 58 L53 60" stroke="#3a312a" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="71" cy="59" r="3" fill="#3a312a"/>
        <line x1="66" y1="56" x2="76" y2="57" stroke="#ef5b6c" stroke-width="3"/>
        <line x1="66" y1="57" x2="76" y2="58" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="60" cy="69" r="3.4" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
        <!-- 鼻ちょうちん -->
        <circle cx="72" cy="66" r="8" fill="rgba(226, 240, 251, 0.85)" stroke="#3a312a" stroke-width="2"/>
        <path d="M70 62 Q73 61 75 64" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: 'toketa-momo',
    no: '03',
    name: 'ちょっと溶けた桃',
    category: 'yurukawa',
    rarity: 1,
    sugar: '14度（ゆるくて甘い）',
    silliness: '★★★☆☆',
    reaction: '「ふにゃ〜…きもちいい〜…」',
    note: '「もう今日はこれでいいや」と思った瞬間に少し溶けた桃。手で持つと指のあいだから逃げるので、スプーンで食べるのが正解。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="ちょっと溶けた桃">
        <!-- 溶けだまり -->
        <path d="M16 92 C14 82 28 80 34 74 C36 42 52 28 60 36 C68 28 86 42 86 72 C92 78 106 80 104 91 C102 100 84 102 72 99 C64 104 48 104 40 99 C26 102 18 98 16 92 Z" fill="#ffb8c6" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M60 36 Q56 54 62 66" fill="none" stroke="#e48a9c" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M60 34 Q74 18 88 26 Q78 38 62 36" fill="#77b362" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="45" cy="52" rx="7" ry="4" fill="#ffe4ea" opacity="0.8" transform="rotate(-20 45 52)"/>
        <!-- うっとり顔 -->
        <path d="M43 66 Q48 70 53 66" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M67 66 Q72 70 77 66" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M55 74 Q58 78 60 74 Q62 78 65 74" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="38" cy="72" rx="5" ry="3" fill="#f37d92" opacity="0.55"/>
        <ellipse cx="82" cy="72" rx="5" ry="3" fill="#f37d92" opacity="0.55"/>
        <text x="16" y="42" font-size="11" fill="#8b6b73" font-family="Yomogi, sans-serif">とろ〜ん</text>
      </svg>`
  },
  {
    id: 'hitomishiri-budo',
    no: '04',
    name: '人見知りぶどう',
    category: 'yurukawa',
    rarity: 2,
    sugar: '13度（仲良くなると甘い）',
    silliness: '★★★☆☆',
    reaction: '「あ、あの…見ないでください…」',
    note: '目が合うとすぐ葉っぱの裏に隠れる。1房にたくさん粒がいるが、全員が「誰か先にしゃべって…」と思っている。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="人見知りぶどう">
        <ellipse cx="64" cy="102" rx="28" ry="7" fill="rgba(58,49,42,0.12)"/>
        <!-- つる -->
        <path d="M60 18 Q62 28 60 36" fill="none" stroke="#6c5138" stroke-width="3" stroke-linecap="round"/>
        <!-- ぶどう粒たち -->
        <circle cx="52" cy="48" r="13" fill="#9a6cb8" stroke="#3a312a" stroke-width="2.5"/>
        <circle cx="72" cy="48" r="13" fill="#8d5fad" stroke="#3a312a" stroke-width="2.5"/>
        <circle cx="44" cy="66" r="13" fill="#8d5fad" stroke="#3a312a" stroke-width="2.5"/>
        <circle cx="64" cy="66" r="13" fill="#a87ac6" stroke="#3a312a" stroke-width="2.5"/>
        <circle cx="82" cy="66" r="13" fill="#9a6cb8" stroke="#3a312a" stroke-width="2.5"/>
        <circle cx="54" cy="84" r="12" fill="#9a6cb8" stroke="#3a312a" stroke-width="2.5"/>
        <circle cx="73" cy="84" r="12" fill="#8d5fad" stroke="#3a312a" stroke-width="2.5"/>
        <!-- 恥ずかしがり目 -->
        <circle cx="75" cy="47" r="2.1" fill="#3a312a"/>
        <circle cx="83" cy="65" r="2.1" fill="#3a312a"/>
        <circle cx="75" cy="83" r="2.1" fill="#3a312a"/>
        <ellipse cx="86" cy="69" rx="3.2" ry="1.8" fill="#f38ba8" opacity="0.7"/>
        <!-- 隠れるための大きな葉っぱ -->
        <path d="M18 36 C28 18 54 22 66 42 C72 60 66 86 42 90 C22 86 14 58 18 36 Z" fill="#77b362" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M28 42 Q42 56 50 78" fill="none" stroke="#4f833e" stroke-width="2" stroke-linecap="round"/>
        <text x="74" y="30" font-size="11" fill="#6f6257" font-family="Yomogi, sans-serif">チラッ…</text>
      </svg>`
  },
  {
    id: 'futon-banana',
    no: '05',
    name: 'ふとん巻きバナナ',
    category: 'yurukawa',
    rarity: 2,
    sugar: '15度（ぬくぬく）',
    silliness: '★★★☆☆',
    reaction: '「あと5分だけ寝かせて…」',
    note: '自分の皮を「おふとん」と呼んで絶対に出てこない。無理にむこうとすると「まだ寒いよぉ」と聞こえる気がする。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="ふとん巻きバナナ">
        <ellipse cx="60" cy="96" rx="44" ry="10" fill="rgba(58,49,42,0.12)"/>
        <!-- まくら -->
        <rect x="18" y="64" width="24" height="18" rx="6" fill="#fffdf7" stroke="#3a312a" stroke-width="2.3" transform="rotate(-8 30 73)"/>
        <!-- 中身のバナナ顔 -->
        <ellipse cx="38" cy="68" rx="16" ry="15" fill="#fff4c4" stroke="#3a312a" stroke-width="2.6"/>
        <path d="M30 67 Q34 71 38 67" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M41 66 Q45 70 49 66" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        <ellipse cx="30" cy="72" rx="3.4" ry="2" fill="#f38b8b" opacity="0.6"/>
        <path d="M38 74 Q41 77 44 74" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
        <!-- バナナの皮ふとん -->
        <path d="M44 54 C62 46 92 52 102 72 C106 84 94 94 74 94 C54 94 42 88 42 74 Z" fill="#f7d654" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M44 54 Q52 68 48 86" fill="none" stroke="#d4aa2a" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M98 72 L106 68 L104 77" fill="#7a5430" stroke="#3a312a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Zzz -->
        <text x="64" y="38" font-size="16" font-weight="bold" fill="#5c9bd6" font-family="Yomogi, sans-serif">Z</text>
        <text x="79" y="30" font-size="12" font-weight="bold" fill="#5c9bd6" font-family="Yomogi, sans-serif">z</text>
        <text x="90" y="24" font-size="10" font-weight="bold" fill="#5c9bd6" font-family="Yomogi, sans-serif">z</text>
      </svg>`
  },
  {
    id: 'tameiki-lemon',
    no: '06',
    name: 'ためいきレモン',
    category: 'yurukawa',
    rarity: 3,
    sugar: '2度（酸っぱくて切ない）',
    silliness: '★★★★☆',
    reaction: '「どうせ唐揚げの横に残されるんでしょ…」',
    note: '収穫される前から人生を達観してボヤいているレモン。ネガティブだが香りは最高にさわやかで、実はファンが多い。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="ためいきレモン">
        <ellipse cx="60" cy="98" rx="36" ry="9" fill="rgba(58,49,42,0.12)"/>
        <!-- レモン本体 -->
        <path d="M26 70 C24 50 40 42 60 42 C80 42 96 50 94 70 C92 88 78 96 60 96 C42 96 28 88 26 70 Z" fill="#f9e45b" stroke="#3a312a" stroke-width="2.8"/>
        <circle cx="23" cy="69" r="5" fill="#f9e45b" stroke="#3a312a" stroke-width="2.5"/>
        <circle cx="97" cy="69" r="5" fill="#f9e45b" stroke="#3a312a" stroke-width="2.5"/>
        <!-- しょんぼり顔 -->
        <path d="M44 65 L52 69 L44 73" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M76 65 L68 69 L76 73" fill="none" stroke="#3a312a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M54 81 Q57 77 60 81 Q63 77 66 81" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        <!-- ほおづえ線 -->
        <path d="M36 86 Q44 78 48 84" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M84 86 Q76 78 72 84" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        <!-- でっかい溜息雲 -->
        <path d="M62 34 C56 26 66 16 76 20 C84 14 96 20 92 30 C98 34 90 42 82 39 C76 42 66 40 62 34 Z" fill="#edf4fa" stroke="#3a312a" stroke-width="2"/>
        <text x="68" y="33" font-size="10.5" fill="#5b6f82" font-family="Yomogi, sans-serif">はぁ…</text>
      </svg>`
  },
  {
    id: 'hirune-suika',
    no: '07',
    name: '永遠のひるねスイカ',
    category: 'yurukawa',
    rarity: 4,
    sugar: '18度（夢見ごこち）',
    silliness: '★★★★★',
    reaction: '「すやぁ…（夏が終わったことに気づいてない）」',
    note: '伝説のひるね名人。たたいても「ポンポン」ではなく「すやすや」と鳴る。食べるとすごく幸せな二度寝ができるらしい。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="永遠のひるねスイカ">
        <ellipse cx="60" cy="100" rx="42" ry="9" fill="rgba(58,49,42,0.14)"/>
        <!-- スイカ本体 -->
        <circle cx="60" cy="68" r="34" fill="#68b058" stroke="#3a312a" stroke-width="2.8"/>
        <!-- しま模様 -->
        <path d="M46 37 Q38 68 46 99" fill="none" stroke="#2c5e2b" stroke-width="4" stroke-linecap="round"/>
        <path d="M60 34 Q60 68 60 102" fill="none" stroke="#2c5e2b" stroke-width="4" stroke-linecap="round"/>
        <path d="M74 37 Q82 68 74 99" fill="none" stroke="#2c5e2b" stroke-width="4" stroke-linecap="round"/>
        <!-- アイマスク -->
        <path d="M30 60 Q60 54 90 60 L88 73 Q74 78 60 72 Q46 78 32 73 Z" fill="#ff8ba7" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M40 65 Q46 69 52 65" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
        <path d="M68 65 Q74 69 80 65" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
        <!-- 幸せ口 -->
        <path d="M55 83 Q60 88 65 83" fill="none" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
        <!-- 夢ふきだし（スイカの夢） -->
        <circle cx="88" cy="38" r="3" fill="#fffdf7" stroke="#3a312a" stroke-width="1.8"/>
        <ellipse cx="98" cy="24" rx="16" ry="12" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
        <path d="M90 26 Q98 14 106 26 Z" fill="#ef5b6c" stroke="#3a312a" stroke-width="1.6"/>
        <!-- キラキラ -->
        <path d="M22 30 L25 36 L31 39 L25 42 L22 48 L19 42 L13 39 L19 36 Z" fill="#f7d654" stroke="#3a312a" stroke-width="1.6"/>
      </svg>`
  },

  // ========================
  // ダジャレ・言葉遊び系 (7種)
  // ========================
  {
    id: 'sonzai-nashi',
    no: '08',
    name: '存在しない梨（なし）',
    category: 'dajare',
    rarity: 1,
    sugar: '測定不能（ないので）',
    silliness: '★★★★☆',
    reaction: '「……（存在しないので無言）」',
    note: '「梨」なので存在しない。かじるとシャリシャリという音だけが虚空に響き、ゼロカロリーなのに食べた気にはなれる。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="存在しない梨">
        <ellipse cx="60" cy="98" rx="30" ry="8" fill="rgba(58,49,42,0.1)" stroke="#8a7c70" stroke-width="1.6" stroke-dasharray="4 4"/>
        <!-- 点線だけの梨シルエット -->
        <path d="M60 32 C46 32 38 46 36 60 C33 78 42 94 60 94 C78 94 87 78 84 60 C82 46 74 32 60 32 Z" fill="rgba(255,255,255,0.28)" stroke="#6f6257" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round"/>
        <path d="M60 32 Q62 22 68 18" fill="none" stroke="#6f6257" stroke-width="2.4" stroke-dasharray="4 4" stroke-linecap="round"/>
        <text x="51" y="70" font-size="22" fill="#8a7c70" font-family="Yomogi, sans-serif">無</text>
        <!-- 指差しメモ -->
        <path d="M88 34 L76 42" stroke="#d4443f" stroke-width="2" stroke-linecap="round"/>
        <path d="M76 42 L82 42 M76 42 L78 36" stroke="#d4443f" stroke-width="2" stroke-linecap="round"/>
        <text x="72" y="26" font-size="10.5" fill="#d4443f" font-family="Yomogi, sans-serif">いる(はず)</text>
      </svg>`
  },
  {
    id: 'kyuuni-kiwi',
    no: '09',
    name: 'きゅうにキウイ',
    category: 'dajare',
    rarity: 1,
    sugar: '12度（唐突に甘酸っぱい）',
    silliness: '★★★☆☆',
    reaction: '「どうも！！急に生えました！！」',
    note: 'さっきまで更地だったのに「きゅうに」生えてくる。登場のたびに農園主をちょっと驚かせるのが生きがい。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="きゅうにキウイ">
        <!-- 集中線 -->
        <path d="M16 20 L34 38 M104 20 L86 38 M12 62 L28 62 M108 62 L92 62 M20 100 L36 86 M100 100 L84 86" stroke="#d4443f" stroke-width="2.3" stroke-linecap="round"/>
        <!-- キウイ本体 -->
        <ellipse cx="60" cy="64" rx="30" ry="34" fill="#a87b4f" stroke="#3a312a" stroke-width="2.8"/>
        <!-- 断面っぽい顔エリア -->
        <ellipse cx="60" cy="64" rx="22" ry="26" fill="#9cd366" stroke="#3a312a" stroke-width="2"/>
        <ellipse cx="60" cy="64" rx="9" ry="12" fill="#e7f5c4"/>
        <!-- びっくり目 -->
        <circle cx="50" cy="58" r="5" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
        <circle cx="50" cy="58" r="2" fill="#3a312a"/>
        <circle cx="70" cy="58" r="5" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
        <circle cx="70" cy="58" r="2" fill="#3a312a"/>
        <ellipse cx="60" cy="73" rx="5" ry="6" fill="#3a312a"/>
        <text x="82" y="32" font-size="20" font-weight="bold" fill="#d4443f" font-family="Yomogi, sans-serif">!!</text>
      </svg>`
  },
  {
    id: 'momomo',
    no: '10',
    name: 'ももも',
    category: 'dajare',
    rarity: 1,
    sugar: '13度 × 3倍',
    silliness: '★★★☆☆',
    reaction: '「ももです」「ももです」「ももです」',
    note: '桃が3つ連なって「ももも」。早口で3回言うと高確率で舌をかむ。実はいちばん下の子がいちばん力持ち。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="ももも">
        <ellipse cx="60" cy="105" rx="30" ry="7" fill="rgba(58,49,42,0.12)"/>
        <!-- 下の桃 -->
        <ellipse cx="60" cy="86" rx="24" ry="18" fill="#ffaec0" stroke="#3a312a" stroke-width="2.6"/>
        <circle cx="52" cy="85" r="2" fill="#3a312a"/>
        <circle cx="68" cy="85" r="2" fill="#3a312a"/>
        <line x1="56" y1="90" x2="64" y2="90" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
        <!-- 真ん中の桃 -->
        <ellipse cx="60" cy="58" rx="20" ry="16" fill="#ffbecd" stroke="#3a312a" stroke-width="2.6"/>
        <circle cx="53" cy="57" r="2" fill="#3a312a"/>
        <circle cx="67" cy="57" r="2" fill="#3a312a"/>
        <circle cx="60" cy="62" r="2.2" fill="#3a312a"/>
        <!-- 上の桃 -->
        <ellipse cx="60" cy="34" rx="16" ry="13" fill="#ffceda" stroke="#3a312a" stroke-width="2.6"/>
        <path d="M60 21 Q70 11 78 18 Q70 25 60 22" fill="#77b362" stroke="#3a312a" stroke-width="2"/>
        <circle cx="54" cy="33" r="1.9" fill="#3a312a"/>
        <circle cx="66" cy="33" r="1.9" fill="#3a312a"/>
        <path d="M57 38 Q60 41 63 38" fill="none" stroke="#3a312a" stroke-width="1.9" stroke-linecap="round"/>
        <text x="86" y="42" font-size="11" fill="#c85c75" font-family="Yomogi, sans-serif">も</text>
        <text x="88" y="64" font-size="11" fill="#c85c75" font-family="Yomogi, sans-serif">も</text>
        <text x="90" y="88" font-size="11" fill="#c85c75" font-family="Yomogi, sans-serif">も</text>
      </svg>`
  },
  {
    id: 'kimazui-grapefruit',
    no: '11',
    name: '気まずいグレープフルーツ',
    category: 'dajare',
    rarity: 2,
    sugar: '9度（ほろ苦い空気）',
    silliness: '★★★★☆',
    reaction: '「あ、いや、ブドウじゃなくって…」',
    note: 'ブドウ（グレープ）でもないのにグレープを名乗っていることに最近気づいてしまい、ぶどうと顔を合わせづらくなっている。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="気まずいグレープフルーツ">
        <ellipse cx="60" cy="98" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
        <circle cx="60" cy="64" r="34" fill="#f7c868" stroke="#3a312a" stroke-width="2.8"/>
        <circle cx="60" cy="64" r="28" fill="#fa9d8c" stroke="#3a312a" stroke-width="1.8" stroke-dasharray="4 3"/>
        <!-- 視線をそらす目 -->
        <ellipse cx="50" cy="60" rx="5.5" ry="6" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
        <circle cx="53" cy="60" r="2.2" fill="#3a312a"/>
        <ellipse cx="70" cy="60" rx="5.5" ry="6" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
        <circle cx="73" cy="60" r="2.2" fill="#3a312a"/>
        <!-- 気まずい口 -->
        <path d="M51 76 Q56 73 60 76 Q64 79 69 75" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        <!-- 汗 -->
        <path d="M36 44 Q32 52 36 55 Q40 52 36 44 Z" fill="#8fd3fe" stroke="#3a312a" stroke-width="1.8"/>
        <!-- 視線の先の点線 -->
        <line x1="82" y1="58" x2="106" y2="54" stroke="#8a7c70" stroke-width="1.8" stroke-dasharray="3 3"/>
        <text x="16" y="28" font-size="11" fill="#6f6257" font-family="Yomogi, sans-serif">気まずっ…</text>
      </svg>`
  },
  {
    id: 'melon-panda',
    no: '12',
    name: 'メロンパンダ',
    category: 'dajare',
    rarity: 2,
    sugar: '16度（サクふわジューシー）',
    silliness: '★★★★☆',
    reaction: '「メロン？パン？パンダ？ぜんぶ！」',
    note: 'メロンなのかパンなのかパンダなのか、本人もよくわかっていない。とりあえず笹と牛乳が大好物で、焼き立てのいい匂いがする。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="メロンパンダ">
        <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
        <!-- パンダ耳 -->
        <circle cx="34" cy="38" r="12" fill="#3a312a"/>
        <circle cx="86" cy="38" r="12" fill="#3a312a"/>
        <!-- メロンパン顔 -->
        <circle cx="60" cy="64" r="33" fill="#c7e59b" stroke="#3a312a" stroke-width="2.8"/>
        <!-- メロンパンの格子模様（おでこ側） -->
        <path d="M38 42 L82 42 M44 35 L58 50 M62 35 L76 50 M76 35 L62 50 M58 35 L44 50" stroke="#7da852" stroke-width="1.8" stroke-linecap="round"/>
        <!-- パンダ目 -->
        <ellipse cx="47" cy="64" rx="9" ry="7" fill="#3a312a" transform="rotate(-18 47 64)"/>
        <circle cx="48" cy="63" r="2.3" fill="#fffdf7"/>
        <ellipse cx="73" cy="64" rx="9" ry="7" fill="#3a312a" transform="rotate(18 73 64)"/>
        <circle cx="72" cy="63" r="2.3" fill="#fffdf7"/>
        <!-- 鼻と口 -->
        <ellipse cx="60" cy="72" rx="4.5" ry="3" fill="#3a312a"/>
        <path d="M54 78 Q57 82 60 77 Q63 82 66 78" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        <!-- メロンのT字ヘタ -->
        <path d="M60 31 L60 21 M50 21 L70 21" stroke="#6c5138" stroke-width="3" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: 'kakikake-kaki',
    no: '13',
    name: '描きかけの柿',
    category: 'dajare',
    rarity: 3,
    sugar: '14度（半分まで）',
    silliness: '★★★★★',
    reaction: '「ちょっと！右半分まだ描けてない！」',
    note: '作者が途中で力尽きて「描きかけ」のまま収穫されてしまった柿。右半分は想像力で補って食べるとちゃんと甘い。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="描きかけの柿">
        <ellipse cx="58" cy="98" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
        <!-- 右半分：鉛筆のアタリ線だけ -->
        <path d="M60 40 C82 40 94 52 94 69 C94 86 80 96 60 95" fill="none" stroke="#9b8e82" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="60" y1="68" x2="96" y2="68" stroke="#b6a99e" stroke-width="1.3" stroke-dasharray="3 3"/>
        <circle cx="72" cy="64" r="4" fill="none" stroke="#9b8e82" stroke-width="1.5" stroke-dasharray="2 2"/>
        <!-- 左半分：ちゃんと着色済み -->
        <path d="M60 40 C38 40 26 52 26 69 C26 86 40 96 60 95 Z" fill="#f07d34" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- ヘタ（左だけ塗ってある） -->
        <path d="M60 40 L40 34 L46 44 L60 43 Z" fill="#69a75c" stroke="#3a312a" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M60 40 L80 34 L74 44 L60 43" fill="none" stroke="#8a7c70" stroke-width="1.8" stroke-dasharray="3 3"/>
        <!-- 左目だけある -->
        <circle cx="46" cy="64" r="3" fill="#3a312a"/>
        <path d="M51 75 Q56 78 60 76" fill="none" stroke="#3a312a" stroke-width="2.3" stroke-linecap="round"/>
        <!-- 転がってる鉛筆 -->
        <g transform="translate(82, 82) rotate(-32)">
          <rect x="0" y="0" width="26" height="7" rx="1" fill="#f7d654" stroke="#3a312a" stroke-width="1.8"/>
          <polygon points="0,0 -7,3.5 0,7" fill="#f2d6a2" stroke="#3a312a" stroke-width="1.6"/>
          <circle cx="-6" cy="3.5" r="1.4" fill="#3a312a"/>
        </g>
      </svg>`
  },
  {
    id: 'sakuran-ou',
    no: '14',
    name: 'さくらん王',
    category: 'dajare',
    rarity: 4,
    sugar: '17度（高貴な甘さ）',
    silliness: '★★★★★',
    reaction: '「苦しゅうない！そち、よくぞ摘んだ！」',
    note: '双子のさくらんぼのうち片方だけが勝手に王様を名乗り出した伝説の果実。もう片方のツッコミ役がいないとすぐ転がる。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="さくらん王">
        <ellipse cx="60" cy="102" rx="38" ry="8" fill="rgba(58,49,42,0.12)"/>
        <!-- つながる茎 -->
        <path d="M40 66 Q50 32 62 24 Q74 36 80 68" fill="none" stroke="#538f47" stroke-width="3" stroke-linecap="round"/>
        <path d="M62 24 Q78 16 84 26 Q72 32 62 25" fill="#77b362" stroke="#3a312a" stroke-width="2"/>
        <!-- 王様のマント -->
        <path d="M22 68 L14 96 L56 96 L52 68 Z" fill="#c83e6b" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- 左：王様さくらんぼ -->
        <circle cx="38" cy="78" r="19" fill="#e5485a" stroke="#3a312a" stroke-width="2.8"/>
        <!-- 王冠 -->
        <polygon points="26,58 29,44 36,52 40,42 45,52 51,45 50,58" fill="#f7d654" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- 王様ヒゲ顔 -->
        <circle cx="33" cy="75" r="2.2" fill="#3a312a"/>
        <circle cx="44" cy="75" r="2.2" fill="#3a312a"/>
        <path d="M28 82 Q34 79 38 82 Q42 79 48 82" fill="none" stroke="#fffdf7" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M28 82 Q34 79 38 82 Q42 79 48 82" fill="none" stroke="#3a312a" stroke-width="1.4" stroke-linecap="round"/>
        <!-- 右：苦労人の相方さくらんぼ -->
        <circle cx="82" cy="80" r="18" fill="#ee5f6e" stroke="#3a312a" stroke-width="2.8"/>
        <line x1="74" y1="78" x2="80" y2="79" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="85" y1="79" x2="91" y2="78" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M79 86 Q82 84 86 86" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
        <path d="M96 66 Q93 72 96 74 Q99 72 96 66 Z" fill="#8fd3fe" stroke="#3a312a" stroke-width="1.6"/>
      </svg>`
  },

  // ========================
  // シュール系 (7種)
  // ========================
  {
    id: 'magao-banana',
    no: '15',
    name: '真顔のバナナ',
    category: 'surreal',
    rarity: 1,
    sugar: '13度（感情はない）',
    silliness: '★★★★☆',
    reaction: '「……」',
    note: 'どんなに面白いボケを言っても一切笑わない。自分の皮ですべった人間を、ただ静かに真顔で見つめている。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="真顔のバナナ">
        <ellipse cx="60" cy="100" rx="28" ry="8" fill="rgba(58,49,42,0.12)"/>
        <!-- バナナ本体 -->
        <path d="M56 18 L66 18 L68 28 C82 44 84 74 68 94 C60 100 48 100 42 94 C54 76 54 50 48 32 Z" fill="#f9dc5c" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="55" y="15" width="11" height="7" rx="2" fill="#7a5430" stroke="#3a312a" stroke-width="2"/>
        <!-- 圧倒的真顔 -->
        <line x1="54" y1="53" x2="62" y2="53" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="67" y1="53" x2="75" y2="53" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="58" cy="56" r="1.7" fill="#3a312a"/>
        <circle cx="71" cy="56" r="1.7" fill="#3a312a"/>
        <line x1="58" y1="67" x2="71" y2="67" stroke="#3a312a" stroke-width="2.4" stroke-linecap="round"/>
        <text x="16" y="48" font-size="11" fill="#6f6257" font-family="Yomogi, sans-serif">スン…</text>
      </svg>`
  },
  {
    id: 'macho-ringo',
    no: '16',
    name: 'マッチョりんご',
    category: 'surreal',
    rarity: 1,
    sugar: '15度（プロテイン感）',
    silliness: '★★★★☆',
    reaction: '「ナイス収穫!! 今日もキレてるぜ!!」',
    note: '毎日重力に逆らって木にぶら下がり続けた結果、上腕二頭筋が仕上がった。ニュートンもこれを見てそっと本を閉じた。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="マッチョりんご">
        <ellipse cx="60" cy="100" rx="32" ry="8" fill="rgba(58,49,42,0.12)"/>
        <!-- 左のムキムキ腕 -->
        <path d="M32 68 C16 70 10 56 16 42 C20 34 28 36 28 46 C28 52 24 54 32 56" fill="#eb5353" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="20" cy="40" r="6" fill="#eb5353" stroke="#3a312a" stroke-width="2.4"/>
        <!-- 右のムキムキ腕 -->
        <path d="M88 68 C104 70 110 56 104 42 C100 34 92 36 92 46 C92 52 96 54 88 56" fill="#eb5353" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="100" cy="40" r="6" fill="#eb5353" stroke="#3a312a" stroke-width="2.4"/>
        <!-- りんご本体 -->
        <path d="M60 38 C42 30 28 46 30 68 C32 88 46 98 60 94 C74 98 88 88 90 68 C92 46 78 30 60 38 Z" fill="#eb5353" stroke="#3a312a" stroke-width="2.8"/>
        <path d="M60 38 Q62 24 68 20" fill="none" stroke="#6c5138" stroke-width="3" stroke-linecap="round"/>
        <path d="M62 26 Q76 18 82 28 Q70 34 62 28" fill="#69a75c" stroke="#3a312a" stroke-width="2.2"/>
        <!-- 自信満々ウインク顔 -->
        <path d="M44 58 L54 61" stroke="#3a312a" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="49" cy="64" r="2.6" fill="#3a312a"/>
        <path d="M66 62 Q71 58 76 62" fill="none" stroke="#3a312a" stroke-width="2.6" stroke-linecap="round"/>
        <!-- キラッと歯 -->
        <path d="M49 74 Q60 85 71 74 Z" fill="#fffdf7" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- キラキラ -->
        <path d="M96 22 L98 27 L103 29 L98 31 L96 36 L94 31 L89 29 L94 27 Z" fill="#f7d654" stroke="#3a312a" stroke-width="1.4"/>
      </svg>`
  },
  {
    id: 'wifi-melon',
    no: '17',
    name: 'Wi-Fiメロン',
    category: 'surreal',
    rarity: 2,
    sugar: '14度（下り 300Mbps）',
    silliness: '★★★★☆',
    reaction: '「ピピッ…接続されました（甘さMAX）」',
    note: '近くにいるとスマホの通信がちょっと速くなる気がするメロン。食べごろになるとヘタから電波がMAX3本立つ。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="Wi-Fiメロン">
        <ellipse cx="60" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
        <!-- Wi-Fi電波 -->
        <path d="M46 28 Q60 16 74 28" fill="none" stroke="#5c9bd6" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M38 20 Q60 4 82 20" fill="none" stroke="#5c9bd6" stroke-width="2.6" stroke-linecap="round"/>
        <!-- T字アンテナヘタ -->
        <path d="M60 40 L60 28 M48 30 L72 30" stroke="#6c5138" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="60" cy="27" r="3.2" fill="#5c9bd6" stroke="#3a312a" stroke-width="1.8"/>
        <!-- メロン本体 -->
        <circle cx="60" cy="69" r="30" fill="#a8d882" stroke="#3a312a" stroke-width="2.8"/>
        <!-- 網目 -->
        <path d="M38 52 Q60 66 82 52 M34 68 Q60 82 86 68 M42 84 Q60 94 78 84" fill="none" stroke="#dfecc8" stroke-width="2"/>
        <!-- デジタルっぽい顔 -->
        <circle cx="50" cy="68" r="2.6" fill="#3a312a"/>
        <circle cx="70" cy="68" r="2.6" fill="#3a312a"/>
        <path d="M55 76 Q60 80 65 76" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        <!-- 通信LED -->
        <circle cx="40" cy="70" r="2.5" fill="#46c37b"/>
        <circle cx="80" cy="70" r="2.5" fill="#46c37b"/>
      </svg>`
  },
  {
    id: 'tsuchi-cherry',
    no: '18',
    name: '通知99+チェリー',
    category: 'surreal',
    rarity: 2,
    sugar: '10度（既読スルー味）',
    silliness: '★★★★☆',
    reaction: '「未読がたまっています！！（99+）」',
    note: '見ているだけで妙な焦燥感に襲われるチェリー。畑に放置するほど数字が増えていき、99+でカンストする。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="通知99+チェリー">
        <ellipse cx="60" cy="100" rx="36" ry="8" fill="rgba(58,49,42,0.12)"/>
        <!-- 茎 -->
        <path d="M40 66 Q50 30 64 24 Q74 36 80 64" fill="none" stroke="#538f47" stroke-width="3" stroke-linecap="round"/>
        <path d="M64 24 Q78 16 84 26 Q72 32 64 26" fill="#77b362" stroke="#3a312a" stroke-width="2"/>
        <!-- 左：焦るチェリー -->
        <circle cx="38" cy="78" r="19" fill="#eb5353" stroke="#3a312a" stroke-width="2.8"/>
        <circle cx="32" cy="76" r="3" fill="#fffdf7" stroke="#3a312a" stroke-width="1.8"/>
        <circle cx="44" cy="76" r="3" fill="#fffdf7" stroke="#3a312a" stroke-width="1.8"/>
        <path d="M33 85 Q38 81 43 85" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M20 62 Q17 68 20 70 Q23 68 20 62 Z" fill="#8fd3fe" stroke="#3a312a" stroke-width="1.6"/>
        <!-- 右：通知バッジ化したチェリー -->
        <rect x="60" y="58" width="44" height="32" rx="16" fill="#e53935" stroke="#3a312a" stroke-width="2.8"/>
        <text x="82" y="80" text-anchor="middle" font-size="16" font-weight="bold" fill="#ffffff" font-family="Zen Maru Gothic, sans-serif">99+</text>
        <path d="M96 48 L104 42 M100 54 L108 52" stroke="#e53935" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: 'jogi-pineapple',
    no: '19',
    name: '定規パイナップル',
    category: 'surreal',
    rarity: 3,
    sugar: '13.00度（小数点2桁まで正確）',
    silliness: '★★★★☆',
    reaction: '「本日の成長：きっかり15.0cmです。」',
    note: '性格が几帳面すぎて自分の皮に目盛りを刻んだパイナップル。畑のほかの果物の身長を勝手に測ってメモしている。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="定規パイナップル">
        <ellipse cx="60" cy="102" rx="30" ry="7" fill="rgba(58,49,42,0.12)"/>
        <!-- 葉っぱ -->
        <path d="M44 40 L34 18 L52 34 L60 12 L68 34 L86 18 L76 40 Z" fill="#69a75c" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- まっすぐ四角いパイナップル -->
        <rect x="38" y="38" width="44" height="62" rx="6" fill="#f7cf4d" stroke="#3a312a" stroke-width="2.8"/>
        <!-- 定規の目盛り -->
        <line x1="38" y1="48" x2="49" y2="48" stroke="#3a312a" stroke-width="2"/>
        <line x1="38" y1="54" x2="44" y2="54" stroke="#3a312a" stroke-width="1.6"/>
        <line x1="38" y1="60" x2="49" y2="60" stroke="#3a312a" stroke-width="2"/>
        <line x1="38" y1="66" x2="44" y2="66" stroke="#3a312a" stroke-width="1.6"/>
        <line x1="38" y1="72" x2="49" y2="72" stroke="#3a312a" stroke-width="2"/>
        <line x1="38" y1="78" x2="44" y2="78" stroke="#3a312a" stroke-width="1.6"/>
        <line x1="38" y1="84" x2="49" y2="84" stroke="#3a312a" stroke-width="2"/>
        <line x1="38" y1="90" x2="44" y2="90" stroke="#3a312a" stroke-width="1.6"/>
        <text x="51" y="51" font-size="7.5" fill="#3a312a" font-family="monospace">1</text>
        <text x="51" y="63" font-size="7.5" fill="#3a312a" font-family="monospace">2</text>
        <text x="51" y="75" font-size="7.5" fill="#3a312a" font-family="monospace">3</text>
        <text x="51" y="87" font-size="7.5" fill="#3a312a" font-family="monospace">cm</text>
        <!-- 真面目メガネ顔 -->
        <rect x="57" y="57" width="9" height="7" rx="2" fill="#fffdf7" stroke="#3a312a" stroke-width="1.8"/>
        <rect x="69" y="57" width="9" height="7" rx="2" fill="#fffdf7" stroke="#3a312a" stroke-width="1.8"/>
        <line x1="66" y1="60" x2="69" y2="60" stroke="#3a312a" stroke-width="1.8"/>
        <circle cx="61.5" cy="60.5" r="1.4" fill="#3a312a"/>
        <circle cx="73.5" cy="60.5" r="1.4" fill="#3a312a"/>
        <line x1="64" y1="71" x2="72" y2="71" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: 'kaigi-avocado',
    no: '20',
    name: '会議中のアボカド',
    category: 'surreal',
    rarity: 3,
    sugar: '3度（アジェンダ重視）',
    silliness: '★★★★★',
    reaction: '「収穫の件、一旦持ち帰りますね。」',
    note: '森のバター改め、森のマネージャー。種の部分がだいたい議長をやっており、口癖は「ネクストアクションを整理しましょう」。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="会議中のアボカド">
        <ellipse cx="58" cy="100" rx="34" ry="8" fill="rgba(58,49,42,0.12)"/>
        <!-- アボカド外皮 -->
        <path d="M56 22 C40 22 30 48 28 68 C26 88 38 98 56 98 C74 98 86 88 84 68 C82 48 72 22 56 22 Z" fill="#4f7942" stroke="#3a312a" stroke-width="2.8"/>
        <!-- 果肉 -->
        <path d="M56 28 C44 28 36 50 34 68 C33 84 42 92 56 92 C70 92 79 84 78 68 C76 50 68 28 56 28 Z" fill="#d3e892" stroke="#3a312a" stroke-width="2"/>
        <!-- ネクタイ -->
        <polygon points="56,36 52,46 56,54 60,46" fill="#d4443f" stroke="#3a312a" stroke-width="1.6"/>
        <!-- 議長の種 -->
        <circle cx="56" cy="70" r="16" fill="#9e6238" stroke="#3a312a" stroke-width="2.4"/>
        <!-- 種の真剣顔＋ヘッドセット -->
        <circle cx="51" cy="68" r="2" fill="#3a312a"/>
        <circle cx="61" cy="68" r="2" fill="#3a312a"/>
        <line x1="48" y1="64" x2="54" y2="65" stroke="#3a312a" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="64" y1="64" x2="58" y2="65" stroke="#3a312a" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="53" y1="75" x2="59" y2="75" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
        <path d="M40 68 Q40 52 56 52 Q72 52 72 68" fill="none" stroke="#3a312a" stroke-width="2.4"/>
        <path d="M72 68 Q70 76 62 76" fill="none" stroke="#3a312a" stroke-width="1.8"/>
        <!-- コーヒーカップ -->
        <rect x="86" y="76" width="16" height="16" rx="3" fill="#fffdf7" stroke="#3a312a" stroke-width="2"/>
        <path d="M102 80 Q108 80 108 84 Q108 88 102 88" fill="none" stroke="#3a312a" stroke-width="2"/>
        <path d="M91 72 Q93 66 91 62 M97 72 Q99 66 97 62" fill="none" stroke="#8a7c70" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: 'uchuneko-dragon',
    no: '21',
    name: '宇宙猫ドラゴンフルーツ',
    category: 'surreal',
    rarity: 4,
    sugar: '???度（銀河の味）',
    silliness: '★★★★★',
    reaction: '「ニャッ……（宇宙の真理に気づいた顔）」',
    note: '見た目があまりにも派手すぎて、本人も自分が果物なのか宇宙生物なのかわからなくなっている伝説の果実。',
    svg: `
      <svg viewBox="0 0 120 120" aria-label="宇宙猫ドラゴンフルーツ">
        <ellipse cx="60" cy="102" rx="34" ry="8" fill="rgba(58,49,42,0.14)"/>
        <!-- 浮遊する星と土星 -->
        <ellipse cx="22" cy="30" rx="10" ry="3.5" fill="none" stroke="#5c9bd6" stroke-width="1.8" transform="rotate(-22 22 30)"/>
        <circle cx="22" cy="30" r="5" fill="#f7cf4d" stroke="#3a312a" stroke-width="1.6"/>
        <path d="M98 24 L100 29 L105 31 L100 33 L98 38 L96 33 L91 31 L96 29 Z" fill="#f7d654" stroke="#3a312a" stroke-width="1.4"/>
        <!-- ドラゴンフルーツのトゲ葉 -->
        <path d="M36 44 L20 32 L34 56 L18 64 L34 72" fill="#82c361" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M84 44 L100 32 L86 56 L102 64 L86 72" fill="#82c361" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M48 34 L44 16 L60 28 L76 16 L72 34" fill="#82c361" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- ピンクの本体 -->
        <ellipse cx="60" cy="64" rx="28" ry="34" fill="#e94f8a" stroke="#3a312a" stroke-width="2.8"/>
        <!-- 宇宙猫の顔ウィンドウ -->
        <ellipse cx="60" cy="64" rx="21" ry="26" fill="#2b2d5c" stroke="#3a312a" stroke-width="2.2"/>
        <!-- ゴマみたいな星空 -->
        <circle cx="48" cy="48" r="1.4" fill="#fff08d"/>
        <circle cx="72" cy="46" r="1.6" fill="#ffffff"/>
        <circle cx="46" cy="78" r="1.4" fill="#8fd3fe"/>
        <circle cx="74" cy="76" r="1.5" fill="#fff08d"/>
        <circle cx="60" cy="44" r="1.2" fill="#ffb8c6"/>
        <!-- 宇宙猫の耳・目・口 -->
        <polygon points="46,56 49,47 55,54" fill="#fffdf7" stroke="#3a312a" stroke-width="1.6"/>
        <polygon points="74,56 71,47 65,54" fill="#fffdf7" stroke="#3a312a" stroke-width="1.6"/>
        <circle cx="52" cy="62" r="5" fill="#fffdf7"/>
        <circle cx="52" cy="62" r="2.8" fill="#1a1a2e"/>
        <circle cx="50.5" cy="60.5" r="1.2" fill="#ffffff"/>
        <circle cx="68" cy="62" r="5" fill="#fffdf7"/>
        <circle cx="68" cy="62" r="2.8" fill="#1a1a2e"/>
        <circle cx="66.5" cy="60.5" r="1.2" fill="#ffffff"/>
        <path d="M56 71 Q60 68 64 71 Q60 75 56 71 Z" fill="#ffb8c6"/>
        <path d="M55 75 Q60 78 65 75" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
  }
];

// =====================================================
// カスタム手描きゲームアイコン & 農園のなかまSVG
// =====================================================
window.GAME_ICONS = {
  coin: `
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill="#ffd94a" stroke="#3a312a" stroke-width="2.6"/>
      <circle cx="18" cy="18" r="9.5" fill="#ffe985" stroke="#c98f18" stroke-width="1.6" stroke-dasharray="3 2"/>
      <text x="18" y="23" text-anchor="middle" font-size="13" font-weight="bold" fill="#8f5d08" font-family="Yomogi, sans-serif">へ</text>
    </svg>`,
  water: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 30 L42 30 L40 50 C40 53 38 54 35 54 L23 54 C20 54 18 53 18 50 Z" fill="#6ab5f5" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M41 34 Q54 32 52 44 Q50 50 40 48" fill="none" stroke="#3a312a" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M22 30 Q22 18 32 18 Q40 18 40 28" fill="none" stroke="#3a312a" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M18 44 L8 31 L12 27 L18 36" fill="#6ab5f5" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="9" cy="27" rx="5" ry="3.5" fill="#a2d5ff" stroke="#3a312a" stroke-width="2.2" transform="rotate(-42 9 27)"/>
      <circle cx="7" cy="18" r="2.2" fill="#4696e0"/>
      <circle cx="14" cy="14" r="1.8" fill="#4696e0"/>
    </svg>`,
  energy: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="19" y="14" width="26" height="40" rx="5" fill="#ff9f43" stroke="#3a312a" stroke-width="2.8"/>
      <rect x="21" y="10" width="22" height="5" rx="2" fill="#dfe4ea" stroke="#3a312a" stroke-width="2.2"/>
      <rect x="19" y="23" width="26" height="22" fill="#3a312a"/>
      <polygon points="34,25 26,35 32,35 30,44 39,33 33,33" fill="#ffe64d" stroke="#ffe64d" stroke-width="1" stroke-linejoin="round"/>
      <path d="M12 22 L16 24 M48 20 L53 18 M50 38 L55 39" stroke="#ff7f24" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
  pun: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M12 26 C12 15 22 10 34 10 C47 10 55 17 55 28 C55 39 46 46 33 46 L23 54 L25 45 C16 43 12 36 12 26 Z" fill="#efe2ff" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
      <text x="33" y="34" text-anchor="middle" font-size="16" font-weight="bold" fill="#6f46a8" font-family="Yomogi, sans-serif">ダジャ</text>
      <path d="M46 16 L51 11 M53 24 L59 22" stroke="#8e6eb8" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  rainbow: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="rbCanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff8da1"/>
          <stop offset="35%" stop-color="#ffe066"/>
          <stop offset="70%" stop-color="#8de699"/>
          <stop offset="100%" stop-color="#7dc7ff"/>
        </linearGradient>
      </defs>
      <path d="M18 30 L42 30 L40 50 C40 53 38 54 35 54 L23 54 C20 54 18 53 18 50 Z" fill="url(#rbCanGrad)" stroke="#3a312a" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M41 34 Q54 32 52 44 Q50 50 40 48" fill="none" stroke="#3a312a" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M22 30 Q22 18 32 18 Q40 18 40 28" fill="none" stroke="#3a312a" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M18 44 L8 31 L12 27 L18 36" fill="#ffe066" stroke="#3a312a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M49 12 L51 16 L55 18 L51 20 L49 24 L47 20 L43 18 L47 16 Z" fill="#ffd94a" stroke="#3a312a" stroke-width="1.5"/>
      <path d="M12 10 L13.5 13 L16.5 14.5 L13.5 16 L12 19 L10.5 16 L7.5 14.5 L10.5 13 Z" fill="#ff8da1" stroke="#3a312a" stroke-width="1.4"/>
    </svg>`,
  scarecrow: `
    <svg viewBox="0 0 80 96" aria-hidden="true">
      <line x1="40" y1="38" x2="40" y2="92" stroke="#7a5430" stroke-width="5" stroke-linecap="round"/>
      <line x1="14" y1="54" x2="66" y2="50" stroke="#7a5430" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M24 46 L56 44 L52 74 L28 74 Z" fill="#e67e56" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="40" cy="30" r="14" fill="#f7e4be" stroke="#3a312a" stroke-width="2.5"/>
      <path d="M20 22 L60 20 L48 8 L32 9 Z" fill="#e8c362" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M33 28 L37 31 M37 28 L33 31 M43 28 L47 31 M47 28 L43 31" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
      <path d="M35 36 Q40 40 45 36" fill="none" stroke="#3a312a" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  cat: `
    <svg viewBox="0 0 76 64" aria-hidden="true">
      <ellipse cx="38" cy="44" rx="24" ry="15" fill="#fffdf7" stroke="#3a312a" stroke-width="2.6"/>
      <path d="M20 34 L17 20 L29 27" fill="#f5b869" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 27 L55 20 L52 34" fill="#3a312a" stroke="#3a312a" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="36" cy="37" rx="16" ry="13" fill="#fffdf7" stroke="#3a312a" stroke-width="2.5"/>
      <path d="M22 30 Q28 24 34 31" fill="#f5b869"/>
      <path d="M28 36 Q31 39 34 36" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M38 36 Q41 39 44 36" fill="none" stroke="#3a312a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M34 41 Q36 43 38 41" fill="none" stroke="#3a312a" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M58 46 Q69 40 66 30" fill="none" stroke="#3a312a" stroke-width="3" stroke-linecap="round"/>
      <text x="53" y="16" font-size="11" font-weight="bold" fill="#5c9bd6" font-family="Yomogi, sans-serif">zZ</text>
    </svg>`,
  pinwheel: `
    <svg viewBox="0 0 64 92" aria-hidden="true">
      <line x1="32" y1="36" x2="32" y2="88" stroke="#7a5430" stroke-width="4" stroke-linecap="round"/>
      <g class="svg-spin-slow">
        <path d="M32 32 L32 8 Q46 12 42 26 Z" fill="#ff8da1" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M32 32 L56 32 Q52 46 38 42 Z" fill="#ffe066" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M32 32 L32 56 Q18 52 22 38 Z" fill="#7dc7ff" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M32 32 L8 32 Q12 18 26 22 Z" fill="#8de699" stroke="#3a312a" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="32" cy="32" r="5" fill="#fffdf7" stroke="#3a312a" stroke-width="2.2"/>
      </g>
    </svg>`
};

// 農園主ランク表
window.FARM_RANKS = [
  { level: 1, exp: 0, title: 'かけだし農園主' },
  { level: 2, exp: 40, title: 'どろんこ見習い' },
  { level: 3, exp: 110, title: 'へんてこ研究員' },
  { level: 4, exp: 220, title: 'ふざけ果物ハンター' },
  { level: 5, exp: 380, title: '観察ノート名人' },
  { level: 6, exp: 600, title: '伝説のふざけ農園王' },
  { level: 7, exp: 900, title: 'ふざけ果物博士' },
  { level: 8, exp: 1300, title: '銀河のふざけ神' }
];

// ばいてん（ショップ）アイテム
window.SHOP_ITEMS = [
  {
    id: 'soil',
    name: 'ふかふかの土',
    icon: '🌱',
    type: 'upgrade',
    maxLevel: 4,
    costs: [60, 140, 260, 420],
    desc: 'レベルUPで果物の育つスピードが +15% ずつアップ！'
  },
  {
    id: 'scarecrow',
    name: 'レア呼びカカシ',
    icon: '🧑‍🌾',
    type: 'upgrade',
    maxLevel: 3,
    costs: [100, 240, 450],
    desc: '畑にカカシが登場！レア・激レア・伝説の出現率がアップ！'
  },
  {
    id: 'cat',
    name: 'ひるね看板ネコ',
    icon: '🐱',
    type: 'unlock',
    cost: 150,
    desc: '柵の上でお昼寝する看板ネコ。なでる（タップ）と時々コインをくれるよ！'
  },
  {
    id: 'pinwheel',
    name: 'キラキラ風車',
    icon: '🎡',
    type: 'unlock',
    cost: 220,
    desc: '畑にクルクル回る風車が登場！収穫でもらえるコインが +25% アップ！'
  },
  {
    id: 'rainbowBottle',
    name: '虹じょうろ補充',
    icon: '🌈',
    type: 'consumable',
    cost: 90,
    desc: '激レア・伝説が出やすい「虹じょうろ」をすぐに +1 回ぶん補充！'
  },
  {
    id: 'mysteryBox',
    name: 'ひみつの果物箱',
    icon: '🎁',
    type: 'gacha',
    cost: 160,
    desc: 'レア(★★)以上が確定で1つ飛び出すお楽しみガチャ箱！'
  }
];

