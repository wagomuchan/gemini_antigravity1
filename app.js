// =====================================================
// ふざけ農園の観察ノート — ゲームロジック & UI制御
// =====================================================

(function () {
  'use strict';

  const STORAGE_KEY = 'fuzake_fruit_farm_v1';
  const PLOT_COUNT = 6;
  const RAINBOW_STEP = 5;
  const CHEER_BOOST_MS = 1200;
  const CHEER_WORDS = ['がんばれ！', 'ニョキッ！', 'そだて〜！', 'いいぞ！', 'ムクムク…'];

  // ---------------------------------------------------
  // 状態管理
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
      diary: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      const merged = Object.assign(base, parsed);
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
      // localStorage が使えない環境でも動作継続
    }
  }

  let state = loadState();
  let activeTab = 'farm';
  let activeFilter = 'all';
  let resetConfirmArmed = false;
  let resetConfirmTimer = null;
  let toastTimer = null;

  // ---------------------------------------------------
  // Web Audio ゆるい効果音 (外部ファイル不要)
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

  function playTone(freq, duration, type, volume, delay) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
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
      playTone(260, 0.09, 'triangle', 0.09, 0);
      playTone(350, 0.1, 'triangle', 0.07, 0.05);
    } else if (kind === 'water') {
      playTone(440, 0.08, 'sine', 0.07, 0);
      playTone(587, 0.1, 'sine', 0.07, 0.06);
      playTone(698, 0.12, 'sine', 0.06, 0.12);
    } else if (kind === 'energy') {
      playTone(520, 0.07, 'square', 0.04, 0);
      playTone(780, 0.09, 'square', 0.04, 0.06);
      playTone(1040, 0.12, 'triangle', 0.06, 0.11);
    } else if (kind === 'pun') {
      playTone(392, 0.09, 'triangle', 0.08, 0);
      playTone(330, 0.12, 'triangle', 0.07, 0.08);
      playTone(494, 0.14, 'sine', 0.07, 0.16);
    } else if (kind === 'rainbow') {
      [523, 659, 784, 1046].forEach((f, idx) => {
        playTone(f, 0.15, 'sine', 0.07, idx * 0.055);
      });
    } else if (kind === 'cheer') {
      playTone(620, 0.07, 'sine', 0.06, 0);
    } else if (kind === 'harvest') {
      playTone(523, 0.1, 'triangle', 0.08, 0);
      playTone(659, 0.12, 'triangle', 0.08, 0.07);
      playTone(784, 0.16, 'triangle', 0.09, 0.14);
    } else if (kind === 'harvest-new') {
      [523, 659, 784, 1046, 1318].forEach((f, idx) => {
        playTone(f, 0.18, 'triangle', 0.08, idx * 0.06);
      });
    }
  }

  // ---------------------------------------------------
  // DOM 参照
  // ---------------------------------------------------
  const els = {
    todayTag: document.getElementById('today-date-tag'),
    soundToggle: document.getElementById('sound-toggle-btn'),
    progressFill: document.getElementById('header-progress-fill'),
    progressCount: document.getElementById('header-progress-count'),
    navTabs: document.querySelectorAll('.nav-tab'),
    panels: {
      farm: document.getElementById('panel-farm'),
      zukan: document.getElementById('panel-zukan'),
      diary: document.getElementById('panel-diary')
    },
    farmReadyBadge: document.getElementById('farm-ready-badge'),
    careBtns: document.querySelectorAll('.care-btn'),
    rainbowCountPill: document.getElementById('rainbow-count-pill'),
    rainbowMeterText: document.getElementById('rainbow-meter-text'),
    careHintText: document.getElementById('care-hint-text'),
    plantAllBtn: document.getElementById('plant-all-btn'),
    careAllBtn: document.getElementById('care-all-btn'),
    farmGrid: document.getElementById('farm-grid'),
    filterChips: document.querySelectorAll('.filter-chip'),
    zukanGrid: document.getElementById('zukan-grid'),
    statCollected: document.getElementById('stat-collected'),
    statHarvests: document.getElementById('stat-harvests'),
    statRare: document.getElementById('stat-rare'),
    statCares: document.getElementById('stat-cares'),
    masterCert: document.getElementById('master-cert'),
    diaryList: document.getElementById('diary-list'),
    resetDataBtn: document.getElementById('reset-data-btn'),
    modalBackdrop: document.getElementById('fruit-modal-backdrop'),
    modalCloseX: document.getElementById('modal-close-x'),
    modalKicker: document.getElementById('modal-kicker'),
    modalArtStage: document.getElementById('modal-art-stage'),
    modalNewStamp: document.getElementById('modal-new-stamp'),
    modalFruitName: document.getElementById('modal-fruit-name'),
    modalBadges: document.getElementById('modal-badges'),
    modalSugar: document.getElementById('modal-sugar'),
    modalSilliness: document.getElementById('modal-silliness'),
    modalNoteLabel: document.getElementById('modal-note-label'),
    modalNoteText: document.getElementById('modal-note-text'),
    modalPrimaryBtn: document.getElementById('modal-primary-btn'),
    modalSecondaryBtn: document.getElementById('modal-secondary-btn'),
    toastBanner: document.getElementById('toast-banner')
  };

  // ---------------------------------------------------
  // ユーティリティ
  // ---------------------------------------------------
  function showToast(msg) {
    els.toastBanner.textContent = msg;
    els.toastBanner.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toastBanner.classList.remove('is-visible');
    }, 2200);
  }

  function spawnFloatText(containerEl, text) {
    const span = document.createElement('span');
    span.className = 'float-pop';
    span.textContent = text;
    containerEl.appendChild(span);
    setTimeout(() => {
      if (span.parentNode) span.parentNode.removeChild(span);
    }, 880);
  }

  function formatTimeShort(ts) {
    const d = new Date(ts);
    const h = String(d.getHours()).padStart(2, '0');
    const m = String(d.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  }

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

  function rollFruit(careId) {
    const care = window.CARE_ITEMS[careId] || window.CARE_ITEMS.water;
    const category = pickWeighted(care.categoryWeights);
    const rarity = Number(pickWeighted(care.rarityWeights));

    // 該当カテゴリ＆レア度から候補を選ぶ（無ければカテゴリ内で最も近いレア度）
    let candidates = window.FRUITS.filter(
      (f) => f.category === category && f.rarity === rarity
    );
    if (candidates.length === 0) {
      candidates = window.FRUITS.filter((f) => f.category === category);
    }

    // 未発見の果物を少し出やすくしてコンプの楽しさをアップ
    const weightedPool = candidates.map((fruit) => {
      const discovered = Boolean(state.collection[fruit.id]);
      let weight = discovered ? 1 : 2.3;
      if (careId === 'rainbow' && !discovered) {
        weight = 3.2;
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

  function getFruitById(id) {
    return window.FRUITS.find((f) => f.id === id);
  }

  // ---------------------------------------------------
  // 収穫 & アクション
  // ---------------------------------------------------
  function plantPlot(index, silent) {
    const plot = state.plots[index];
    if (plot.state !== 'empty') return false;
    plot.state = 'planted';
    plot.careId = null;
    plot.startedAt = null;
    plot.durationMs = 5000;
    if (!silent) {
      playSound('plant');
    }
    return true;
  }

  function carePlot(index, silent) {
    const plot = state.plots[index];
    if (plot.state !== 'planted') return false;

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
    plot.durationMs = care.growMs;
    state.totalCares += 1;

    if (!silent) {
      playSound(careId);
    }
    return care;
  }

  function cheerPlot(index, cardEl) {
    const plot = state.plots[index];
    if (plot.state !== 'growing') return;
    plot.startedAt -= CHEER_BOOST_MS;
    playSound('cheer');
    const word = CHEER_WORDS[Math.floor(Math.random() * CHEER_WORDS.length)];
    spawnFloatText(cardEl, word);
    checkGrowthTransitions();
    saveState();
    updatePlotProgressOnly();
  }

  function harvestPlot(index) {
    const plot = state.plots[index];
    if (plot.state !== 'ready') return;

    const careId = plot.careId || 'water';
    const fruit = rollFruit(careId);
    const isNew = !state.collection[fruit.id];

    if (isNew) {
      state.collection[fruit.id] = {
        count: 1,
        firstHarvestedAt: Date.now()
      };
    } else {
      state.collection[fruit.id].count += 1;
    }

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
      careId,
      time: Date.now()
    });
    if (state.diary.length > 30) {
      state.diary.length = 30;
    }

    // 畑を空き地に戻す
    plot.state = 'empty';
    plot.careId = null;
    plot.startedAt = null;

    saveState();
    playSound(isNew || fruit.rarity >= 3 ? 'harvest-new' : 'harvest');

    renderAll();
    openFruitModal(fruit, {
      mode: 'harvest',
      isNew,
      earnedRainbow
    });

    const collectedCount = Object.keys(state.collection).length;
    if (isNew && collectedCount === window.FRUITS.length) {
      showToast('🎉 全21種コンプリート！にっきに認定証が届いたよ！');
    } else if (earnedRainbow) {
      showToast('🌈 きまぐれ虹じょうろ が1回ぶんたまったよ！');
    }
  }

  function handlePlotClick(index, cardEl) {
    const plot = state.plots[index];
    if (plot.state === 'empty') {
      plantPlot(index, false);
      saveState();
      renderFarm();
      renderQuickButtons();
      const freshCard = els.farmGrid.querySelector(`[data-plot-index="${index}"]`);
      if (freshCard) spawnFloatText(freshCard, 'たねまき！');
    } else if (plot.state === 'planted') {
      const usedCare = carePlot(index, false);
      saveState();
      renderCareTray();
      renderFarm();
      renderQuickButtons();
      const freshCard = els.farmGrid.querySelector(`[data-plot-index="${index}"]`);
      if (freshCard && usedCare) {
        const line = usedCare.speech[Math.floor(Math.random() * usedCare.speech.length)];
        spawnFloatText(freshCard, line);
      }
    } else if (plot.state === 'growing') {
      cheerPlot(index, cardEl);
    } else if (plot.state === 'ready') {
      harvestPlot(index);
    }
  }

  function plantAllEmpty() {
    let planted = 0;
    for (let i = 0; i < PLOT_COUNT; i++) {
      if (plantPlot(i, true)) planted++;
    }
    if (planted > 0) {
      playSound('plant');
      saveState();
      renderFarm();
      renderQuickButtons();
      showToast(`🌱 ${planted}マスに種をまいたよ！`);
    }
  }

  function careAllPlanted() {
    let cared = 0;
    const initialCare = state.selectedCare;
    for (let i = 0; i < PLOT_COUNT; i++) {
      if (state.plots[i].state !== 'planted') continue;
      if (initialCare === 'rainbow' && state.rainbowCharges <= 0) {
        break;
      }
      if (carePlot(i, true)) cared++;
    }
    if (cared > 0) {
      playSound(initialCare);
      saveState();
      renderCareTray();
      renderFarm();
      renderQuickButtons();
      const item = window.CARE_ITEMS[initialCare];
      showToast(`${item.icon} ${cared}マスにおせわしたよ！`);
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
        const elapsed = now - plot.startedAt;
        if (elapsed >= plot.durationMs) {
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
      const card = els.farmGrid.querySelector(`[data-plot-index="${idx}"]`);
      if (!card) return;
      const elapsed = Math.max(0, now - plot.startedAt);
      const pct = Math.min(100, (elapsed / plot.durationMs) * 100);
      const remSec = Math.max(0, (plot.durationMs - elapsed) / 1000);

      const fill = card.querySelector('.plot-progress-fill');
      if (fill) fill.style.width = `${pct.toFixed(1)}%`;

      const sub = card.querySelector('.plot-sub');
      if (sub) sub.textContent = `あと ${remSec.toFixed(1)}秒（タップで応援）`;

      // 50%超えたらツボミSVGに差し替え
      const visual = card.querySelector('.plot-visual');
      if (visual && pct >= 50 && visual.dataset.stage !== 'growing2') {
        visual.dataset.stage = 'growing2';
        visual.innerHTML = window.PLOT_SVGS.growing2;
      }
    });
  }

  // ---------------------------------------------------
  // レンダリング
  // ---------------------------------------------------
  function renderHeader() {
    const total = window.FRUITS.length;
    const collected = Object.keys(state.collection).length;
    const pct = Math.round((collected / total) * 100);
    els.progressFill.style.width = `${pct}%`;
    els.progressCount.textContent = `図鑑 ${collected}/${total}種`;
    els.soundToggle.textContent = state.soundEnabled ? '🔊 音あり' : '🔇 音なし';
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
    const remain = RAINBOW_STEP - state.rainbowProgress;
    els.rainbowMeterText.textContent = `🌈 あと${remain}回収穫で +1`;
    const currentCare = window.CARE_ITEMS[state.selectedCare];
    els.careHintText.textContent = `選択中：${currentCare.icon} ${currentCare.name}`;
  }

  function renderQuickButtons() {
    const emptyCount = state.plots.filter((p) => p.state === 'empty').length;
    const plantedCount = state.plots.filter((p) => p.state === 'planted').length;
    els.plantAllBtn.disabled = emptyCount === 0;
    els.careAllBtn.disabled = plantedCount === 0;
    const care = window.CARE_ITEMS[state.selectedCare];
    els.careAllBtn.textContent = `${care.icon} ぜんぶおせわ (${plantedCount})`;
    els.plantAllBtn.textContent = `🌱 ぜんぶ種まき (${emptyCount})`;
  }

  function renderFarm() {
    const now = Date.now();
    els.farmGrid.innerHTML = '';

    state.plots.forEach((plot, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `plot-card state-${plot.state}`;
      card.id = `farm-plot-${idx + 1}`;
      card.dataset.plotIndex = String(idx);

      let svgHtml = window.PLOT_SVGS.empty;
      let stageAttr = plot.state;
      let label = 'あき地';
      let subHtml = '<div class="plot-sub">タップで種まき</div>';
      let careIcon = '';

      if (plot.state === 'planted') {
        svgHtml = window.PLOT_SVGS.planted;
        label = 'たねをまいた！';
        const curCare = window.CARE_ITEMS[state.selectedCare];
        subHtml = `<div class="plot-sub">タップで ${curCare.icon} あげる</div>`;
      } else if (plot.state === 'growing') {
        const elapsed = Math.max(0, now - plot.startedAt);
        const pct = Math.min(100, (elapsed / plot.durationMs) * 100);
        const remSec = Math.max(0, (plot.durationMs - elapsed) / 1000);
        stageAttr = pct >= 50 ? 'growing2' : 'growing1';
        svgHtml = pct >= 50 ? window.PLOT_SVGS.growing2 : window.PLOT_SVGS.growing1;
        const usedCare = window.CARE_ITEMS[plot.careId] || window.CARE_ITEMS.water;
        careIcon = usedCare.icon;
        label = pct >= 50 ? 'なにかの気配…' : 'そだち中…';
        subHtml = `
          <div class="plot-progress-wrap">
            <div class="plot-progress-fill" style="width:${pct.toFixed(1)}%"></div>
          </div>
          <div class="plot-sub">あと ${remSec.toFixed(1)}秒（タップで応援）</div>`;
      } else if (plot.state === 'ready') {
        svgHtml = window.PLOT_SVGS.ready;
        const usedCare = window.CARE_ITEMS[plot.careId] || window.CARE_ITEMS.water;
        careIcon = usedCare.icon;
        label = 'できたよ！！';
        subHtml = '<span class="plot-ready-pill">タップで収穫！</span>';
      }

      card.innerHTML = `
        <span class="plot-number">#${idx + 1}</span>
        ${careIcon ? `<span class="plot-care-tag" aria-hidden="true">${careIcon}</span>` : ''}
        <div class="plot-visual" data-stage="${stageAttr}">${svgHtml}</div>
        <div>
          <div class="plot-label">${label}</div>
          ${subHtml}
        </div>
      `;

      card.addEventListener('click', () => handlePlotClick(idx, card));
      els.farmGrid.appendChild(card);
    });
  }

  function renderZukan() {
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
        ? '🎉 未発見の果物はもうありません！全種コンプリート！'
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
      card.className = `zukan-card ${unlocked ? '' : 'is-locked'}`;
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

  function renderDiary() {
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

    if (collectedIds.length >= total) {
      els.masterCert.classList.remove('is-hidden');
    } else {
      els.masterCert.classList.add('is-hidden');
    }

    els.diaryList.innerHTML = '';
    if (state.diary.length === 0) {
      const li = document.createElement('li');
      li.className = 'diary-empty';
      li.textContent = 'まだ収穫の記録がありません。まずは畑に種をまいてみよう！';
      els.diaryList.appendChild(li);
      return;
    }

    state.diary.slice(0, 15).forEach((item) => {
      const fruit = getFruitById(item.fruitId);
      if (!fruit) return;
      const care = window.CARE_ITEMS[item.careId] || window.CARE_ITEMS.water;
      const li = document.createElement('li');
      li.className = 'diary-item';
      li.innerHTML = `
        <div class="diary-thumb">${fruit.svg}</div>
        <div class="diary-text">
          <div class="diary-title">${fruit.name}${item.isNew ? ' ✨初発見！' : ''}</div>
          <div class="diary-sub">${formatTimeShort(item.time)} ・ ${care.icon} ${care.name} で収穫</div>
        </div>
      `;
      els.diaryList.appendChild(li);
    });
  }

  function renderAll() {
    renderHeader();
    renderBadges();
    renderCareTray();
    renderQuickButtons();
    renderFarm();
    renderZukan();
    renderDiary();
  }

  // ---------------------------------------------------
  // モーダル制御
  // ---------------------------------------------------
  function openFruitModal(fruit, opts) {
    const rarityInfo = window.RARITY_LABELS[fruit.rarity];
    const catLabel = window.CATEGORY_LABELS[fruit.category];
    const entry = state.collection[fruit.id];
    const count = entry ? entry.count : 1;

    els.modalKicker.textContent =
      opts.mode === 'harvest'
        ? `No.${fruit.no} を収穫したよ！`
        : `観察ノート No.${fruit.no}（収穫 ${count}回）`;

    // SVG差し替え（スタンプ要素は残す）
    const existingSvg = els.modalArtStage.querySelector('svg');
    if (existingSvg) existingSvg.remove();
    els.modalArtStage.insertAdjacentHTML('afterbegin', fruit.svg);

    els.modalNewStamp.classList.toggle('is-hidden', !opts.isNew);
    els.modalFruitName.textContent = fruit.name;

    els.modalBadges.innerHTML = `
      <span class="modal-pill ${rarityInfo.className}">${rarityInfo.stars} ${rarityInfo.name}</span>
      <span class="modal-pill">${catLabel}</span>
    `;

    els.modalSugar.textContent = fruit.sugar;
    els.modalSilliness.textContent = fruit.silliness;

    if (opts.mode === 'harvest') {
      els.modalNoteLabel.textContent = `💬 収穫時のひとこと：${fruit.reaction}`;
    } else {
      els.modalNoteLabel.textContent = `📝 観察メモ（ひとこと：${fruit.reaction}）`;
    }
    els.modalNoteText.textContent = fruit.note;

    if (opts.mode === 'harvest') {
      els.modalSecondaryBtn.textContent = '📖 図鑑を見る';
      els.modalSecondaryBtn.style.display = '';
      els.modalPrimaryBtn.textContent = 'はたけに戻る';
    } else {
      els.modalSecondaryBtn.style.display = 'none';
      els.modalPrimaryBtn.textContent = '閉じる';
    }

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
    if (tabName === 'diary') renderDiary();
  }

  // ---------------------------------------------------
  // イベントリスナー登録
  // ---------------------------------------------------
  function bindEvents() {
    // 今日の日付（ノート風）
    const today = new Date();
    els.todayTag.textContent = `📅 ${today.getFullYear()}.${today.getMonth() + 1}.${today.getDate()} かんさつ記録`;

    // 音トグル
    els.soundToggle.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      saveState();
      renderHeader();
      if (state.soundEnabled) playSound('cheer');
    });

    // タブ切替
    els.navTabs.forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // おせわアイテム選択
    els.careBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.care;
        if (id === 'rainbow' && state.rainbowCharges <= 0) {
          showToast('🌈 5回収穫すると虹じょうろがたまるよ！');
          return;
        }
        state.selectedCare = id;
        saveState();
        renderCareTray();
        renderQuickButtons();
        renderFarm();
      });
    });

    // まとめボタン
    els.plantAllBtn.addEventListener('click', plantAllEmpty);
    els.careAllBtn.addEventListener('click', careAllPlanted);

    // 図鑑フィルタ
    els.filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeFilter = chip.dataset.filter;
        els.filterChips.forEach((c) => {
          c.classList.toggle('is-active', c.dataset.filter === activeFilter);
        });
        renderZukan();
      });
    });

    // モーダル閉じる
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

    // データリセット（2段階タップで誤操作防止）
    els.resetDataBtn.addEventListener('click', () => {
      if (!resetConfirmArmed) {
        resetConfirmArmed = true;
        els.resetDataBtn.textContent = '本当にけす？（もう1回タップ）';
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
        showToast('ノートをまっさらに戻したよ！');
      }
    });
  }

  // ---------------------------------------------------
  // 初期化
  // ---------------------------------------------------
  bindEvents();
  checkGrowthTransitions();
  renderAll();

  // 成長アニメーション＆タイマー更新ループ
  setInterval(() => {
    checkGrowthTransitions();
    updatePlotProgressOnly();
  }, 180);
})();
