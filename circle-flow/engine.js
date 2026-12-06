/* ==========================================================================
   Circle Flow · engine
   圆盘网格 + 关卡生成（随机游走切块 -> 合并/拆分到指定颜色数）
   生成结果一定可解：solution 就是生成时的路径划分。
   ========================================================================== */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) module.exports = factory();
    else root.CircleFlow = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    /* 小巧的可复现随机数 */
    function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
            a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    /* 圆盘棋盘：保留格心落在圆内的格子 */
    function buildGrid(n) {
        const cells = [];
        const index = new Map();
        const c = n / 2;
        const R = n / 2 - 0.12;
        for (let y = 0; y < n; y++) {
            for (let x = 0; x < n; x++) {
                const dx = x + 0.5 - c;
                const dy = y + 0.5 - c;
                if (dx * dx + dy * dy <= R * R) {
                    index.set(y * n + x, cells.length);
                    cells.push({ x, y });
                }
            }
        }
        const adj = cells.map(function () { return []; });
        const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (let i = 0; i < cells.length; i++) {
            const p = cells[i];
            for (let d = 0; d < 4; d++) {
                // 必须显式判边界：否则 x=0 再 -1 会绕到上一行末尾，
                // 索引相邻但格子并不相邻，路径会出现"斜线穿越"。
                const nx = p.x + DIRS[d][0];
                const ny = p.y + DIRS[d][1];
                if (nx < 0 || ny < 0 || nx >= n || ny >= n) continue;
                const j = index.get(ny * n + nx);
                if (j !== undefined) adj[i].push(j);
            }
        }
        return { n: n, cells: cells, index: index, adj: adj };
    }

    /* 两条路径若端点相邻就接起来 */
    function tryMerge(A, B, adj) {
        const a0 = A[0], a1 = A[A.length - 1];
        const b0 = B[0], b1 = B[B.length - 1];
        if (adj[a1].indexOf(b1) >= 0) return A.concat(B.slice().reverse());
        if (adj[a1].indexOf(b0) >= 0) return A.concat(B);
        if (adj[a0].indexOf(b1) >= 0) return B.concat(A);
        if (adj[a0].indexOf(b0) >= 0) return B.slice().reverse().concat(A);
        return null;
    }

    function shuffle(arr, rng) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
        return arr;
    }

    /**
     * 生成一关。
     * @param {number} n      棋盘边长（格子数）
     * @param {number} colors 颜色数
     * @param {number} seed   随机种子
     * @returns {{grid:object, paths:number[][]}} paths[i] 是一条完整解路径（从端点 A 到端点 B）
     */
    function generatePuzzle(n, colors, seed) {
        const grid = buildGrid(n);
        const M = grid.cells.length;
        const K = Math.max(2, Math.min(colors, Math.floor(M / 3)));
        const rng = mulberry32(seed);

        for (let attempt = 0; attempt < 400; attempt++) {
            const owner = new Int16Array(M).fill(-1);
            const paths = [];
            const order = [];
            for (let i = 0; i < M; i++) order.push(i);
            shuffle(order, rng);

            // 1) 随机游走切块：优先钻“死胡同”，尽量少留孤岛
            for (let oi = 0; oi < order.length; oi++) {
                const start = order[oi];
                if (owner[start] !== -1) continue;
                const k = paths.length;
                const path = [start];
                owner[start] = k;
                while (true) {
                    const h = path[path.length - 1];
                    const free = [];
                    for (let d = 0; d < grid.adj[h].length; d++) {
                        const y = grid.adj[h][d];
                        if (owner[y] === -1) free.push(y);
                    }
                    if (!free.length) break;
                    let pick;
                    if (free.length === 1 || rng() >= 0.82) {
                        pick = free.length === 1 ? free[0] : free[Math.floor(rng() * free.length)];
                    } else {
                        let best = free[0], bestDeg = Infinity;
                        for (let fi = 0; fi < free.length; fi++) {
                            let deg = 0;
                            for (let d = 0; d < grid.adj[free[fi]].length; d++) {
                                if (owner[grid.adj[free[fi]][d]] === -1) deg++;
                            }
                            if (deg < bestDeg) { bestDeg = deg; best = free[fi]; }
                        }
                        pick = best;
                    }
                    owner[pick] = k;
                    path.push(pick);
                }
                paths.push(path);
            }

            // 2) 合并相邻端点，直到颜色数不超过目标（每次挑合并后最短的一对，避免长蛇）
            let guard = 0;
            while (paths.length > K && guard++ < 4000) {
                let best = null, bestLen = Infinity;
                for (let a = 0; a < paths.length; a++) {
                    for (let b = a + 1; b < paths.length; b++) {
                        const m = tryMerge(paths[a], paths[b], grid.adj);
                        if (m && m.length < bestLen) {
                            bestLen = m.length;
                            best = [a, b, m];
                        }
                    }
                }
                if (!best) break;
                paths[best[0]] = best[2];
                paths.splice(best[1], 1);
            }

            // 3) 太长就拆最长的，补足颜色数
            while (paths.length < K) {
                let li = -1, ll = 0;
                for (let i = 0; i < paths.length; i++) {
                    if (paths[i].length >= 6 && paths[i].length > ll) { ll = paths[i].length; li = i; }
                }
                if (li < 0) break;
                const p = paths[li];
                // 从中间切开，保证几段长度接近（对半分会收敛到均分）
                const half = p.length >> 1;
                const cut = Math.max(3, Math.min(p.length - 3, half + (rng() < 0.5 ? -1 : 1)));
                paths[li] = p.slice(0, cut);
                paths.push(p.slice(cut));
            }

            if (paths.length !== K) continue;
            let ok = true;
            let maxLen = 0;
            for (let i = 0; i < paths.length; i++) {
                if (paths[i].length < 3) { ok = false; break; }
                if (paths[i].length > maxLen) maxLen = paths[i].length;
            }
            // 别让某一色长成巨蛇，其它色只剩两格
            if (ok && maxLen > (M / K) * 2.05) ok = false;
            if (!ok) continue;

            // 随机翻转方向，让端点看起来更自然
            for (let i = 0; i < paths.length; i++) {
                if (rng() < 0.5) paths[i] = paths[i].slice().reverse();
            }
            return { grid: grid, paths: paths };
        }
        throw new Error('generatePuzzle: 生成失败');
    }

    /**
     * 通用求解器：DFS + 约束传播（MRV / 强制走法 / 连通块剪枝）
     * 传入 rng 会随机化搜索顺序，用于"随机重启"。
     * @returns {{paths:number[][]|null, nodes:number, limit?:boolean}}
     */
    function solve(grid, pairs, maxNodes, rng) {
        maxNodes = maxNodes || 400000;
        var M = grid.cells.length;
        var K = pairs.length;
        var owner = new Int16Array(M).fill(-1);
        var ends = new Array(K);
        var paths = new Array(K);
        var heads = new Int16Array(K);
        var done = new Uint8Array(K);
        var k, i, j;

        for (k = 0; k < K; k++) {
            var a = pairs[k].a, b = pairs[k].b;
            if (rng && rng() < 0.5) { a = pairs[k].b; b = pairs[k].a; }
            ends[k] = { a: a, b: b };
            owner[a] = k;
            owner[b] = k;
            paths[k] = [a];
            heads[k] = a;
        }

        var nodes = 0;
        var LIMIT = { limit: true };

        function isOpen(x) {
            var o = owner[x];
            if (o < 0) return true;
            if (done[o]) return false;
            return x === heads[o] || x === ends[o].b;
        }

        function colorOf(x) {
            var o = owner[x];
            if (o < 0 || done[o]) return -1;
            return (x === heads[o] || x === ends[o].b) ? o : -1;
        }

        function headOf(x) {
            var o = owner[x];
            if (o < 0 || done[o]) return -1;
            return x === heads[o] ? o : -1;
        }

        function openDeg(v) {
            var ax = grid.adj[v], d = 0;
            for (var z = 0; z < ax.length; z++) if (isOpen(ax[z])) d++;
            return d;
        }

        /* 连通块 + 可达性，一次 flood fill */
        function check() {
            var comp = new Int16Array(M).fill(-2);
            var nearH = [], nearT = [];
            var cid, i2, x, y, ax, o, stack, j2;
            for (i2 = 0; i2 < M; i2++) if (owner[i2] !== -1) comp[i2] = -1;

            for (i2 = 0; i2 < M; i2++) {
                if (comp[i2] !== -2) continue;
                cid = nearH.length;
                var nh = false, nt = false;
                comp[i2] = cid;
                stack = [i2];
                while (stack.length) {
                    x = stack.pop();
                    ax = grid.adj[x];
                    for (j2 = 0; j2 < ax.length; j2++) {
                        y = ax[j2];
                        if (owner[y] === -1) {
                            if (comp[y] === -2) { comp[y] = cid; stack.push(y); }
                        } else if (!done[owner[y]]) {
                            o = owner[y];
                            if (y === heads[o]) nh = true;
                            else if (y === ends[o].b) nt = true;
                        }
                    }
                }
                nearH.push(nh);
                nearT.push(nt);
            }
            for (cid = 0; cid < nearH.length; cid++) {
                if (!nearH[cid] || !nearT[cid]) return false;
            }

            for (k = 0; k < K; k++) {
                if (done[k]) continue;
                var h = heads[k], t = ends[k].b;
                if (grid.adj[h].indexOf(t) >= 0) continue;
                var hc = [];
                ax = grid.adj[h];
                for (var a1 = 0; a1 < ax.length; a1++) {
                    if (owner[ax[a1]] === -1) hc.push(comp[ax[a1]]);
                }
                if (!hc.length) return false;
                var ok = false;
                ax = grid.adj[t];
                for (var a2 = 0; a2 < ax.length; a2++) {
                    if (owner[ax[a2]] === -1 && hc.indexOf(comp[ax[a2]]) >= 0) { ok = true; break; }
                }
                if (!ok) return false;
            }
            return true;
        }

        /* 度数 + 强制走法 */
        function scan(cells) {
            var forced = new Map();
            for (var ci = 0; ci < cells.length; ci++) {
                var x = cells[ci];
                if (owner[x] !== -1) continue;
                var ax = grid.adj[x];
                var op = [], y;
                for (var jj = 0; jj < ax.length; jj++) {
                    if (isOpen(ax[jj])) op.push(ax[jj]);
                }
                if (op.length < 2) return null;
                if (op.length === 2) {
                    var ca = colorOf(op[0]), cb = colorOf(op[1]);
                    if (ca >= 0 && cb >= 0 && ca !== cb) return null;
                    for (var t = 0; t < 2; t++) {
                        var kk = headOf(op[t]);
                        if (kk >= 0) {
                            if (forced.has(kk) && forced.get(kk) !== x) return null;
                            forced.set(kk, x);
                        }
                    }
                }
            }
            return forced;
        }

        function candidates(k2) {
            var h = heads[k2], out = [], ax = grid.adj[h];
            for (var jj = 0; jj < ax.length; jj++) {
                var x = ax[jj];
                if (owner[x] === -1) out.push(x);
                else if (x === ends[k2].b) out.push(-x - 1);
            }
            return out;
        }

        function countMoves(k2) {
            var h = heads[k2], ax = grid.adj[h], c = 0;
            for (var jj = 0; jj < ax.length; jj++) {
                var x = ax[jj];
                if (owner[x] === -1 || x === ends[k2].b) c++;
            }
            return c;
        }

        function apply(k2, code) {
            var fin = code < 0;
            var x = fin ? (-code - 1) : code;
            var oh = heads[k2];
            owner[x] = k2;
            paths[k2].push(x);
            heads[k2] = x;
            if (fin) done[k2] = 1;
            return oh;
        }

        function undo(k2, code, oh) {
            var fin = code < 0;
            var x = fin ? (-code - 1) : code;
            paths[k2].pop();
            heads[k2] = oh;
            if (fin) done[k2] = 0;
            if (x !== ends[k2].a && x !== ends[k2].b) owner[x] = -1;
        }

        function dirty(x, oh) {
            var d = [x], ax = grid.adj[x], i3;
            for (i3 = 0; i3 < ax.length; i3++) d.push(ax[i3]);
            ax = grid.adj[oh];
            for (i3 = 0; i3 < ax.length; i3++) d.push(ax[i3]);
            return d;
        }

        function allDone() {
            for (var d2 = 0; d2 < K; d2++) if (!done[d2]) return false;
            return true;
        }

        function covered() {
            for (var c2 = 0; c2 < M; c2++) if (owner[c2] === -1) return false;
            return true;
        }

        function dfs(dirtyCells) {
            if (++nodes > maxNodes) throw LIMIT;
            if (allDone()) return covered();

            var forced = scan(dirtyCells);
            if (forced === null) return false;

            if (forced.size) {
                var it = forced.entries().next().value;
                var kk = it[0], x = it[1];
                var oh = apply(kk, x);
                if (check() && dfs(dirty(x, oh))) return true;
                undo(kk, x, oh);
                return false;
            }

            var bestK = -1, bestCount = 1e9, c, k3;
            for (k3 = 0; k3 < K; k3++) {
                if (done[k3]) continue;
                c = countMoves(k3);
                if (!c) return false;
                if (c < bestCount) { bestCount = c; bestK = k3; }
                else if (c === bestCount && rng && rng() < 0.5) bestK = k3;
            }

            var moves = candidates(bestK);
            moves.sort(function (c1, c2) {
                var x1 = c1 < 0 ? (-c1 - 1) : c1;
                var x2 = c2 < 0 ? (-c2 - 1) : c2;
                var d1 = openDeg(x1), d2 = openDeg(x2);
                if (rng) return (d1 - d2) + (rng() - 0.5) * 1.2;
                return d1 - d2;
            });

            for (var m = 0; m < moves.length; m++) {
                var code = moves[m];
                var xx = code < 0 ? (-code - 1) : code;
                oh = apply(bestK, code);
                if (check() && dfs(dirty(xx, oh))) return true;
                undo(bestK, code, oh);
            }
            return false;
        }

        var allCells = [];
        for (i = 0; i < M; i++) allCells.push(i);

        try {
            if (!check()) return { paths: null, nodes: 0 };
            if (!dfs(allCells)) return { paths: null, nodes: nodes };
            return { paths: paths.map(function (p) { return p.slice(); }), nodes: nodes };
        } catch (e) {
            if (e === LIMIT) return { paths: null, nodes: nodes, limit: true };
            throw e;
        }
    }

    /* 随机重启：第一次确定性，之后换随机顺序，每次给一小份节点预算 */
    function solveAny(grid, pairs, opts) {
        opts = opts || {};
        var attempts = opts.attempts || 8;
        var budget = opts.budget || 60000;
        var seed = opts.seed || 1;
        var last = null;
        for (var t = 0; t < attempts; t++) {
            var rng = t === 0 ? null :
                mulberry32((seed * 2654435761 + t * 40503) >>> 0);
            var r = solve(grid, pairs, budget, rng);
            if (r.paths) return r;
            // 没超预算却失败 = 已穷尽搜索树，确定无解，不必再重启
            if (!r.limit) return r;
            last = r;
        }
        return last || { paths: null, nodes: 0 };
    }

    return {
        mulberry32: mulberry32,
        buildGrid: buildGrid,
        generatePuzzle: generatePuzzle,
        solve: solve,
        solveAny: solveAny
    };
});
