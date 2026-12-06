// =====================================================
// ふざけ農園の観察ノート — ゲームエンジン & UI演出制御
// =====================================================

(function () {
  'use strict';

  const STORAGE_KEY = 'fuzake_fruit_farm_v1';
  const PLOT_COUNT = 6;
  const RAINBOW_STEP = 5;
  const CHEER_BOOST_MS = 1200;
  const CAT_COIN_COOLDOWN_MS = 12000;
  const CHEER_WORDS = ['がんばれ！', 'ニョキッ！', 'そだて〜！', 'いいぞ！', 'ムクムク…'];

  const RARITY_COINS = { 1: 15, 2: 35, 3: 80, 4: 180 };
  const RARITY_EXP = { 1: 10, 2: 20, 3: 40, 4: 80 };

  // ---------------------------------------------------
  // 状態管理（既存セーブデータと完全互換）
  // ---------------------------------------------------
  function createDefaultState() {
    return {
      plots: Array.from({ length: PLOT_COUNT }, () => ({
        state: 'empty',
        careId: null,
        startedAt: null,
        durationMs: 5000
      })),
      collection: {},
      selectedCare: 'water',
      rainbowCharges: 1,
      rainbowProgress: 0,
      totalHarvests: 0,
      totalCares: 0,
      soundEnabled: true,
      diary: [],
      coins: 0,
      exp: 0,
      upgrades: {
        soil: 0,
        scarecrow: 0,
        cat: false,
        pinwheel: false
      },
      lastCatPetAt: 0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      const merged = Object.assign(base, parsed);
      merged.upgrades = Object.assign(base.upgrades, parsed.upgrades || {});
      if (!Array.isArray(merged.plots) || merged.plots.length !== PLOT_COUNT) {
        merged.plots = base.plots;
      }
      if (!window.CARE_ITEMS[merged.selectedCare]) {
        merged.selectedCare = 'water';
      }
      if (merged.selectedCare === 'rainbow' && merged.rainbowCharges <= 0) {
        merged.selectedCare = 'water';
      }
      return merged;
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // storage unavailable
    }
  }

  let state = loadState();
  let activeTab = 'farm';
  let activeFilter = 'all';
  let resetConfirmArmed = false;
  let resetConfirmTimer = null;
  let toastTimer = null;

  // ---------------------------------------------------
  // Web Audio ゲーム効果音 (外部ファイル不要)
  // ---------------------------------------------------
  let audioCtx = null;

  function getAudioCtx() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, volume, delay, slideToFreq) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSound(kind) {
    if (!state.soundEnabled) return;
    if (kind === 'plant') {
      playTone(250, 0.08, 'triangle', 0.09, 0, 360);
      playTone(380, 0.09, 'triangle', 0.07, 0.05);
    } else if (kind === 'water') {
      playTone(420, 0.08, 'sine', 0.07, 0, 560);
      playTone(580, 0.09, 'sine', 0.07, 0.06, 720);
    } else if (kind === 'energy') {
      playTone(520, 0.06, 'square', 0.04, 0);
      playTone(780, 0.08, 'square', 0.04, 0.05);
      playTone(1080, 0.11, 'triangle', 0.06, 0.1);
    } else if (kind === 'pun') {
      playTone(392, 0.08, 'triangle', 0.08, 0);
      playTone(330, 0.11, 'triangle', 0.07, 0.07);
      playTone(523, 0.13, 'sine', 0.07, 0.14);
    } else if (kind === 'rainbow') {
      [523, 659, 784, 1046, 1318].forEach((f, idx) => {
        playTone(f, 0.14, 'sine', 0.07, idx * 0.045);
      });
    } else if (kind === 'cheer') {
      playTone(580, 0.07, 'sine', 0.06, 0, 760);
    } else if (kind === 'harvest') {
      playTone(523, 0.1, 'triangle', 0.08, 0);
      playTone(659, 0.12, 'triangle', 0.08, 0.06);
      playTone(784, 0.16, 'triangle', 0.09, 0.12);
    } else if (kind === 'harvest-new') {
      [523, 659, 784, 1046, 1318].forEach((f, idx) => {
        playTone(f, 0.18, 'triangle', 0.09, idx * 0.055);
      });
    } else if (kind === 'coin') {
      playTone(988, 0.08, 'sine', 0.08, 0);
      playTone(1318, 0.16, 'sine', 0.08, 0.07);
    } else if (kind === 'buy') {
      playTone(587, 0.08, 'triangle', 0.08, 0);
      playTone(880, 0.14, 'triangle', 0.09, 0.07);
    } else if (kind === 'levelup') {
      [523, 659, 784, 1046, 1175, 1568].forEach((f, idx) => {
        playTone(f, 0.18, 'triangle', 0.09, idx * 0.07);
      });
    } else if (kind === 'meow') {
      playTone(680, 0.12, 'sine', 0.08, 0, 920);
      playTone(860, 0.18, 'sine', 0.07, 0.1, 600);
    }
  }

  // ---------------------------------------------------
  // DOM 参照
  // ---------------------------------------------------
  const els = {
    toastBanner: document.getElementById('toast-banner'),
    hudLevel: document.getElementById('hud-level'),
    hudRankTitle: document.getElementById('hud-rank-title'),
    hudExpFill: document.getElementById('hud-exp-fill'),
    hudCoinPill: document.getElementById('hud-coin-pill'),
    hudCoinIcon: document.getElementById('hud-coin-icon'),
    hudCoinVal: document.getElementById('hud-coin-val'),
    hudZukanBtn: document.getElementById('hud-zukan-btn'),
    hudZukanCount: document.getElementById('hud-zukan-count'),
    soundToggle: document.getElementById('sound-toggle-btn'),

    screenFarm: document.getElementById('panel-farm'),
    gardenScene: document.getElementById('garden-scene'),
    fxLayer: document.getElementById('fx-layer'),
    buddyScarecrow: document.getElementById('buddy-scarecrow'),
    buddyCat: document.getElementById('buddy-cat'),
    buddyPinwheel: document.getElementById('buddy-pinwheel'),
    farmGrid: document.getElementById('farm-grid'),
    plantAllBtn: document.getElementById('plant-all-btn'),
    careAllBtn: document.getElementById('care-all-btn'),
    careBtns: document.querySelectorAll('.tool-slot'),
    rainbowCountPill: document.getElementById('rainbow-count-pill'),
    rainbowDots: document.getElementById('rainbow-dots'),
    farmTipText: document.getElementById('farm-tip-text'),

    zukanProgressText: document.getElementById('zukan-progress-text'),
    zukanBarFill: document.getElementById('zukan-bar-fill'),
    filterChips: document.querySelectorAll('.filter-chip'),
    zukanGrid: document.getElementById('zukan-grid'),

    shopList: document.getElementById('shop-list'),

    diaryRankTitle: document.getElementById('diary-rank-title'),
    diaryRankExp: document.getElementById('diary-rank-exp'),
    diaryExpFill: document.getElementById('diary-exp-fill'),
    masterCert: document.getElementById('master-cert'),
    statCollected: document.getElementById('stat-collected'),
    statHarvests: document.getElementById('stat-harvests'),
    statRare: document.getElementById('stat-rare'),
    statCares: document.getElementById('stat-cares'),
    diaryList: document.getElementById('diary-list'),
    resetDataBtn: document.getElementById('reset-data-btn'),

    navTabs: document.querySelectorAll('.nav-item'),
    panels: {
      farm: document.getElementById('panel-farm'),
      zukan: document.getElementById('panel-zukan'),
      shop: document.getElementById('panel-shop'),
      diary: document.getElementById('panel-diary')
    },
    farmReadyBadge: document.getElementById('farm-ready-badge'),
    shopAffordBadge: document.getElementById('shop-afford-badge'),

    modalBackdrop: document.getElementById('fruit-modal-backdrop'),
    revealCard: document.getElementById('reveal-card'),
    modalCloseX: document.getElementById('modal-close-x'),
    modalKicker: document.getElementById('modal-kicker'),
    modalArtHolder: document.getElementById('modal-art-holder'),
    modalNewStamp: document.getElementById('modal-new-stamp'),
    modalFruitName: document.getElementById('modal-fruit-name'),
    modalBadges: document.getElementById('modal-badges'),
    modalRewards: document.getElementById('modal-rewards'),
    rewardCoinChip: document.getElementById('reward-coin-chip'),
    rewardExpChip: document.getElementById('reward-exp-chip'),
    modalQuote: document.getElementById('modal-quote'),
    modalSugar: document.getElementById('modal-sugar'),
    modalSilliness: document.getElementById('modal-silliness'),
    modalNoteText: document.getElementById('modal-note-text'),
    modalPrimaryBtn: document.getElementById('modal-primary-btn'),
    modalSecondaryBtn: document.getElementById('modal-secondary-btn')
  };

  // ---------------------------------------------------
  // ランク & コイン計算
  // ---------------------------------------------------
  function getRankInfo(exp) {
    const ranks = window.FARM_RANKS;
    let current = ranks[0];
    let next = null;
    for (let i = 0; i < ranks.length; i++) {
      if (exp >= ranks[i].exp) {
        current = ranks[i];
        next = ranks[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.round(((exp - current.exp) / (next.exp - current.exp)) * 100))
      : 100;
    const remain = next ? Math.max(0, next.exp - exp) : 0;
    return { current, next, pct, remain };
  }

  function addExp(amount) {
    const prevLevel = getRankInfo(state.exp).current.level;
    state.exp += amount;
    const after = getRankInfo(state.exp).current;
    if (after.level > prevLevel) {
      setTimeout(() => {
        playSound('levelup');
        showToast(`🎉 ランクUP！Lv.${after.level}「${after.title}」になったよ！`);
      }, 320);
    }
  }

  function addCoins(amount) {
    state.coins += amount;
    els.hudCoinPill.classList.remove('is-bump');
    void els.hudCoinPill.offsetWidth;
    els.hudCoinPill.classList.add('is-bump');
  }

  function getGrowDuration(careId) {
    const base = (window.CARE_ITEMS[careId] || window.CARE_ITEMS.water).growMs;
    const factor = Math.max(0.35, 1 - (state.upgrades.soil || 0) * 0.15);
    return Math.round(base * factor);
  }

  // ---------------------------------------------------
  // パーティクル & 演出エンジン
  // ---------------------------------------------------
  function showToast(msg) {
    els.toastBanner.textContent = msg;
    els.toastBanner.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toastBanner.classList.remove('is-visible');
    }, 2400);
  }

  function getRelativeCenter(targetEl) {
    if (!targetEl || !els.gardenScene) return { x: 180, y: 200 };
    const sceneRect = els.gardenScene.getBoundingClientRect();
    const elRect = targetEl.getBoundingClientRect();
    return {
      x: elRect.left - sceneRect.left + elRect.width / 2,
      y: elRect.top - sceneRect.top + elRect.height * 0.42
    };
  }

  function spawnFloatText(targetEl, text, isGold) {
    const pos = getRelativeCenter(targetEl);
    const node = document.createElement('div');
    node.className = `fx-float-text${isGold ? ' is-gold' : ''}`;
    node.textContent = text;
    node.style.left = `${pos.x}px`;
    node.style.top = `${pos.y}px`;
    els.fxLayer.appendChild(node);
    setTimeout(() => node.remove(), 920);
  }

  function spawnParticles(targetEl, colors, count, isStar) {
    const pos = getRelativeCenter(targetEl);
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = `fx-particle${isStar ? ' is-star' : ''}`;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 28 + Math.random() * 44;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 14;
      p.style.left = `${pos.x - 5}px`;
      p.style.top = `${pos.y - 5}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      p.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      els.fxLayer.appendChild(p);
      setTimeout(() => p.remove(), 680);
    }
  }

  function shakeGarden() {
    els.screenFarm.classList.remove('is-shaking');
    void els.screenFarm.offsetWidth;
    els.screenFarm.classList.add('is-shaking');
  }

  function formatTimeShort(ts) {
    const d = new Date(ts);
    const h = String(d.getHours()).padStart(2, '0');
    const m = String(d.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  }

  function getFruitById(id) {
    return window.FRUITS.find((f) => f.id === id);
  }

  // ---------------------------------------------------
  // 果物抽選ロジック（カカシのレアUP反映）
  // ---------------------------------------------------
  function pickWeighted(weightMap) {
    const entries = Object.entries(weightMap);
    const total = entries.reduce((sum, [, w]) => sum + w, 0);
    let r = Math.random() * total;
    for (const [key, w] of entries) {
      r -= w;
      if (r <= 0) return key;
    }
    return entries[0][0];
  }

  function rollFruit(careId, minRarity) {
    const care = window.CARE_ITEMS[careId] || window.CARE_ITEMS.water;
    const category = pickWeighted(care.categoryWeights);

    // レア呼びカカシのボーナスを反映
    const scarecrowLv = state.upgrades.scarecrow || 0;
    const rw = Object.assign({}, care.rarityWeights);
    if (scarecrowLv > 0) {
      rw[1] = Math.max(5, rw[1] - scarecrowLv * 7);
      rw[2] += scarecrowLv * 3;
      rw[3] += scarecrowLv * 3;
      rw[4] += scarecrowLv * 2;
    }
    if (minRarity && minRarity > 1) {
      for (let r = 1; r < minRarity; r++) {
        rw[r] = 0;
      }
    }

    const rarity = Number(pickWeighted(rw));
    let candidates = window.FRUITS.filter(
      (f) => f.category === category && f.rarity === rarity
    );
    if (candidates.length === 0) {
      candidates = window.FRUITS.filter((f) => f.rarity >= (minRarity || 1));
    }

    const weightedPool = candidates.map((fruit) => {
      const discovered = Boolean(state.collection[fruit.id]);
      let weight = discovered ? 1 : 2.8;
      if ((careId === 'rainbow' || minRarity >= 2) && !discovered) {
        weight = 4.2;
      }
      return { fruit, weight };
    });

    const totalW = weightedPool.reduce((s, item) => s + item.weight, 0);
    let r = Math.random() * totalW;
    for (const item of weightedPool) {
      r -= item.weight;
      if (r <= 0) return item.fruit;
    }
    return weightedPool[0].fruit;
  }

  // ---------------------------------------------------
  // 農園アクション
  // ---------------------------------------------------
  function plantPlot(index, silent) {
    const plot = state.plots[index];
    if (plot.state !== 'empty') return false;
    plot.state = 'planted';
    plot.careId = null;
    plot.startedAt = null;
    plot.durationMs = getGrowDuration('water');
    if (!silent) playSound('plant');
    return true;
  }

  function carePlot(index, silent) {
    const plot = state.plots[index];
    if (plot.state !== 'planted') return null;

    let careId = state.selectedCare;
    if (careId === 'rainbow') {
      if (state.rainbowCharges <= 0) {
        state.selectedCare = 'water';
        careId = 'water';
        showToast('虹じょうろが空なので「ふつうの水」に切り替えました');
      } else {
        state.rainbowCharges -= 1;
        if (state.rainbowCharges <= 0) {
          state.selectedCare = 'water';
        }
      }
    }

    const care = window.CARE_ITEMS[careId];
    plot.state = 'growing';
    plot.careId = careId;
    plot.startedAt = Date.now();
    plot.durationMs = getGrowDuration(careId);
    state.totalCares += 1;
    if (!silent) playSound(careId);
    return care;
  }

  function cheerPlot(index, moundEl) {
    const plot = state.plots[index];
    if (plot.state !== 'growing') return;
    plot.startedAt -= CHEER_BOOST_MS;
    playSound('cheer');
    const word = CHEER_WORDS[Math.floor(Math.random() * CHEER_WORDS.length)];
    spawnFloatText(moundEl, word, false);
    spawnParticles(moundEl, ['#9de086', '#fff08d', '#ffffff'], 6, true);
    checkGrowthTransitions();
    saveState();
    updatePlotProgressOnly();
  }

  function grantHarvestReward(fruit, careId, sourceLabel) {
    const isNew = !state.collection[fruit.id];
    if (isNew) {
      state.collection[fruit.id] = { count: 1, firstHarvestedAt: Date.now() };
    } else {
      state.collection[fruit.id].count += 1;
    }

    let coinsEarned = RARITY_COINS[fruit.rarity] || 15;
    if (isNew) coinsEarned += 50;
    if (state.upgrades.pinwheel) {
      coinsEarned = Math.round(coinsEarned * 1.25);
    }

    const expEarned = (RARITY_EXP[fruit.rarity] || 10) + (isNew ? 25 : 0);

    addCoins(coinsEarned);
    addExp(expEarned);

    state.totalHarvests += 1;
    state.rainbowProgress += 1;
    let earnedRainbow = false;
    if (state.rainbowProgress >= RAINBOW_STEP) {
      state.rainbowProgress = 0;
      state.rainbowCharges += 1;
      earnedRainbow = true;
    }

    state.diary.unshift({
      fruitId: fruit.id,
      isNew,
      careId: careId || 'water',
      sourceLabel: sourceLabel || null,
      time: Date.now()
    });
    if (state.diary.length > 30) state.diary.length = 30;

    return { isNew, coinsEarned, expEarned, earnedRainbow };
  }

  function harvestPlot(index, moundEl) {
    const plot = state.plots[index];
    if (plot.state !== 'ready') return;

    const careId = plot.careId || 'water';
    const fruit = rollFruit(careId, 1);

    // 演出！
    shakeGarden();
    spawnParticles(moundEl, ['#ffd84d', '#ff8da1', '#8de699', '#7dc7ff'], 14, true);

    plot.state = 'empty';
    plot.careId = null;
    plot.startedAt = null;

    const reward = grantHarvestReward(fruit, careId);
    saveState();
    playSound(reward.isNew || fruit.rarity >= 3 ? 'harvest-new' : 'harvest');

    renderAll();
    openFruitModal(fruit, {
      mode: 'harvest',
      isNew: reward.isNew,
      coinsEarned: reward.coinsEarned,
      expEarned: reward.expEarned
    });

    const collectedCount = Object.keys(state.collection).length;
    if (reward.isNew && collectedCount === window.FRUITS.length) {
      showToast(`🏆 全${window.FRUITS.length}種コンプリート！にっきに認定証が届いたよ！`);
    } else if (reward.earnedRainbow) {
      showToast('🌈 虹じょうろ が +1 たまったよ！');
    }
  }

  function handlePlotClick(index, moundEl) {
    const plot = state.plots[index];
    if (plot.state === 'empty') {
      plantPlot(index, false);
      saveState();
      renderFarm();
      renderQuickButtons();
      const fresh = els.farmGrid.querySelector(`[data-plot-index="${index}"]`);
      if (fresh) {
        spawnFloatText(fresh, 'たねまき！', false);
        spawnParticles(fresh, ['#d7a168', '#f5dca8', '#9de086'], 7, false);
      }
    } else if (plot.state === 'planted') {
      const usedCare = carePlot(index, false);
      saveState();
      renderCareTray();
      renderFarm();
      renderQuickButtons();
      const fresh = els.farmGrid.querySelector(`[data-plot-index="${index}"]`);
      if (fresh && usedCare) {
        const line = usedCare.speech[Math.floor(Math.random() * usedCare.speech.length)];
        spawnFloatText(fresh, line, usedCare.id === 'rainbow');
        const pColors =
          usedCare.id === 'water'
            ? ['#58a6ee', '#a2d5ff', '#ffffff']
            : usedCare.id === 'energy'
            ? ['#ff9f43', '#ffe64d', '#ffffff']
            : usedCare.id === 'pun'
            ? ['#b896eb', '#efe2ff', '#ffd84d']
            : ['#ff8da1', '#ffe066', '#8de699', '#7dc7ff'];
        spawnParticles(fresh, pColors, 10, usedCare.id !== 'water');
      }
    } else if (plot.state === 'growing') {
      cheerPlot(index, moundEl);
    } else if (plot.state === 'ready') {
      harvestPlot(index, moundEl);
    }
  }

  function plantAllEmpty() {
    let planted = 0;
    const indices = [];
    for (let i = 0; i < PLOT_COUNT; i++) {
      if (plantPlot(i, true)) {
        planted++;
        indices.push(i);
      }
    }
    if (planted > 0) {
      playSound('plant');
      saveState();
      renderFarm();
      renderQuickButtons();
      indices.forEach((idx) => {
        const el = els.farmGrid.querySelector(`[data-plot-index="${idx}"]`);
        if (el) spawnParticles(el, ['#d7a168', '#f5dca8', '#9de086'], 5, false);
      });
      showToast(`🌱 ${planted}マスにまとめて種まきしたよ！`);
    }
  }

  function careAllPlanted() {
    let cared = 0;
    const initialCare = state.selectedCare;
    const indices = [];
    for (let i = 0; i < PLOT_COUNT; i++) {
      if (state.plots[i].state !== 'planted') continue;
      if (initialCare === 'rainbow' && state.rainbowCharges <= 0) break;
      if (carePlot(i, true)) {
        cared++;
        indices.push(i);
      }
    }
    if (cared > 0) {
      playSound(initialCare);
      saveState();
      renderCareTray();
      renderFarm();
      renderQuickButtons();
      const pColors =
        initialCare === 'water'
          ? ['#58a6ee', '#a2d5ff']
          : initialCare === 'energy'
          ? ['#ff9f43', '#ffe64d']
          : initialCare === 'pun'
          ? ['#b896eb', '#ffd84d']
          : ['#ff8da1', '#ffe066', '#8de699', '#7dc7ff'];
      indices.forEach((idx) => {
        const el = els.farmGrid.querySelector(`[data-plot-index="${idx}"]`);
        if (el) spawnParticles(el, pColors, 6, initialCare !== 'water');
      });
      const item = window.CARE_ITEMS[initialCare];
      showToast(`${item.icon} ${cared}マスにまとめておせわ！`);
    }
  }

  function petGardenCat() {
    if (!state.upgrades.cat) return;
    playSound('meow');
    const now = Date.now();
    if (now - (state.lastCatPetAt || 0) >= CAT_COIN_COOLDOWN_MS) {
      state.lastCatPetAt = now;
      const bonus = 12;
      addCoins(bonus);
      saveState();
      renderHud();
      renderShopBadge();
      playSound('coin');
      spawnFloatText(els.buddyCat, `にゃ〜ん♪ +${bonus}🪙`, true);
      spawnParticles(els.buddyCat, ['#ffd84d', '#ff8da1', '#fffdf7'], 9, true);
    } else {
      spawnFloatText(els.buddyCat, 'ごろごろ…♡', false);
      spawnParticles(els.buddyCat, ['#ff8da1', '#ffd6e0'], 5, true);
    }
  }

  // ---------------------------------------------------
  // ショップ購入ロジック
  // ---------------------------------------------------
  function getShopItemCost(item) {
    if (item.type === 'upgrade') {
      const lv = state.upgrades[item.id] || 0;
      return lv >= item.maxLevel ? null : item.costs[lv];
    }
    if (item.type === 'unlock') {
      return state.upgrades[item.id] ? null : item.cost;
    }
    return item.cost;
  }

  function buyShopItem(itemId) {
    const item = window.SHOP_ITEMS.find((it) => it.id === itemId);
    if (!item) return;
    const cost = getShopItemCost(item);
    if (cost === null) return;
    if (state.coins < cost) {
      showToast(`コインが足りないよ！（あと ${cost - state.coins} 🪙）`);
      return;
    }

    state.coins -= cost;

    if (item.type === 'upgrade') {
      state.upgrades[item.id] = (state.upgrades[item.id] || 0) + 1;
      playSound('buy');
      saveState();
      renderAll();
      showToast(`✨ ${item.name} が Lv.${state.upgrades[item.id]} になったよ！`);
    } else if (item.type === 'unlock') {
      state.upgrades[item.id] = true;
      playSound('buy');
      saveState();
      renderAll();
      showToast(`🎉 畑に「${item.name}」が登場したよ！`);
    } else if (item.id === 'rainbowBottle') {
      state.rainbowCharges += 1;
      playSound('rainbow');
      saveState();
      renderAll();
      showToast('🌈 虹じょうろ を +1 補充したよ！');
    } else if (item.id === 'mysteryBox') {
      const fruit = rollFruit('rainbow', 2);
      const reward = grantHarvestReward(fruit, 'rainbow', '🎁 ひみつの果物箱');
      saveState();
      playSound(reward.isNew || fruit.rarity >= 3 ? 'harvest-new' : 'harvest');
      renderAll();
      openFruitModal(fruit, {
        mode: 'harvest',
        isNew: reward.isNew,
        coinsEarned: reward.coinsEarned,
        expEarned: reward.expEarned,
        kickerOverride: '🎁 ひみつの果物箱から飛び出した！'
      });
    }
  }

  // ---------------------------------------------------
  // 成長タイマー更新
  // ---------------------------------------------------
  function checkGrowthTransitions() {
    const now = Date.now();
    let changed = false;
    state.plots.forEach((plot) => {
      if (plot.state === 'growing') {
        if (now - plot.startedAt >= plot.durationMs) {
          plot.state = 'ready';
          changed = true;
        }
      }
    });
    if (changed) {
      saveState();
      renderFarm();
      renderBadges();
      renderQuickButtons();
    }
  }

  function updatePlotProgressOnly() {
    const now = Date.now();
    state.plots.forEach((plot, idx) => {
      if (plot.state !== 'growing') return;
      const mound = els.farmGrid.querySelector(`[data-plot-index="${idx}"]`);
      if (!mound) return;
      const elapsed = Math.max(0, now - plot.startedAt);
      const pct = Math.min(100, (elapsed / plot.durationMs) * 100);
      const remSec = Math.max(0, (plot.durationMs - elapsed) / 1000);

      const fill = mound.querySelector('.plot-grow-fill');
      if (fill) fill.style.width = `${pct.toFixed(1)}%`;

      const sec = mound.querySelector('.plot-grow-sec');
      if (sec) sec.textContent = `${remSec.toFixed(1)}s`;

      const visual = mound.querySelector('.plot-visual');
      if (visual && pct >= 50 && visual.dataset.stage !== 'growing2') {
        visual.dataset.stage = 'growing2';
        visual.innerHTML = window.PLOT_SVGS.growing2;
      }
    });
  }

  // ---------------------------------------------------
  // レンダリング
  // ---------------------------------------------------
  function renderHud() {
    const rank = getRankInfo(state.exp);
    const total = window.FRUITS.length;
    const collected = Object.keys(state.collection).length;

    els.hudLevel.textContent = String(rank.current.level);
    els.hudRankTitle.textContent = rank.current.title;
    els.hudExpFill.style.width = `${rank.pct}%`;
    els.hudCoinVal.textContent = String(state.coins);
    els.hudZukanCount.textContent = `${collected}/${total}`;
    els.soundToggle.textContent = state.soundEnabled ? '🔊' : '🔇';
    els.soundToggle.setAttribute('aria-pressed', String(state.soundEnabled));
  }

  function renderBadges() {
    const readyCount = state.plots.filter((p) => p.state === 'ready').length;
    if (readyCount > 0) {
      els.farmReadyBadge.textContent = String(readyCount);
      els.farmReadyBadge.classList.remove('is-hidden');
    } else {
      els.farmReadyBadge.classList.add('is-hidden');
    }
    renderShopBadge();
  }

  function renderShopBadge() {
    const canBuyPermanent = window.SHOP_ITEMS.some((item) => {
      if (item.type !== 'upgrade' && item.type !== 'unlock') return false;
      const cost = getShopItemCost(item);
      return cost !== null && state.coins >= cost;
    });
    els.shopAffordBadge.classList.toggle('is-hidden', !canBuyPermanent);
  }

  function renderBuddies() {
    els.buddyScarecrow.classList.toggle('is-hidden', (state.upgrades.scarecrow || 0) <= 0);
    els.buddyCat.classList.toggle('is-hidden', !state.upgrades.cat);
    els.buddyPinwheel.classList.toggle('is-hidden', !state.upgrades.pinwheel);
  }

  function renderCareTray() {
    els.careBtns.forEach((btn) => {
      const id = btn.dataset.care;
      const isSelected = state.selectedCare === id;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
      if (id === 'rainbow') {
        btn.disabled = state.rainbowCharges <= 0;
      }
    });
    els.rainbowCountPill.textContent = `×${state.rainbowCharges}`;

    els.rainbowDots.innerHTML = '';
    for (let i = 0; i < RAINBOW_STEP; i++) {
      const dot = document.createElement('span');
      dot.className = `rainbow-dot${i < state.rainbowProgress ? ' is-filled' : ''}`;
      els.rainbowDots.appendChild(dot);
    }

    const readyCount = state.plots.filter((p) => p.state === 'ready').length;
    const growingCount = state.plots.filter((p) => p.state === 'growing').length;
    if (readyCount > 0) {
      els.farmTipText.textContent = `✨ ${readyCount}こ収穫できるよ！タップでつもう`;
    } else if (growingCount > 0) {
      els.farmTipText.textContent = '🌱 育ち中の芽をタップで応援スピードUP！';
    } else {
      els.farmTipText.textContent = '土をタップで種まき → おせわ → 収穫！';
    }
  }

  function renderQuickButtons() {
    const emptyCount = state.plots.filter((p) => p.state === 'empty').length;
    const plantedCount = state.plots.filter((p) => p.state === 'planted').length;
    const care = window.CARE_ITEMS[state.selectedCare];
    els.plantAllBtn.disabled = emptyCount === 0;
    els.careAllBtn.disabled = plantedCount === 0;
    els.plantAllBtn.textContent = `🌱 ぜんぶ種まき (${emptyCount})`;
    els.careAllBtn.textContent = `${care.icon} ぜんぶおせわ (${plantedCount})`;
  }

  function renderFarm() {
    const now = Date.now();
    els.farmGrid.innerHTML = '';

    state.plots.forEach((plot, idx) => {
      const mound = document.createElement('button');
      mound.type = 'button';
      mound.className = `plot-mound state-${plot.state}`;
      mound.id = `farm-plot-${idx + 1}`;
      mound.dataset.plotIndex = String(idx);

      let svgHtml = window.PLOT_SVGS.empty;
      let stageAttr = plot.state;
      let footerHtml = '<span class="plot-status-tag tag-empty">たねまき</span>';

      if (plot.state === 'planted') {
        svgHtml = window.PLOT_SVGS.planted;
        const curCare = window.CARE_ITEMS[state.selectedCare];
        footerHtml = `<span class="plot-status-tag tag-planted">${curCare.icon} あげる</span>`;
      } else if (plot.state === 'growing') {
        const elapsed = Math.max(0, now - plot.startedAt);
        const pct = Math.min(100, (elapsed / plot.durationMs) * 100);
        const remSec = Math.max(0, (plot.durationMs - elapsed) / 1000);
        stageAttr = pct >= 50 ? 'growing2' : 'growing1';
        svgHtml = pct >= 50 ? window.PLOT_SVGS.growing2 : window.PLOT_SVGS.growing1;
        footerHtml = `
          <div class="plot-grow-meter">
            <div class="plot-grow-track">
              <div class="plot-grow-fill" style="width:${pct.toFixed(1)}%"></div>
            </div>
            <span class="plot-grow-sec">${remSec.toFixed(1)}s</span>
          </div>`;
      } else if (plot.state === 'ready') {
        svgHtml = window.PLOT_SVGS.ready;
        footerHtml = '<span class="plot-status-tag tag-ready">つむ！</span>';
      }

      mound.innerHTML = `
        <div class="plot-visual" data-stage="${stageAttr}">${svgHtml}</div>
        ${footerHtml}
      `;

      mound.addEventListener('click', () => handlePlotClick(idx, mound));
      els.farmGrid.appendChild(mound);
    });
  }

  function renderZukan() {
    const total = window.FRUITS.length;
    const collected = Object.keys(state.collection).length;
    const pct = Math.round((collected / total) * 100);
    els.zukanProgressText.textContent = `${collected} / ${total}種 (${pct}%)`;
    els.zukanBarFill.style.width = `${pct}%`;

    els.zukanGrid.innerHTML = '';
    const filtered = window.FRUITS.filter((fruit) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'missing') return !state.collection[fruit.id];
      return fruit.category === activeFilter;
    });

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'diary-empty';
      empty.style.gridColumn = '1 / -1';
      empty.textContent = activeFilter === 'missing'
        ? `🎉 全${window.FRUITS.length}種コンプリート達成！`
        : '該当する果物がありません。';
      els.zukanGrid.appendChild(empty);
      return;
    }

    filtered.forEach((fruit) => {
      const entry = state.collection[fruit.id];
      const unlocked = Boolean(entry);
      const rarityInfo = window.RARITY_LABELS[fruit.rarity];

      const card = document.createElement(unlocked ? 'button' : 'div');
      if (unlocked) card.type = 'button';
      card.className = `zukan-card ${unlocked ? `rarity-frame-${fruit.rarity}` : 'is-locked'}`;
      card.id = `zukan-card-${fruit.id}`;

      card.innerHTML = `
        <span class="zukan-no">No.${fruit.no}</span>
        ${unlocked ? '<span class="zukan-stamp" aria-label="収穫済み">済</span>' : ''}
        <div class="zukan-art">${fruit.svg}</div>
        <div class="zukan-name">${unlocked ? fruit.name : '？？？？？'}</div>
        <div class="zukan-meta">
          <span class="rarity-stars ${rarityInfo.className}">${rarityInfo.stars}</span>
          ${unlocked ? `<span class="harvest-count-pill">${entry.count}回</span>` : ''}
        </div>
      `;

      if (unlocked) {
        card.addEventListener('click', () => {
          openFruitModal(fruit, { mode: 'zukan', isNew: false });
        });
      }
      els.zukanGrid.appendChild(card);
    });
  }

  function renderShop() {
    els.shopList.innerHTML = '';

    window.SHOP_ITEMS.forEach((item) => {
      const cost = getShopItemCost(item);
      let badgeHtml = '';
      if (item.type === 'upgrade') {
        const lv = state.upgrades[item.id] || 0;
        badgeHtml = `<span class="shop-level-pill">Lv.${lv}/${item.maxLevel}</span>`;
      } else if (item.type === 'unlock' && state.upgrades[item.id]) {
        badgeHtml = '<span class="shop-level-pill">設置済み</span>';
      } else if (item.id === 'rainbowBottle') {
        badgeHtml = `<span class="shop-level-pill">所持 ×${state.rainbowCharges}</span>`;
      }

      const isMax = cost === null;
      const canAfford = !isMax && state.coins >= cost;

      const card = document.createElement('div');
      card.className = 'shop-card';
      card.innerHTML = `
        <div class="shop-icon-box" aria-hidden="true">${item.icon}</div>
        <div class="shop-info">
          <div class="shop-name-row">
            <span class="shop-name">${item.name}</span>
            ${badgeHtml}
          </div>
          <div class="shop-desc">${item.desc}</div>
        </div>
        <button id="shop-buy-${item.id}" class="game-btn shop-buy-btn ${isMax ? 'is-owned' : 'btn-gold'}" type="button" ${isMax ? 'disabled' : ''}>
          ${isMax ? 'MAX!' : `🪙 ${cost}`}
        </button>
      `;

      const buyBtn = card.querySelector('button');
      if (!isMax) {
        if (!canAfford) buyBtn.style.opacity = '0.62';
        buyBtn.addEventListener('click', () => buyShopItem(item.id));
      }
      els.shopList.appendChild(card);
    });
  }

  function renderDiary() {
    const rank = getRankInfo(state.exp);
    els.diaryRankTitle.textContent = `Lv.${rank.current.level} ${rank.current.title}`;
    els.diaryRankExp.textContent = rank.next
      ? `次まであと ${rank.remain} EXP`
      : '最高ランク達成！';
    els.diaryExpFill.style.width = `${rank.pct}%`;

    const collectedIds = Object.keys(state.collection);
    const total = window.FRUITS.length;
    const rareCount = collectedIds.filter((id) => {
      const f = getFruitById(id);
      return f && f.rarity >= 3;
    }).length;
    const totalRare = window.FRUITS.filter((f) => f.rarity >= 3).length;

    els.statCollected.textContent = `${collectedIds.length}/${total}`;
    els.statHarvests.textContent = `${state.totalHarvests}個`;
    els.statRare.textContent = `${rareCount}/${totalRare}`;
    els.statCares.textContent = `${state.totalCares}回`;
    els.masterCert.classList.toggle('is-hidden', collectedIds.length < total);

    els.diaryList.innerHTML = '';
    if (state.diary.length === 0) {
      const li = document.createElement('li');
      li.className = 'diary-empty';
      li.textContent = 'まだ収穫の記録がありません。畑に種をまいてみよう！';
      els.diaryList.appendChild(li);
      return;
    }

    state.diary.slice(0, 15).forEach((item) => {
      const fruit = getFruitById(item.fruitId);
      if (!fruit) return;
      const care = window.CARE_ITEMS[item.careId] || window.CARE_ITEMS.water;
      const via = item.sourceLabel || `${care.icon} ${care.name} で収穫`;
      const li = document.createElement('li');
      li.className = 'diary-item';
      li.innerHTML = `
        <div class="diary-thumb">${fruit.svg}</div>
        <div>
          <div class="diary-title">${fruit.name}${item.isNew ? ' ✨初発見！' : ''}</div>
          <div class="diary-sub">${formatTimeShort(item.time)} ・ ${via}</div>
        </div>
      `;
      els.diaryList.appendChild(li);
    });
  }

  function renderAll() {
    renderHud();
    renderBadges();
    renderBuddies();
    renderCareTray();
    renderQuickButtons();
    renderFarm();
    renderZukan();
    renderShop();
    renderDiary();
  }

  // ---------------------------------------------------
  // リビールモーダル制御
  // ---------------------------------------------------
  function openFruitModal(fruit, opts) {
    const rarityInfo = window.RARITY_LABELS[fruit.rarity];
    const catLabel = window.CATEGORY_LABELS[fruit.category];
    const entry = state.collection[fruit.id];
    const count = entry ? entry.count : 1;

    els.revealCard.className = `reveal-card rarity-theme-${fruit.rarity}`;
    els.modalKicker.textContent =
      opts.kickerOverride ||
      (opts.mode === 'harvest'
        ? `No.${fruit.no} を収穫したよ！`
        : `観察ノート No.${fruit.no}（収穫 ${count}回）`);

    els.modalArtHolder.innerHTML = fruit.svg;
    els.modalNewStamp.classList.toggle('is-hidden', !opts.isNew);
    els.modalFruitName.textContent = fruit.name;

    els.modalBadges.innerHTML = `
      <span class="reveal-pill ${rarityInfo.className}">${rarityInfo.stars} ${rarityInfo.name}</span>
      <span class="reveal-pill">${catLabel}</span>
    `;

    if (opts.mode === 'harvest') {
      els.modalRewards.classList.remove('is-hidden');
      els.rewardCoinChip.textContent = `🪙 +${opts.coinsEarned}${opts.isNew ? ' (初発見込!)' : ''}`;
      els.rewardExpChip.textContent = `⭐ +${opts.expEarned} EXP`;
      els.modalSecondaryBtn.style.display = '';
      els.modalPrimaryBtn.textContent = 'つぎへ！';
    } else {
      els.modalRewards.classList.add('is-hidden');
      els.modalSecondaryBtn.style.display = 'none';
      els.modalPrimaryBtn.textContent = '閉じる';
    }

    els.modalQuote.textContent = fruit.reaction;
    els.modalSugar.textContent = fruit.sugar;
    els.modalSilliness.textContent = fruit.silliness;
    els.modalNoteText.textContent = fruit.note;

    els.modalBackdrop.classList.add('is-open');
    els.modalBackdrop.setAttribute('aria-hidden', 'false');
    els.modalPrimaryBtn.focus();
  }

  function closeFruitModal() {
    els.modalBackdrop.classList.remove('is-open');
    els.modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  // ---------------------------------------------------
  // タブ切り替え
  // ---------------------------------------------------
  function switchTab(tabName) {
    activeTab = tabName;
    els.navTabs.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(els.panels).forEach(([key, panel]) => {
      panel.classList.toggle('is-active', key === tabName);
    });
    if (tabName === 'zukan') renderZukan();
    if (tabName === 'shop') renderShop();
    if (tabName === 'diary') renderDiary();
  }

  // ---------------------------------------------------
  // カスタムSVGアイコン初期配置 & イベント登録
  // ---------------------------------------------------
  function mountIcons() {
    els.hudCoinIcon.innerHTML = window.GAME_ICONS.coin;
    document.querySelectorAll('.tool-svg[data-icon]').forEach((el) => {
      const key = el.dataset.icon;
      if (window.GAME_ICONS[key]) el.innerHTML = window.GAME_ICONS[key];
    });
    els.buddyScarecrow.innerHTML = window.GAME_ICONS.scarecrow;
    els.buddyCat.innerHTML = window.GAME_ICONS.cat;
    els.buddyPinwheel.innerHTML = window.GAME_ICONS.pinwheel;
  }

  function bindEvents() {
    els.soundToggle.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      saveState();
      renderHud();
      if (state.soundEnabled) playSound('cheer');
    });

    els.hudZukanBtn.addEventListener('click', () => switchTab('zukan'));

    els.navTabs.forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    els.buddyCat.addEventListener('click', petGardenCat);

    els.careBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.care;
        if (id === 'rainbow' && state.rainbowCharges <= 0) {
          showToast('🌈 5回収穫か「ばいてん」で補充できるよ！');
          return;
        }
        state.selectedCare = id;
        saveState();
        renderCareTray();
        renderQuickButtons();
        renderFarm();
      });
    });

    els.plantAllBtn.addEventListener('click', plantAllEmpty);
    els.careAllBtn.addEventListener('click', careAllPlanted);

    els.filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeFilter = chip.dataset.filter;
        els.filterChips.forEach((c) => {
          c.classList.toggle('is-active', c.dataset.filter === activeFilter);
        });
        renderZukan();
      });
    });

    els.modalCloseX.addEventListener('click', closeFruitModal);
    els.modalPrimaryBtn.addEventListener('click', closeFruitModal);
    els.modalSecondaryBtn.addEventListener('click', () => {
      closeFruitModal();
      switchTab('zukan');
    });
    els.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === els.modalBackdrop) closeFruitModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && els.modalBackdrop.classList.contains('is-open')) {
        closeFruitModal();
      }
    });

    els.resetDataBtn.addEventListener('click', () => {
      if (!resetConfirmArmed) {
        resetConfirmArmed = true;
        els.resetDataBtn.textContent = '本当にけす？（もう1回）';
        clearTimeout(resetConfirmTimer);
        resetConfirmTimer = setTimeout(() => {
          resetConfirmArmed = false;
          els.resetDataBtn.textContent = '記録をリセット';
        }, 4000);
      } else {
        clearTimeout(resetConfirmTimer);
        resetConfirmArmed = false;
        state = createDefaultState();
        saveState();
        els.resetDataBtn.textContent = '記録をリセット';
        renderAll();
        showToast('農園の記録をまっさらに戻したよ！');
      }
    });
  }

  // ---------------------------------------------------
  // 初期化
  // ---------------------------------------------------
  mountIcons();
  bindEvents();
  checkGrowthTransitions();
  renderAll();

  setInterval(() => {
    checkGrowthTransitions();
    updatePlotProgressOnly();
  }, 160);
})();
