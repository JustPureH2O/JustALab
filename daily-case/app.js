/*!
 * Daily Case — UI controller: logic grids, timer, answer flow, sharing,
 * persistence and archive navigation.
 */
(function () {
    'use strict';

    const E = window.DailyCaseEngine;
    const STORIES = window.DAILY_CASE_STORIES || [];

    const STORAGE_KEY = 'daily-case-v1';
    const SHARE_URL = 'https://lab.justpureh2o.cn/daily-case/';
    const MAX_DAYS = 90;
    const ARCHIVE_DAYS = 14;
    const CELL_COUNT = 48;
    const CELL_STATE_NAMES = ['空白', '已排除', '已确认'];
    const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const CAT_COLORS = ['#3d5a80', '#9a6a2f', '#7a4b6e'];
    const AVATAR_COLORS = ['#d8c7a8', '#b7c8bb', '#d9b9ad', '#b9c4d8'];
    const SPARK_COLORS = ['#b0402f', '#2f5d54', '#b98a3d', '#3d5a80', '#f3efe4'];

    const audio = { ctx: null, muted: false };

    const state = {
        todayStr: '',
        dateStr: '',
        puzzle: null,
        solutionMarks: null,
        marks: new Array(CELL_COUNT).fill(0),
        history: [],
        solved: false,
        mistakes: 0,
        hints: 0,
        wrongAnswers: [],
        elapsedMs: 0,
        timerRunning: false,
        lastTick: 0,
        selectedAnswer: null,
        autoCross: true,
        saved: { days: {}, prefs: { autoCross: true, muted: false } },
        flashWrong: new Set(),
        flashHinted: null,
        overlayOpen: false,
        overlayToken: 0,
        reducedMotion: false,
        cellEls: [],
        timerTicks: 0
    };

    const dom = {};
    let flashWrongTimer = null;
    let flashHintTimer = null;
    let shakeTimer = null;
    let overlayTimer = null;

    /* ---------------------------------------------------------------------
     * DOM cache
     * ------------------------------------------------------------------- */

    function cacheDom() {
        const ids = [
            'sound', 'case-date', 'case-weekday', 'case-title', 'case-tag', 'case-no', 'case-meta',
            'prev-case', 'next-case', 'case-shell', 'case-kicker', 'case-intro', 'case-question',
            'evidence-count', 'clue-list', 'autocross', 'grids', 'overlay', 'overlay-kicker',
            'overlay-title', 'overlay-copy', 'overlay-tags', 'overlay-actions', 'sparks',
            'case-status-text', 'case-status-pill', 'stat-time', 'stat-mistakes', 'stat-hints',
            'stat-streak', 'stat-solved', 'stat-best', 'answer-question', 'answer-meta', 'answer-options',
            'submit-answer', 'answer-feedback', 'solved-actions', 'verdict-text', 'share',
            'undo', 'clear', 'hint', 'check', 'archive', 'random-case', 'today-case', 'toast'
        ];
        for (const id of ids) {
            dom[id.replace(/-([a-z])/g, function (_, ch) { return ch.toUpperCase(); })] = document.getElementById(id);
        }
        dom.answerCard = document.querySelector('.answer-card');
    }

    /* ---------------------------------------------------------------------
     * Small helpers
     * ------------------------------------------------------------------- */

    function pad2(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function formatTime(ms) {
        const total = Math.max(0, Math.floor((ms || 0) / 1000));
        const h = Math.floor(total / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;
        if (h > 0) return h + ':' + pad2(m) + ':' + pad2(s);
        return pad2(m) + ':' + pad2(s);
    }

    function formatCaseNo(n) {
        if (!Number.isFinite(n)) return '----';
        return n > 0 ? String(n).padStart(4, '0') : String(n);
    }

    function dateKeyFromLocal(date) {
        return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
    }

    function todayKey() {
        return dateKeyFromLocal(new Date());
    }

    function localDateFromKey(key) {
        const p = key.split('-').map(Number);
        return new Date(p[0], p[1] - 1, p[2], 12, 0, 0, 0);
    }

    function addDaysKey(key, delta) {
        const dt = localDateFromKey(key);
        dt.setDate(dt.getDate() + delta);
        return dateKeyFromLocal(dt);
    }

    function formatDateCN(key) {
        const p = key.split('-').map(Number);
        return p[0] + ' 年 ' + p[1] + ' 月 ' + p[2] + ' 日';
    }

    function weekdayCN(key) {
        return WEEKDAYS[localDateFromKey(key).getDay()];
    }

    function shortDate(key) {
        const p = key.split('-').map(Number);
        return p[1] + '/' + p[2];
    }

    function scrollToGame() {
        const game = document.querySelector('.game');
        if (!game) return;
        const top = game.getBoundingClientRect().top + window.scrollY - 18;
        window.scrollTo({ top: Math.max(0, top), behavior: state.reducedMotion ? 'auto' : 'smooth' });
    }

    function toast(message) {
        if (!dom.toast) return;
        dom.toast.textContent = message;
        dom.toast.classList.add('is-show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(function () {
            dom.toast.classList.remove('is-show');
        }, 2400);
    }

    function setFeedback(text, cls) {
        if (!dom.answerFeedback) return;
        dom.answerFeedback.textContent = text || '';
        dom.answerFeedback.className = 'answer-feedback' + (cls ? ' is-' + cls : '');
    }

    /* ---------------------------------------------------------------------
     * Persistence
     * ------------------------------------------------------------------- */

    function defaultDayRecord() {
        return {
            marks: new Array(CELL_COUNT).fill(0),
            solved: false,
            timeMs: 0,
            mistakes: 0,
            hints: 0,
            wrongAnswers: []
        };
    }

    function defaultSaved() {
        return { days: {}, prefs: { autoCross: true, muted: false } };
    }

    function sanitizeMarks(input) {
        const out = new Array(CELL_COUNT).fill(0);
        if (Array.isArray(input)) {
            for (let i = 0; i < CELL_COUNT; i++) {
                const v = input[i];
                if (v === 1 || v === 2) out[i] = v;
            }
        }
        return out;
    }

    function loadSaved() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultSaved();
            const parsed = JSON.parse(raw);
            const saved = defaultSaved();
            if (parsed && typeof parsed === 'object') {
                if (parsed.prefs && typeof parsed.prefs === 'object') {
                    saved.prefs.autoCross = parsed.prefs.autoCross !== false;
                    saved.prefs.muted = !!parsed.prefs.muted;
                }
                if (parsed.days && typeof parsed.days === 'object') {
                    for (const key of Object.keys(parsed.days)) {
                        if (!E.isDateString(key)) continue;
                        const rec = parsed.days[key];
                        if (!rec || typeof rec !== 'object') continue;
                        saved.days[key] = {
                            marks: sanitizeMarks(rec.marks),
                            solved: !!rec.solved,
                            timeMs: Number.isFinite(rec.timeMs) ? Math.max(0, rec.timeMs) : 0,
                            mistakes: Number.isFinite(rec.mistakes) ? Math.max(0, Math.floor(rec.mistakes)) : 0,
                            hints: Number.isFinite(rec.hints) ? Math.max(0, Math.floor(rec.hints)) : 0,
                            wrongAnswers: Array.isArray(rec.wrongAnswers)
                                ? rec.wrongAnswers.filter(function (x) { return Number.isInteger(x) && x >= 0 && x < 4; })
                                : []
                        };
                    }
                }
            }
            return saved;
        } catch (error) {
            return defaultSaved();
        }
    }

    function saveAll() {
        try {
            const keys = Object.keys(state.saved.days).sort();
            if (keys.length > MAX_DAYS) {
                const remove = keys.slice(0, keys.length - MAX_DAYS);
                for (const key of remove) delete state.saved.days[key];
            }
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
        } catch (error) {
            /* localStorage may be unavailable on some file:// contexts. */
        }
    }

    function getDayRecord(key) {
        let rec = state.saved.days[key];
        if (!rec) {
            rec = defaultDayRecord();
            state.saved.days[key] = rec;
        }
        return rec;
    }

    function persistCurrentDay() {
        if (!state.puzzle || !state.dateStr) return;
        accumulateTimer(true);
        const rec = getDayRecord(state.dateStr);
        rec.marks = state.marks.slice();
        rec.solved = state.solved;
        rec.timeMs = Math.round(state.elapsedMs);
        rec.mistakes = state.mistakes;
        rec.hints = state.hints;
        rec.wrongAnswers = state.wrongAnswers.slice();
        rec.updatedAt = Date.now();
        saveAll();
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
            gain.gain.exponentialRampToValueAtTime(volume || 0.028, t + 0.016);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + duration + 0.02);
        } catch (error) {
            /* ignore audio errors */
        }
    }

    function playMark(prev, next) {
        if (audio.muted) return;
        if (next === 1) {
            tone(250, 0.045, 0, 'triangle', 0.014);
        } else if (next === 2) {
            tone(560, 0.07, 0, 'sine', 0.022);
            tone(840, 0.07, 0.04, 'sine', 0.012);
        } else {
            tone(210, 0.045, 0, 'sine', 0.01);
        }
    }

    function playUndo() {
        if (audio.muted) return;
        tone(310, 0.06, 0, 'triangle', 0.012);
    }

    function playHint() {
        if (audio.muted) return;
        tone(659.25, 0.09, 0, 'sine', 0.02);
        tone(880, 0.11, 0.06, 'sine', 0.015);
    }

    function playError() {
        if (audio.muted) return;
        tone(196, 0.16, 0, 'triangle', 0.028);
        tone(155.56, 0.24, 0.1, 'sine', 0.02);
    }

    function playCheckOk() {
        if (audio.muted) return;
        tone(740, 0.07, 0, 'sine', 0.016);
    }

    function playWin() {
        if (audio.muted) return;
        [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach(function (note, i) {
            tone(note, 0.21, i * 0.085, 'sine', 0.034);
        });
    }

    function updateSoundButton() {
        if (!dom.sound) return;
        dom.sound.textContent = audio.muted ? '音效 关' : '音效 开';
        dom.sound.setAttribute('aria-pressed', audio.muted ? 'false' : 'true');
        dom.sound.title = audio.muted ? '开启音效' : '关闭音效';
    }

    /* ---------------------------------------------------------------------
     * Rendering
     * ------------------------------------------------------------------- */

    function renderHeader() {
        const p = state.puzzle;
        const isToday = state.dateStr === state.todayStr;
        dom.caseDate.textContent = formatDateCN(state.dateStr);
        dom.caseWeekday.textContent = weekdayCN(state.dateStr);
        dom.caseTitle.textContent = p.title;
        dom.caseTag.textContent = isToday ? '今日案卷' : '往期案卷';
        dom.caseNo.textContent = 'No. ' + formatCaseNo(p.caseNo);
        dom.caseMeta.textContent = p.difficulty + ' · ' + p.clueCount + ' 条证词';
        dom.caseKicker.textContent = p.kicker;
        dom.caseIntro.textContent = p.intro;
        dom.caseQuestion.textContent = p.question.text;
        dom.evidenceCount.textContent = p.clueCount + ' 条';
        dom.answerQuestion.textContent = p.question.text;
        dom.answerMeta.textContent = '选一个人';
        dom.answerFeedback.hidden = false;
        dom.share.textContent = '分享战绩';
    }

    function renderClues() {
        let html = '';
        for (const clue of state.puzzle.clues) {
            html += '<li class="clue-item"><b class="clue-no">' + pad2(clue.id) + '</b>' +
                '<span class="clue-text">' + escapeHtml(clue.text) + '</span></li>';
        }
        dom.clueList.innerHTML = html;
    }

    function renderGrids() {
        const p = state.puzzle;
        let html = '';
        for (let c = 0; c < 3; c++) {
            const cat = p.categories[c];
            const color = CAT_COLORS[c] || '#2f5d54';
            html += '<section class="logic-block" style="--cat-color:' + color + '" aria-labelledby="cat-title-' + c + '">' +
                '<div class="logic-head"><span class="cat-dot" aria-hidden="true"></span>' +
                '<h4 id="cat-title-' + c + '">' + escapeHtml(cat.title) + '</h4>' +
                '<small>人物 × ' + escapeHtml(cat.title) + '</small></div>' +
                '<table class="logic-table"><caption class="sr-only">人物与' + escapeHtml(cat.title) + '的排除表</caption><thead><tr>' +
                '<th class="corner" scope="col">人物</th>';
            for (let v = 0; v < 4; v++) {
                html += '<th scope="col">' + escapeHtml(cat.values[v]) + '</th>';
            }
            html += '</tr></thead><tbody>';
            for (let person = 0; person < 4; person++) {
                html += '<tr><th scope="row">' + escapeHtml(p.people[person]) + '</th>';
                for (let v = 0; v < 4; v++) {
                    const idx = (c * 4 + person) * 4 + v;
                    html += '<td><button type="button" class="grid-cell" data-idx="' + idx + '"></button></td>';
                }
                html += '</tr>';
            }
            html += '</tbody></table></section>';
        }
        dom.grids.innerHTML = html;
        state.cellEls = new Array(CELL_COUNT);
        const buttons = dom.grids.querySelectorAll('.grid-cell');
        for (const btn of buttons) {
            state.cellEls[Number(btn.getAttribute('data-idx'))] = btn;
        }
        refreshAllCells();
    }

    function describeIndex(idx) {
        const c = Math.floor(idx / 16);
        const rem = idx % 16;
        const person = Math.floor(rem / 4);
        const value = rem % 4;
        return {
            cat: c,
            person: person,
            value: value,
            text: state.puzzle.people[person] + ' — ' + state.puzzle.categories[c].values[value]
        };
    }

    function refreshCell(idx) {
        const btn = state.cellEls[idx];
        if (!btn) return;
        const mark = state.marks[idx] || 0;
        let cls = 'grid-cell';
        if (mark === 1) cls += ' is-x';
        else if (mark === 2) cls += ' is-o';
        if (state.flashWrong && state.flashWrong.has(idx)) cls += ' is-wrong-mark';
        if (state.flashHinted === idx) cls += ' is-hinted';
        btn.className = cls;
        btn.textContent = mark === 1 ? '✗' : mark === 2 ? '✓' : '';
        btn.disabled = state.solved;
        const info = describeIndex(idx);
        let label = info.text + '：' + CELL_STATE_NAMES[mark];
        if (!state.solved) {
            if (mark === 0) label += '。点击标记为排除。';
            else if (mark === 1) label += '。点击标记为确认。';
            else label += '。点击清空。';
        } else {
            label += '（案件已结案）';
        }
        btn.setAttribute('aria-label', label);
    }

    function refreshAllCells() {
        for (let i = 0; i < CELL_COUNT; i++) refreshCell(i);
    }

    function clearFlashes() {
        if (flashWrongTimer) {
            clearTimeout(flashWrongTimer);
            flashWrongTimer = null;
        }
        if (flashHintTimer) {
            clearTimeout(flashHintTimer);
            flashHintTimer = null;
        }
        if (state.flashWrong && state.flashWrong.size) {
            const list = Array.from(state.flashWrong);
            state.flashWrong.clear();
            for (const idx of list) refreshCell(idx);
        }
        if (state.flashHinted != null) {
            const idx = state.flashHinted;
            state.flashHinted = null;
            refreshCell(idx);
        }
    }

    function updateAutoCrossUI() {
        dom.autocross.setAttribute('aria-pressed', state.autoCross ? 'true' : 'false');
        const b = dom.autocross.querySelector('b');
        if (b) b.textContent = state.autoCross ? '开' : '关';
    }

    function updateStatusUI() {
        dom.caseStatusText.textContent = state.solved ? '已结案' : '调查中';
        dom.caseStatusPill.textContent = state.solved ? 'CASE CLOSED' : '进行中';
        dom.caseStatusPill.classList.toggle('is-closed', state.solved);
    }

    function computeStreak() {
        const days = state.saved.days;
        function solvedOn(key) {
            return !!(days[key] && days[key].solved);
        }
        let cursor = state.todayStr;
        if (!solvedOn(cursor)) cursor = addDaysKey(cursor, -1);
        let streak = 0;
        while (solvedOn(cursor)) {
            streak++;
            cursor = addDaysKey(cursor, -1);
        }
        return streak;
    }

    function computeTotals() {
        let count = 0;
        let best = null;
        const days = state.saved.days;
        for (const key of Object.keys(days)) {
            const rec = days[key];
            if (!rec || !rec.solved) continue;
            count++;
            if (Number.isFinite(rec.timeMs) && (best == null || rec.timeMs < best)) best = rec.timeMs;
        }
        return { count: count, best: best };
    }

    function updateStatsUI() {
        dom.statTime.textContent = formatTime(state.elapsedMs);
        dom.statMistakes.textContent = String(state.mistakes);
        dom.statHints.textContent = String(state.hints);
        const streak = computeStreak();
        dom.statStreak.textContent = streak + ' 天';
        const totals = computeTotals();
        dom.statSolved.textContent = '已结案 ' + totals.count + ' 件';
        dom.statBest.textContent = totals.best != null ? '最佳 ' + formatTime(totals.best) : '最佳 --';
    }

    function updateControls() {
        const emptyGrid = state.marks.every(function (m) { return m === 0; });
        dom.undo.disabled = state.solved || state.history.length === 0;
        dom.clear.disabled = state.solved || emptyGrid;
        dom.hint.disabled = state.solved;
        dom.check.disabled = state.solved;
        dom.submitAnswer.disabled = state.solved || state.selectedAnswer == null;
        dom.prevCase.disabled = false;
        dom.nextCase.disabled = state.dateStr >= state.todayStr;
        dom.todayCase.disabled = state.dateStr === state.todayStr;
    }

    function renderAnswerOptionsHTML() {
        const p = state.puzzle;
        let html = '';
        for (let i = 0; i < 4; i++) {
            const wrong = state.wrongAnswers.indexOf(i) !== -1;
            const selected = state.selectedAnswer === i;
            html += '<button type="button" class="answer-option' + (selected ? ' is-selected' : '') +
                (wrong ? ' is-wrong' : '') + '" data-person="' + i + '" aria-pressed="' + (selected ? 'true' : 'false') + '"' +
                (wrong ? ' disabled' : '') + '>' +
                '<span class="answer-avatar" style="--av:' + AVATAR_COLORS[i] + '" aria-hidden="true">' +
                escapeHtml(p.people[i].slice(0, 1)) + '</span>' +
                '<span class="answer-name">' + escapeHtml(p.people[i]) + '</span></button>';
        }
        dom.answerOptions.innerHTML = html;
        dom.answerOptions.hidden = false;
        dom.submitAnswer.hidden = false;
        dom.submitAnswer.disabled = state.selectedAnswer == null;
        dom.answerMeta.textContent = state.wrongAnswers.length
            ? '还剩 ' + (4 - state.wrongAnswers.length) + ' 人'
            : '选一个人';
    }

    function renderAnswerCard() {
        if (state.solved) {
            dom.answerOptions.hidden = true;
            dom.submitAnswer.hidden = true;
            dom.answerFeedback.hidden = true;
            dom.solvedActions.hidden = false;
            dom.answerMeta.textContent = '已结案';
            dom.verdictText.textContent = state.puzzle.question.verdict;
            return;
        }
        dom.answerFeedback.hidden = false;
        dom.solvedActions.hidden = true;
        renderAnswerOptionsHTML();
    }

    function selectAnswer(person) {
        if (state.solved) return;
        if (state.wrongAnswers.indexOf(person) !== -1) return;
        state.selectedAnswer = state.selectedAnswer === person ? null : person;
        setFeedback('', '');
        const buttons = dom.answerOptions.querySelectorAll('.answer-option');
        for (const btn of buttons) {
            const idx = Number(btn.getAttribute('data-person'));
            const selected = state.selectedAnswer === idx;
            btn.classList.toggle('is-selected', selected);
            btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
        }
        dom.submitAnswer.disabled = state.selectedAnswer == null;
    }

    function renderArchive() {
        const today = state.todayStr;
        const keys = [];
        for (let i = 0; i < ARCHIVE_DAYS; i++) keys.push(addDaysKey(today, -i));
        if (keys.indexOf(state.dateStr) === -1) keys.unshift(state.dateStr);
        let html = '';
        for (const key of keys) {
            const rec = state.saved.days[key];
            const solved = !!(rec && rec.solved);
            const hasProgress = !solved && rec && (
                (Array.isArray(rec.marks) && rec.marks.some(function (m) { return m !== 0; })) ||
                (rec.mistakes || 0) > 0 || (rec.hints || 0) > 0 || (rec.timeMs || 0) > 1500
            );
            const isToday = key === today;
            const active = key === state.dateStr;
            let status;
            if (isToday) status = solved ? '今日 · 已结案' : '今日案卷';
            else status = solved ? '已结案' : hasProgress ? '调查中' : '未调查';
            html += '<button type="button" class="case-chip' + (active ? ' is-active' : '') +
                (solved ? ' is-done' : '') + (hasProgress ? ' is-progress' : '') +
                (isToday ? ' is-today' : '') + '" data-date="' + key + '">' +
                '<b>' + shortDate(key) + '</b>' +
                '<span>' + weekdayCN(key) + '</span>' +
                '<small>' + status + '</small></button>';
        }
        dom.archive.innerHTML = html;
        const activeChip = dom.archive.querySelector('.case-chip.is-active');
        if (activeChip && dom.archive.scrollWidth > dom.archive.clientWidth + 4) {
            const target = activeChip.offsetLeft - (dom.archive.clientWidth - activeChip.offsetWidth) / 2;
            dom.archive.scrollLeft = Math.max(0, target);
        }
    }

    /* ---------------------------------------------------------------------
     * Timer
     * ------------------------------------------------------------------- */

    function accumulateTimer(force) {
        if (!state.timerRunning || state.solved) return;
        if (!force && typeof document !== 'undefined' && document.hidden) return;
        const now = performance.now();
        const dt = now - state.lastTick;
        if (dt > 0) state.elapsedMs += dt;
        state.lastTick = now;
    }

    function onTimerTick() {
        if (!state.puzzle || state.solved || !state.timerRunning) return;
        if (document.hidden) return;
        accumulateTimer();
        dom.statTime.textContent = formatTime(state.elapsedMs);
        state.timerTicks++;
        if (state.timerTicks % 20 === 0) persistCurrentDay();
    }

    /* ---------------------------------------------------------------------
     * Loading a date
     * ------------------------------------------------------------------- */

    function loadDate(dateStr, options) {
        if (!E.isDateString(dateStr)) return;
        let puzzle;
        try {
            puzzle = E.generate(dateStr, STORIES);
        } catch (error) {
            console.error(error);
            toast('这一天的案卷生成失败了。');
            return;
        }
        if (state.puzzle && state.dateStr === dateStr) {
            closeOverlay();
            return;
        }
        if (state.puzzle) persistCurrentDay();
        clearTimeout(overlayTimer);
        overlayTimer = null;
        clearFlashes();
        clearTimeout(shakeTimer);
        if (dom.answerCard) dom.answerCard.classList.remove('is-shaking');
        closeOverlay();

        state.dateStr = dateStr;
        state.puzzle = puzzle;
        state.solutionMarks = E.solutionMarks(puzzle);
        const rec = getDayRecord(dateStr);
        state.marks = sanitizeMarks(rec.marks);
        state.solved = !!rec.solved;
        if (state.solved) state.marks = state.solutionMarks.slice();
        state.mistakes = Number.isFinite(rec.mistakes) ? Math.max(0, rec.mistakes) : 0;
        state.hints = Number.isFinite(rec.hints) ? Math.max(0, rec.hints) : 0;
        state.wrongAnswers = Array.isArray(rec.wrongAnswers)
            ? rec.wrongAnswers.filter(function (x) { return Number.isInteger(x) && x >= 0 && x < 4; })
            : [];
        state.elapsedMs = Number.isFinite(rec.timeMs) ? Math.max(0, rec.timeMs) : 0;
        state.history = [];
        state.selectedAnswer = null;
        state.flashWrong = new Set();
        state.flashHinted = null;
        state.timerRunning = !state.solved;
        state.lastTick = performance.now();
        state.timerTicks = 0;
        state.overlayOpen = false;

        renderHeader();
        renderClues();
        renderGrids();
        renderAnswerCard();
        updateAutoCrossUI();
        setFeedback('', '');
        updateStatusUI();
        updateStatsUI();
        updateControls();
        renderArchive();
        dom.share.textContent = '分享战绩';
    }

    /* ---------------------------------------------------------------------
     * Grid actions
     * ------------------------------------------------------------------- */

    function pushHistory() {
        state.history.push(state.marks.slice());
        if (state.history.length > 120) state.history.shift();
    }

    function applyAutoCross(idx, changed) {
        const c = Math.floor(idx / 16);
        const rem = idx % 16;
        const person = Math.floor(rem / 4);
        const value = rem % 4;
        function crossCell(i) {
            if (state.marks[i] !== 1) {
                state.marks[i] = 1;
                changed.push(i);
            }
        }
        for (let v = 0; v < 4; v++) {
            if (v !== value) crossCell((c * 4 + person) * 4 + v);
        }
        for (let p = 0; p < 4; p++) {
            if (p !== person) crossCell((c * 4 + p) * 4 + value);
        }
    }

    function refreshCells(indices) {
        for (const idx of indices) refreshCell(idx);
    }

    function cycleCell(idx) {
        if (state.solved) return;
        if (!(idx >= 0 && idx < CELL_COUNT)) return;
        const prev = state.marks[idx] || 0;
        const next = prev === 0 ? 1 : prev === 1 ? 2 : 0;
        clearFlashes();
        setFeedback('', '');
        pushHistory();
        state.marks[idx] = next;
        const changed = [idx];
        if (next === 2 && state.autoCross) applyAutoCross(idx, changed);
        refreshCells(changed);
        playMark(prev, next);
        persistCurrentDay();
        updateControls();
    }

    function undo() {
        if (state.solved || !state.history.length) return;
        clearFlashes();
        setFeedback('', '');
        state.marks = state.history.pop();
        refreshAllCells();
        playUndo();
        persistCurrentDay();
        updateControls();
    }

    function clearGrid() {
        if (state.solved) return;
        if (state.marks.every(function (m) { return m === 0; })) {
            toast('表格已经是空的。');
            return;
        }
        clearFlashes();
        setFeedback('', '');
        pushHistory();
        state.marks.fill(0);
        refreshAllCells();
        playUndo();
        persistCurrentDay();
        updateControls();
        toast('表格已清空，点“撤销”可以恢复。');
    }

    function toggleAutoCross() {
        state.autoCross = !state.autoCross;
        state.saved.prefs.autoCross = state.autoCross;
        updateAutoCrossUI();
        saveAll();
        tone(state.autoCross ? 620 : 420, 0.06, 0, 'sine', 0.014);
        toast(state.autoCross ? '已开启自动排除：打勾会自动划掉同行同列。' : '已关闭自动排除：打勾不再自动划叉。');
    }

    function findWrongChecks() {
        const out = [];
        for (let i = 0; i < CELL_COUNT; i++) {
            if (state.marks[i] === 2 && state.solutionMarks[i] !== 2) out.push(i);
        }
        return out;
    }

    function flashWrongCells(indices) {
        const list = indices.slice();
        state.flashWrong = new Set(list);
        refreshCells(list);
        if (flashWrongTimer) clearTimeout(flashWrongTimer);
        flashWrongTimer = setTimeout(function () {
            flashWrongTimer = null;
            for (const idx of list) {
                state.flashWrong.delete(idx);
                refreshCell(idx);
            }
        }, 900);
    }

    function checkGrid() {
        if (state.solved) return;
        clearFlashes();
        const wrong = findWrongChecks();
        const checkCount = state.marks.filter(function (m) { return m === 2; }).length;
        if (wrong.length) {
            flashWrongCells(wrong);
            setFeedback('有 ' + wrong.length + ' 个确认与线索矛盾（已标红），再推一遍。', 'error');
            toast('发现 ' + wrong.length + ' 个矛盾的确认。');
            playError();
        } else if (checkCount === 0) {
            setFeedback('还没有打勾的结论。先排除，再确认。', '');
        } else {
            setFeedback('目前已打勾的 ' + checkCount + ' 个结论都与真相一致。', 'ok');
            toast('已确认的 ' + checkCount + ' 个结论都正确。');
            playCheckOk();
        }
    }

    function giveHint() {
        if (state.solved) return;
        clearFlashes();
        const candidates = [];
        for (let i = 0; i < CELL_COUNT; i++) {
            if (state.solutionMarks[i] === 2 && state.marks[i] !== 2) candidates.push(i);
        }
        if (!candidates.length) {
            const wrong = findWrongChecks();
            if (wrong.length) {
                flashWrongCells(wrong);
                setFeedback('表里还有矛盾的确认，先修正标红的格子。', 'error');
            } else {
                setFeedback('所有正确的组合都已经确认了，可以直接提交答案。', 'ok');
                toast('表格已经全部推出来了，提交答案吧。');
            }
            return;
        }
        const idx = candidates[Math.floor(Math.random() * candidates.length)];
        pushHistory();
        setFeedback('', '');
        state.marks[idx] = 2;
        const changed = [idx];
        if (state.autoCross) applyAutoCross(idx, changed);
        state.hints++;
        state.flashHinted = idx;
        refreshCells(changed);
        playHint();
        if (flashHintTimer) clearTimeout(flashHintTimer);
        flashHintTimer = setTimeout(function () {
            flashHintTimer = null;
            if (state.flashHinted === idx) {
                state.flashHinted = null;
                refreshCell(idx);
            }
        }, 1100);
        persistCurrentDay();
        updateStatsUI();
        updateControls();
        toast('提示已确认一格：' + describeIndex(idx).text + '。');
    }

    /* ---------------------------------------------------------------------
     * Answer / solve / overlay / sharing
     * ------------------------------------------------------------------- */

    function submitAnswer() {
        if (state.solved || state.selectedAnswer == null) return;
        const person = state.selectedAnswer;
        const q = state.puzzle.question;
        if (person === q.answerPerson) {
            solveCase();
            return;
        }
        if (state.wrongAnswers.indexOf(person) === -1) state.wrongAnswers.push(person);
        state.mistakes++;
        state.selectedAnswer = null;
        clearFlashes();
        persistCurrentDay();
        updateStatsUI();
        renderAnswerCard();
        updateControls();
        setFeedback('不是' + state.puzzle.people[person] + '——再对照一下线索。', 'error');
        playError();
        if (dom.answerCard) {
            dom.answerCard.classList.remove('is-shaking');
            void dom.answerCard.offsetWidth;
            dom.answerCard.classList.add('is-shaking');
            clearTimeout(shakeTimer);
            shakeTimer = setTimeout(function () {
                dom.answerCard.classList.remove('is-shaking');
            }, 460);
        }
    }

    function solveCase() {
        if (state.solved) return;
        accumulateTimer(true);
        state.timerRunning = false;
        state.solved = true;
        state.selectedAnswer = state.puzzle.question.answerPerson;
        clearFlashes();
        if (dom.answerCard) dom.answerCard.classList.remove('is-shaking');
        state.marks = state.solutionMarks.slice();
        state.history = [];
        persistCurrentDay();
        playWin();
        updateStatsUI();
        updateStatusUI();
        refreshAllCells();
        renderAnswerCard();
        updateControls();
        renderArchive();
        const token = ++state.overlayToken;
        if (overlayTimer) clearTimeout(overlayTimer);
        overlayTimer = setTimeout(function () {
            overlayTimer = null;
            if (token === state.overlayToken && state.solved) showOverlay();
        }, 520);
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
        for (let i = 0; i < count; i++) {
            const spark = document.createElement('span');
            spark.className = 'spark';
            const angle = Math.random() * Math.PI * 2;
            const dist = 70 + Math.random() * 180;
            spark.style.setProperty('--x', (12 + Math.random() * 76).toFixed(1) + '%');
            spark.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(0) + 'px');
            spark.style.setProperty('--dy', (Math.sin(angle) * dist - 24).toFixed(0) + 'px');
            spark.style.setProperty('--c', SPARK_COLORS[i % SPARK_COLORS.length]);
            spark.style.setProperty('--s', (3 + Math.random() * 5).toFixed(1) + 'px');
            spark.style.setProperty('--r', (Math.random() * 360).toFixed(0) + 'deg');
            spark.style.setProperty('--d', (Math.random() * 130).toFixed(0) + 'ms');
            dom.sparks.appendChild(spark);
        }
    }

    function showOverlay() {
        const p = state.puzzle;
        const rec = getDayRecord(state.dateStr);
        const streak = computeStreak();
        dom.overlayActions.innerHTML = '';
        dom.overlayKicker.textContent = 'CASE CLOSED';
        dom.overlayTitle.textContent = '案子结了';
        dom.overlayCopy.innerHTML = escapeHtml(p.question.verdict) + ' 用时 <strong>' +
            formatTime(rec.timeMs) + '</strong>，误判 <strong>' + state.mistakes + '</strong> 次' +
            (state.hints > 0 ? '，提示 <strong>' + state.hints + '</strong> 次' : '') + '。';
        dom.overlayTags.textContent = '每日一案 No. ' + formatCaseNo(p.caseNo) + ' · ' + shortDate(state.dateStr) +
            ' · 连胜 ' + streak + ' 天';
        const shareBtn = addOverlayButton('分享战绩', 'btn btn--accent', function () { shareResult(shareBtn); });
        addOverlayButton('查看推理表', 'btn btn--ghost', closeOverlay);
        dom.overlay.hidden = false;
        state.overlayOpen = true;
        spawnSparks(22);
        shareBtn.focus({ preventScroll: true });
    }

    function closeOverlay() {
        if (overlayTimer) {
            clearTimeout(overlayTimer);
            overlayTimer = null;
        }
        if (!dom.overlay.hidden) {
            dom.overlay.hidden = true;
            dom.sparks.innerHTML = '';
        }
        const wasOpen = state.overlayOpen;
        state.overlayOpen = false;
        if (wasOpen && state.solved && dom.share) {
            dom.share.focus({ preventScroll: true });
        }
    }

    function buildShareText() {
        const p = state.puzzle;
        const rec = getDayRecord(state.dateStr);
        const streak = computeStreak();
        const time = formatTime(Number.isFinite(rec.timeMs) ? rec.timeMs : state.elapsedMs);
        const lines = [
            '每日一案 No. ' + formatCaseNo(p.caseNo) + ' · ' + shortDate(state.dateStr) + '「' + p.title + '」',
            '✓ 结案 ' + time + ' · 误判 ' + state.mistakes + ' 次 · 提示 ' + state.hints + ' 次' +
                (streak > 0 ? ' · 连胜 ' + streak + ' 天' : ''),
            SHARE_URL
        ];
        return lines.join('\n');
    }

    function fallbackCopy(text) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            ta.style.top = '0';
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, text.length);
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return !!ok;
        } catch (error) {
            return false;
        }
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).then(function () { return true; }, function () {
                return fallbackCopy(text);
            });
        }
        return Promise.resolve(fallbackCopy(text));
    }

    function shareResult(button) {
        const text = buildShareText();
        copyText(text).then(function (ok) {
            if (ok) {
                toast('战绩已复制到剪贴板，去分享吧。');
                if (button) {
                    button.textContent = '已复制 ✓';
                    setTimeout(function () {
                        if (button.isConnected) button.textContent = '分享战绩';
                    }, 1800);
                }
            } else {
                playError();
                toast('复制失败，请手动复制：' + SHARE_URL);
            }
        });
    }

    /* ---------------------------------------------------------------------
     * Navigation
     * ------------------------------------------------------------------- */

    function prevCase() {
        const key = addDaysKey(state.dateStr, -1);
        loadDate(key);
    }

    function nextCase() {
        if (state.dateStr >= state.todayStr) return;
        const key = addDaysKey(state.dateStr, 1);
        if (key > state.todayStr) return;
        loadDate(key);
    }

    function goToday() {
        if (state.dateStr === state.todayStr) return;
        loadDate(state.todayStr);
        scrollToGame();
    }

    function randomPastCase() {
        const offset = 1 + Math.floor(Math.random() * 364);
        const key = addDaysKey(state.todayStr, -offset);
        loadDate(key);
        scrollToGame();
        if (state.dateStr === key && state.puzzle) {
            toast('已调出 ' + shortDate(key) + ' 的旧案「' + state.puzzle.title + '」。');
        }
    }

    /* ---------------------------------------------------------------------
     * Events
     * ------------------------------------------------------------------- */

    function bindEvents() {
        dom.sound.addEventListener('click', function () {
            audio.muted = !audio.muted;
            state.saved.prefs.muted = audio.muted;
            updateSoundButton();
            saveAll();
            if (!audio.muted) tone(620, 0.08, 0, 'sine', 0.022);
        });

        dom.prevCase.addEventListener('click', prevCase);
        dom.nextCase.addEventListener('click', nextCase);
        dom.todayCase.addEventListener('click', goToday);
        dom.randomCase.addEventListener('click', randomPastCase);

        dom.grids.addEventListener('click', function (ev) {
            const btn = ev.target && ev.target.closest ? ev.target.closest('.grid-cell') : null;
            if (!btn || state.solved) return;
            cycleCell(Number(btn.getAttribute('data-idx')));
        });

        dom.grids.addEventListener('keydown', function (ev) {
            const btn = ev.target && ev.target.closest ? ev.target.closest('.grid-cell') : null;
            if (!btn) return;
            const idx = Number(btn.getAttribute('data-idx'));
            const c = Math.floor(idx / 16);
            const rem = idx % 16;
            const person = Math.floor(rem / 4);
            const value = rem % 4;
            let np = person;
            let nv = value;
            if (ev.key === 'ArrowUp') np = Math.max(0, person - 1);
            else if (ev.key === 'ArrowDown') np = Math.min(3, person + 1);
            else if (ev.key === 'ArrowLeft') nv = Math.max(0, value - 1);
            else if (ev.key === 'ArrowRight') nv = Math.min(3, value + 1);
            else return;
            ev.preventDefault();
            const target = state.cellEls[(c * 4 + np) * 4 + nv];
            if (target && !target.disabled) target.focus();
        });

        dom.answerOptions.addEventListener('click', function (ev) {
            const btn = ev.target && ev.target.closest ? ev.target.closest('.answer-option') : null;
            if (!btn || btn.disabled) return;
            selectAnswer(Number(btn.getAttribute('data-person')));
        });
        dom.submitAnswer.addEventListener('click', submitAnswer);
        dom.share.addEventListener('click', function () { shareResult(dom.share); });

        dom.undo.addEventListener('click', undo);
        dom.clear.addEventListener('click', clearGrid);
        dom.hint.addEventListener('click', giveHint);
        dom.check.addEventListener('click', checkGrid);
        dom.autocross.addEventListener('click', toggleAutoCross);

        dom.archive.addEventListener('click', function (ev) {
            const chip = ev.target && ev.target.closest ? ev.target.closest('.case-chip') : null;
            if (!chip) return;
            const key = chip.getAttribute('data-date');
            if (!key) return;
            loadDate(key);
            scrollToGame();
        });

        dom.overlay.addEventListener('click', function (ev) {
            if (ev.target === dom.overlay) closeOverlay();
        });

        document.addEventListener('keydown', function (ev) {
            if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
            const target = ev.target;
            if (target && target.closest && target.closest('input, textarea, select')) return;

            if (ev.key === 'Escape') {
                if (state.overlayOpen) {
                    ev.preventDefault();
                    closeOverlay();
                }
                return;
            }
            if (state.overlayOpen) return;

            const key = ev.key.toLowerCase();
            if (key === 'u') {
                if (!dom.undo.disabled) {
                    ev.preventDefault();
                    undo();
                }
            } else if (key === 'r') {
                if (!dom.clear.disabled) {
                    ev.preventDefault();
                    clearGrid();
                }
            } else if (key === 'h') {
                if (!dom.hint.disabled) {
                    ev.preventDefault();
                    giveHint();
                }
            } else if (key === 'v') {
                if (!dom.check.disabled) {
                    ev.preventDefault();
                    checkGrid();
                }
            }
        });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                accumulateTimer(true);
                persistCurrentDay();
            } else {
                state.lastTick = performance.now();
            }
        });
        window.addEventListener('pagehide', function () {
            accumulateTimer(true);
            persistCurrentDay();
        });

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
        state.todayStr = todayKey();
        state.saved = loadSaved();
        state.autoCross = state.saved.prefs.autoCross !== false;
        audio.muted = !!state.saved.prefs.muted;
        updateSoundButton();

        let initial = state.todayStr;
        try {
            const params = new URLSearchParams(window.location.search);
            const requested = params.get('date');
            if (requested && E.isDateString(requested)) {
                try {
                    E.dayIndexFor(requested);
                    if (requested <= state.todayStr) initial = requested;
                } catch (error) { /* invalid calendar date */ }
            }
        } catch (error) {
            /* URLSearchParams unavailable */
        }

        bindEvents();
        updateAutoCrossUI();
        loadDate(initial);
        setInterval(onTimerTick, 250);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
