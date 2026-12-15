/*!
 * Prism — optical puzzle rules, beam simulation and BFS solver.
 *
 * Shared by the browser game, the custom puzzle editor and Node tests
 * (attaches `PrismEngine` to the global object, or exports via CommonJS).
 */
(function (root) {
    'use strict';

    /* ---------------------------------------------------------------------
     * Constants
     * ------------------------------------------------------------------- */

    // Travel directions in clockwise order.
    const N = 0;
    const E = 1;
    const S = 2;
    const W = 3;
    const DIRS = [
        [-1, 0], // N
        [0, 1],  // E
        [1, 0],  // S
        [0, -1]  // W
    ];
    const DIR_NAMES = ['N', 'E', 'S', 'W'];
    const DIR_LABELS = ['上', '右', '下', '左'];
    const OPPOSITE = [2, 3, 0, 1];

    // Additive light channels. A beam colour is a bitmask of these.
    const R = 1;
    const G = 2;
    const B = 4;
    const CHANNELS = [R, G, B];
    const WHITE = R | G | B;

    const COLOR_NAMES = {
        1: '红',
        2: '绿',
        4: '蓝',
        3: '黄',
        5: '品红',
        6: '青',
        7: '白'
    };
    const COLOR_FORMULAS = {
        1: '单色光',
        2: '单色光',
        4: '单色光',
        3: '红 + 绿',
        5: '红 + 蓝',
        6: '绿 + 蓝',
        7: '红 + 绿 + 蓝'
    };
    // UI swatches (screen colours for mixed masks).
    const COLOR_HEX = {
        1: '#ff5f6d',
        2: '#4fe08a',
        4: '#5f8cff',
        3: '#ffd24d',
        5: '#ff6fdc',
        6: '#4fe6e0',
        7: '#f4f8ff'
    };
    // Additive RGB weights used for beams on the dark canvas.
    const BEAM_RGB = {
        1: [255, 40, 48],
        2: [56, 255, 56],
        4: [48, 56, 255]
    };
    const COLOR_LIST = [R, G, B, R | G, R | B, G | B, WHITE];

    const TYPE_NAMES = {
        wall: '遮光板',
        mirror: '镜面',
        prism: '棱镜',
        filter: '滤光片',
        source: '光源',
        target: '目标'
    };

    const TILT_SLASH = 0;   // "/"  → N<->E, S<->W
    const TILT_BACK = 1;    // "\"  → N<->W, S<->E

    /* ---------------------------------------------------------------------
     * Small helpers
     * ------------------------------------------------------------------- */

    function clampInt(value, min, max) {
        const n = Number(value);
        if (!Number.isFinite(n)) return min;
        return Math.min(max, Math.max(min, Math.round(n)));
    }

    function normalizeMask(value) {
        if (typeof value === 'string') {
            const letters = value.toUpperCase();
            let mask = 0;
            if (letters.indexOf('R') !== -1) mask |= R;
            if (letters.indexOf('G') !== -1) mask |= G;
            if (letters.indexOf('B') !== -1) mask |= B;
            return mask;
        }
        const n = Number(value);
        return Number.isInteger(n) && n >= 1 && n <= 7 ? n : 0;
    }

    function colorName(mask) {
        return COLOR_NAMES[mask] || '无';
    }

    function colorHex(mask) {
        return COLOR_HEX[mask] || '#ffffff';
    }

    /** Outline (required) colour of a mask, independent of brightness. */
    function beamColor(mask, alpha) {
        let r = 0;
        let g = 0;
        let b = 0;
        if (mask & R) { r += BEAM_RGB[R][0]; g += BEAM_RGB[R][1]; b += BEAM_RGB[R][2]; }
        if (mask & G) { r += BEAM_RGB[G][0]; g += BEAM_RGB[G][1]; b += BEAM_RGB[G][2]; }
        if (mask & B) { r += BEAM_RGB[B][0]; g += BEAM_RGB[B][1]; b += BEAM_RGB[B][2]; }
        r = Math.min(255, Math.round(r));
        g = Math.min(255, Math.round(g));
        b = Math.min(255, Math.round(b));
        return alpha == null ? 'rgb(' + r + ',' + g + ',' + b + ')' : 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
    }

    /** Reflect an incoming travel direction off a mirror. */
    function reflectDir(dir, tilt) {
        return (((tilt ? 3 : 1) - dir) + 4) & 3;
    }

    /** Rotate a direction clockwise by `steps` quarter turns. */
    function rotateDir(dir, steps) {
        return (dir + steps) & 3;
    }

    /**
     * Route the three primary channels through a prism.
     * Red turns left, green goes straight, blue turns right; `turns`
     * rotates the whole fan clockwise (0–3).
     */
    function prismOutputs(dir, mask, turns) {
        const out = [0, 0, 0, 0];
        if (mask & R) out[(dir + 3 + turns) & 3] |= R;
        if (mask & G) out[(dir + 0 + turns) & 3] |= G;
        if (mask & B) out[(dir + 1 + turns) & 3] |= B;
        return out;
    }

    function statesFor(type) {
        return type === 'prism' ? 4 : 2;
    }

    /* ---------------------------------------------------------------------
     * Parsing / compiling a level
     * ------------------------------------------------------------------- */

    /**
     * Compile a plain level definition into a board the engine can simulate.
     *
     * def = {
     *   id, name, ..., w, h,
     *   items: [
     *     { type: 'wall', r, c },
     *     { type: 'mirror', r, c, o: 0|1, fixed?: true },
     *     { type: 'prism', r, c, o: 0..3, fixed?: true },
     *     { type: 'filter', r, c, color: R|G|B },
     *     { type: 'source', r, c, color: mask, dir: 0..3 },
     *     { type: 'target', r, c, color: mask }
     *   ]
     * }
     */
    function parseLevel(def) {
        if (!def || typeof def !== 'object') throw new Error('关卡数据为空');
        const rawItems = Array.isArray(def.items) ? def.items : [];
        let w = Number.isFinite(Number(def.w)) ? Math.round(Number(def.w)) : 0;
        let h = Number.isFinite(Number(def.h)) ? Math.round(Number(def.h)) : 0;

        if (!w || !h) {
            for (const raw of rawItems) {
                if (!raw) continue;
                w = Math.max(w, Number(raw.c) + 1 || 0);
                h = Math.max(h, Number(raw.r) + 1 || 0);
            }
        }
        if (w < 1 || h < 1) throw new Error('棋盘尺寸无效');
        if (w > 14 || h > 14) throw new Error('棋盘过大（最大 14×14）');

        const cells = new Array(w * h).fill(null);
        const items = [];
        const vars = [];
        const sources = [];
        const targets = [];

        for (const raw of rawItems) {
            if (!raw || typeof raw !== 'object') continue;
            const type = raw.type;
            if (!Object.prototype.hasOwnProperty.call(TYPE_NAMES, type)) {
                throw new Error('未知元件类型：' + type);
            }
            const r = Number(raw.r);
            const c = Number(raw.c);
            if (!Number.isInteger(r) || !Number.isInteger(c) || r < 0 || r >= h || c < 0 || c >= w) {
                throw new Error('元件坐标越界');
            }
            const idx = r * w + c;
            if (cells[idx]) throw new Error('同一格放了多个元件');
            const item = { type: type, r: r, c: c };

            if (type === 'mirror') {
                item.o = raw.o === 1 || raw.o === '\\' ? 1 : 0;
                item.fixed = !!raw.fixed;
                if (!item.fixed) {
                    item.varIndex = vars.length;
                    vars.push({ kind: 'mirror', type: 'mirror', r: r, c: c, states: 2, initial: item.o, cellIndex: idx });
                }
            } else if (type === 'prism') {
                const o = Number(raw.o);
                item.o = Number.isInteger(o) ? ((o % 4) + 4) % 4 : 0;
                item.fixed = !!raw.fixed;
                if (!item.fixed) {
                    item.varIndex = vars.length;
                    vars.push({ kind: 'prism', type: 'prism', r: r, c: c, states: 4, initial: item.o, cellIndex: idx });
                }
            } else if (type === 'filter') {
                const mask = normalizeMask(raw.color);
                if (mask !== R && mask !== G && mask !== B) throw new Error('滤光片只能通过红、绿或蓝');
                item.color = mask;
            } else if (type === 'source') {
                const mask = normalizeMask(raw.color);
                if (!mask) throw new Error('光源颜色无效');
                const dir = Number(raw.dir);
                if (!Number.isInteger(dir) || dir < 0 || dir > 3) throw new Error('光源方向无效');
                item.color = mask;
                item.dir = dir;
                sources.push(idx);
            } else if (type === 'target') {
                const mask = normalizeMask(raw.color);
                if (!mask) throw new Error('目标颜色无效');
                item.color = mask;
                targets.push(idx);
            } else if (type === 'wall') {
                /* nothing else */
            }

            if (raw.varIndex != null) item.varIndex = raw.varIndex;
            cells[idx] = item;
            items.push(item);
        }

        const initial = vars.map(function (v) { return v.initial; });
        // Mixed-radix encoding of orientation states.
        const multipliers = [];
        let stateSpace = 1;
        for (let i = 0; i < vars.length; i++) {
            multipliers.push(stateSpace);
            stateSpace *= vars[i].states;
        }

        return {
            def: def,
            w: w,
            h: h,
            cells: cells,
            items: items,
            vars: vars,
            initial: initial,
            sources: sources,
            targets: targets,
            multipliers: multipliers,
            stateSpace: stateSpace
        };
    }

    function encodeState(puzzle, state) {
        let code = 0;
        for (let i = 0; i < puzzle.vars.length; i++) {
            code += (state[i] || 0) * puzzle.multipliers[i];
        }
        return code;
    }

    /** Apply one clockwise click to a rotatable piece; returns a new state. */
    function clickState(puzzle, state, varIndex) {
        const next = state.slice();
        const v = puzzle.vars[varIndex];
        next[varIndex] = (next[varIndex] + 1) % v.states;
        return next;
    }

    /* ---------------------------------------------------------------------
     * Beam simulation
     * ------------------------------------------------------------------- */

    /**
     * Simulate every beam on the board for a given orientation state.
     * Beams are additive bitmasks; a cell re-emits channels as they arrive
     * and masks only ever grow, which guarantees termination even with loops.
     *
     * Returns {
     *   solved, targets: [{ index, r, c, need, got, state }],
     *   beams?: [{ from, dir, mask, r, c }]
     * }
     * Target.state is 'ok' | 'partial' | 'wrong' | 'empty'.
     */
    function simulate(puzzle, state, options) {
        const useState = state || puzzle.initial;
        const w = puzzle.w;
        const h = puzzle.h;
        const cells = puzzle.cells;
        const N = w * h;
        const incoming = new Uint8Array(N * 4);
        const got = new Uint8Array(N);
        const queue = [];
        const wantBeams = !!(options && options.beams);
        const segments = wantBeams ? new Map() : null;

        function send(fromIdx, dir, mask) {
            if (!mask) return;
            const r = (fromIdx / w) | 0;
            const c = fromIdx - r * w;
            const nr = r + DIRS[dir][0];
            const nc = c + DIRS[dir][1];
            if (nr < 0 || nr >= h || nc < 0 || nc >= w) return;

            if (segments) {
                const sk = fromIdx * 4 + dir;
                const prev = segments.get(sk) || 0;
                const next = prev | mask;
                if (next !== prev) segments.set(sk, next);
            }

            const key = (nr * w + nc) * 4 + dir;
            const old = incoming[key];
            const next = old | mask;
            if (next === old) return;
            incoming[key] = next;
            queue.push(key);
        }

        // Emit from every light source.
        for (let i = 0; i < puzzle.sources.length; i++) {
            const idx = puzzle.sources[i];
            const cell = cells[idx];
            send(idx, cell.dir, cell.color);
        }

        let head = 0;
        while (head < queue.length) {
            const key = queue[head++];
            const idx = key >> 2;
            const dir = key & 3;
            const mask = incoming[key];
            const cell = cells[idx];

            if (!cell) {
                send(idx, dir, mask);
                continue;
            }
            switch (cell.type) {
                case 'wall':
                case 'source':
                    break;
                case 'target':
                    got[idx] |= mask;
                    break;
                case 'filter': {
                    const pass = mask & cell.color;
                    if (pass) send(idx, dir, pass);
                    break;
                }
                case 'mirror': {
                    const tilt = cell.varIndex != null ? useState[cell.varIndex] : cell.o;
                    send(idx, reflectDir(dir, tilt), mask);
                    break;
                }
                case 'prism': {
                    const turns = cell.varIndex != null ? useState[cell.varIndex] : cell.o;
                    const out = prismOutputs(dir, mask, turns);
                    for (let d = 0; d < 4; d++) {
                        if (out[d]) send(idx, d, out[d]);
                    }
                    break;
                }
                default:
                    break;
            }
        }

        const targets = [];
        let solved = puzzle.targets.length > 0;
        for (let i = 0; i < puzzle.targets.length; i++) {
            const idx = puzzle.targets[i];
            const cell = cells[idx];
            const g = got[idx];
            let status;
            if (g === 0) status = 'empty';
            else if (g === cell.color) status = 'ok';
            else if ((g & ~cell.color) !== 0) status = 'wrong';
            else status = 'partial';
            if (status !== 'ok') solved = false;
            targets.push({
                index: idx,
                r: (idx / w) | 0,
                c: idx % w,
                need: cell.color,
                got: g,
                state: status
            });
        }

        const result = { solved: solved, targets: targets };
        if (segments) {
            const beams = [];
            segments.forEach(function (mask, sk) {
                const from = (sk / 4) | 0;
                const dir = sk & 3;
                const r = (from / w) | 0;
                beams.push({ from: from, r: r, c: from - r * w, dir: dir, mask: mask });
            });
            beams.sort(function (a, b) {
                return (a.from - b.from) || (a.dir - b.dir);
            });
            result.beams = beams;
        }
        return result;
    }

    /* ---------------------------------------------------------------------
     * Solver (BFS over orientation states)
     * ------------------------------------------------------------------- */

    /**
     * Find the minimum number of clockwise clicks that solves the board from
     * `options.state` (defaults to the level's initial orientations).
     *
     * Returns {
     *   status: 'solved' | 'unsolvable' | 'limit',
     *   moves: [{ varIndex, r, c, kind, type, from, to }],
     *   length, explored, ms, optimal, stateSpace, finalState?
     * }
     */
    function solve(puzzle, options) {
        const opts = options || {};
        const start = opts.state ? opts.state.slice() : puzzle.initial.slice();
        const t0 = Date.now();

        if (simulate(puzzle, start).solved) {
            return {
                status: 'solved',
                optimal: true,
                moves: [],
                length: 0,
                explored: 1,
                ms: Date.now() - t0,
                stateSpace: puzzle.stateSpace
            };
        }

        const maxNodes = opts.maxNodes || 200000;
        const timeLimit = opts.timeLimit || 2000;
        const maxStates = opts.maxStates || 1000000;
        const vCount = puzzle.vars.length;

        if (vCount === 0) {
            return {
                status: 'unsolvable',
                optimal: true,
                moves: [],
                explored: 1,
                ms: Date.now() - t0,
                stateSpace: 1
            };
        }

        if (puzzle.stateSpace > maxStates) {
            return {
                status: 'limit',
                reason: 'state-space',
                moves: [],
                explored: 0,
                ms: Date.now() - t0,
                stateSpace: puzzle.stateSpace
            };
        }

        const total = puzzle.stateSpace;
        const mult = puzzle.multipliers;
        const vars = puzzle.vars;
        // parent[code] = previous code; -1 = unvisited; root points to itself.
        const parent = new Int32Array(total).fill(-1);
        const parentVar = new Uint8Array(total);
        let startCode = 0;
        for (let i = 0; i < vCount; i++) startCode += start[i] * mult[i];
        parent[startCode] = startCode;

        const queue = [startCode];
        let head = 0;
        let explored = 1;
        let foundCode = -1;
        const state = new Array(vCount);
        let checks = 0;

        while (head < queue.length) {
            const code = queue[head++];

            if ((++checks & 255) === 0) {
                if (explored >= maxNodes) break;
                if (Date.now() - t0 > timeLimit) {
                    return {
                        status: 'limit',
                        reason: 'time',
                        moves: [],
                        explored: explored,
                        ms: Date.now() - t0,
                        stateSpace: total
                    };
                }
            }

            for (let i = 0; i < vCount; i++) {
                state[i] = ((code / mult[i]) | 0) % vars[i].states;
            }

            for (let i = 0; i < vCount; i++) {
                if (explored >= maxNodes) break;
                const fromO = state[i];
                const states = vars[i].states;
                const toO = (fromO + 1) % states;
                const nextCode = code + (toO - fromO) * mult[i];
                if (parent[nextCode] !== -1) continue;
                parent[nextCode] = code;
                parentVar[nextCode] = i;
                explored++;
                const nextState = state.slice();
                nextState[i] = toO;
                if (simulate(puzzle, nextState).solved) {
                    foundCode = nextCode;
                    break;
                }
                queue.push(nextCode);
            }
            if (foundCode !== -1) break;
            if (explored >= maxNodes) break;
            if (Date.now() - t0 > timeLimit) {
                return {
                    status: 'limit',
                    reason: 'time',
                    moves: [],
                    explored: explored,
                    ms: Date.now() - t0,
                    stateSpace: total
                };
            }
        }

        if (foundCode === -1) {
            if (explored >= maxNodes) {
                return {
                    status: 'limit',
                    reason: 'nodes',
                    moves: [],
                    explored: explored,
                    ms: Date.now() - t0,
                    stateSpace: total
                };
            }
            return {
                status: 'unsolvable',
                optimal: true,
                moves: [],
                explored: explored,
                ms: Date.now() - t0,
                stateSpace: total
            };
        }

        // Reconstruct the click sequence from the start state.
        const chain = [];
        let code = foundCode;
        while (code !== startCode) {
            chain.push(parentVar[code]);
            code = parent[code];
        }
        chain.reverse();

        const cur = start.slice();
        const moves = [];
        for (let k = 0; k < chain.length; k++) {
            const vi = chain[k];
            const v = vars[vi];
            const from = cur[vi];
            const to = (from + 1) % v.states;
            cur[vi] = to;
            moves.push({
                varIndex: vi,
                r: v.r,
                c: v.c,
                kind: v.kind,
                type: v.type,
                from: from,
                to: to
            });
        }

        return {
            status: 'solved',
            optimal: true,
            moves: moves,
            length: moves.length,
            finalState: cur,
            explored: explored,
            ms: Date.now() - t0,
            stateSpace: total
        };
    }

    /* ---------------------------------------------------------------------
     * Editor helpers
     * ------------------------------------------------------------------- */

    /** Serialize compiled/edited items into a plain, storable level object. */
    function serializeLevel(def) {
        return {
            id: def.id || 'custom',
            name: def.name || '自定义',
            tier: def.tier || '自定义',
            note: def.note || '',
            w: def.w,
            h: def.h,
            items: (def.items || []).map(function (item) {
                const out = { type: item.type, r: item.r, c: item.c };
                if (item.type === 'mirror') {
                    out.o = item.o;
                    if (item.fixed) out.fixed = true;
                } else if (item.type === 'prism') {
                    out.o = item.o;
                    if (item.fixed) out.fixed = true;
                } else if (item.type === 'filter') {
                    out.color = item.color;
                } else if (item.type === 'source') {
                    out.color = item.color;
                    out.dir = item.dir;
                } else if (item.type === 'target') {
                    out.color = item.color;
                }
                return out;
            })
        };
    }

    const api = {
        N: N, E: E, S: S, W: W,
        DIRS: DIRS,
        DIR_NAMES: DIR_NAMES,
        DIR_LABELS: DIR_LABELS,
        OPPOSITE: OPPOSITE,
        R: R, G: G, B: B,
        WHITE: WHITE,
        CHANNELS: CHANNELS,
        COLOR_NAMES: COLOR_NAMES,
        COLOR_FORMULAS: COLOR_FORMULAS,
        COLOR_HEX: COLOR_HEX,
        COLOR_LIST: COLOR_LIST,
        TYPE_NAMES: TYPE_NAMES,
        TILT_SLASH: TILT_SLASH,
        TILT_BACK: TILT_BACK,

        colorName: colorName,
        colorHex: colorHex,
        beamColor: beamColor,
        normalizeMask: normalizeMask,
        reflectDir: reflectDir,
        rotateDir: rotateDir,
        prismOutputs: prismOutputs,
        statesFor: statesFor,

        parseLevel: parseLevel,
        encodeState: encodeState,
        clickState: clickState,
        simulate: simulate,
        solve: solve,
        serializeLevel: serializeLevel
    };

    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    } else {
        root.PrismEngine = api;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);
