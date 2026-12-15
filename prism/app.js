/*!
 * Prism — game controller, solver UI, sound, persistence and custom editor.
 */
(function () {
    'use strict';

    const E = window.PrismEngine;
    const R = window.PrismRender;
    const LEVELS = window.PRISM_LEVELS || [];

    const STORAGE_KEY = 'prism-progress-v1';
    const CUSTOM_KEY = 'prism-custom-v1';
    const PICK_TIP = '点击镜面或棱镜旋转';
    const SOLVER_IDLE_NOTE = 'BFS 会从当前朝向搜索一条最少旋转次数的解。';
    const MAX_EDITOR_STATES = 1000000;

    const STATUS_LABELS = {
        ok: '已点亮',
        partial: '未齐',
        wrong: '偏色',
        empty: '未亮'
    };

    const KIND_LIST = [
        { kind: 'erase', name: '清除' },
        { kind: 'wall', name: '遮光板' },
        { kind: 'mirror', name: '镜面' },
        { kind: 'prism', name: '棱镜' },
        { kind: 'filter', name: '滤光片' },
        { kind: 'source', name: '光源' },
        { kind: 'target', name: '目标' }
    ];

    const PROP_META = {
        erase: { title: '清除工具', hint: '点击或拖动擦除' },
        wall: { title: '遮光板', hint: '吸收所有光' },
        mirror: { title: '镜面', hint: '翻转 90° 改变方向' },
        prism: { title: '棱镜', hint: '分光 · 朝向可调' },
        filter: { title: '滤光片', hint: '只放行一种原色' },
        source: { title: '光源', hint: '颜色与射出方向' },
        target: { title: '目标灯', hint: '需要恰好收到这种颜色' }
    };

    /* ---------------------------------------------------------------------
     * State
     * ------------------------------------------------------------------- */

    const audio = { ctx: null, muted: false };

    const state = {
        levels: LEVELS,
        index: 0,
        def: null,
        puzzle: null,
        initial: [],
        orientation: [],
        sim: null,
        history: [],
        moves: 0,
        par: 0,
        solved: false,
        busy: false,
        demoActive: false,
        demoWin: false,
        demoRun: 0,
        winRun: 0,
        winTimer: null,
        solveToken: 0,
        hint: null,
        hover: null,
        cursor: { r: 0, c: 0 },
        cursorVisible: false,
        anims: new Map(),
        solution: null,
        mode: 'play',
        reducedMotion: false,
        progress: { best: {}, muted: false },
        customDef: null,
        editor: {
            open: false,
            w: 6,
            h: 6,
            items: [],
            kind: 'mirror',
            cfg: {
                mirror: { fixed: 0, o: 0 },
                prism: { fixed: 0, o: 0 },
                filter: { color: E.G },
                source: { color: E.WHITE, dir: E.E },
                target: { color: E.R | E.G }
            },
            hover: null,
            painting: null,
            puzzle: null,
            sim: null,
            error: null,
            verifyToken: 0
        }
    };

    const dom = {};

    function cacheDom() {
        const ids = [
            'sound', 'level-index', 'level-name', 'level-tier', 'level-size', 'stage-moves',
            'prev', 'next', 'board-shell', 'board', 'overlay', 'overlay-kicker', 'overlay-title',
            'overlay-copy', 'overlay-tags', 'overlay-actions', 'sparks', 'level-note', 'hover-tip',
            'objective-summary', 'objective-badge', 'target-list', 'moves-used', 'par-value',
            'moves-bar', 'moves-left', 'best-chip', 'undo', 'reset', 'hint', 'solver-state',
            'solver-note', 'solution', 'solve', 'demo', 'levels', 'custom', 'editor',
            'editor-close', 'editor-board', 'editor-tip', 'editor-sizes', 'editor-kinds',
            'editor-props-section', 'editor-prop-title', 'editor-prop-hint', 'editor-props',
            'editor-stats', 'editor-status', 'editor-clear', 'editor-sample', 'editor-cancel',
            'editor-start', 'toast'
        ];
        for (const id of ids) {
            dom[id.replace(/-([a-z])/g, function (_, ch) { return ch.toUpperCase(); })] = document.getElementById(id);
        }
        dom.editorBoard = document.getElementById('editor-board');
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
                best: parsed && typeof parsed.best === 'object' && parsed.best ? parsed.best : {},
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
            /* localStorage may be unavailable on some file:// contexts. */
        }
    }

    function readSavedCustom() {
        try {
            const raw = localStorage.getItem(CUSTOM_KEY);
            if (!raw) return null;
            const def = JSON.parse(raw);
            if (!def || typeof def !== 'object' || !Array.isArray(def.items)) return null;
            const w = Number(def.w);
            const h = Number(def.h);
            if (!Number.isInteger(w) || !Number.isInteger(h) || w < 2 || h < 2 || w > 14 || h > 14) return null;
            const normalized = {
                id: 'custom',
                name: '自定义',
                tier: '自定义',
                note: typeof def.note === 'string' ? def.note : '自定义光路：旋转镜面与棱镜，点亮全部目标。',
                w: w,
                h: h,
                items: def.items,
                par: Number.isInteger(def.par) ? def.par : 0
            };
            const puzzle = E.parseLevel(normalized);
            if (!puzzle.sources.length || !puzzle.targets.length) return null;
            return normalized;
        } catch (error) {
            return null;
        }
    }

    function saveCustom(def) {
        try {
            localStorage.setItem(CUSTOM_KEY, JSON.stringify(def));
        } catch (error) {
            /* Ignore storage failures. */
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
        try {
            const t = ctx.currentTime + (delay || 0);
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type || 'sine';
            osc.frequency.setValueAtTime(frequency, t);
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.exponentialRampToValueAtTime(volume || 0.03, t + 0.018);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + duration + 0.02);
        } catch (error) {
            /* Ignore audio errors. */
        }
    }

    function playRotate(kind) {
        if (audio.muted) return;
        if (kind === 'prism') {
            tone(392, 0.09, 0, 'triangle', 0.022);
            tone(587.33, 0.11, 0.045, 'sine', 0.016);
        } else {
            tone(520, 0.07, 0, 'triangle', 0.02);
            tone(700, 0.05, 0.028, 'sine', 0.012);
        }
    }

    function playHint() {
        if (audio.muted) return;
        tone(659.25, 0.1, 0, 'sine', 0.02);
        tone(880, 0.12, 0.07, 'sine', 0.016);
    }

    function playFixed() {
        if (audio.muted) return;
        tone(180, 0.09, 0, 'square', 0.012);
    }

    function playWin() {
        if (audio.muted) return;
        [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach(function (note, i) {
            tone(note, 0.22, i * 0.085, 'sine', 0.036);
        });
    }

    function playUndo() {
        if (audio.muted) return;
        tone(330, 0.07, 0, 'triangle', 0.015);
    }

    function updateSoundButton() {
        if (!dom.sound) return;
        dom.sound.textContent = audio.muted ? '音效 关' : '音效 开';
        dom.sound.setAttribute('aria-pressed', audio.muted ? 'false' : 'true');
        dom.sound.title = audio.muted ? '开启音效' : '关闭音效';
    }

    /* ---------------------------------------------------------------------
     * Small helpers
     * ------------------------------------------------------------------- */

    function formatInt(n) {
        if (!Number.isFinite(n)) return '∞';
        return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function toast(message) {
        if (!dom.toast) return;
        dom.toast.textContent = message;
        dom.toast.classList.add('is-show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(function () {
            dom.toast.classList.remove('is-show');
        }, 2100);
    }

    function scrollToGame() {
        const game = document.querySelector('.game');
        if (!game) return;
        const top = game.getBoundingClientRect().top + window.scrollY - 18;
        window.scrollTo({
            top: Math.max(0, top),
            behavior: state.reducedMotion ? 'auto' : 'smooth'
        });
    }

    function syncCanvas(canvas) {
        if (!canvas) return 0;
        const css = canvas.clientWidth;
        if (!css) return 0;
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const pixels = Math.round(css * dpr);
        if (canvas.width !== pixels || canvas.height !== pixels) {
            canvas.width = pixels;
            canvas.height = pixels;
        }
        return css;
    }

    function eventCell(canvas, ev) {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        const size = canvas.clientWidth || rect.width;
        const x = (ev.clientX - rect.left) * (size / rect.width);
        const y = (ev.clientY - rect.top) * (size / rect.height);
        const ed = state.editor;
        const puzzle = (ed.open && canvas === dom.editorBoard) ? ed.puzzle : state.puzzle;
        if (!puzzle) return null;
        return R.cellAt(R.layout(size, puzzle.w, puzzle.h), x, y);
    }

    function cellAt(r, c) {
        if (!state.puzzle) return null;
        if (r < 0 || c < 0 || r >= state.puzzle.h || c >= state.puzzle.w) return null;
        return state.puzzle.cells[r * state.puzzle.w + c];
    }

    function targetInfoFor(idx) {
        if (!state.sim) return null;
        for (let i = 0; i < state.sim.targets.length; i++) {
            if (state.sim.targets[i].index === idx) return state.sim.targets[i];
        }
        return null;
    }

    function pieceLabel(cell, r, c) {
        if (!cell) return PICK_TIP;
        switch (cell.type) {
            case 'wall':
                return '遮光板 · 吸收所有光';
            case 'mirror':
                return cell.varIndex != null ? '镜面 · 可旋转 · 点击翻转' : '镜面 · 固定';
            case 'prism':
                return cell.varIndex != null ? '棱镜 · 可旋转 · 点击顺时针转 90°' : '棱镜 · 固定 · 点击无效';
            case 'filter':
                return '滤光片 · 只放行' + E.colorName(cell.color) + '光';
            case 'source':
                return '光源 · ' + E.colorName(cell.color) + ' · 向' + E.DIR_LABELS[cell.dir] + '射出';
            case 'target': {
                const info = targetInfoFor(r * state.puzzle.w + c);
                const suffix = info ? ' · ' + STATUS_LABELS[info.state] : '';
                return '目标灯 · ' + E.colorName(cell.color) + '（' + E.COLOR_FORMULAS[cell.color] + '）' + suffix;
            }
            default:
                return PICK_TIP;
        }
    }

    /* ---------------------------------------------------------------------
     * UI updates
     * ------------------------------------------------------------------- */

    function updateHoverTip(hover) {
        if (!dom.hoverTip) return;
        if (state.editor.open || !hover || !state.puzzle) {
            dom.hoverTip.textContent = PICK_TIP;
            return;
        }
        const cell = cellAt(hover.r, hover.c);
        dom.hoverTip.textContent = cell ? pieceLabel(cell, hover.r, hover.c) : PICK_TIP;
    }

    function updateTargetsUI() {
        if (!state.sim) return;
        const targets = state.sim.targets;
        let html = '';
        let lit = 0;
        for (let i = 0; i < targets.length; i++) {
            const t = targets[i];
            if (t.state === 'ok') lit++;
            html += '<li class="target-item is-' + t.state + '">' +
                '<span class="target-swatch" style="--c:' + E.beamColor(t.need, 1) + '"></span>' +
                '<span class="target-info"><strong>' + E.colorName(t.need) + '</strong><small>' + E.COLOR_FORMULAS[t.need] + '</small></span>' +
                '<span class="target-state">' + STATUS_LABELS[t.state] + '</span>' +
                '</li>';
        }
        dom.targetList.innerHTML = html;
        dom.objectiveBadge.textContent = lit + ' / ' + targets.length;
        dom.objectiveSummary.textContent = targets.length === 1 ? '点亮 1 盏灯' : '点亮 ' + targets.length + ' 盏灯';
    }

    function updateMovesUI() {
        dom.movesUsed.textContent = String(state.moves);
        dom.parValue.textContent = String(state.par);
        const denom = Math.max(1, state.par);
        dom.movesBar.style.width = Math.min(100, (state.moves / denom) * 100) + '%';
        dom.movesBar.style.background = (state.par > 0 && state.moves > state.par)
            ? 'linear-gradient(90deg, #ff9a6a, #ffb454)'
            : '';
        dom.movesLeft.textContent = state.par > 0 ? '最少 ' + state.par + ' 次旋转' : '当前摆法已点亮';
        dom.stageMoves.textContent = state.moves + ' / ' + state.par + ' 次';
        const best = (state.index >= 0 && state.def) ? state.progress.best[state.def.id] : null;
        dom.bestChip.textContent = best != null ? '最佳 ' + best + ' 次' : '最佳 --';
    }

    function updateStageUI() {
        const def = state.def;
        const puzzle = state.puzzle;
        if (!def || !puzzle) return;
        const isCustom = state.index === -1;
        dom.levelIndex.textContent = isCustom ? 'C' : String(state.index + 1).padStart(2, '0');
        dom.levelName.textContent = def.name;
        dom.levelTier.textContent = def.tier || (isCustom ? '自定义' : '');
        const colorSummary = puzzle.targets.map(function (idx) {
            return E.colorName(puzzle.cells[idx].color);
        }).join(' / ');
        dom.levelSize.textContent = isCustom
            ? puzzle.w + ' × ' + puzzle.h + ' · 自定义'
            : puzzle.w + ' × ' + puzzle.h + ' · ' + colorSummary;
        dom.levelNote.textContent = def.note || (isCustom ? '你自己的光路。旋转元件，点亮全部目标。' : '');
        dom.prev.disabled = state.index === 0;
        dom.next.disabled = state.index === -1 || state.index >= state.levels.length - 1;
    }

    function updateDemoButton() {
        if (!dom.demo) return;
        if (state.demoActive) {
            dom.demo.disabled = false;
            dom.demo.textContent = '停止演示';
            dom.demo.title = '停止自动演示（Esc）';
            return;
        }
        const canDemo = !!(state.solution && state.solution.moves && state.solution.moves.length > 0 && !state.solved && !state.busy);
        dom.demo.disabled = !canDemo;
        dom.demo.textContent = '演示';
        dom.demo.title = canDemo ? '按顺序演示最少解（D）' : '先计算最少解';
    }

    function updateControls() {
        const pristine = state.history.length === 0 && state.moves === 0 && !state.hint && !state.solution;
        dom.undo.disabled = state.history.length === 0 || state.demoActive || state.busy || state.solved;
        dom.reset.disabled = (pristine && !state.solved) || state.solved || state.demoActive || state.busy;
        dom.hint.disabled = state.solved || state.busy || state.demoActive;
        dom.solve.disabled = state.solved || state.busy || state.demoActive;
        dom.prev.disabled = state.index === 0;
        dom.next.disabled = state.index === -1 || state.index >= state.levels.length - 1;
        if (!state.editor.open && dom.board) {
            const cell = state.hover ? cellAt(state.hover.r, state.hover.c) : null;
            dom.board.style.cursor = (cell && cell.varIndex != null && !state.solved && !state.demoActive && !state.busy) ? 'pointer' : 'default';
        }
        updateDemoButton();
    }

    function updateUI() {
        updateStageUI();
        updateMovesUI();
        updateTargetsUI();
        updateControls();
        updateHoverTip(state.hover);
    }

    function renderLevelChips() {
        if (!dom.levels) return;
        let html = '';
        for (let i = 0; i < state.levels.length; i++) {
            const def = state.levels[i];
            const active = i === state.index;
            const done = state.progress.best[def.id] != null;
            html += '<button type="button" class="level-chip' + (active ? ' is-active' : '') + (done ? ' is-done' : '') + '" data-index="' + i + '">' +
                '<b>' + String(i + 1).padStart(2, '0') + '</b>' +
                '<span>' + def.name + '</span>' +
                '<small>' + def.w + '×' + def.h + ' · 最少 ' + def.par + ' 次</small>' +
                '</button>';
        }
        dom.levels.innerHTML = html;
        const active = dom.levels.querySelector('.level-chip.is-active');
        if (active && dom.levels.scrollWidth > dom.levels.clientWidth + 4) {
            const target = active.offsetLeft - (dom.levels.clientWidth - active.offsetWidth) / 2;
            dom.levels.scrollLeft = Math.max(0, target);
        }
    }

    function updateCustomButton() {
        const has = !!readSavedCustom();
        dom.custom.classList.toggle('has-custom', has);
        dom.custom.title = has ? '打开自定义残局编辑器（已保存一局）' : '打开自定义残局编辑器';
    }

    /* ---------------------------------------------------------------------
     * Solver panel
     * ------------------------------------------------------------------- */

    function setSolverIdle() {
        state.solution = null;
        state.hint = null;
        if (!dom.solverState) return;
        dom.solverState.textContent = '就绪';
        dom.solverState.className = 'status-pill';
        dom.solverNote.textContent = SOLVER_IDLE_NOTE;
        dom.solution.hidden = true;
        dom.solution.innerHTML = '';
        updateDemoButton();
    }

    function renderSolutionChips(moves, limitTo) {
        const list = limitTo ? moves.slice(0, limitTo) : moves;
        if (!list.length) {
            dom.solution.hidden = true;
            dom.solution.innerHTML = '';
            return;
        }
        let html = '';
        for (let i = 0; i < list.length; i++) {
            const m = list[i];
            const piece = m.type === 'prism' ? '棱镜' : '镜面';
            const dot = m.type === 'prism' ? '#8aa4ff' : '#d6e6ff';
            html += '<span class="sol-step' + (i === 0 ? ' is-first' : '') + '" title="第 ' + (m.r + 1) + ' 行第 ' + (m.c + 1) + ' 列 · ' + piece + '：' + m.from + ' → ' + m.to + '">' +
                '<b>' + String(i + 1).padStart(2, '0') + '</b>' +
                '<i style="--c:' + dot + '"></i>' +
                piece + ' ' + (m.r + 1) + '·' + (m.c + 1) +
                '</span>';
        }
        dom.solution.innerHTML = html;
        dom.solution.hidden = false;
    }

    function requestSolve(mode) {
        if (!state.puzzle || state.solved || state.busy || state.demoActive) return;
        state.busy = true;
        state.hint = null;
        state.solution = null;
        const token = ++state.solveToken;
        dom.solverState.textContent = '搜索中';
        dom.solverState.className = 'status-pill is-busy';
        dom.solverNote.textContent = '正在从当前朝向搜索最少旋转次数……';
        dom.solution.hidden = true;
        dom.solution.innerHTML = '';
        updateControls();
        setTimeout(function () {
            if (token !== state.solveToken || !state.puzzle) return;
            state.busy = false;
            const puzzle = state.puzzle;
            const result = E.solve(puzzle, {
                state: state.orientation,
                maxStates: MAX_EDITOR_STATES,
                maxNodes: 200000,
                timeLimit: 2500
            });
            if (token !== state.solveToken) return;
            if (result.status === 'solved') {
                if (!result.moves.length) {
                    updateControls();
                    return;
                }
                const first = result.moves[0];
                state.hint = { r: first.r, c: first.c };
                if (mode === 'hint') {
                    dom.solverState.textContent = '提示';
                    dom.solverState.className = 'status-pill is-busy';
                    dom.solverNote.textContent = '下一步：旋转「' + (first.type === 'prism' ? '棱镜' : '镜面') + '」（第 ' + (first.r + 1) + ' 行，第 ' + (first.c + 1) + ' 列），从当前朝向共需 ' + result.length + ' 次。';
                    renderSolutionChips(result.moves, 1);
                    playHint();
                } else {
                    state.solution = result;
                    dom.solverState.textContent = '最少 ' + result.length + ' 次';
                    dom.solverState.className = 'status-pill is-ok';
                    dom.solverNote.textContent = '从当前朝向最少需要 ' + result.length + ' 次旋转（展开了 ' + formatInt(result.explored) + ' 个状态）。点“演示”可以逐步查看。';
                    renderSolutionChips(result.moves);
                }
                updateControls();
            } else if (result.status === 'unsolvable') {
                dom.solverState.textContent = '无解';
                dom.solverState.className = 'status-pill is-warn';
                dom.solverNote.textContent = '从当前朝向出发，无论怎么旋转都点不亮全部目标。点“重来”回到初始摆法，或再检查一下光路。';
                updateControls();
            } else {
                dom.solverState.textContent = '超预算';
                dom.solverState.className = 'status-pill is-warn';
                dom.solverNote.textContent = result.reason === 'state-space'
                    ? '可旋转元件太多，状态空间超出验算上限，暂时算不出来。'
                    : '搜索预算内没有找到解，可以简化光路或回到初始摆法。';
                updateControls();
            }
        }, 30);
    }

    /* ---------------------------------------------------------------------
     * Overlay
     * ------------------------------------------------------------------- */

    function cancelWin() {
        state.winRun++;
        if (state.winTimer) {
            clearTimeout(state.winTimer);
            state.winTimer = null;
        }
    }

    function hideOverlay() {
        dom.overlay.hidden = true;
        dom.sparks.innerHTML = '';
    }

    function addOverlayButton(label, cls, onClick) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = cls;
        btn.textContent = label;
        btn.addEventListener('click', onClick);
        dom.overlayActions.appendChild(btn);
        return btn;
    }

    function spawnSparks(count) {
        dom.sparks.innerHTML = '';
        const colors = ['#ff5a66', '#4fe08a', '#5f8cff', '#ffd24d', '#ff7ce0', '#6ff0ff', '#f4f8ff'];
        for (let i = 0; i < count; i++) {
            const spark = document.createElement('span');
            spark.className = 'spark';
            const angle = Math.random() * Math.PI * 2;
            const dist = 70 + Math.random() * 180;
            spark.style.setProperty('--x', (12 + Math.random() * 76).toFixed(1) + '%');
            spark.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(0) + 'px');
            spark.style.setProperty('--dy', (Math.sin(angle) * dist - 24).toFixed(0) + 'px');
            spark.style.setProperty('--c', colors[i % colors.length]);
            spark.style.setProperty('--s', (3 + Math.random() * 5).toFixed(1) + 'px');
            spark.style.setProperty('--r', (Math.random() * 360).toFixed(0) + 'deg');
            spark.style.setProperty('--d', (Math.random() * 130).toFixed(0) + 'ms');
            dom.sparks.appendChild(spark);
        }
    }

    function showOverlay(kind) {
        dom.overlayActions.innerHTML = '';
        const isDemo = kind === 'demo';
        const isCustom = state.index === -1;
        const isLast = state.index === state.levels.length - 1;

        if (isDemo) {
            dom.overlayKicker.textContent = 'DEMO COMPLETE';
            dom.overlayTitle.textContent = '演示完成';
            dom.overlayCopy.innerHTML = '这是从当时的朝向出发的一条<strong>最少旋转</strong>路径。接下来轮到你亲手试一次了。';
            dom.overlayTags.textContent = state.moves + ' 次旋转 · 最少 ' + state.par + ' 次';
            addOverlayButton('自己试试', 'btn btn--ink', function () { restartLevel(); });
            if (state.index >= 0 && state.index < state.levels.length - 1) {
                addOverlayButton('下一关', 'btn btn--ghost', function () { loadLevel(state.index + 1); });
            }
            spawnSparks(10);
        } else {
            const optimal = state.moves === state.par;
            dom.overlayKicker.textContent = isLast ? 'FINAL CIRCUIT CLOSED' : 'CIRCUIT CLOSED';
            dom.overlayTitle.textContent = isCustom ? '自定义光路贯通' : '光路贯通';
            let copy = '用 <strong>' + state.moves + '</strong> 次旋转点亮了全部 ' + state.sim.targets.length + ' 盏灯。';
            if (state.par > 0) {
                copy += optimal
                    ? ' 正好是最少次数，<strong>最优解</strong>。'
                    : ' 最少需要 <strong>' + state.par + '</strong> 次，再想想有没有更短的？';
            }
            if (isLast && !isCustom) copy += ' 十二关全部完工。';
            dom.overlayCopy.innerHTML = copy;
            dom.overlayTags.textContent = state.puzzle.w + ' × ' + state.puzzle.h + ' · ' +
                state.puzzle.targets.map(function (idx) {
                    return E.colorName(state.puzzle.cells[idx].color);
                }).join(' / ');
            if (isCustom) {
                addOverlayButton('再玩一次', 'btn btn--ink', function () { restartLevel(); });
                addOverlayButton('编辑残局', 'btn btn--ghost', function () { openEditor(); });
            } else if (isLast) {
                addOverlayButton('回到第一关', 'btn btn--ink', function () { loadLevel(0); });
                addOverlayButton('重玩本关', 'btn btn--ghost', function () { restartLevel(); });
            } else {
                addOverlayButton('下一关', 'btn btn--ink', function () { loadLevel(state.index + 1); });
                addOverlayButton('重玩本关', 'btn btn--ghost', function () { restartLevel(); });
            }
            spawnSparks(22);
        }
        dom.overlay.hidden = false;
        const first = dom.overlayActions.querySelector('button');
        if (first) first.focus({ preventScroll: true });
    }

    function scheduleOverlayShow() {
        const run = ++state.winRun;
        if (state.winTimer) clearTimeout(state.winTimer);
        state.winTimer = setTimeout(function () {
            state.winTimer = null;
            if (run !== state.winRun || !state.solved) return;
            showOverlay(state.demoWin ? 'demo' : 'win');
        }, 640);
    }

    /* ---------------------------------------------------------------------
     * Game flow
     * ------------------------------------------------------------------- */

    function afterStateChange() {
        if (!state.puzzle) return;
        state.sim = E.simulate(state.puzzle, state.orientation, { beams: true });
        const wasSolved = state.solved;
        if (state.sim.solved) {
            state.solved = true;
            if (!wasSolved) {
                state.demoWin = !!state.demoActive;
                state.hint = null;
                if (!state.demoWin) {
                    if (state.index >= 0 && state.def && state.def.id) {
                        const prev = state.progress.best[state.def.id];
                        if (prev == null || state.moves < prev) {
                            state.progress.best[state.def.id] = state.moves;
                            saveProgress();
                            renderLevelChips();
                        }
                    }
                    playWin();
                } else {
                    playWin();
                }
                scheduleOverlayShow();
            }
        } else {
            state.solved = false;
            state.demoWin = false;
        }
        updateUI();
    }

    function applyRotation(varIndex, opts) {
        opts = opts || {};
        if (!state.puzzle) return false;
        const v = state.puzzle.vars[varIndex];
        if (!v) return false;
        const fromO = state.orientation[varIndex];
        const toO = (fromO + 1) % v.states;
        const prev = state.orientation.slice();
        state.orientation = E.clickState(state.puzzle, state.orientation, varIndex);
        state.history.push(prev);
        if (state.history.length > 300) state.history.shift();
        state.moves++;
        if (!state.reducedMotion) {
            state.anims.set(v.cellIndex, {
                start: performance.now(),
                dur: 190,
                fromO: fromO,
                toO: toO
            });
        }
        if (!opts.keepSolution) {
            state.solveToken++;
            setSolverIdle();
        }
        if (!opts.silent) playRotate(v.kind);
        afterStateChange();
        return true;
    }

    function cancelDemo() {
        if (!state.demoActive) return;
        state.demoRun++;
        state.demoActive = false;
        state.solution = null;
        if (!state.solved) setSolverIdle();
        updateControls();
    }

    function stopDemo() {
        if (!state.demoActive) return;
        cancelDemo();
        dom.solverState.textContent = '就绪';
        dom.solverState.className = 'status-pill';
        dom.solverNote.textContent = SOLVER_IDLE_NOTE;
        dom.solution.hidden = true;
        dom.solution.innerHTML = '';
        updateControls();
    }

    function startDemo() {
        if (state.demoActive || state.solved || state.busy) return;
        if (!state.solution || !state.solution.moves || !state.solution.moves.length) return;
        const moves = state.solution.moves.slice();
        const token = ++state.demoRun;
        state.demoActive = true;
        state.demoWin = false;
        state.hint = null;
        dom.solverState.textContent = '演示中';
        dom.solverState.className = 'status-pill is-busy';
        updateControls();
        let i = 0;
        function step() {
            if (token !== state.demoRun) return;
            if (i >= moves.length) {
                state.demoActive = false;
                updateControls();
                return;
            }
            const m = moves[i++];
            dom.solverNote.textContent = '演示中… ' + i + ' / ' + moves.length + '：' +
                (m.type === 'prism' ? '棱镜' : '镜面') + '（第 ' + (m.r + 1) + ' 行第 ' + (m.c + 1) + ' 列）';
            applyRotation(m.varIndex, { demo: true, keepSolution: true, silent: false });
            if (token !== state.demoRun) return;
            setTimeout(step, i < moves.length ? 520 : 460);
        }
        step();
    }

    function toggleDemo() {
        if (state.demoActive) stopDemo();
        else startDemo();
    }

    function undo() {
        if (state.demoActive || state.busy || !state.history.length) return;
        cancelWin();
        hideOverlay();
        state.orientation = state.history.pop();
        state.moves = Math.max(0, state.moves - 1);
        state.solved = false;
        state.demoWin = false;
        state.solveToken++;
        state.anims.clear();
        setSolverIdle();
        playUndo();
        afterStateChange();
    }

    function restartLevel() {
        if (!state.puzzle) return;
        cancelWin();
        if (state.demoActive) {
            state.demoRun++;
            state.demoActive = false;
        }
        hideOverlay();
        state.orientation = state.initial.slice();
        state.history = [];
        state.moves = 0;
        state.solved = false;
        state.demoWin = false;
        state.busy = false;
        state.solveToken++;
        state.anims.clear();
        state.hover = null;
        setSolverIdle();
        afterStateChange();
    }

    function loadLevel(index) {
        const def = index === -1 ? state.customDef : state.levels[index];
        if (!def) return;
        let puzzle;
        try {
            puzzle = E.parseLevel(def);
        } catch (error) {
            console.error(error);
            toast('这一关的数据读不出来。');
            return;
        }
        cancelWin();
        if (state.demoActive) {
            state.demoRun++;
            state.demoActive = false;
        }
        hideOverlay();
        state.index = index;
        state.def = def;
        state.puzzle = puzzle;
        state.initial = puzzle.initial.slice();
        state.orientation = puzzle.initial.slice();
        state.history = [];
        state.moves = 0;
        state.solved = false;
        state.demoWin = false;
        state.busy = false;
        state.solution = null;
        state.hint = null;
        state.solveToken++;
        state.anims.clear();
        state.hover = null;
        state.cursorVisible = document.activeElement === dom.board;
        state.cursor = puzzle.vars.length
            ? { r: puzzle.vars[0].r, c: puzzle.vars[0].c }
            : { r: Math.floor(puzzle.h / 2), c: Math.floor(puzzle.w / 2) };
        if (Number.isInteger(def.par)) {
            state.par = def.par;
        } else {
            const result = E.solve(puzzle, { maxStates: MAX_EDITOR_STATES });
            state.par = result.status === 'solved' ? result.length : 0;
        }
        if (dom.board) dom.board.style.cursor = 'default';
        setSolverIdle();
        renderLevelChips();
        updateHoverTip(null);
        afterStateChange();
    }

    function prevLevel() {
        if (state.index === 0) return;
        if (state.index === -1) loadLevel(state.levels.length - 1);
        else loadLevel(state.index - 1);
    }

    function nextLevel() {
        if (state.index < 0 || state.index >= state.levels.length - 1) return;
        loadLevel(state.index + 1);
    }

    /* ---------------------------------------------------------------------
     * Game canvas input
     * ------------------------------------------------------------------- */

    function onBoardPointerDown(ev) {
        if (ev.button !== 0) return;
        if (state.demoActive || state.busy) return;
        const hit = eventCell(dom.board, ev);
        if (!hit) return;
        try { dom.board.focus({ preventScroll: true }); } catch (error) { /* ignore */ }
        state.cursorVisible = true;
        state.cursor = { r: hit.r, c: hit.c };
        state.hover = { r: hit.r, c: hit.c };
        if (!state.puzzle || state.solved) return;
        const cell = cellAt(hit.r, hit.c);
        if (!cell) return;
        if (cell.varIndex != null) {
            applyRotation(cell.varIndex, {});
        } else if (cell.type === 'mirror' || cell.type === 'prism') {
            playFixed();
            toast('固定元件不能旋转。');
        }
    }

    function onBoardPointerMove(ev) {
        if (state.demoActive || state.solved) {
            return;
        }
        const hit = eventCell(dom.board, ev);
        const prev = state.hover;
        if (!hit) {
            if (prev) {
                state.hover = null;
                updateHoverTip(null);
                updateControls();
            }
            return;
        }
        if (prev && prev.r === hit.r && prev.c === hit.c) return;
        state.hover = hit;
        updateHoverTip(hit);
        updateControls();
    }

    function onBoardPointerLeave() {
        if (state.hover) {
            state.hover = null;
            updateHoverTip(null);
            updateControls();
        }
    }

    function onBoardKeyDown(ev) {
        if (state.editor.open || !state.puzzle) return;
        const moves = {
            ArrowUp: [-1, 0],
            ArrowDown: [1, 0],
            ArrowLeft: [0, -1],
            ArrowRight: [0, 1]
        };
        if (moves[ev.key]) {
            ev.preventDefault();
            const d = moves[ev.key];
            state.cursor = {
                r: Math.max(0, Math.min(state.puzzle.h - 1, state.cursor.r + d[0])),
                c: Math.max(0, Math.min(state.puzzle.w - 1, state.cursor.c + d[1]))
            };
            state.cursorVisible = true;
            return;
        }
        if (ev.key === ' ' || ev.key === 'Enter') {
            ev.preventDefault();
            state.cursorVisible = true;
            if (state.demoActive || state.busy || state.solved) return;
            const cell = cellAt(state.cursor.r, state.cursor.c);
            if (!cell) return;
            if (cell.varIndex != null) applyRotation(cell.varIndex, {});
            else if (cell.type === 'mirror' || cell.type === 'prism') {
                playFixed();
                toast('固定元件不能旋转。');
            }
        }
    }

    function onBoardFocus() {
        state.cursorVisible = true;
    }

    function onBoardBlur() {
        state.cursorVisible = false;
    }

    /* ---------------------------------------------------------------------
     * Custom editor
     * ------------------------------------------------------------------- */

    function setEditorStatus(text, cls) {
        dom.editorStatus.textContent = text;
        dom.editorStatus.className = 'editor-status' + (cls ? ' ' + cls : '');
    }

    function refreshEditorStatusHint() {
        const ed = state.editor;
        if (ed.error) {
            setEditorStatus('当前摆法数据有误：' + ed.error.message, 'is-error');
            return;
        }
        if (!ed.puzzle.sources.length) {
            setEditorStatus('至少放一个光源（先选“光源”，再在画布上点一下）。', '');
            return;
        }
        if (!ed.puzzle.targets.length) {
            setEditorStatus('至少放一盏目标灯（选“目标”，挑好需要的颜色再放置）。', '');
            return;
        }
        if (ed.sim && ed.sim.solved) {
            setEditorStatus('当前朝向已经点亮全部目标，可以直接开始；也可以调整个元件的初始朝向或固定状态。', 'is-ok');
            return;
        }
        setEditorStatus('光束已实时模拟。搭好后点“验证并开始”，让求解器确认有解。', '');
    }

    function updateEditorStats() {
        const ed = state.editor;
        if (!ed.puzzle) {
            dom.editorStats.textContent = ed.error ? '数据有误：' + ed.error.message : '';
            return;
        }
        let sourceCount = 0;
        let targetCount = 0;
        for (const item of ed.puzzle.items) {
            if (item.type === 'source') sourceCount++;
            else if (item.type === 'target') targetCount++;
        }
        const rotCount = ed.puzzle.vars.length;
        const fixedCount = ed.puzzle.items.filter(function (item) {
            return (item.type === 'mirror' || item.type === 'prism') && item.fixed;
        }).length;
        const warn = ed.puzzle.stateSpace > MAX_EDITOR_STATES;
        dom.editorStats.innerHTML =
            '画布 <b>' + ed.w + '×' + ed.h + '</b> · 光源 <b>' + sourceCount + '</b> · 目标 <b>' + targetCount +
            '</b> · 可旋转 <b>' + rotCount + '</b> · 固定 <b>' + fixedCount +
            '</b> · 状态空间 <b' + (warn ? ' class="is-warn"' : '') + '>' + formatInt(ed.puzzle.stateSpace) + '</b>';
    }

    function rebuildEditor() {
        const ed = state.editor;
        ed.items.sort(function (a, b) { return (a.r - b.r) || (a.c - b.c); });
        try {
            ed.puzzle = E.parseLevel({ w: ed.w, h: ed.h, items: ed.items });
            ed.sim = E.simulate(ed.puzzle, ed.puzzle.initial, { beams: true });
            ed.error = null;
        } catch (error) {
            ed.error = error;
            ed.puzzle = null;
            ed.sim = null;
        }
        updateEditorStats();
        refreshEditorStatusHint();
    }

    function renderEditorSizes() {
        let html = '';
        for (let size = 4; size <= 9; size++) {
            html += '<button type="button" data-size="' + size + '"' +
                (size === state.editor.w ? ' class="is-selected"' : '') + '>' + size + '</button>';
        }
        dom.editorSizes.innerHTML = html;
    }

    function renderEditorKinds() {
        let html = '';
        for (const item of KIND_LIST) {
            html += '<button type="button" class="editor-kind' + (item.kind === state.editor.kind ? ' is-selected' : '') +
                '" data-kind="' + item.kind + '"><span class="kind-icon kind-icon--' + item.kind + '"></span>' +
                '<span class="kind-name">' + item.name + '</span></button>';
        }
        dom.editorKinds.innerHTML = html;
    }

    function propBtn(prop, value, selected, html, extraClass) {
        return '<button type="button" class="prop-btn' + (extraClass ? ' ' + extraClass : '') +
            (selected ? ' is-selected' : '') + '" data-prop="' + prop + '" data-value="' + value + '">' + html + '</button>';
    }

    function propColorBtn(value, selected) {
        return propBtn('color', value, selected,
            '<i class="color-dot" style="--c:' + E.beamColor(value, 1) + '"></i><span>' + E.colorName(value) + '</span>',
            'prop-color');
    }

    function propGroup(label, content) {
        return '<div class="prop-group"><span class="prop-label">' + label + '</span><div class="prop-options">' + content + '</div></div>';
    }

    function renderEditorProps() {
        const ed = state.editor;
        const kind = ed.kind;
        const meta = PROP_META[kind] || { title: '元件属性', hint: '' };
        dom.editorPropTitle.textContent = meta.title;
        dom.editorPropHint.textContent = meta.hint;
        let html = '';
        if (kind === 'erase' || kind === 'wall') {
            html = '<p class="prop-note">' + (kind === 'erase'
                ? '点击或按住拖动可以擦除元件；在画布上右键也能直接清除。'
                : '遮光板会吸收所有射到它上面的光，适合用来隔离光路或做墙面。') + '</p>';
        } else if (kind === 'mirror') {
            const c = ed.cfg.mirror;
            html = propGroup('可否旋转',
                    propBtn('fixed', 0, c.fixed === 0, '可旋转') + propBtn('fixed', 1, c.fixed === 1, '固定')) +
                propGroup('初始朝向',
                    propBtn('o', 0, c.o === 0, '/', 'prop-btn--glyph') + propBtn('o', 1, c.o === 1, '\\', 'prop-btn--glyph')) +
                '<p class="prop-note">「/」把右与上的光互相折转；「\\」把右与下的光互相折转。固定元件带小圆点，玩家不能旋转。</p>';
        } else if (kind === 'prism') {
            const c = ed.cfg.prism;
            let orients = '';
            for (let o = 0; o < 4; o++) {
                orients += propBtn('o', o, c.o === o,
                    '<span class="mini-prism" style="transform:rotate(' + (o * 90) + 'deg)"></span><small>' + (o * 90) + '°</small>',
                    'prop-btn--prism');
            }
            html = propGroup('可否旋转',
                    propBtn('fixed', 0, c.fixed === 0, '可旋转') + propBtn('fixed', 1, c.fixed === 1, '固定')) +
                propGroup('初始朝向（顺时针）', orients) +
                '<p class="prop-note">初始朝向只影响最少旋转次数和固定棱镜的分光方向。旋转时扇形整体顺时针转 90°。</p>';
        } else if (kind === 'filter') {
            const c = ed.cfg.filter;
            html = propGroup('只放行',
                propColorBtn(E.R, c.color === E.R) + propColorBtn(E.G, c.color === E.G) + propColorBtn(E.B, c.color === E.B)) +
                '<p class="prop-note">滤光片会挡下其他原色。例如白光穿过绿色滤光片后只剩绿光。滤光片固定不可旋转。</p>';
        } else if (kind === 'source') {
            const c = ed.cfg.source;
            let colors = '';
            for (const mask of E.COLOR_LIST) colors += propColorBtn(mask, c.color === mask);
            let dirs = '';
            for (let d = 0; d < 4; d++) {
                const arrows = ['↑', '→', '↓', '←'];
                dirs += propBtn('dir', d, c.dir === d, '<b>' + arrows[d] + '</b><span>' + E.DIR_LABELS[d] + '</span>', 'prop-btn--dir');
            }
            html = propGroup('发光颜色', colors) +
                propGroup('射出方向', dirs) +
                '<p class="prop-note">光源可以发出任意原色或它们的混合色。光从光源中心朝箭头方向射出，射进相邻格子。</p>';
        } else if (kind === 'target') {
            const c = ed.cfg.target;
            let colors = '';
            for (const mask of E.COLOR_LIST) colors += propColorBtn(mask, c.color === mask);
            html = propGroup('需要的颜色', colors) +
                '<p class="prop-note">目标灯必须收到恰好这么多通道：少一个色、多一个色都不算点亮。多束光可以从不同方向汇入同一盏灯。</p>';
        }
        dom.editorProps.innerHTML = html;
    }

    function buildEditorItem(r, c) {
        const ed = state.editor;
        const cfg = ed.cfg;
        switch (ed.kind) {
            case 'wall':
                return { type: 'wall', r: r, c: c };
            case 'mirror': {
                const item = { type: 'mirror', r: r, c: c, o: cfg.mirror.o };
                if (cfg.mirror.fixed) item.fixed = true;
                return item;
            }
            case 'prism': {
                const item = { type: 'prism', r: r, c: c, o: cfg.prism.o };
                if (cfg.prism.fixed) item.fixed = true;
                return item;
            }
            case 'filter':
                return { type: 'filter', r: r, c: c, color: cfg.filter.color };
            case 'source':
                return { type: 'source', r: r, c: c, color: cfg.source.color, dir: cfg.source.dir };
            case 'target':
                return { type: 'target', r: r, c: c, color: cfg.target.color };
            default:
                return null;
        }
    }

    function setEditorCell(r, c, erase) {
        const ed = state.editor;
        const before = ed.items.length;
        const filtered = ed.items.filter(function (item) { return !(item.r === r && item.c === c); });
        if (erase || ed.kind === 'erase') {
            if (filtered.length === before) return false;
            ed.items = filtered;
        } else {
            const item = buildEditorItem(r, c);
            if (!item) return false;
            filtered.push(item);
            ed.items = filtered;
        }
        rebuildEditor();
        return true;
    }

    function openEditor() {
        const ed = state.editor;
        if (ed.open) return;
        cancelWin();
        cancelDemo();
        hideOverlay();
        ed.open = true;
        ed.verifyToken++;
        ed.painting = null;
        ed.hover = null;
        dom.editorStart.disabled = false;
        dom.editor.hidden = false;
        document.body.classList.add('editor-open');
        const saved = readSavedCustom();
        if (saved) {
            ed.w = saved.w;
            ed.h = saved.h;
            ed.items = E.serializeLevel(saved).items;
        } else {
            ed.w = 6;
            ed.h = 6;
            ed.items = [];
        }
        renderEditorSizes();
        renderEditorKinds();
        renderEditorProps();
        rebuildEditor();
        if (saved) setEditorStatus('已载入上次保存的自定义残局，可以继续修改；点“验证并开始”重新验算。', '');
        dom.editorBoard.focus({ preventScroll: true });
    }

    function closeEditor() {
        const ed = state.editor;
        if (!ed.open) return;
        ed.open = false;
        ed.verifyToken++;
        ed.painting = null;
        ed.hover = null;
        dom.editorStart.disabled = false;
        dom.editor.hidden = true;
        document.body.classList.remove('editor-open');
        if (dom.custom) dom.custom.focus({ preventScroll: true });
        if (state.solved) {
            scheduleOverlayShow();
        }
    }

    function loadEditorSample() {
        const ed = state.editor;
        ed.w = 5;
        ed.h = 5;
        ed.items = [
            { type: 'source', r: 2, c: 0, color: E.WHITE, dir: E.E },
            { type: 'prism', r: 2, c: 2, o: 3 },
            { type: 'target', r: 0, c: 2, color: E.R },
            { type: 'target', r: 2, c: 4, color: E.G },
            { type: 'target', r: 4, c: 2, color: E.B }
        ];
        ed.hover = null;
        renderEditorSizes();
        rebuildEditor();
        setEditorStatus('已载入示例「分光」：点“验证并开始”可以直接试玩，也可以继续改造它。', '');
    }

    function clearEditor() {
        state.editor.items = [];
        state.editor.hover = null;
        rebuildEditor();
        setEditorStatus('画布已清空。先放一个光源和一盏目标灯吧。', '');
    }

    function verifyEditor() {
        const ed = state.editor;
        if (!ed.open) return;
        if (dom.editorStart.disabled) return;
        rebuildEditor();
        if (ed.error) {
            setEditorStatus('当前摆法数据有误：' + ed.error.message, 'is-error');
            return;
        }
        if (!ed.puzzle.sources.length) {
            setEditorStatus('还没有光源，至少放一个光源。', 'is-error');
            return;
        }
        if (!ed.puzzle.targets.length) {
            setEditorStatus('还没有目标灯，至少放一盏目标灯。', 'is-error');
            return;
        }
        const token = ++ed.verifyToken;
        dom.editorStart.disabled = true;
        setEditorStatus('正在用 BFS 验算这条光路……', 'is-busy');
        setTimeout(function () {
            if (token !== ed.verifyToken || !ed.open) return;
            dom.editorStart.disabled = false;
            const puzzle = ed.puzzle;
            const result = E.solve(puzzle, {
                maxStates: MAX_EDITOR_STATES,
                maxNodes: 200000,
                timeLimit: 2500
            });
            if (token !== ed.verifyToken || !ed.open) return;
            if (result.status === 'solved') {
                const def = E.serializeLevel({
                    id: 'custom',
                    name: '自定义',
                    tier: '自定义',
                    note: '自定义光路：旋转镜面与棱镜，点亮全部目标。',
                    w: ed.w,
                    h: ed.h,
                    items: ed.items
                });
                def.par = result.length;
                state.customDef = def;
                saveCustom(def);
                updateCustomButton();
                closeEditor();
                loadLevel(-1);
                scrollToGame();
                if (result.length > 0) {
                    toast('验证通过：最少 ' + result.length + ' 次旋转。开始吧。');
                } else {
                    toast('这条光路的当前朝向已经点亮全部目标，不需要旋转。');
                }
            } else if (result.status === 'unsolvable') {
                setEditorStatus('无解：无论怎么旋转，都点不亮全部目标。检查光源方向、颜色，或调整元件位置与固定元件的朝向。', 'is-error');
            } else if (result.reason === 'state-space') {
                setEditorStatus('可旋转元件太多：状态空间有 ' + formatInt(result.stateSpace) + ' 种，超过 1,000,000 的验算上限。请把一部分镜面或棱镜设为“固定”，或减少数量。', 'is-error');
            } else {
                setEditorStatus('搜索预算内没有找到解（已展开 ' + formatInt(result.explored) + ' 个状态）。可以简化布局，或把一部分元件设为固定后再试。', 'is-error');
            }
        }, 40);
    }

    function editorPointerMove(ev) {
        const ed = state.editor;
        if (!ed.open) return;
        const hit = eventCell(dom.editorBoard, ev);
        if (!hit) {
            ed.hover = null;
            return;
        }
        const prev = ed.hover;
        if (!prev || prev.r !== hit.r || prev.c !== hit.c) ed.hover = hit;
        if (ed.painting && (ev.buttons & (ed.painting.erase ? 2 : 1))) {
            paintEditorAt(hit.r, hit.c, ed.painting.erase);
        }
    }

    function paintEditorAt(r, c, erase) {
        const ed = state.editor;
        if (!ed.open) return;
        const key = r + ',' + c;
        if (ed.painting) {
            if (ed.painting.lastKey === key) return;
            ed.painting.lastKey = key;
        }
        setEditorCell(r, c, erase);
    }

    function onEditorPointerDown(ev) {
        const ed = state.editor;
        if (!ed.open) return;
        if (ev.button !== 0 && ev.button !== 2) return;
        ev.preventDefault();
        try { dom.editorBoard.focus({ preventScroll: true }); } catch (error) { /* ignore */ }
        const hit = eventCell(dom.editorBoard, ev);
        if (!hit) return;
        ed.painting = { erase: ev.button === 2, lastKey: '' };
        ed.hover = hit;
        paintEditorAt(hit.r, hit.c, ed.painting.erase);
    }

    function onEditorPointerUp() {
        state.editor.painting = null;
    }

    function renderGame(now) {
        if (!state.puzzle) return;
        const css = syncCanvas(dom.board);
        if (!css) return;
        const ctx = dom.board.getContext('2d');
        if (!ctx) return;
        const dpr = dom.board.width / css;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        R.draw(ctx, css, {
            puzzle: state.puzzle,
            state: state.orientation,
            sim: state.sim,
            time: now,
            mode: 'play',
            hover: state.hover,
            cursor: state.cursorVisible ? state.cursor : null,
            hint: state.hint,
            anims: state.anims,
            reducedMotion: state.reducedMotion,
            won: state.solved
        });
    }

    function renderEditor(now) {
        const ed = state.editor;
        if (!ed.open || !ed.puzzle) return;
        const css = syncCanvas(dom.editorBoard);
        if (!css) return;
        const ctx = dom.editorBoard.getContext('2d');
        if (!ctx) return;
        const dpr = dom.editorBoard.width / css;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        let ghost = null;
        if (ed.hover) {
            if (ed.kind === 'erase') {
                ghost = { r: ed.hover.r, c: ed.hover.c, erase: true };
            } else {
                ghost = { r: ed.hover.r, c: ed.hover.c, item: buildEditorItem(ed.hover.r, ed.hover.c) };
            }
        }
        R.draw(ctx, css, {
            puzzle: ed.puzzle,
            state: ed.puzzle.initial,
            sim: ed.sim,
            time: now,
            mode: 'editor',
            hover: null,
            cursor: null,
            hint: null,
            anims: null,
            ghost: ghost,
            reducedMotion: state.reducedMotion
        });
    }

    function tick(now) {
        const time = state.reducedMotion ? 0 : now;
        if (state.editor.open) {
            renderEditor(time);
        } else {
            renderGame(time);
        }
        if (state.anims.size) {
            for (const entry of state.anims) {
                if (now - entry[1].start > 360) state.anims.delete(entry[0]);
            }
        }
        requestAnimationFrame(tick);
    }

    /* ---------------------------------------------------------------------
     * Global events
     * ------------------------------------------------------------------- */

    function onGlobalKeyDown(ev) {
        if (ev.defaultPrevented) return;
        if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
        const target = ev.target;
        if (target && target.closest && target.closest('input, textarea, select')) return;

        if (state.editor.open) {
            if (ev.key === 'Escape') {
                ev.preventDefault();
                closeEditor();
            }
            return;
        }

        if (ev.key === 'Escape') {
            if (state.demoActive) {
                ev.preventDefault();
                stopDemo();
            }
            return;
        }

        if (target === dom.board) {
            if (ev.key === ' ' || ev.key === 'Enter' ||
                ev.key === 'ArrowUp' || ev.key === 'ArrowDown' || ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
                return;
            }
        }

        const key = ev.key.toLowerCase();
        if (key === 'arrowleft') {
            if (!dom.prev.disabled) {
                ev.preventDefault();
                prevLevel();
            }
            return;
        }
        if (key === 'arrowright') {
            if (!dom.next.disabled) {
                ev.preventDefault();
                nextLevel();
            }
            return;
        }
        if (key === 'u') {
            if (!dom.undo.disabled) {
                ev.preventDefault();
                undo();
            }
            return;
        }
        if (key === 'r') {
            if (!dom.reset.disabled) {
                ev.preventDefault();
                restartLevel();
            }
            return;
        }
        if (key === 'h') {
            if (!dom.hint.disabled) {
                ev.preventDefault();
                requestSolve('hint');
            }
            return;
        }
        if (key === 's') {
            if (!dom.solve.disabled) {
                ev.preventDefault();
                requestSolve('solve');
            }
            return;
        }
        if (key === 'd') {
            if (!dom.demo.disabled) {
                ev.preventDefault();
                toggleDemo();
            }
            return;
        }
        if (key === 'c') {
            if (!dom.custom.disabled) {
                ev.preventDefault();
                openEditor();
            }
        }
    }

    function bindEvents() {
        dom.sound.addEventListener('click', function () {
            audio.muted = !audio.muted;
            state.progress.muted = audio.muted;
            updateSoundButton();
            saveProgress();
            if (!audio.muted) tone(620, 0.08, 0, 'sine', 0.022);
        });

        dom.prev.addEventListener('click', prevLevel);
        dom.next.addEventListener('click', nextLevel);
        dom.undo.addEventListener('click', undo);
        dom.reset.addEventListener('click', restartLevel);
        dom.hint.addEventListener('click', function () { requestSolve('hint'); });
        dom.solve.addEventListener('click', function () { requestSolve('solve'); });
        dom.demo.addEventListener('click', toggleDemo);
        dom.custom.addEventListener('click', openEditor);

        dom.levels.addEventListener('click', function (ev) {
            const chip = ev.target.closest ? ev.target.closest('.level-chip') : null;
            if (!chip) return;
            const index = Number(chip.getAttribute('data-index'));
            if (Number.isInteger(index) && index >= 0 && index < state.levels.length) {
                loadLevel(index);
                scrollToGame();
            }
        });

        dom.board.addEventListener('pointerdown', onBoardPointerDown);
        dom.board.addEventListener('pointermove', onBoardPointerMove);
        dom.board.addEventListener('pointerleave', onBoardPointerLeave);
        dom.board.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
        dom.board.addEventListener('keydown', onBoardKeyDown);
        dom.board.addEventListener('focus', onBoardFocus);
        dom.board.addEventListener('blur', onBoardBlur);

        dom.editorClose.addEventListener('click', closeEditor);
        dom.editorCancel.addEventListener('click', closeEditor);
        dom.editorClear.addEventListener('click', clearEditor);
        dom.editorSample.addEventListener('click', loadEditorSample);
        dom.editorStart.addEventListener('click', verifyEditor);

        dom.editorSizes.addEventListener('click', function (ev) {
            const btn = ev.target.closest ? ev.target.closest('button[data-size]') : null;
            if (!btn) return;
            const size = Number(btn.getAttribute('data-size'));
            if (!Number.isInteger(size) || size < 4 || size > 9) return;
            const ed = state.editor;
            if (ed.w === size) return;
            const before = ed.items.length;
            ed.w = size;
            ed.h = size;
            ed.items = ed.items.filter(function (item) { return item.r < size && item.c < size; });
            if (ed.items.length !== before) setEditorStatus('画布缩小，超出边界的元件已被移除。光束已重新模拟。', '');
            renderEditorSizes();
            rebuildEditor();
        });

        dom.editorKinds.addEventListener('click', function (ev) {
            const btn = ev.target.closest ? ev.target.closest('button[data-kind]') : null;
            if (!btn) return;
            const kind = btn.getAttribute('data-kind');
            if (!kind || kind === state.editor.kind) return;
            state.editor.kind = kind;
            renderEditorKinds();
            renderEditorProps();
        });

        dom.editorProps.addEventListener('click', function (ev) {
            const btn = ev.target.closest ? ev.target.closest('button[data-prop]') : null;
            if (!btn) return;
            const prop = btn.getAttribute('data-prop');
            const value = Number(btn.getAttribute('data-value'));
            const ed = state.editor;
            const group = ed.cfg[ed.kind];
            if (!group || !(prop in group)) return;
            group[prop] = value;
            renderEditorProps();
        });

        dom.editorBoard.addEventListener('pointerdown', onEditorPointerDown);
        dom.editorBoard.addEventListener('pointermove', editorPointerMove);
        dom.editorBoard.addEventListener('pointerleave', function () {
            if (!state.editor.painting) state.editor.hover = null;
        });
        dom.editorBoard.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
        window.addEventListener('pointerup', onEditorPointerUp);
        window.addEventListener('pointercancel', onEditorPointerUp);
        window.addEventListener('blur', onEditorPointerUp);

        document.addEventListener('keydown', onGlobalKeyDown);

        const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
        if (mq) {
            state.reducedMotion = mq.matches;
            const onChange = function (e) { state.reducedMotion = e.matches; };
            if (mq.addEventListener) mq.addEventListener('change', onChange);
            else if (mq.addListener) mq.addListener(onChange);
        }
    }

    /* ---------------------------------------------------------------------
     * Init
     * ------------------------------------------------------------------- */

    function init() {
        cacheDom();
        state.progress = loadProgress();
        audio.muted = !!state.progress.muted;
        updateSoundButton();
        state.customDef = readSavedCustom();
        updateCustomButton();
        bindEvents();
        loadLevel(0);
        requestAnimationFrame(tick);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
