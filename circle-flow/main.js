/* ==========================================================================
   Circle Flow · game
   圆盘连线：连接同色方块，铺满整个圆盘
   ========================================================================== */
(function () {
    'use strict';

    var PALETTE = [
        '#c2502c', '#2f6b5f', '#b0862f', '#3c5f86', '#8a5478', '#6f7d3a',
        '#a83b4e', '#2f7d8c', '#8a5a3c', '#5a5aa0', '#c05a86', '#4a6b52'
    ];

    var DIFFS = {
        easy: { n: 8, k: 5, label: '轻松' },
        normal: { n: 10, k: 7, label: '标准' },
        hard: { n: 12, k: 9, label: '困难' },
        expert: { n: 14, k: 12, label: '专家' }
    };

    var canvas = document.getElementById('board');
    var ctx = canvas.getContext('2d');
    var G = { size: 0, cell: 0, ox: 0, oy: 0 };

    var el = {
        time: document.getElementById('stat-time'),
        pairs: document.getElementById('stat-pairs'),
        empty: document.getElementById('stat-empty'),
        best: document.getElementById('stat-best'),
        level: document.getElementById('level-label'),
        hint: document.getElementById('hint-label'),
        win: document.getElementById('win'),
        winTime: document.getElementById('win-time'),
        winNote: document.getElementById('win-note'),
        toast: document.getElementById('toast'),
        diffs: Array.prototype.slice.call(document.querySelectorAll('[data-diff]'))
    };

    var S = null;
    var hover = -1;
    var levelNo = 1;
    var diffKey = 'normal';
    var timerId = 0;
    var toastTimer = 0;
    var animTimer = 0;

    /* ---------------------------------------------------------------- 工具 */

    function fmt(ms) {
        var s = Math.max(0, Math.floor(ms / 1000));
        var m = Math.floor(s / 60);
        s = s % 60;
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }

    function roundRect(c, x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
        c.beginPath();
        if (c.roundRect) {
            c.roundRect(x, y, w, h, r);
        } else {
            c.moveTo(x + r, y);
            c.arcTo(x + w, y, x + w, y + h, r);
            c.arcTo(x + w, y + h, x, y + h, r);
            c.arcTo(x, y + h, x, y, r);
            c.arcTo(x, y, x + w, y, r);
            c.closePath();
        }
    }

    function toast(msg) {
        el.toast.textContent = msg;
        el.toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.toast.classList.remove('show'); }, 2200);
    }

    /* ---------------------------------------------------------------- 状态 */

    function rebuildOwner() {
        var o = S.owner;
        o.fill(-1);
        for (var k = 0; k < S.ends.length; k++) {
            o[S.ends[k].a] = k;
            o[S.ends[k].b] = k;
            var p = S.paths[k];
            for (var i = 0; i < p.length; i++) o[p[i]] = k;
        }
    }

    function isComplete(k) {
        var p = S.paths[k], e = S.ends[k];
        if (p.length < 2) return false;
        var head = p[p.length - 1];
        return (p[0] === e.a && head === e.b) || (p[0] === e.b && head === e.a);
    }

    function countDone() {
        var d = 0;
        for (var k = 0; k < S.paths.length; k++) if (isComplete(k)) d++;
        return d;
    }

    function countEmpty() {
        var e = 0;
        for (var i = 0; i < S.owner.length; i++) if (S.owner[i] < 0) e++;
        return e;
    }

    function pushUndo() {
        S.undo.push(S.paths.map(function (p) { return p.slice(); }));
        if (S.undo.length > 200) S.undo.shift();
    }

    function startTimer() {
        if (S.running || S.won) return;
        S.running = true;
        S.t0 = performance.now() - S.elapsed;
        clearInterval(timerId);
        timerId = setInterval(function () {
            if (!S || !S.running) return;
            S.elapsed = performance.now() - S.t0;
            el.time.textContent = fmt(S.elapsed);
        }, 200);
    }

    function stopTimer() {
        if (!S) return;
        if (S.running) S.elapsed = performance.now() - S.t0;
        S.running = false;
        clearInterval(timerId);
        el.time.textContent = fmt(S.elapsed);
    }

    /* ---------------------------------------------------------------- 渲染 */

    function resize() {
        if (!S) return;
        var rect = canvas.getBoundingClientRect();
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var w = Math.max(1, Math.round(rect.width * dpr));
        var h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var size = rect.width;
        var n = S.grid.n;
        var pad = size * 0.045;
        G.size = size;
        G.cell = (size - pad * 2) / n;
        G.ox = (size - G.cell * n) / 2;
        G.oy = (size - G.cell * n) / 2;
        render();
    }

    function render() {
        if (!S) return;
        var grid = S.grid, n = grid.n;
        var cell = G.cell, ox = G.ox, oy = G.oy, size = G.size;
        var k, i, c;

        ctx.clearRect(0, 0, size, size);

        // 纸面
        ctx.fillStyle = '#f8f3e7';
        ctx.fillRect(0, 0, size, size);

        // 格子（圆盘由这些格子拼出来）
        var gap = Math.max(1, cell * 0.055);
        for (i = 0; i < grid.cells.length; i++) {
            c = grid.cells[i];
            roundRect(ctx, ox + c.x * cell + gap, oy + c.y * cell + gap,
                cell - gap * 2, cell - gap * 2, cell * 0.16);
            ctx.fillStyle = 'rgba(29,27,22,.052)';
            ctx.fill();
        }

        // 路径
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (k = 0; k < S.paths.length; k++) {
            var p = S.paths[k];
            if (p.length < 2) continue;
            ctx.beginPath();
            for (i = 0; i < p.length; i++) {
                c = grid.cells[p[i]];
                var px = ox + (c.x + 0.5) * cell;
                var py = oy + (c.y + 0.5) * cell;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = PALETTE[k % PALETTE.length];
            ctx.lineWidth = Math.max(2, cell * 0.44);
            ctx.stroke();
        }

        // 端点方块
        for (k = 0; k < S.ends.length; k++) {
            var color = PALETTE[k % PALETTE.length];
            var e = S.ends[k];
            for (var side = 0; side < 2; side++) {
                c = grid.cells[side === 0 ? e.a : e.b];
                var cx = ox + (c.x + 0.5) * cell;
                var cy = oy + (c.y + 0.5) * cell;
                var s = cell * 0.66;
                roundRect(ctx, cx - s / 2, cy - s / 2, s, s, cell * 0.2);
                ctx.fillStyle = color;
                ctx.fill();
                roundRect(ctx, cx - s / 2 + cell * 0.105, cy - s / 2 + cell * 0.105,
                    s - cell * 0.21, s - cell * 0.21, cell * 0.11);
                ctx.strokeStyle = 'rgba(248,243,231,.82)';
                ctx.lineWidth = Math.max(1.2, cell * 0.045);
                ctx.stroke();
            }
        }

        // 线头
        if (S.active >= 0) {
            var head = S.paths[S.active];
            c = grid.cells[head[head.length - 1]];
            var hx = ox + (c.x + 0.5) * cell;
            var hy = oy + (c.y + 0.5) * cell;
            ctx.beginPath();
            ctx.arc(hx, hy, cell * 0.14, 0, Math.PI * 2);
            ctx.fillStyle = '#f8f3e7';
            ctx.fill();
            ctx.strokeStyle = PALETTE[S.active % PALETTE.length];
            ctx.lineWidth = Math.max(1.5, cell * 0.05);
            ctx.stroke();
        }

        // hover 提示
        if (hover >= 0 && !S.won && S.owner[hover] < 0) {
            c = grid.cells[hover];
            roundRect(ctx, ox + c.x * cell + gap, oy + c.y * cell + gap,
                cell - gap * 2, cell - gap * 2, cell * 0.16);
            ctx.setLineDash([3, 3]);
            ctx.strokeStyle = 'rgba(29,27,22,.25)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }

    /* ---------------------------------------------------------------- 几何 */

    function cellAt(clientX, clientY) {
        var rect = canvas.getBoundingClientRect();
        var x = clientX - rect.left;
        var y = clientY - rect.top;
        var col = Math.floor((x - G.ox) / G.cell);
        var row = Math.floor((y - G.oy) / G.cell);
        if (col < 0 || row < 0 || col >= S.grid.n || row >= S.grid.n) return -1;
        var idx = S.grid.index.get(row * S.grid.n + col);
        return idx === undefined ? -1 : idx;
    }

    /* ---------------------------------------------------------------- 走子 */

    function prepare(k, from) {
        pushUndo();
        var p = S.paths[k], e = S.ends[k];
        var pos = p.indexOf(from);
        var i;
        if (from === e.a || from === e.b) {
            for (i = 0; i < p.length; i++) {
                if (p[i] !== e.a && p[i] !== e.b) S.owner[p[i]] = -1;
            }
            S.paths[k] = [from];
        } else if (pos > 0) {
            for (i = p.length - 1; i > pos; i--) S.owner[p[i]] = -1;
            p.length = pos + 1;
        } else {
            for (i = 0; i < p.length; i++) {
                if (p[i] !== e.a && p[i] !== e.b) S.owner[p[i]] = -1;
            }
            S.paths[k] = [from];
        }
        rebuildOwner();
        startTimer();
    }

    function step(k, t) {
        var p = S.paths[k];
        var last = p[p.length - 1];
        if (t === last) return false;
        var e = S.ends[k];
        var o, i, pos;

        if (t === e.a || t === e.b) {
            if (p.length < 2 || t === p[0]) return false;
            p.push(t);
            S.owner[t] = k;
            rebuildOwner();
            if (isComplete(k)) S.active = -1;
            return true;
        }

        o = S.owner[t];
        if (o === k) {
            pos = p.indexOf(t);
            if (pos < 0 || pos >= p.length - 1) return false;
            for (i = p.length - 1; i > pos; i--) S.owner[p[i]] = -1;
            p.length = pos + 1;
            rebuildOwner();
            return true;
        }
        if (o !== -1) return false;

        p.push(t);
        S.owner[t] = k;
        return true;
    }

    function dragTo(target) {
        var guard = 0;
        while (S.active >= 0 && guard++ < 96) {
            var k = S.active, p = S.paths[k];
            var last = p[p.length - 1];
            if (last === target) return;
            var lc = S.grid.cells[last], tc = S.grid.cells[target];
            var dx = Math.sign(tc.x - lc.x), dy = Math.sign(tc.y - lc.y);
            var next = -1;
            var cands;
            if (Math.abs(tc.x - lc.x) >= Math.abs(tc.y - lc.y)) {
                cands = [[lc.x + dx, lc.y], [lc.x, lc.y + dy]];
            } else {
                cands = [[lc.x, lc.y + dy], [lc.x + dx, lc.y]];
            }
            for (var ci = 0; ci < cands.length; ci++) {
                var j = S.grid.index.get(cands[ci][1] * S.grid.n + cands[ci][0]);
                if (j !== undefined && S.grid.adj[last].indexOf(j) >= 0) { next = j; break; }
            }
            if (next < 0) return;
            if (!step(k, next)) return;
            if (S.active < 0) return;
        }
    }

    function afterChange() {
        rebuildOwner();
        updateHud();
        render();
        if (!S.won && !S.revealed && countDone() === S.ends.length && countEmpty() === 0) {
            win();
        }
    }

    /* ---------------------------------------------------------------- 计分 */

    function bestKey() { return 'circleflow.best.' + S.diff; }

    function getBest() {
        try {
            var v = JSON.parse(localStorage.getItem(bestKey()));
            return typeof v === 'number' ? v : 0;
        } catch (e) { return 0; }
    }

    function saveBest(seconds) {
        var old = getBest();
        if (!old || seconds < old) {
            try { localStorage.setItem(bestKey(), JSON.stringify(seconds)); } catch (e) { /* ignore */ }
            return true;
        }
        return false;
    }

    function updateHud() {
        var done = countDone();
        var empty = countEmpty();
        el.time.textContent = fmt(S.elapsed);
        el.pairs.textContent = done + ' / ' + S.ends.length;
        el.empty.textContent = String(empty);
        var best = getBest();
        el.best.textContent = best ? '最佳 ' + fmt(best * 1000) : '最佳 --:--';
        el.level.textContent = '第 ' + S.level + ' 盘 · ' + DIFFS[S.diff].label;
        if (animTimer) el.hint.textContent = '自动求解中…';
        else if (S.revealed) el.hint.textContent = '已自动求解 · 本局不计成绩';
        else if (done === S.ends.length && empty > 0) el.hint.textContent = '全部连通了，还剩 ' + empty + ' 格没铺满';
        else if (done === S.ends.length) el.hint.textContent = '完成！';
        else el.hint.textContent = '拖动连接同色方块 · 右键擦线';
    }

    function win() {
        S.won = true;
        stopTimer();
        var seconds = Math.round(S.elapsed / 1000);
        var record = saveBest(seconds);
        el.winTime.textContent = fmt(S.elapsed);
        el.winNote.textContent = S.ends.length + ' 条线 · ' + DIFFS[S.diff].label +
            (record ? ' · 新纪录' : '');
        el.win.hidden = false;
        updateHud();
        render();
    }

    /* ---------------------------------------------------------------- 交互 */

    function onDown(e) {
        if (!S || S.won || animTimer) return;
        var t = cellAt(e.clientX, e.clientY);
        if (t < 0) return;
        var k = S.owner[t];
        if (k < 0) return;
        e.preventDefault();
        if (canvas.setPointerCapture) {
            try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        }
        S.pending = { k: k, from: t };
        S.active = k;
        hover = t;
        render();
    }

    function onMove(e) {
        if (!S || S.won || animTimer) return;
        var t = cellAt(e.clientX, e.clientY);
        if (t !== hover) {
            hover = t;
            if (!S.pending) render();
        }
        if (S.pending) {
            if (t < 0 || t === S.pending.from) return;
            prepare(S.pending.k, S.pending.from);
            S.pending = null;
        }
        if (S.active >= 0 && t >= 0) {
            dragTo(t);
            afterChange();
        }
    }

    function endStroke() {
        if (!S) return;
        S.pending = null;
        S.active = -1;
        if (!S.won) {
            rebuildOwner();
            render();
        }
    }

    function onUp() {
        endStroke();
    }

    function onLeave() {
        if (!S || S.active >= 0) return;
        if (hover !== -1) {
            hover = -1;
            render();
        }
    }

    function eraseAt(e) {
        e.preventDefault();
        if (!S || S.won || animTimer) return;
        var t = cellAt(e.clientX, e.clientY);
        if (t < 0) return;
        var k = S.owner[t];
        if (k < 0) return;
        pushUndo();
        var p = S.paths[k], en = S.ends[k], i;
        for (i = 0; i < p.length; i++) {
            if (p[i] !== en.a && p[i] !== en.b) S.owner[p[i]] = -1;
        }
        S.paths[k] = [en.a];
        S.active = -1;
        S.pending = null;
        afterChange();
    }

    /* ---------------------------------------------------------------- 局面 */

    function newGame(key, level) {
        if (animTimer) { clearInterval(animTimer); animTimer = 0; }
        var d = DIFFS[key];
        var res = null;
        for (var attempt = 0; attempt < 6 && !res; attempt++) {
            var seed = (Math.random() * 0xffffffff) >>> 0;
            try { res = CircleFlow.generatePuzzle(d.n, d.k, seed); } catch (err) { res = null; }
        }
        if (!res) { toast('生成失败，换个难度试试'); return; }

        diffKey = key;
        levelNo = level == null ? 1 : level;
        S = {
            grid: res.grid,
            diff: key,
            level: levelNo,
            ends: res.paths.map(function (p) { return { a: p[0], b: p[p.length - 1] }; }),
            solution: res.paths.map(function (p) { return p.slice(); }),
            paths: res.paths.map(function (p) { return [p[0]]; }),
            owner: new Int16Array(res.grid.cells.length).fill(-1),
            active: -1,
            pending: null,
            undo: [],
            elapsed: 0,
            t0: 0,
            running: false,
            revealed: false,
            won: false
        };
        rebuildOwner();
        clearInterval(timerId);
        el.win.hidden = true;
        el.hint.textContent = '拖动连接同色方块 · 右键擦线';
        hover = -1;
        syncDiffButtons();
        resize();
        updateHud();
    }

    function resetBoard() {
        if (!S) return;
        if (animTimer) { clearInterval(animTimer); animTimer = 0; }
        S.paths = S.ends.map(function (e) { return [e.a]; });
        S.active = -1;
        S.pending = null;
        S.undo = [];
        S.elapsed = 0;
        S.running = false;
        S.won = false;
        S.revealed = false;
        clearInterval(timerId);
        el.win.hidden = true;
        hover = -1;
        rebuildOwner();
        resize();
        updateHud();
    }

    function reveal() {
        if (!S || S.won || animTimer) return;
        stopTimer();
        S.active = -1;
        S.pending = null;
        S.revealed = true;
        el.hint.textContent = '求解中…';
        setTimeout(function () {
            if (!S) return;
            var pairs = S.ends.map(function (e) { return { a: e.a, b: e.b }; });
            var res = null;
            try {
                res = CircleFlow.solveAny(S.grid, pairs, {
                    attempts: 5, budget: 50000, seed: (Date.now() & 0xffff) + 1
                });
            } catch (err) { res = null; }
            var solution = res && res.paths ? res.paths : null;
            if (!solution) {
                solution = S.solution;
                if (window.console) console.info('[circle-flow] 搜索超预算，使用生成解');
            }
            animateSolution(solution);
        }, 40);
    }

    function animateSolution(sol) {
        if (!S) return;
        S.paths = S.ends.map(function () { return []; });
        S.owner.fill(-1);
        S.active = -1;
        S.pending = null;
        var step = 0, maxLen = 0, i;
        for (i = 0; i < sol.length; i++) maxLen = Math.max(maxLen, sol[i].length);
        if (animTimer) clearInterval(animTimer);
        animTimer = setInterval(function () {
            if (!S) { clearInterval(animTimer); animTimer = 0; return; }
            step++;
            for (var k = 0; k < sol.length; k++) {
                var n = Math.min(step, sol[k].length);
                S.paths[k] = sol[k].slice(0, n);
            }
            rebuildOwner();
            updateHud();
            render();
            if (step >= maxLen) {
                clearInterval(animTimer);
                animTimer = 0;
                updateHud();
                toast('自动求解完成 · 本局不计成绩');
            }
        }, 26);
    }

    function undo() {
        if (!S || !S.undo.length || S.won || animTimer) return;
        S.paths = S.undo.pop();
        S.active = -1;
        S.pending = null;
        rebuildOwner();
        updateHud();
        render();
    }

    function syncDiffButtons() {
        el.diffs.forEach(function (b) {
            var on = b.getAttribute('data-diff') === diffKey;
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }

    /* ---------------------------------------------------------------- 绑定 */

    function bind() {
        document.getElementById('new').addEventListener('click', function () {
            newGame(diffKey, levelNo + 1);
        });
        document.getElementById('reset').addEventListener('click', resetBoard);
        document.getElementById('undo').addEventListener('click', undo);
        document.getElementById('solve').addEventListener('click', reveal);
        document.getElementById('next').addEventListener('click', function () {
            newGame(diffKey, levelNo + 1);
        });
        document.getElementById('again').addEventListener('click', resetBoard);

        el.diffs.forEach(function (b) {
            b.addEventListener('click', function () {
                newGame(b.getAttribute('data-diff'), 1);
            });
        });

        canvas.addEventListener('pointerdown', onDown);
        canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerup', onUp);
        canvas.addEventListener('pointercancel', onUp);
        canvas.addEventListener('pointerleave', onLeave);
        canvas.addEventListener('contextmenu', eraseAt);

        document.addEventListener('keydown', function (e) {
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            var tag = (e.target && e.target.tagName) || '';
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;
            var k = e.key.toLowerCase();
            if (k === 'n') { e.preventDefault(); newGame(diffKey, levelNo + 1); }
            else if (k === 'r') { e.preventDefault(); resetBoard(); }
            else if (k === 'z') { e.preventDefault(); undo(); }
        });

        if (window.ResizeObserver) {
            new ResizeObserver(function () { resize(); }).observe(canvas);
        } else {
            window.addEventListener('resize', resize);
        }
        window.addEventListener('resize', resize);
    }

    bind();
    newGame('normal', 1);
})();
