/*!
 * Chroma Fill / 溢彩画 — interface and game loop.
 */
(function () {
    'use strict';

    const Solver = window.ChromaSolver;
    const PALETTE = window.CHROMA_PALETTE || [];
    const CURATED = window.CHROMA_LEVELS || [];
    const STORAGE_KEY = 'chromaFill.v1';
    const CUSTOM_KEY = 'chromaFill.custom.v1';
    const MAX_RANDOM_ATTEMPTS = 18;
    const EDITOR_SIZES = Array.from({ length: 16 }, function (_, index) { return index + 5; });

    if (!Solver || !PALETTE.length || !CURATED.length) {
        console.error('Chroma Fill: missing solver or level data.');
        return;
    }

    const dom = {
        board: document.getElementById('board'),
        boardShell: document.getElementById('board-shell'),
        overlay: document.getElementById('overlay'),
        overKicker: document.getElementById('over-kicker'),
        overTitle: document.getElementById('over-title'),
        overCopy: document.getElementById('over-copy'),
        overActions: document.getElementById('over-actions'),
        sparks: document.getElementById('sparks'),

        levelIndex: document.getElementById('level-index'),
        levelName: document.getElementById('level-name'),
        levelTier: document.getElementById('level-tier'),
        levelSize: document.getElementById('level-size'),
        stageMoves: document.getElementById('stage-moves'),
        levelNote: document.getElementById('level-note'),
        prev: document.getElementById('prev'),
        next: document.getElementById('next'),

        targetOrb: document.getElementById('target-orb'),
        targetName: document.getElementById('target-name'),
        legendTarget: document.getElementById('legend-target'),
        movesUsed: document.getElementById('moves-used'),
        movesLimit: document.getElementById('moves-limit'),
        movesBar: document.getElementById('moves-bar'),
        movesLeft: document.getElementById('moves-left'),
        bestChip: document.getElementById('best-chip'),

        palette: document.getElementById('palette'),
        selectedName: document.getElementById('selected-name'),
        selectedStatus: document.getElementById('selected-status'),

        undo: document.getElementById('undo'),
        reset: document.getElementById('reset'),
        hint: document.getElementById('hint'),

        solverState: document.getElementById('solver-state'),
        solverNote: document.getElementById('solver-note'),
        solution: document.getElementById('solution'),
        solve: document.getElementById('solve'),
        demo: document.getElementById('demo'),

        levels: document.getElementById('levels'),
        custom: document.getElementById('custom'),
        random: document.getElementById('random'),

        editor: document.getElementById('editor'),
        editorBoard: document.getElementById('editor-board'),
        editorClose: document.getElementById('editor-close'),
        editorSizeSelect: document.getElementById('editor-size-select'),
        editorSizePresets: document.getElementById('editor-size-presets'),
        editorTools: document.getElementById('editor-tools'),
        editorTargets: document.getElementById('editor-targets'),
        editorStats: document.getElementById('editor-stats'),
        editorStatus: document.getElementById('editor-status'),
        editorClear: document.getElementById('editor-clear'),
        editorRandom: document.getElementById('editor-random'),
        editorCancel: document.getElementById('editor-cancel'),
        editorStart: document.getElementById('editor-start'),

        sound: document.getElementById('sound'),
        toast: document.getElementById('toast')
    };

    const state = {
        levels: CURATED.map(function (level) { return Object.assign({}, level); }),
        index: 0,
        level: null,
        initial: null,
        cells: null,
        maxMoves: 8,
        target: 0,
        par: null,
        optimal: true,
        selected: 0,
        moves: 0,
        history: [],
        status: 'playing',
        busy: false,
        solving: false,
        solutionRes: null,
        preview: [],
        hint: [],
        demo: false,
        demoRun: 0,
        cellEls: [],
        progress: { best: {}, muted: false },
        generating: false,
        toastTimer: 0,
        editor: {
            open: false,
            w: 7,
            h: 7,
            cells: null,
            target: 0,
            tool: { kind: 'color', color: 1 },
            painting: false,
            lastIndex: -1,
            busy: false,
            run: 0,
            cellEls: []
        }
    };

    const audio = {
        ctx: null,
        muted: false
    };

    /* ---------------------------------------------------------------------
     * Small helpers
     * ------------------------------------------------------------------- */

    function pad(n) {
        return String(n).padStart(2, '0');
    }

    function sleep(ms) {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    function waitFrame() {
        return new Promise(function (resolve) {
            requestAnimationFrame(function () { requestAnimationFrame(resolve); });
        });
    }

    function colorInfo(index) {
        return PALETTE[index] || { name: '未知', short: '?', hex: '#888888', pattern: 'none' };
    }

    function colorName(index) {
        return colorInfo(index).name;
    }

    function rowCol(index) {
        const w = state.level ? state.level.w : 1;
        return {
            row: Math.floor(index / w) + 1,
            col: (index % w) + 1
        };
    }

    function availableColors() {
        const set = new Set();
        for (let i = 0; i < state.initial.length; i++) {
            if (state.initial[i] >= 0) set.add(state.initial[i]);
        }
        set.add(state.target);
        return set;
    }

    function toast(message) {
        if (!dom.toast) return;
        dom.toast.textContent = message;
        dom.toast.classList.add('is-show');
        clearTimeout(state.toastTimer);
        state.toastTimer = setTimeout(function () {
            dom.toast.classList.remove('is-show');
        }, 2600);
    }

    function scrollToGame() {
        const game = document.querySelector('.game');
        if (!game) return;
        const top = game.getBoundingClientRect().top + window.scrollY - 18;
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    }

    function focusStageTitle() {
        dom.levelName.setAttribute('tabindex', '-1');
        dom.levelName.focus({ preventScroll: true });
    }

    /* ---------------------------------------------------------------------
     * Persistence
     * ------------------------------------------------------------------- */

    function loadProgress() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return { best: {}, muted: false };
            const parsed = JSON.parse(raw);
            return {
                best: parsed && typeof parsed.best === 'object' ? parsed.best : {},
                muted: !!(parsed && parsed.muted)
            };
        } catch (error) {
            return { best: {}, muted: false };
        }
    }

    function saveProgress() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                best: state.progress.best,
                muted: state.progress.muted
            }));
        } catch (error) {
            /* Local storage can be unavailable on file:// in some browsers. */
        }
    }

    /* ---------------------------------------------------------------------
     * Sound
     * ------------------------------------------------------------------- */

    function ensureAudio() {
        if (audio.muted) return null;
        try {
            if (!audio.ctx) {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (!Ctx) return null;
                audio.ctx = new Ctx();
            }
            if (audio.ctx.state === 'suspended') audio.ctx.resume();
            return audio.ctx;
        } catch (error) {
            return null;
        }
    }

    function tone(frequency, duration, delay, type, volume) {
        const ctx = ensureAudio();
        if (!ctx) return;
        const t = ctx.currentTime + (delay || 0);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(frequency, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(volume || 0.035, t + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + duration + 0.02);
    }

    function playPaint(color, size) {
        if (audio.muted) return;
        const base = 255 + color * 42 + Math.min(size || 0, 16) * 2;
        tone(base, 0.12, 0, 'triangle', 0.024);
        tone(base * 1.5, 0.08, 0.018, 'sine', 0.012);
    }

    function playWin() {
        if (audio.muted) return;
        [523.25, 659.25, 783.99, 1046.5].forEach(function (note, i) {
            tone(note, 0.22, i * 0.09, 'sine', 0.04);
        });
    }

    function playFail() {
        if (audio.muted) return;
        tone(196, 0.2, 0, 'triangle', 0.03);
        tone(155.56, 0.3, 0.12, 'sine', 0.025);
    }

    function updateSoundButton() {
        dom.sound.textContent = audio.muted ? '音效 关' : '音效 开';
        dom.sound.setAttribute('aria-pressed', audio.muted ? 'false' : 'true');
        dom.sound.title = audio.muted ? '开启音效' : '关闭音效';
    }

    /* ---------------------------------------------------------------------
     * Level lifecycle
     * ------------------------------------------------------------------- */

    function loadLevel(index) {
        if (index < 0 || index >= state.levels.length) return;
        applyLevel(state.levels[index], index);
    }

    function loadCustomLevel(def) {
        applyLevel(def, -1);
    }

    function applyLevel(def, index) {
        state.demoRun++;
        state.demo = false;
        state.busy = false;
        state.solving = false;

        let parsed;
        try {
            parsed = Solver.parseLevel({
                rows: def.rows,
                target: def.target,
                maxMoves: def.limit
            });
        } catch (error) {
            console.error(error);
            toast('这一关的数据读不出来。');
            return;
        }
        if (parsed.colorCount > PALETTE.length) {
            console.error('Level uses colour #' + (parsed.colorCount - 1) + ', but the palette only has ' + PALETTE.length + ' colours.');
            toast('这一关使用了调色盘里没有的颜色。');
            return;
        }

        state.index = index;
        state.level = Object.assign({}, parsed, { def: def });
        state.initial = parsed.cells.slice();
        state.cells = parsed.cells.slice();
        state.maxMoves = Number.isInteger(def.limit) ? def.limit : parsed.maxMoves;
        state.target = def.target;
        state.par = Number.isInteger(def.par) ? def.par : null;
        state.optimal = def.optimal !== false;
        state.selected = state.target;
        state.moves = 0;
        state.history = [];
        state.status = 'playing';
        state.solutionRes = null;
        state.preview = [];
        state.hint = [];

        clearPreview(true);
        hideOverlay();
        buildBoard();
        buildPalette();
        renderLevelMeta();
        updateStats();
        updatePaletteUI();
        resetSolverPanel();
        renderLevelChips();
        updateControls();
        document.title = def.name + ' · 溢彩画 Chroma Fill';
    }

    function restartLevel(showToast) {
        if (state.solving) return;
        state.demoRun++;
        state.demo = false;
        if (state.level && state.level.def.custom) {
            applyLevel(state.level.def, -1);
        } else {
            loadLevel(state.index);
        }
        if (showToast) toast('画布已重置。');
    }

    function nextLevel() {
        if (!state.levels.length) return;
        const next = state.index < 0 ? 0 : (state.index + 1) % state.levels.length;
        loadLevel(next);
    }

    function prevLevel() {
        if (!state.levels.length || state.index <= 0) return;
        const prev = (state.index - 1) % state.levels.length;
        loadLevel(prev);
    }

    /* ---------------------------------------------------------------------
     * Board
     * ------------------------------------------------------------------- */

    function buildBoard() {
        const level = state.level;
        dom.board.innerHTML = '';
        dom.board.classList.remove('is-won', 'is-locked');
        dom.board.classList.toggle('is-dense', level.w >= 10);
        dom.board.style.setProperty('--w', level.w);
        dom.board.setAttribute('aria-label', level.def.name + ' 棋盘，' + level.w + ' 乘 ' + level.h);
        state.cellEls = new Array(level.w * level.h);

        for (let i = 0; i < state.cells.length; i++) {
            const color = state.cells[i];
            if (color === Solver.OBSTACLE) {
                const wall = document.createElement('div');
                wall.className = 'cell cell--wall';
                wall.setAttribute('role', 'presentation');
                wall.title = '障碍块：无法染色，也会阻断连通';
                dom.board.appendChild(wall);
                continue;
            }

            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'cell';
            button.dataset.i = String(i);
            button.dataset.c = String(color);
            button.style.setProperty('--i', String(i));
            styleCell(button, color, i);
            dom.board.appendChild(button);
            state.cellEls[i] = button;
        }
    }

    function styleCell(element, color, index) {
        const info = colorInfo(color);
        element.style.setProperty('--c', info.hex);
        element.style.setProperty('--pat', info.pattern);
        element.dataset.c = String(color);
        const pos = rowCol(index);
        element.setAttribute(
            'aria-label',
            '第 ' + pos.row + ' 行第 ' + pos.col + ' 列，' + info.name + (color === state.target ? '，目标色' : '')
        );
        element.title = info.name + ' · (' + pos.row + ', ' + pos.col + ')';
    }

    function repaintBoard() {
        for (let i = 0; i < state.cells.length; i++) {
            const el = state.cellEls[i];
            if (!el) continue;
            styleCell(el, state.cells[i], i);
            el.classList.remove('is-painted', 'is-preview', 'is-preview-no', 'is-hint');
            el.style.removeProperty('--paint-delay');
        }
    }

    function animateRegion(region, color, clickedIndex) {
        const w = state.level.w;
        const cx = clickedIndex % w;
        const cy = Math.floor(clickedIndex / w);
        const delayScale = region.cells.length > 40 ? 8 : 14;

        region.cells.forEach(function (index) {
            const el = state.cellEls[index];
            if (!el) return;
            const x = index % w;
            const y = Math.floor(index / w);
            const delay = Math.min(240, (Math.abs(x - cx) + Math.abs(y - cy)) * delayScale);
            el.style.setProperty('--paint-delay', delay + 'ms');
            styleCell(el, color, index);
            el.classList.remove('is-painted');
            void el.offsetWidth;
            el.classList.add('is-painted');
            setTimeout(function () {
                if (el.isConnected) el.classList.remove('is-painted');
            }, 700 + delay);
        });
    }

    function clearPreview(force) {
        if (!state.cellEls.length) return;
        if (!force && !state.preview.length) return;
        state.preview.forEach(function (index) {
            const el = state.cellEls[index];
            if (!el) return;
            el.classList.remove('is-preview', 'is-preview-no');
            el.style.removeProperty('--pc');
        });
        state.preview = [];
    }

    function showPreview(index) {
        if (state.busy || state.status !== 'playing') return;
        const region = Solver.getRegion(state.cells, state.level.w, state.level.h, index);
        if (!region) return;
        clearPreview();
        const same = region.color === state.selected;
        const info = colorInfo(state.selected);
        state.preview = region.cells.slice();
        region.cells.forEach(function (p) {
            const el = state.cellEls[p];
            if (!el) return;
            el.classList.add(same ? 'is-preview-no' : 'is-preview');
            if (!same) el.style.setProperty('--pc', info.hex);
        });
    }

    function handleBoardClick(event) {
        const cell = event.target.closest('.cell[data-i]');
        if (!cell) return;
        const index = Number(cell.dataset.i);
        if (!Number.isInteger(index)) return;
        applyMove(index, state.selected, {}).catch(function (error) {
            console.error(error);
        });
    }

    function handleBoardOver(event) {
        const cell = event.target.closest('.cell[data-i]');
        if (!cell) return;
        const index = Number(cell.dataset.i);
        if (!Number.isInteger(index)) return;
        showPreview(index);
    }

    function handleBoardOut(event) {
        const cell = event.target.closest('.cell[data-i]');
        const related = event.relatedTarget;
        if (cell && related && cell.contains(related)) return;
        clearPreview();
    }

    /* ---------------------------------------------------------------------
     * Moves
     * ------------------------------------------------------------------- */

    function defaultSolverNote() {
        return state.level && state.level.w >= 10
            ? 'A* 先尝试最短解；大棋盘超出预算时，会自动退回可行解搜索。'
            : 'A* 会从当前局面搜索一条最短染色序列。';
    }

    function invalidateSolution() {
        state.solutionRes = null;
        dom.solution.hidden = true;
        dom.solution.innerHTML = '';
        dom.demo.disabled = true;
        setSolverStatus('就绪', '');
        dom.solverNote.textContent = defaultSolverNote();
    }

    function applyMove(index, color, options) {
        options = options || {};
        const isDemo = !!options.demo;

        if (!isDemo && (state.busy || state.status !== 'playing')) return Promise.resolve(false);
        if (state.status !== 'playing' && !isDemo) return Promise.resolve(false);
        if (state.moves >= state.maxMoves && state.status === 'playing') {
            finishFail();
            return Promise.resolve(false);
        }
        if (!Number.isInteger(index) || index < 0 || index >= state.cells.length) return Promise.resolve(false);
        if (!PALETTE[color]) return Promise.resolve(false);

        const region = Solver.getRegion(state.cells, state.level.w, state.level.h, index);
        if (!region) return Promise.resolve(false);
        if (region.color === color) {
            if (!isDemo && !options.silent) {
                toast('这块区域已经是' + colorName(color) + '色了，换一种颜色试试。');
            }
            return Promise.resolve(false);
        }

        state.history.push({
            cells: state.cells.slice(),
            moves: state.moves,
            selected: state.selected
        });

        clearHint();
        clearPreview(true);
        if (!options.keepSolution) invalidateSolution();

        for (let i = 0; i < region.cells.length; i++) {
            state.cells[region.cells[i]] = color;
        }
        state.moves++;
        animateRegion(region, color, index);
        updateStats();
        updatePaletteUI();
        updateControls();
        playPaint(color, region.cells.length);

        if (Solver.isSolved(state.cells, state.target)) {
            finishWin(!!options.demo);
            return Promise.resolve(true).then(function () {
                return isDemo ? sleep(540) : null;
            });
        }

        if (state.moves >= state.maxMoves) {
            finishFail();
            return Promise.resolve(true).then(function () {
                return isDemo ? sleep(540) : null;
            });
        }

        if (isDemo) {
            return sleep(380).then(function () { return true; });
        }
        return Promise.resolve(true);
    }

    function undoMove(force) {
        if (state.solving) return;
        if (state.demo) stopDemo();
        if (!state.history.length) {
            if (force) toast('没有可撤销的步骤。');
            return;
        }
        if (!force && (state.busy || state.status !== 'playing')) return;

        const previous = state.history.pop();
        state.cells = previous.cells;
        state.moves = previous.moves;
        state.selected = previous.selected;
        state.status = 'playing';
        state.busy = false;
        state.demo = false;
        state.demoRun++;
        hideOverlay();
        clearHint();
        clearPreview(true);
        repaintBoard();
        updateStats();
        updatePaletteUI();
        invalidateSolution();
        updateControls();
        toast('已经退回上一步。');
    }

    /* ---------------------------------------------------------------------
     * Stats / palette / meta
     * ------------------------------------------------------------------- */

    function renderLevelMeta() {
        const def = state.level.def;
        dom.levelIndex.textContent = def.custom ? 'C' : (def.random ? 'R' : pad(state.index + 1));
        dom.levelName.textContent = def.name;
        dom.levelTier.textContent = def.tier || '练习';
        dom.levelSize.textContent = state.level.w + ' × ' + state.level.h + ' · 目标 ' + colorName(state.target);
        dom.levelNote.textContent = def.note || '';
        dom.movesLimit.textContent = String(state.maxMoves);
        dom.custom.classList.toggle('is-active', !!def.custom);

        const target = colorInfo(state.target);
        dom.targetOrb.style.setProperty('--c', target.hex);
        dom.targetOrb.style.setProperty('--pat', target.pattern);
        dom.targetName.textContent = target.name;
        dom.legendTarget.style.background = target.hex;
        dom.levels.setAttribute('aria-label', '选择关卡，共 ' + state.levels.length + ' 幅画布');

        dom.prev.disabled = state.index <= 0;
        dom.next.disabled = state.index >= state.levels.length - 1;
        dom.next.title = def.custom ? '回到第一关' : '下一关';
        dom.next.setAttribute('aria-label', dom.next.title);
    }

    function updateStats() {
        const remaining = Math.max(0, state.maxMoves - state.moves);
        dom.movesUsed.textContent = String(state.moves);
        dom.movesLimit.textContent = String(state.maxMoves);
        dom.stageMoves.textContent = state.moves + ' / ' + state.maxMoves + ' 步';
        dom.movesLeft.textContent = remaining > 0 ? '还剩 ' + remaining + ' 步' : '步数已用尽';
        dom.movesBar.style.width = Math.min(100, (state.moves / state.maxMoves) * 100) + '%';

        const def = state.level ? state.level.def : null;
        const best = def && !def.random ? state.progress.best[def.id] : null;
        if (def && def.random) {
            dom.bestChip.textContent = '即时生成';
        } else if (def && def.custom) {
            dom.bestChip.textContent = best ? '最佳 ' + best + ' 步' : '自定义残局';
        } else {
            dom.bestChip.textContent = best ? '最佳 ' + best + ' 步' : '最佳 --';
        }
    }

    function buildPalette() {
        const available = availableColors();
        dom.palette.innerHTML = '';

        PALETTE.forEach(function (info, index) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'swatch';
            button.dataset.color = String(index);
            button.dataset.available = available.has(index) ? '1' : '0';
            button.setAttribute('aria-pressed', index === state.selected ? 'true' : 'false');
            button.setAttribute('aria-label', available.has(index) ? '选择' + info.name + '色' : info.name + '色，本关未使用');
            button.title = available.has(index)
                ? info.name + '（数字键 ' + (index + 1) + '）'
                : info.name + ' · 本关未使用';

            const chip = document.createElement('span');
            chip.className = 'swatch-color';
            chip.style.setProperty('--c', info.hex);
            chip.style.setProperty('--pat', info.pattern);
            const key = document.createElement('span');
            key.className = 'swatch-key';
            key.textContent = String(index + 1);
            chip.appendChild(key);
            if (index === state.target) {
                const star = document.createElement('span');
                star.className = 'swatch-star';
                star.textContent = '✦';
                star.title = '目标色';
                chip.appendChild(star);
            }

            const name = document.createElement('span');
            name.className = 'swatch-name';
            name.textContent = info.short;

            button.appendChild(chip);
            button.appendChild(name);
            dom.palette.appendChild(button);
        });
    }

    function updatePaletteUI() {
        const playable = state.status === 'playing' && !state.busy;
        const available = availableColors();
        const selected = colorInfo(state.selected);

        Array.prototype.forEach.call(dom.palette.children, function (button) {
            const index = Number(button.dataset.color);
            const isAvailable = available.has(index);
            button.classList.toggle('is-selected', index === state.selected);
            button.setAttribute('aria-pressed', index === state.selected ? 'true' : 'false');
            button.disabled = !isAvailable || !playable;
        });

        dom.selectedName.textContent = selected.name;
        dom.selectedStatus.textContent = state.selected === state.target ? ' · 目标色' : '';
    }

    function selectColor(index, options) {
        options = options || {};
        if (!Number.isInteger(index) || !PALETTE[index]) return false;
        if (!options.force && (state.busy || state.status !== 'playing')) return false;
        if (!availableColors().has(index)) {
            if (!options.silent) toast('这一关没有用到' + colorName(index) + '色。');
            return false;
        }
        if (!options.keepHint) clearHint();
        state.selected = index;
        updatePaletteUI();
        if (!options.silent) {
            tone(420 + index * 55, 0.06, 0, 'sine', 0.018);
        }
        return true;
    }

    function renderLevelChips() {
        dom.levels.innerHTML = '';
        state.levels.forEach(function (def, index) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'level-chip' + (index === state.index ? ' is-active' : '');
            button.dataset.index = String(index);
            button.setAttribute('aria-pressed', index === state.index ? 'true' : 'false');

            const best = def.random ? null : state.progress.best[def.id];
            if (best) button.classList.add('is-done');

            const num = document.createElement('b');
            num.textContent = def.random ? 'RANDOM' : pad(index + 1);

            const name = document.createElement('span');
            name.textContent = def.name;

            const small = document.createElement('small');
            small.textContent = def.random ? '即时生成' : (best ? '最佳 ' + best + ' 步' : def.tier);

            button.appendChild(num);
            button.appendChild(name);
            button.appendChild(small);
            dom.levels.appendChild(button);
        });
    }

    /* ---------------------------------------------------------------------
     * Solver panel
     * ------------------------------------------------------------------- */

    function setSolverStatus(text, kind) {
        dom.solverState.textContent = text;
        dom.solverState.className = 'status-pill' + (kind ? ' is-' + kind : '');
    }

    function resetSolverPanel() {
        setSolverStatus('就绪', '');
        dom.solverNote.textContent = defaultSolverNote();
        dom.solution.hidden = true;
        dom.solution.innerHTML = '';
        dom.demo.textContent = '演示';
    }

    function renderSolution(result) {
        state.solutionRes = result;
        dom.solution.innerHTML = '';

        result.moves.forEach(function (move, index) {
            const pos = rowCol(move.cell);
            const info = colorInfo(move.color);
            const step = document.createElement('span');
            step.className = 'sol-step' + (index === 0 ? ' is-first' : '');
            step.title = '第 ' + (index + 1) + ' 步：点击 (' + pos.row + ', ' + pos.col + ') 所在区域，染成' + info.name;

            const num = document.createElement('b');
            num.textContent = pad(index + 1);
            const dot = document.createElement('i');
            dot.style.setProperty('--c', info.hex);
            const coord = document.createElement('span');
            coord.textContent = pos.row + ',' + pos.col;

            step.appendChild(num);
            step.appendChild(dot);
            step.appendChild(coord);
            dom.solution.appendChild(step);
        });

        dom.solution.hidden = false;
        const isOptimal = result.optimal !== false;
        setSolverStatus(isOptimal ? result.moves.length + ' 步' : '可行 ' + result.moves.length + ' 步', 'ok');
        dom.solverNote.textContent = (isOptimal
            ? '最短 ' + result.moves.length + ' 步'
            : '启发式可行解 ' + result.moves.length + ' 步 · 不保证最短')
            + ' · 搜索 ' + Number(result.explored).toLocaleString('zh-CN') + ' 个局面 · ' + result.ms + ' ms';
        dom.demo.disabled = false;
        dom.demo.textContent = '演示';
    }

    function markSolverUnavailable(result, remaining) {
        dom.solution.hidden = true;
        dom.solution.innerHTML = '';
        dom.demo.disabled = true;
        if (result.status === 'infeasible') {
            setSolverStatus('步数不足', 'warn');
            dom.solverNote.textContent = '剩余 ' + remaining + ' 步，但当前局面的下界至少是 '
                + result.lowerBound + ' 步。撤销几步，或者重来。';
        } else if (result.status === 'unsolvable') {
            setSolverStatus('无解', 'warn');
            dom.solverNote.textContent = '在剩余 ' + remaining + ' 步内已经无法完成。撤销一步，换条路走。';
        } else if (result.status === 'feasible-failed') {
            setSolverStatus('暂未找到解', 'warn');
            dom.solverNote.textContent = '启发式搜索也没能在预算内找到解。可以撤销几步，或把棋盘重置后再试。';
        } else {
            setSolverStatus('搜索超时', 'warn');
            dom.solverNote.textContent = '搜索超出了本次预算。可以重来，或先自己走一步再求解。';
        }
    }

    function computeSolution(options) {
        options = options || {};
        if (state.busy || state.status !== 'playing') return Promise.resolve(null);
        const remaining = state.maxMoves - state.moves;
        if (remaining <= 0) {
            setSolverStatus('步数用尽', 'warn');
            dom.solverNote.textContent = '已经没有可用步数了，撤销一步再试试。';
            return Promise.resolve(null);
        }

        state.busy = true;
        state.solving = true;
        clearPreview(true);
        updateControls();
        updatePaletteUI();
        setSolverStatus('计算中', 'busy');
        dom.solverNote.textContent = '正在展开连通块状态…';
        dom.solution.hidden = true;

        return waitFrame().then(function () {
            const board = {
                w: state.level.w,
                h: state.level.h,
                cells: state.cells,
                target: state.target
            };
            const isLarge = state.level.w * state.level.h >= 144;
            let result = Solver.solve(
                board,
                {
                    maxMoves: remaining,
                    maxNodes: 180000,
                    timeLimit: isLarge ? 800 : 1400
                }
            );

            if (result.status === 'limit') {
                const fallback = Solver.solveFeasible(board, {
                    maxMoves: remaining,
                    beamWidth: 36,
                    maxNodes: 120000,
                    timeLimit: 1100
                });
                if (fallback.status === 'solved' || fallback.status === 'feasible-failed' || fallback.status === 'limit') {
                    result = fallback;
                }
            }

            state.solving = false;
            state.busy = false;
            updateControls();
            updatePaletteUI();

            if (result.status === 'solved') {
                if (options.render === false) {
                    state.solutionRes = result;
                    setSolverStatus((result.optimal === false ? '参考 ' : '还需 ') + result.moves.length + ' 步', 'ok');
                    dom.solverNote.textContent = result.optimal === false
                        ? '大棋盘提示：这是一条启发式可行解，亮起的区域是下一步。'
                        : '提示已就绪：亮起的区域就是下一步要点的位置。';
                    dom.solution.hidden = true;
                    dom.demo.disabled = false;
                } else {
                    renderSolution(result);
                }
                return result;
            }

            markSolverUnavailable(result, remaining);
            return null;
        }).catch(function (error) {
            state.solving = false;
            state.busy = false;
            updateControls();
            updatePaletteUI();
            setSolverStatus('错误', 'warn');
            dom.solverNote.textContent = '求解器遇到了一点问题，请重试。';
            console.error(error);
            return null;
        });
    }

    function requestSolve() {
        if (state.busy || state.status !== 'playing') return;
        if (state.demo) return;
        computeSolution({ render: true }).catch(function (error) { console.error(error); });
    }

    function giveHint() {
        if (state.busy || state.status !== 'playing') return;
        if (state.moves >= state.maxMoves) {
            toast('步数已经用尽，先撤销一步吧。');
            return;
        }

        const finishHint = function (result) {
            if (!result || result.status !== 'solved' || !result.moves.length) return;
            const move = result.moves[0];
            const region = Solver.getRegion(state.cells, state.level.w, state.level.h, move.cell);
            if (!region) return;

            selectColor(move.color, { force: true, silent: true, keepHint: true });
            clearHint();
            region.cells.forEach(function (index) {
                const el = state.cellEls[index];
                if (el) el.classList.add('is-hint');
            });
            state.hint = region.cells.slice();

            const pos = rowCol(move.cell);
            const sourceName = colorName(region.color);
            const destName = colorName(move.color);
            toast('把第 ' + pos.row + ' 行第 ' + pos.col + ' 列的' + sourceName + '色块，整片染成' + destName + '色。');
            dom.solverNote.textContent = '提示：从当前局面至少还需 ' + result.moves.length + ' 步。';
        };

        if (state.solutionRes) {
            finishHint(state.solutionRes);
            return;
        }

        computeSolution({ render: false }).then(finishHint).catch(function (error) {
            console.error(error);
        });
    }

    function clearHint() {
        if (!state.hint.length) return;
        state.hint.forEach(function (index) {
            const el = state.cellEls[index];
            if (el) el.classList.remove('is-hint');
        });
        state.hint = [];
    }

    /* ---------------------------------------------------------------------
     * Demo
     * ------------------------------------------------------------------- */

    function stopDemo() {
        if (!state.demo) return;
        state.demoRun++;
        state.demo = false;
        state.busy = false;
        dom.demo.textContent = '演示';
        if (state.status === 'playing') invalidateSolution();
        updateControls();
        updatePaletteUI();
        toast('已停止演示。');
    }

    function startDemo() {
        if (state.demo) {
            stopDemo();
            return;
        }
        if (state.busy || state.status !== 'playing') return;
        if (state.moves >= state.maxMoves) {
            toast('步数已经用尽。');
            return;
        }

        const run = ++state.demoRun;

        const runWith = function (result) {
            if (!result || result.status !== 'solved' || !result.moves.length) return;
            if (run !== state.demoRun) return;

            const script = result.moves.slice();
            state.demo = true;
            state.busy = true;
            dom.demo.textContent = '停止演示';
            dom.demo.disabled = false;
            updateControls();
            updatePaletteUI();

            const step = function (i) {
                if (!state.demo || run !== state.demoRun || state.status !== 'playing') return Promise.resolve();
                if (i >= script.length) return Promise.resolve();

                const move = script[i];
                selectColor(move.color, { force: true, silent: true, keepHint: true });
                return sleep(150)
                    .then(function () {
                        if (!state.demo || run !== state.demoRun || state.status !== 'playing') return null;
                        return applyMove(move.cell, move.color, { demo: true, keepSolution: true, silent: true });
                    })
                    .then(function (applied) {
                        if (!applied) return null;
                        if (state.status !== 'playing') return null;
                        return sleep(90).then(function () { return step(i + 1); });
                    });
            };

            step(0).then(function () {
                if (run !== state.demoRun) return;
                state.demo = false;
                dom.demo.textContent = '演示';
                if (state.status === 'playing') {
                    state.busy = false;
                    setSolverStatus('演示结束', 'ok');
                    dom.solverNote.textContent = '演示结束，但画布还没有归一。可以重来或撤销。';
                }
                updateControls();
                updatePaletteUI();
            }).catch(function (error) {
                console.error(error);
                if (run === state.demoRun) {
                    state.demo = false;
                    state.busy = false;
                    dom.demo.textContent = '演示';
                    updateControls();
                    updatePaletteUI();
                }
            });
        };

        if (state.solutionRes) {
            runWith(state.solutionRes);
            return;
        }

        computeSolution({ render: true }).then(function (result) {
            runWith(result);
        });
    }

    /* ---------------------------------------------------------------------
     * Win / fail overlay
     * ------------------------------------------------------------------- */

    function hideOverlay() {
        dom.overlay.hidden = true;
        dom.sparks.innerHTML = '';
        dom.board.classList.remove('is-won');
        dom.board.inert = false;
    }

    function createSparks() {
        dom.sparks.innerHTML = '';
        const colors = ['#e7b45b', '#d96752', '#319d93', '#5a7fce', '#a279cf', '#f3efe4'];
        for (let i = 0; i < 30; i++) {
            const spark = document.createElement('i');
            spark.className = 'spark';
            spark.style.setProperty('--x', (8 + Math.random() * 84) + '%');
            spark.style.setProperty('--s', (3 + Math.random() * 5) + 'px');
            spark.style.setProperty('--c', colors[Math.floor(Math.random() * colors.length)]);
            spark.style.setProperty('--dx', ((Math.random() - 0.5) * 360).toFixed(1) + 'px');
            spark.style.setProperty('--dy', (-80 - Math.random() * 280).toFixed(1) + 'px');
            spark.style.setProperty('--r', (Math.random() * 360).toFixed(0) + 'deg');
            spark.style.setProperty('--d', (Math.random() * 150).toFixed(0) + 'ms');
            dom.sparks.appendChild(spark);
        }
    }

    function showOverlay(config) {
        dom.overKicker.textContent = config.kicker;
        dom.overTitle.textContent = config.title;
        dom.overCopy.innerHTML = config.copy;
        dom.overActions.innerHTML = '';
        dom.overlay.hidden = false;
        dom.overlay.setAttribute('aria-label', config.title);
        dom.board.inert = true;

        if (config.sparks) createSparks();
        else dom.sparks.innerHTML = '';

        config.actions.forEach(function (action) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = action.className || 'btn';
            button.textContent = action.label;
            button.addEventListener('click', function () {
                action.onClick();
            });
            dom.overActions.appendChild(button);
        });

        requestAnimationFrame(function () {
            const first = dom.overActions.querySelector('button');
            if (first) first.focus();
        });
    }

    function finishWin(bySolver) {
        if (state.status === 'won') return;
        state.status = 'won';
        state.busy = true;
        clearHint();
        clearPreview(true);
        dom.board.classList.add('is-won');
        dom.demo.disabled = true;
        dom.demo.textContent = '演示';
        updateControls();
        updateStats();
        playWin();

        const def = state.level.def;
        let isRecord = false;
        if (!def.random) {
            const previous = state.progress.best[def.id];
            if (!previous || state.moves < previous) {
                state.progress.best[def.id] = state.moves;
                isRecord = true;
                saveProgress();
            }
        }
        updateStats();
        renderLevelChips();

        const parText = state.par
            ? (state.optimal
                ? (state.moves === state.par ? '最优步数' : '参考最优 ' + state.par + ' 步')
                : '参考解 ' + state.par + ' 步')
            : '';
        const copyParts = [
            '用 <strong>' + state.moves + '</strong> 步完成',
            '上限 ' + state.maxMoves + ' 步'
        ];
        const tags = [];
        if (parText) tags.push(parText);
        if (isRecord) tags.push('新纪录');
        if (bySolver) tags.push('求解器代笔');
        const copy = copyParts.join(' · ')
            + (tags.length ? ' <span class="over-tags">' + tags.join(' · ') + '</span>' : '');

        const isCustom = !!def.custom;
        const isLast = !isCustom && state.index >= state.levels.length - 1;
        const actions = [
            {
                label: isCustom ? '回到第一关' : (isLast ? '回到起点' : '下一关'),
                className: 'btn btn--ink',
                onClick: function () {
                    hideOverlay();
                    loadLevel(isCustom || isLast ? 0 : state.index + 1);
                    focusStageTitle();
                }
            },
            {
                label: '再画一次',
                className: 'btn',
                onClick: function () {
                    hideOverlay();
                    restartLevel(false);
                    focusStageTitle();
                }
            }
        ];

        setTimeout(function () {
            if (state.status !== 'won') return;
            showOverlay({
                kicker: bySolver ? 'SOLVER CLEARED' : 'CLEARED',
                title: bySolver ? '求解器落笔' : '画布归一',
                copy: copy,
                actions: actions,
                sparks: true
            });
        }, 460);
    }

    function finishFail() {
        if (state.status !== 'playing') return;
        state.status = 'failed';
        state.busy = true;
        clearHint();
        clearPreview(true);
        updateControls();
        updateStats();
        playFail();

        setTimeout(function () {
            if (state.status !== 'failed') return;
            showOverlay({
                kicker: 'OUT OF MOVES',
                title: '步数用尽',
                copy: '画布还差一点。<br>退回一步重新落笔，或者从头再画。',
                actions: [
                    {
                        label: '撤销一步',
                        className: 'btn btn--ink',
                        onClick: function () {
                            hideOverlay();
                            undoMove(true);
                            focusStageTitle();
                        }
                    },
                    {
                        label: '重来',
                        className: 'btn',
                        onClick: function () {
                            hideOverlay();
                            restartLevel(false);
                            focusStageTitle();
                        }
                    }
                ],
                sparks: false
            });
        }, 420);
    }

    /* ---------------------------------------------------------------------
     * Controls state
     * ------------------------------------------------------------------- */

    function updateControls() {
        const playable = state.status === 'playing' && !state.busy;
        const canUndo = state.status !== 'won' && state.history.length > 0 && !state.solving;

        dom.undo.disabled = !canUndo;
        dom.reset.disabled = state.solving;
        dom.hint.disabled = !playable;
        dom.solve.disabled = !playable;
        dom.demo.disabled = !playable && !state.demo;
        dom.prev.disabled = state.index <= 0 || state.solving;
        dom.next.disabled = state.index >= state.levels.length - 1 || state.solving;
        dom.board.classList.toggle('is-locked', !playable);
        dom.random.disabled = state.solving;
        dom.custom.disabled = state.solving || state.status !== 'playing';

        if (state.demo) {
            dom.demo.disabled = false;
            dom.demo.textContent = '停止演示';
        } else if (!state.busy) {
            dom.demo.textContent = '演示';
        }
    }

    /* ---------------------------------------------------------------------
     * Random puzzle generator
     * ------------------------------------------------------------------- */

    function shuffled(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = array[i];
            array[i] = array[j];
            array[j] = tmp;
        }
        return array;
    }

    function makeOrganicRows(size, colorCount, regionCount, obstacleCount) {
        const total = size * size;
        const region = new Int16Array(total).fill(-1);
        const seeds = shuffled(Array.from({ length: total }, function (_, i) { return i; })).slice(0, regionCount);
        const frontier = [];
        seeds.forEach(function (p, i) {
            region[p] = i;
            frontier.push(p);
        });

        let cursor = 0;
        while (cursor < frontier.length) {
            const spread = Math.min(9, frontier.length - cursor);
            const pick = Math.min(frontier.length - 1, cursor + Math.floor(Math.random() * spread));
            const p = frontier[pick];
            frontier[pick] = frontier[cursor];
            frontier[cursor++] = p;

            const owner = region[p];
            const x = p % size;
            const y = Math.floor(p / size);
            const neighbors = [];
            if (x > 0) neighbors.push(p - 1);
            if (x + 1 < size) neighbors.push(p + 1);
            if (y > 0) neighbors.push(p - size);
            if (y + 1 < size) neighbors.push(p + size);
            shuffled(neighbors);
            neighbors.forEach(function (q) {
                if (region[q] < 0) {
                    region[q] = owner;
                    frontier.push(q);
                }
            });
        }

        const colorOf = [];
        for (let i = 0; i < colorCount; i++) colorOf.push(i);
        while (colorOf.length < regionCount) colorOf.push(Math.floor(Math.random() * colorCount));
        shuffled(colorOf);

        const rows = [];
        for (let y = 0; y < size; y++) {
            let line = '';
            for (let x = 0; x < size; x++) line += String(colorOf[region[y * size + x]]);
            rows.push(line);
        }

        for (let i = 0; i < obstacleCount; i++) {
            const y = 1 + Math.floor(Math.random() * (size - 2));
            const x = 1 + Math.floor(Math.random() * (size - 2));
            if (rows[y][x] === '0' || rows[y][x] === '.') continue;
            rows[y] = rows[y].slice(0, x) + '.' + rows[y].slice(x + 1);
        }

        return rows;
    }

    function allColorsPresent(rows, colorCount) {
        const seen = new Set();
        rows.join('').split('').forEach(function (ch) {
            if (ch !== '.') seen.add(Number(ch));
        });
        for (let i = 0; i < colorCount; i++) {
            if (!seen.has(i)) return false;
        }
        return true;
    }

    function countColor(rows, color) {
        return rows.join('').split('').filter(function (ch) { return ch === String(color); }).length;
    }

    function generateRandomLevel() {
        if (state.generating) return;
        state.generating = true;
        dom.random.disabled = true;

        try {
            for (let attempt = 0; attempt < MAX_RANDOM_ATTEMPTS; attempt++) {
                let rows = makeOrganicRows(
                    7,
                    PALETTE.length,
                    9 + Math.floor(Math.random() * 8),
                    Math.floor(Math.random() * 3)
                );

                // Make sure the target colour is actually on the canvas.
                if (!allColorsPresent(rows, PALETTE.length) || countColor(rows, 0) < 3) {
                    continue;
                }

                let parsed;
                try {
                    parsed = Solver.parseLevel({ rows: rows, target: 0, maxMoves: 8 });
                } catch (error) {
                    continue;
                }

                const result = Solver.solve(parsed, {
                    maxMoves: 7,
                    maxNodes: 60000,
                    timeLimit: 260
                });

                if (result.status !== 'solved' || result.moves.length < 4) continue;

                const def = {
                    id: 'random-' + Date.now().toString(36),
                    name: '随机残局',
                    tier: '练习',
                    note: '由实验室即时生成，求解器已验证可解。',
                    target: 0,
                    par: result.moves.length,
                    limit: Math.min(8, result.moves.length + 1),
                    rows: rows,
                    random: true
                };

                state.levels = state.levels.filter(function (level) { return !level.random; });
                state.levels.push(def);
                loadLevel(state.levels.length - 1);
                scrollToGame();
                focusStageTitle();
                toast('随机残局：最优 ' + result.moves.length + ' 步，已验证可解。');
                return;
            }

            toast('这次没找到合适的残局，再试一次吧。');
        } finally {
            state.generating = false;
            updateControls();
        }
    }

    function requestRandomLevel() {
        if (state.solving) return;
        if (state.demo) stopDemo();
        toast('正在寻找一幅可解的残局…');
        setTimeout(generateRandomLevel, 60);
    }

    /* ---------------------------------------------------------------------
     * Custom puzzle editor
     * ------------------------------------------------------------------- */

    function editorCounts() {
        const counts = new Array(PALETTE.length).fill(0);
        let walls = 0;
        let playable = 0;
        for (let i = 0; i < state.editor.cells.length; i++) {
            const value = state.editor.cells[i];
            if (value === Solver.OBSTACLE) walls++;
            else {
                playable++;
                if (counts[value] !== undefined) counts[value]++;
            }
        }
        const used = counts.reduce(function (total, count) {
            return total + (count > 0 ? 1 : 0);
        }, 0);
        return { counts: counts, walls: walls, playable: playable, used: used };
    }

    function setEditorStatus(message, kind) {
        dom.editorStatus.textContent = message;
        dom.editorStatus.className = 'editor-status' + (kind ? ' is-' + kind : '');
    }

    function updateEditorStats() {
        const stats = editorCounts();
        const targetCount = stats.counts[state.editor.target] || 0;
        dom.editorStats.textContent = state.editor.w + '×' + state.editor.h
            + ' · ' + stats.playable + ' 格可染 · ' + stats.used + ' 种颜色'
            + ' · ' + targetCount + ' 格目标 · ' + stats.walls + ' 障碍';
    }

    function styleEditorCell(element, index) {
        const value = state.editor.cells[index];
        const pos = {
            row: Math.floor(index / state.editor.w) + 1,
            col: (index % state.editor.w) + 1
        };

        if (value === Solver.OBSTACLE) {
            element.className = 'cell edit-cell cell--wall';
            element.removeAttribute('data-c');
            element.style.removeProperty('--c');
            element.style.removeProperty('--pat');
            element.setAttribute('aria-label', '第 ' + pos.row + ' 行第 ' + pos.col + ' 列，障碍块');
            element.title = '障碍块 · (' + pos.row + ', ' + pos.col + ')';
            return;
        }

        const info = colorInfo(value);
        element.className = 'cell edit-cell';
        element.dataset.c = String(value);
        element.style.setProperty('--c', info.hex);
        element.style.setProperty('--pat', info.pattern);
        element.setAttribute(
            'aria-label',
            '第 ' + pos.row + ' 行第 ' + pos.col + ' 列，' + info.name + (value === state.editor.target ? '，目标色' : '')
        );
        element.title = info.name + ' · (' + pos.row + ', ' + pos.col + ')';
    }

    function buildEditorBoard() {
        const ed = state.editor;
        dom.editorBoard.innerHTML = '';
        dom.editorBoard.classList.toggle('is-dense', ed.w >= 10);
        dom.editorBoard.style.setProperty('--w', ed.w);
        dom.editorBoard.setAttribute('aria-label', ed.w + ' 乘 ' + ed.h + ' 自定义棋盘绘制区');
        ed.cellEls = new Array(ed.w * ed.h);

        for (let i = 0; i < ed.cells.length; i++) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'cell edit-cell';
            button.dataset.ei = String(i);
            styleEditorCell(button, i);
            button.addEventListener('click', function (event) {
                if (event.detail === 0) {
                    ed.strokeDirty = false;
                    paintEditorCell(i);
                }
            });
            dom.editorBoard.appendChild(button);
            ed.cellEls[i] = button;
        }
    }

    function paintEditorCell(index) {
        const ed = state.editor;
        if (!ed.open || ed.busy) return;
        const value = ed.tool.kind === 'wall' ? Solver.OBSTACLE : ed.tool.color;
        if (ed.cells[index] === value) return;
        ed.cells[index] = value;
        styleEditorCell(ed.cellEls[index], index);
        if (!ed.strokeDirty) {
            ed.strokeDirty = true;
            setEditorStatus('改动已更新，开始前会重新验算。', '');
        }
        updateEditorStats();
    }

    function editorCellFromPoint(x, y) {
        const element = document.elementFromPoint(x, y);
        if (!element) return null;
        const cell = element.closest('.edit-cell');
        if (!cell || !dom.editorBoard.contains(cell)) return null;
        return cell;
    }

    function startEditorStroke(event) {
        if (state.editor.busy) return;
        if (event.button !== undefined && event.button !== 0) return;
        const cell = event.target.closest('.edit-cell');
        if (!cell) return;
        event.preventDefault();
        state.editor.painting = true;
        state.editor.lastIndex = -1;
        state.editor.strokeDirty = false;
        paintEditorCell(Number(cell.dataset.ei));
        try {
            dom.editorBoard.setPointerCapture(event.pointerId);
        } catch (error) {
            /* Pointer capture is not critical. */
        }
    }

    function moveEditorStroke(event) {
        const ed = state.editor;
        if (!ed.painting) return;
        if (event.buttons === 0) {
            ed.painting = false;
            return;
        }
        const cell = editorCellFromPoint(event.clientX, event.clientY);
        if (!cell) return;
        const index = Number(cell.dataset.ei);
        if (index === ed.lastIndex) return;
        ed.lastIndex = index;
        paintEditorCell(index);
    }

    function endEditorStroke() {
        state.editor.painting = false;
        state.editor.lastIndex = -1;
    }

    function buildEditorTools() {
        const ed = state.editor;
        dom.editorTools.innerHTML = '';

        PALETTE.forEach(function (info, index) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'editor-tool';
            button.dataset.kind = 'color';
            button.dataset.color = String(index);
            button.title = '绘制' + info.name;
            button.setAttribute('aria-pressed', ed.tool.kind === 'color' && ed.tool.color === index ? 'true' : 'false');

            const chip = document.createElement('span');
            chip.className = 'tool-chip';
            chip.style.setProperty('--c', info.hex);
            chip.style.setProperty('--pat', info.pattern);
            const name = document.createElement('span');
            name.className = 'tool-name';
            name.textContent = info.short;

            button.appendChild(chip);
            button.appendChild(name);
            dom.editorTools.appendChild(button);
        });

        const wall = document.createElement('button');
        wall.type = 'button';
        wall.className = 'editor-tool';
        wall.dataset.kind = 'wall';
        wall.title = '绘制障碍块';
        wall.setAttribute('aria-pressed', ed.tool.kind === 'wall' ? 'true' : 'false');
        const wallChip = document.createElement('span');
        wallChip.className = 'tool-chip tool-chip--wall';
        const wallName = document.createElement('span');
        wallName.className = 'tool-name';
        wallName.textContent = '障碍';
        wall.appendChild(wallChip);
        wall.appendChild(wallName);
        dom.editorTools.appendChild(wall);

        updateEditorToolUI();
    }

    function updateEditorToolUI() {
        const ed = state.editor;
        Array.prototype.forEach.call(dom.editorTools.children, function (button) {
            const selected = ed.tool.kind === 'wall'
                ? button.dataset.kind === 'wall'
                : button.dataset.kind === 'color' && Number(button.dataset.color) === ed.tool.color;
            button.classList.toggle('is-selected', selected);
            button.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
    }

    function selectEditorTool(kind, color) {
        const ed = state.editor;
        if (ed.busy) return;
        if (kind === 'wall') ed.tool = { kind: 'wall' };
        else if (PALETTE[color]) ed.tool = { kind: 'color', color: color };
        updateEditorToolUI();
    }

    function buildEditorTargets() {
        const ed = state.editor;
        dom.editorTargets.innerHTML = '';

        PALETTE.forEach(function (info, index) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'editor-target';
            button.dataset.target = String(index);
            button.title = '把' + info.name + '设为目标色';
            button.setAttribute('aria-pressed', ed.target === index ? 'true' : 'false');

            const chip = document.createElement('span');
            chip.className = 'target-chip';
            chip.style.setProperty('--c', info.hex);
            chip.style.setProperty('--pat', info.pattern);
            const name = document.createElement('span');
            name.className = 'target-name';
            name.textContent = info.short;

            button.appendChild(chip);
            button.appendChild(name);
            dom.editorTargets.appendChild(button);
        });
        updateEditorTargetUI();
    }

    function updateEditorTargetUI() {
        const ed = state.editor;
        Array.prototype.forEach.call(dom.editorTargets.children, function (button) {
            const selected = Number(button.dataset.target) === ed.target;
            button.classList.toggle('is-selected', selected);
            button.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
    }

    function populateEditorSizes() {
        dom.editorSizeSelect.innerHTML = '';
        EDITOR_SIZES.forEach(function (size) {
            const option = document.createElement('option');
            option.value = String(size);
            option.textContent = size + ' × ' + size;
            dom.editorSizeSelect.appendChild(option);
        });
    }

    function updateEditorSizeUI() {
        const size = String(state.editor.w);
        if (dom.editorSizeSelect.value !== size) dom.editorSizeSelect.value = size;
        Array.prototype.forEach.call(dom.editorSizePresets.children, function (button) {
            const selected = Number(button.dataset.size) === state.editor.w;
            button.classList.toggle('is-selected', selected);
            button.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
    }

    function editorRows() {
        const ed = state.editor;
        const rows = [];
        for (let y = 0; y < ed.h; y++) {
            let line = '';
            for (let x = 0; x < ed.w; x++) {
                const value = ed.cells[y * ed.w + x];
                line += value === Solver.OBSTACLE ? '.' : String(value);
            }
            rows.push(line);
        }
        return rows;
    }

    function readSavedCustom() {
        try {
            const raw = localStorage.getItem(CUSTOM_KEY);
            if (!raw) return null;
            const def = JSON.parse(raw);
            if (!def || !Array.isArray(def.rows) || !EDITOR_SIZES.includes(def.rows.length)) return null;
            if (!Number.isInteger(def.target) || !PALETTE[def.target]) return null;
            const width = def.rows[0].length;
            if (!EDITOR_SIZES.includes(width)) return null;
            for (const row of def.rows) {
                if (typeof row !== 'string' || row.length !== width) return null;
            }
            const parsed = Solver.parseLevel({ rows: def.rows, target: def.target, maxMoves: 12 });
            if (parsed.colorCount > PALETTE.length) return null;
            return def;
        } catch (error) {
            return null;
        }
    }

    function saveCustomDef(def) {
        try {
            localStorage.setItem(CUSTOM_KEY, JSON.stringify(def));
            return true;
        } catch (error) {
            return false;
        }
    }

    function resetEditorCanvas(size, target) {
        const ed = state.editor;
        ed.w = size;
        ed.h = size;
        ed.target = Number.isInteger(target) && PALETTE[target] ? target : 0;
        ed.cells = new Int8Array(size * size).fill(ed.target);
        ed.tool = { kind: 'color', color: ed.target === 0 ? 1 : 0 };
        ed.strokeDirty = false;
        ed.painting = false;
        ed.lastIndex = -1;
    }

    function loadEditorFromDef(def) {
        const ed = state.editor;
        const parsed = Solver.parseLevel({ rows: def.rows, target: def.target, maxMoves: 12 });
        ed.w = parsed.w;
        ed.h = parsed.h;
        ed.target = parsed.target;
        ed.cells = parsed.cells.slice();
        ed.tool = { kind: 'color', color: parsed.target === 0 ? 1 : 0 };
        ed.strokeDirty = false;
        ed.painting = false;
        ed.lastIndex = -1;
    }

    function refreshEditor() {
        updateEditorSizeUI();
        updateEditorToolUI();
        updateEditorTargetUI();
        updateEditorStats();
    }

    function openEditor() {
        if (state.editor.open || state.solving) return;
        if (state.status !== 'playing') return;
        if (state.demo) stopDemo();
        hideOverlay();
        clearHint();
        clearPreview(true);

        state.editor.open = true;
        state.editor.busy = false;
        state.editor.run++;
        state.editor.painting = false;
        dom.editorStart.disabled = false;
        dom.editorStart.textContent = '验证并开始';
        document.body.classList.add('editor-open');
        dom.editor.hidden = false;
        dom.editor.scrollTop = 0;
        const editorBody = dom.editor.querySelector('.editor-body');
        if (editorBody) editorBody.scrollTop = 0;

        const saved = readSavedCustom();
        let loadedSaved = false;
        if (saved) {
            try {
                loadEditorFromDef(saved);
                loadedSaved = true;
                dom.custom.classList.add('has-custom');
                dom.custom.title = '打开自定义残局编辑器（已保存一局）';
            } catch (error) {
                resetEditorCanvas(7, 0);
            }
        } else {
            resetEditorCanvas(7, 0);
        }

        buildEditorTools();
        buildEditorTargets();
        updateEditorSizeUI();
        buildEditorBoard();
        refreshEditor();
        setEditorStatus(
            loadedSaved
                ? '上次的自定义残局已载入。继续修改，或直接验证开始。'
                : '先从工具里选一种颜色，在金色画布上涂抹；也可以点“随机铺色”。',
            ''
        );

        requestAnimationFrame(function () {
            dom.editorClose.focus();
        });
    }

    function closeEditor() {
        if (!state.editor.open) return;
        state.editor.open = false;
        state.editor.run++;
        state.editor.busy = false;
        state.editor.painting = false;
        state.editor.lastIndex = -1;
        dom.editor.hidden = true;
        dom.editorStart.disabled = false;
        dom.editorStart.textContent = '验证并开始';
        document.body.classList.remove('editor-open');
        dom.custom.focus({ preventScroll: true });
    }

    function resizeEditor(size) {
        if (!EDITOR_SIZES.includes(size) || state.editor.busy) {
            updateEditorSizeUI();
            return;
        }
        const ed = state.editor;
        if (size === ed.w) return;
        const old = ed.cells;
        const oldW = ed.w;
        const oldH = ed.h;
        const next = new Int8Array(size * size).fill(ed.target);
        const copyW = Math.min(oldW, size);
        const copyH = Math.min(oldH, size);
        for (let y = 0; y < copyH; y++) {
            for (let x = 0; x < copyW; x++) next[y * size + x] = old[y * oldW + x];
        }
        ed.w = size;
        ed.h = size;
        ed.cells = next;
        ed.strokeDirty = false;
        buildEditorBoard();
        updateEditorSizeUI();
        updateEditorStats();
        setEditorStatus('画布已调整为 ' + size + '×' + size + '，原有内容已尽量保留。', '');
    }

    function clearEditorCanvas() {
        if (state.editor.busy) return;
        const ed = state.editor;
        ed.cells.fill(ed.target);
        ed.strokeDirty = false;
        buildEditorBoard();
        updateEditorStats();
        setEditorStatus('画布已铺满' + colorName(ed.target) + '，从调色盘选色开始绘制。', '');
    }

    function randomizeEditor() {
        if (state.editor.busy) return;
        const ed = state.editor;
        const rows = makeOrganicRows(
            ed.w,
            PALETTE.length,
            7 + Math.floor(Math.random() * 6),
            Math.floor(Math.random() * 3)
        );
        const parsed = Solver.parseLevel({ rows: rows, target: ed.target, maxMoves: 12 });
        ed.cells = parsed.cells.slice();

        let targetCount = 0;
        for (let i = 0; i < ed.cells.length; i++) if (ed.cells[i] === ed.target) targetCount++;
        let guard = 0;
        while (targetCount < 3 && guard < 50) {
            const index = Math.floor(Math.random() * ed.cells.length);
            if (ed.cells[index] !== Solver.OBSTACLE && ed.cells[index] !== ed.target) {
                ed.cells[index] = ed.target;
                targetCount++;
            }
            guard++;
        }

        ed.strokeDirty = false;
        buildEditorBoard();
        updateEditorStats();
        setEditorStatus('随机铺色完成。继续涂抹，或者直接交给求解器验算。', '');
    }

    function startCustomGame() {
        const ed = state.editor;
        if (!ed.open || ed.busy) return;

        const stats = editorCounts();
        const targetCount = stats.counts[ed.target] || 0;
        if (stats.playable < 4) {
            setEditorStatus('至少要留 4 个可染色格。', 'error');
            return;
        }
        if (stats.used < 2) {
            setEditorStatus('至少要有两种颜色，才需要染色。', 'error');
            return;
        }
        if (targetCount < 1) {
            setEditorStatus('至少留一格目标色，让整幅画有归处。', 'error');
            return;
        }

        const rows = editorRows();
        let level;
        try {
            level = Solver.parseLevel({ rows: rows, target: ed.target, maxMoves: 12 });
        } catch (error) {
            setEditorStatus('画布数据有误，请重新绘制。', 'error');
            return;
        }

        const token = ++ed.run;
        ed.busy = true;
        ed.painting = false;
        dom.editorStart.disabled = true;
        dom.editorStart.textContent = '验算中…';
        setEditorStatus('A* 正在验算这幅画的解……', 'busy');

        waitFrame().then(function () {
            let result;
            try {
                const isLarge = ed.w * ed.h >= 144;
                result = Solver.solve(level, {
                    maxMoves: 20,
                    maxNodes: 180000,
                    timeLimit: isLarge ? 800 : 1400
                });

                if (result.status === 'limit') {
                    const fallback = Solver.solveFeasible(level, {
                        maxMoves: 20,
                        beamWidth: 36,
                        maxNodes: 120000,
                        timeLimit: 1100
                    });
                    if (fallback.status === 'solved' || fallback.status === 'feasible-failed' || fallback.status === 'limit') {
                        result = fallback;
                    }
                }
            } catch (error) {
                console.error(error);
                if (token === ed.run && ed.open) {
                    ed.busy = false;
                    dom.editorStart.disabled = false;
                    dom.editorStart.textContent = '验证并开始';
                    setEditorStatus('求解器遇到了一点问题，请重试。', 'error');
                }
                return;
            }

            if (token !== ed.run || !ed.open) return;

            if (result.status !== 'solved') {
                ed.busy = false;
                dom.editorStart.disabled = false;
                dom.editorStart.textContent = '验证并开始';
                if (result.status === 'limit') {
                    setEditorStatus('局面有点复杂，没能在预算内验完。减少颜色或障碍再试试。', 'error');
                } else if (result.status === 'feasible-failed') {
                    setEditorStatus('启发式搜索也没能找到 20 步内的解。试着简化棋盘，或减少颜色。', 'error');
                } else if (result.status === 'infeasible') {
                    setEditorStatus('20 步内无法完成。减少颜色，或把更多格子交给目标色。', 'error');
                } else {
                    setEditorStatus('这局在 20 步内无解。调整一下配色，再验算一次。', 'error');
                }
                return;
            }

            const par = result.moves.length;
            if (par < 1) {
                ed.busy = false;
                dom.editorStart.disabled = false;
                dom.editorStart.textContent = '验证并开始';
                setEditorStatus('画布已经是目标色了，换点颜色再画。', 'error');
                return;
            }

            const previous = readSavedCustom();
            const sameBoard = !!(previous
                && previous.target === ed.target
                && previous.rows.length === rows.length
                && previous.rows.every(function (row, index) { return row === rows[index]; }));
            const def = {
                id: sameBoard && previous.id ? previous.id : 'custom-' + Date.now().toString(36),
                name: '自定义残局',
                tier: '自定义',
                note: ed.w + '×' + ed.h + ' 手绘残局 · '
                    + (result.optimal === false ? '启发式可行解' : '求解器验算')
                    + ' · ' + (result.optimal === false ? '参考 ' : '最优 ') + par + ' 步',
                target: ed.target,
                par: par,
                limit: Math.min(20, par + 1),
                optimal: result.optimal !== false,
                rows: rows,
                custom: true
            };
            const persisted = saveCustomDef(def);
            if (persisted) {
                dom.custom.classList.add('has-custom');
                dom.custom.title = '打开自定义残局编辑器（已保存一局）';
            }
            closeEditor();
            loadCustomLevel(def);
            scrollToGame();
            focusStageTitle();
            toast(persisted
                ? '自定义残局已保存：' + (result.optimal === false ? '参考 ' : '最优 ') + par + ' 步。'
                : '自定义残局已生成，但浏览器不允许本地保存。');
        }).catch(function (error) {
            console.error(error);
            if (token === ed.run && ed.open) {
                ed.busy = false;
                dom.editorStart.disabled = false;
                dom.editorStart.textContent = '验证并开始';
                setEditorStatus('验算失败，请再试一次。', 'error');
            }
        });
    }

    function requestCustomEditor() {
        if (state.solving || state.status !== 'playing') return;
        if (state.demo) stopDemo();
        openEditor();
    }

    /* ---------------------------------------------------------------------
     * Events
     * ------------------------------------------------------------------- */

    function bindEvents() {
        dom.board.addEventListener('click', handleBoardClick);
        dom.board.addEventListener('pointerover', handleBoardOver);
        dom.board.addEventListener('pointerout', handleBoardOut);
        dom.board.addEventListener('pointerleave', function () { clearPreview(); });
        dom.board.addEventListener('contextmenu', function (event) {
            if (event.target.closest('.cell')) event.preventDefault();
        });

        dom.palette.addEventListener('click', function (event) {
            const button = event.target.closest('.swatch');
            if (!button) return;
            selectColor(Number(button.dataset.color));
        });

        dom.levels.addEventListener('click', function (event) {
            const button = event.target.closest('.level-chip');
            if (!button) return;
            const index = Number(button.dataset.index);
            if (!Number.isInteger(index) || index === state.index) return;
            if (state.solving) return;
            if (state.demo) stopDemo();
            loadLevel(index);
            scrollToGame();
            focusStageTitle();
        });

        dom.undo.addEventListener('click', function () { undoMove(false); });
        dom.reset.addEventListener('click', function () { restartLevel(true); });
        dom.hint.addEventListener('click', giveHint);
        dom.solve.addEventListener('click', requestSolve);
        dom.demo.addEventListener('click', startDemo);
        dom.prev.addEventListener('click', prevLevel);
        dom.next.addEventListener('click', nextLevel);
        dom.custom.addEventListener('click', requestCustomEditor);
        dom.random.addEventListener('click', requestRandomLevel);

        dom.editor.addEventListener('click', function (event) {
            if (event.target === dom.editor) closeEditor();
        });
        dom.editorClose.addEventListener('click', closeEditor);
        dom.editorCancel.addEventListener('click', closeEditor);
        dom.editorClear.addEventListener('click', clearEditorCanvas);
        dom.editorRandom.addEventListener('click', randomizeEditor);
        dom.editorStart.addEventListener('click', startCustomGame);

        dom.editorSizeSelect.addEventListener('change', function () {
            resizeEditor(Number(dom.editorSizeSelect.value));
        });
        dom.editorSizePresets.addEventListener('click', function (event) {
            const button = event.target.closest('[data-size]');
            if (!button) return;
            resizeEditor(Number(button.dataset.size));
        });

        dom.editorTools.addEventListener('click', function (event) {
            const button = event.target.closest('.editor-tool');
            if (!button || state.editor.busy) return;
            selectEditorTool(button.dataset.kind, Number(button.dataset.color));
        });

        dom.editorTargets.addEventListener('click', function (event) {
            const button = event.target.closest('.editor-target');
            if (!button || state.editor.busy) return;
            const target = Number(button.dataset.target);
            if (!PALETTE[target] || target === state.editor.target) return;
            state.editor.target = target;
            state.editor.strokeDirty = false;
            updateEditorTargetUI();
            for (let i = 0; i < state.editor.cells.length; i++) styleEditorCell(state.editor.cellEls[i], i);
            updateEditorStats();
            setEditorStatus('目标色已改为' + colorName(target) + '，开始前会重新验算。', '');
        });

        dom.editorBoard.addEventListener('pointerdown', startEditorStroke);
        dom.editorBoard.addEventListener('pointermove', moveEditorStroke);
        dom.editorBoard.addEventListener('contextmenu', function (event) {
            if (event.target.closest('.edit-cell')) event.preventDefault();
        });
        window.addEventListener('pointerup', endEditorStroke);
        window.addEventListener('pointercancel', endEditorStroke);
        window.addEventListener('blur', endEditorStroke);

        dom.sound.addEventListener('click', function () {
            audio.muted = !audio.muted;
            state.progress.muted = audio.muted;
            updateSoundButton();
            saveProgress();
            if (!audio.muted) tone(520, 0.08, 0, 'sine', 0.025);
        });

        document.addEventListener('keydown', function (event) {
            if (event.metaKey || event.ctrlKey || event.altKey) return;
            const target = event.target;
            if (target && target.closest && target.closest('input, textarea, select')) return;

            if (state.editor.open) {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    closeEditor();
                }
                return;
            }

            const key = event.key.toLowerCase();
            if (/^[1-5]$/.test(key)) {
                event.preventDefault();
                selectColor(Number(key) - 1);
                return;
            }
            if (key === 'c') {
                if (!dom.custom.disabled) {
                    event.preventDefault();
                    requestCustomEditor();
                }
                return;
            }
            if (key === 'u') {
                if (!dom.undo.disabled) {
                    event.preventDefault();
                    undoMove(false);
                }
                return;
            }
            if (key === 'r') {
                if (!dom.reset.disabled) {
                    event.preventDefault();
                    restartLevel(true);
                }
                return;
            }
            if (key === 'h') {
                if (!dom.hint.disabled) {
                    event.preventDefault();
                    giveHint();
                }
                return;
            }
            if (key === 's') {
                if (!dom.solve.disabled) {
                    event.preventDefault();
                    requestSolve();
                }
                return;
            }
            if (key === 'escape') {
                if (state.demo) {
                    event.preventDefault();
                    stopDemo();
                }
            }
        });
    }

    /* ---------------------------------------------------------------------
     * Init
     * ------------------------------------------------------------------- */

    function init() {
        state.progress = loadProgress();
        audio.muted = state.progress.muted;
        updateSoundButton();
        populateEditorSizes();
        const hasCustom = !!readSavedCustom();
        dom.custom.classList.toggle('has-custom', hasCustom);
        dom.custom.title = hasCustom ? '打开自定义残局编辑器（已保存一局）' : '打开自定义残局编辑器';
        bindEvents();
        loadLevel(0);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
