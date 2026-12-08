/*!
 * Chroma Fill / 溢彩画 — shared game rules and A* solver.
 * Works as a browser global (ChromaSolver) and as a CommonJS module.
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.ChromaSolver = factory();
    }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    const OBSTACLE = -1;

    function parseLevel(def) {
        if (!def || !Array.isArray(def.rows) || !def.rows.length) {
            throw new Error('Level needs at least one row.');
        }
        const h = def.rows.length;
        const w = def.rows[0].length;
        const cells = new Int8Array(w * h);
        let maxColor = -1;

        for (let y = 0; y < h; y++) {
            if (def.rows[y].length !== w) {
                throw new Error('All level rows must have the same width.');
            }
            for (let x = 0; x < w; x++) {
                const ch = def.rows[y][x];
                if (ch === '.' || ch === '#' || ch === ' ') {
                    cells[y * w + x] = OBSTACLE;
                } else {
                    const color = Number(ch);
                    if (!Number.isInteger(color) || color < 0 || color > 7) {
                        throw new Error('Unknown tile "' + ch + '".');
                    }
                    cells[y * w + x] = color;
                    if (color > maxColor) maxColor = color;
                }
            }
        }

        const target = Number.isInteger(def.target) ? def.target : 0;
        if (target < 0 || target > 7) throw new Error('Invalid target color.');
        return {
            w: w,
            h: h,
            cells: cells,
            target: target,
            colorCount: Math.max(def.colorCount || 0, maxColor + 1, target + 1),
            maxMoves: Number.isInteger(def.maxMoves) ? def.maxMoves : 8
        };
    }

    function neighborIndices(index, w, h, out) {
        const list = out || [];
        list.length = 0;
        const x = index % w;
        const y = (index / w) | 0;
        if (x > 0) list.push(index - 1);
        if (x + 1 < w) list.push(index + 1);
        if (y > 0) list.push(index - w);
        if (y + 1 < h) list.push(index + w);
        return list;
    }

    /**
     * Find the connected same-colour region containing `start`.
     * Returns null for obstacles/out-of-range input.
     */
    function getRegion(cells, w, h, start) {
        if (!Number.isInteger(start) || start < 0 || start >= cells.length) return null;
        const color = cells[start];
        if (color === OBSTACLE) return null;

        const seen = new Uint8Array(cells.length);
        const region = [];
        const stack = [start];
        seen[start] = 1;

        while (stack.length) {
            const p = stack.pop();
            region.push(p);
            const x = p % w;
            const y = (p / w) | 0;
            if (x > 0) {
                const q = p - 1;
                if (!seen[q] && cells[q] === color) { seen[q] = 1; stack.push(q); }
            }
            if (x + 1 < w) {
                const q = p + 1;
                if (!seen[q] && cells[q] === color) { seen[q] = 1; stack.push(q); }
            }
            if (y > 0) {
                const q = p - w;
                if (!seen[q] && cells[q] === color) { seen[q] = 1; stack.push(q); }
            }
            if (y + 1 < h) {
                const q = p + w;
                if (!seen[q] && cells[q] === color) { seen[q] = 1; stack.push(q); }
            }
        }

        region.sort(function (a, b) { return a - b; });
        return { color: color, cells: region };
    }

    function components(cells, w, h) {
        const seen = new Uint8Array(cells.length);
        const result = [];

        for (let i = 0; i < cells.length; i++) {
            if (seen[i] || cells[i] === OBSTACLE) continue;
            const color = cells[i];
            const list = [];
            const adjacent = new Set();
            const stack = [i];
            seen[i] = 1;

            while (stack.length) {
                const p = stack.pop();
                list.push(p);
                const x = p % w;
                const y = (p / w) | 0;

                if (x > 0) {
                    const q = p - 1;
                    if (cells[q] === OBSTACLE) { /* wall */ }
                    else if (cells[q] === color) {
                        if (!seen[q]) { seen[q] = 1; stack.push(q); }
                    } else adjacent.add(cells[q]);
                }
                if (x + 1 < w) {
                    const q = p + 1;
                    if (cells[q] === OBSTACLE) { /* wall */ }
                    else if (cells[q] === color) {
                        if (!seen[q]) { seen[q] = 1; stack.push(q); }
                    } else adjacent.add(cells[q]);
                }
                if (y > 0) {
                    const q = p - w;
                    if (cells[q] === OBSTACLE) { /* wall */ }
                    else if (cells[q] === color) {
                        if (!seen[q]) { seen[q] = 1; stack.push(q); }
                    } else adjacent.add(cells[q]);
                }
                if (y + 1 < h) {
                    const q = p + w;
                    if (cells[q] === OBSTACLE) { /* wall */ }
                    else if (cells[q] === color) {
                        if (!seen[q]) { seen[q] = 1; stack.push(q); }
                    } else adjacent.add(cells[q]);
                }
            }

            list.sort(function (a, b) { return a - b; });
            result.push({ color: color, cells: list, adjacent: adjacent });
        }

        return result;
    }

    function paint(cells, w, h, start, color) {
        const region = getRegion(cells, w, h, start);
        if (!region || region.color === color) return null;
        const next = cells.slice();
        for (let i = 0; i < region.cells.length; i++) next[region.cells[i]] = color;
        return { cells: next, region: region };
    }

    function isSolved(cells, target) {
        for (let i = 0; i < cells.length; i++) {
            if (cells[i] !== OBSTACLE && cells[i] !== target) return false;
        }
        return true;
    }

    /**
     * Admissible lower bound: inside every disconnected play area,
     * one move can eliminate at most one colour that is not the target.
     */
    function lowerBound(cells, w, h, target) {
        const seen = new Uint8Array(cells.length);
        let bound = 0;

        for (let i = 0; i < cells.length; i++) {
            if (seen[i] || cells[i] === OBSTACLE) continue;
            const colors = new Uint8Array(8);
            const stack = [i];
            seen[i] = 1;

            while (stack.length) {
                const p = stack.pop();
                const color = cells[p];
                if (color !== target) colors[color] = 1;

                const x = p % w;
                const y = (p / w) | 0;
                if (x > 0) {
                    const q = p - 1;
                    if (!seen[q] && cells[q] !== OBSTACLE) { seen[q] = 1; stack.push(q); }
                }
                if (x + 1 < w) {
                    const q = p + 1;
                    if (!seen[q] && cells[q] !== OBSTACLE) { seen[q] = 1; stack.push(q); }
                }
                if (y > 0) {
                    const q = p - w;
                    if (!seen[q] && cells[q] !== OBSTACLE) { seen[q] = 1; stack.push(q); }
                }
                if (y + 1 < h) {
                    const q = p + w;
                    if (!seen[q] && cells[q] !== OBSTACLE) { seen[q] = 1; stack.push(q); }
                }
            }

            for (let c = 0; c < 8; c++) bound += colors[c];
        }

        return bound;
    }

    function keyOf(cells) {
        return String.fromCharCode.apply(null, cells);
    }

    /* ---------------------------------------------------------------------
     * Binary min-heap for A*.
     * ------------------------------------------------------------------- */
    function Heap() {
        this.items = [];
    }
    Heap.prototype.less = function (a, b) {
        return a.f < b.f || (a.f === b.f && (a.h < b.h || (a.h === b.h && a.g > b.g)));
    };
    Heap.prototype.push = function (value) {
        const a = this.items;
        a.push(value);
        let i = a.length - 1;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (!this.less(a[i], a[parent])) break;
            const tmp = a[i]; a[i] = a[parent]; a[parent] = tmp;
            i = parent;
        }
    };
    Heap.prototype.pop = function () {
        const a = this.items;
        if (!a.length) return null;
        const top = a[0];
        const last = a.pop();
        if (a.length) {
            a[0] = last;
            let i = 0;
            while (true) {
                const left = i * 2 + 1;
                const right = left + 1;
                let smallest = i;
                if (left < a.length && this.less(a[left], a[smallest])) smallest = left;
                if (right < a.length && this.less(a[right], a[smallest])) smallest = right;
                if (smallest === i) break;
                const tmp = a[i]; a[i] = a[smallest]; a[smallest] = tmp;
                i = smallest;
            }
        }
        return top;
    };
    Object.defineProperty(Heap.prototype, 'size', {
        get: function () { return this.items.length; }
    });

    /**
     * Find a shortest move sequence with A*.
     *
     * Move model: pick a destination colour, then click any tile. The whole
     * same-colour component becomes that colour. Non-adjacent colour choices
     * are not needed for an optimal sequence, so the search only considers the
     * target colour and colours touching the clicked component. This is the
     * standard merge-space reduction for free flood-it puzzles.
     */
    function solve(level, options) {
        options = options || {};
        const w = level.w;
        const h = level.h;
        const target = level.target;
        const startLimit = Number.isInteger(options.maxMoves)
            ? options.maxMoves
            : (Number.isInteger(level.maxMoves) ? level.maxMoves : 12);
        const maxNodes = Number.isInteger(options.maxNodes) ? options.maxNodes : 180000;
        const timeLimit = Number.isInteger(options.timeLimit) ? options.timeLimit : 1200;
        const t0 = Date.now();
        const start = level.cells.slice();
        const initialBound = lowerBound(start, w, h, target);

        if (isSolved(start, target)) {
            return {
                status: 'solved', moves: [], optimal: true, explored: 0, ms: 0,
                lowerBound: 0, maxMoves: startLimit
            };
        }
        if (initialBound > startLimit) {
            return {
                status: 'infeasible', moves: [], optimal: false, explored: 0, ms: 0,
                lowerBound: initialBound, maxMoves: startLimit
            };
        }

        const startKey = keyOf(start);
        const best = new Map();
        const parent = new Map();
        best.set(startKey, 0);

        const heap = new Heap();
        heap.push({ cells: start, key: startKey, g: 0, h: initialBound, f: initialBound });
        let explored = 0;
        let capped = false;

        while (heap.size) {
            if (Date.now() - t0 > timeLimit) {
                capped = true;
                break;
            }
            if (explored >= maxNodes) {
                capped = true;
                break;
            }

            const node = heap.pop();
            if (node.g !== best.get(node.key)) continue;
            explored++;

            if (isSolved(node.cells, target)) {
                const path = [];
                let cursor = node.key;
                while (parent.has(cursor)) {
                    const record = parent.get(cursor);
                    path.push(record.move);
                    cursor = record.key;
                }
                path.reverse();
                return {
                    status: 'solved',
                    moves: path,
                    optimal: true,
                    explored: explored,
                    ms: Date.now() - t0,
                    lowerBound: initialBound,
                    maxMoves: startLimit
                };
            }

            if (node.g >= startLimit) continue;

            const comps = components(node.cells, w, h);
            for (let ci = 0; ci < comps.length; ci++) {
                const comp = comps[ci];
                const destinations = [];

                if (comp.color !== target) destinations.push(target);
                comp.adjacent.forEach(function (color) {
                    if (color !== comp.color && destinations.indexOf(color) === -1) {
                        destinations.push(color);
                    }
                });

                for (let di = 0; di < destinations.length; di++) {
                    const color = destinations[di];
                    const next = node.cells.slice();
                    for (let k = 0; k < comp.cells.length; k++) next[comp.cells[k]] = color;

                    const bound = lowerBound(next, w, h, target);
                    const ng = node.g + 1;
                    if (ng + bound > startLimit) continue;

                    const nextKey = keyOf(next);
                    const oldG = best.get(nextKey);
                    if (oldG !== undefined && oldG <= ng) continue;

                    best.set(nextKey, ng);
                    parent.set(nextKey, { key: node.key, move: { color: color, cell: comp.cells[0] } });
                    heap.push({ cells: next, key: nextKey, g: ng, h: bound, f: ng + bound });
                }
            }
        }

        if (capped) {
            return {
                status: 'limit',
                moves: [],
                optimal: false,
                explored: explored,
                ms: Date.now() - t0,
                lowerBound: initialBound,
                maxMoves: startLimit
            };
        }

        return {
            status: 'unsolvable',
            moves: [],
            optimal: true,
            explored: explored,
            ms: Date.now() - t0,
            lowerBound: initialBound,
            maxMoves: startLimit
        };
    }

    /**
     * Beam-search fallback for large boards where exact A* may exceed its
     * budget. It returns a valid sequence, not necessarily the shortest one.
     * States are ranked by the admissible colour bound, component count and
     * remaining non-target cells; only the best beam survives each ply.
     */
    function solveFeasible(level, options) {
        options = options || {};
        const w = level.w;
        const h = level.h;
        const target = level.target;
        const maxMoves = Number.isInteger(options.maxMoves) ? options.maxMoves : 20;
        const beamWidth = Number.isInteger(options.beamWidth) ? options.beamWidth : 36;
        const maxNodes = Number.isInteger(options.maxNodes) ? options.maxNodes : 120000;
        const timeLimit = Number.isInteger(options.timeLimit) ? options.timeLimit : 1200;
        const t0 = Date.now();
        const start = level.cells.slice();
        const initialBound = lowerBound(start, w, h, target);

        if (isSolved(start, target)) {
            return {
                status: 'solved', moves: [], optimal: true, fallback: true,
                explored: 0, ms: 0, lowerBound: 0, maxMoves: maxMoves
            };
        }

        let beam = [{ cells: start, path: null }];
        let explored = 0;
        let capped = false;

        for (let depth = 0; depth < maxMoves; depth++) {
            const candidates = [];
            const seen = new Set();

            for (let bi = 0; bi < beam.length; bi++) {
                if (Date.now() - t0 > timeLimit) {
                    capped = true;
                    break;
                }
                if (explored >= maxNodes) {
                    capped = true;
                    break;
                }

                const node = beam[bi];
                const comps = components(node.cells, w, h);

                for (let ci = 0; ci < comps.length; ci++) {
                    const comp = comps[ci];
                    const destinations = [];

                    if (comp.color !== target) destinations.push(target);
                    comp.adjacent.forEach(function (color) {
                        if (color !== comp.color && destinations.indexOf(color) === -1) {
                            destinations.push(color);
                        }
                    });

                    for (let di = 0; di < destinations.length; di++) {
                        if ((explored & 127) === 0) {
                            if (Date.now() - t0 > timeLimit || explored >= maxNodes) {
                                capped = true;
                                break;
                            }
                        }
                        const color = destinations[di];
                        const next = node.cells.slice();
                        for (let k = 0; k < comp.cells.length; k++) next[comp.cells[k]] = color;
                        explored++;

                        const move = { color: color, cell: comp.cells[0] };
                        if (isSolved(next, target)) {
                            const moves = [move];
                            let cursor = node.path;
                            while (cursor) {
                                moves.push(cursor.move);
                                cursor = cursor.prev;
                            }
                            moves.reverse();
                            return {
                                status: 'solved',
                                moves: moves,
                                optimal: false,
                                fallback: true,
                                explored: explored,
                                ms: Date.now() - t0,
                                lowerBound: initialBound,
                                maxMoves: maxMoves
                            };
                        }

                        const nextKey = keyOf(next);
                        if (seen.has(nextKey)) continue;
                        seen.add(nextKey);

                        const bound = lowerBound(next, w, h, target);
                        const compCount = components(next, w, h).length;
                        let nonTarget = 0;
                        for (let p = 0; p < next.length; p++) {
                            if (next[p] !== OBSTACLE && next[p] !== target) nonTarget++;
                        }
                        const score = bound * 1000000 + compCount * 1000 + nonTarget;
                        candidates.push({
                            cells: next,
                            score: score,
                            path: { prev: node.path, move: move }
                        });
                    }

                    if (capped) break;
                }

                if (capped) break;
            }

            if (capped) break;
            if (!candidates.length) break;
            candidates.sort(function (a, b) { return a.score - b.score; });
            beam = candidates.slice(0, beamWidth);
        }

        return {
            status: capped ? 'limit' : 'feasible-failed',
            moves: [],
            optimal: false,
            fallback: true,
            explored: explored,
            ms: Date.now() - t0,
            lowerBound: initialBound,
            maxMoves: maxMoves
        };
    }

    function formatCoord(index, w) {
        const x = index % w;
        const y = (index / w) | 0;
        return (y + 1) + ',' + (x + 1);
    }

    return {
        OBSTACLE: OBSTACLE,
        parseLevel: parseLevel,
        components: components,
        getRegion: getRegion,
        paint: paint,
        isSolved: isSolved,
        lowerBound: lowerBound,
        solve: solve,
        solveFeasible: solveFeasible,
        formatCoord: formatCoord
    };
});
