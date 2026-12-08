'use strict';

const assert = require('node:assert/strict');
const {
    parseLevel,
    getRegion,
    paint,
    isSolved,
    lowerBound,
    solve,
    solveFeasible
} = require('./solver.js');
const { LEVELS, PALETTE } = require('./levels.js');

let checks = 0;
function check(name, fn) {
    fn();
    checks++;
    console.log('ok ' + checks + ' — ' + name);
}

function replay(level, moves) {
    let cells = level.cells.slice();
    for (const move of moves) {
        const region = getRegion(cells, level.w, level.h, move.cell);
        assert.ok(region, 'solution cell must contain a paintable region');
        assert.notEqual(region.color, move.color, 'solution move must change colour');
        for (const index of region.cells) cells[index] = move.color;
    }
    return cells;
}

/* -------------------------------------------------------------------------
 * Rules
 * ---------------------------------------------------------------------- */

check('an obstacle blocks connectivity but is ignored by the goal', () => {
    const level = parseLevel({
        rows: [
            '000',
            '0.0',
            '000'
        ],
        target: 0
    });
    assert.equal(level.w, 3);
    assert.equal(level.h, 3);
    assert.equal(level.cells[4], -1);

    const region = getRegion(level.cells, level.w, level.h, 0);
    assert.equal(region.cells.length, 8);
    assert.equal(region.cells.includes(4), false);
    assert.equal(isSolved(level.cells, 0), true);
});

check('painting a component changes only that component', () => {
    const level = parseLevel({
        rows: [
            '001',
            '001',
            '111'
        ],
        target: 0
    });
    const result = paint(level.cells, level.w, level.h, 0, 2);
    assert.ok(result);
    assert.equal(result.region.color, 0);
    assert.equal(result.region.cells.length, 4);
    assert.equal(Array.from(result.cells).join(''), '221221111');
    assert.equal(Array.from(level.cells).join(''), '001001111', 'source state is immutable');
});

check('a move can introduce a target colour that is absent', () => {
    const level = parseLevel({
        rows: ['111', '111'],
        target: 0,
        maxMoves: 1
    });
    const result = solve(level, { maxMoves: 1 });
    assert.equal(result.status, 'solved');
    assert.equal(result.moves.length, 1);
    assert.equal(result.moves[0].color, 0);
});

check('non-gold target colours work end to end', () => {
    const level = parseLevel({
        rows: [
            '011',
            '111'
        ],
        target: 2,
        maxMoves: 2
    });
    const result = solve(level, { maxMoves: 2 });
    assert.equal(result.status, 'solved');
    const finalCells = replay(level, result.moves);
    assert.equal(isSolved(finalCells, 2), true);
});

check('lower bound adds independent play areas', () => {
    const level = parseLevel({
        rows: [
            '012.012',
            '111.111'
        ],
        target: 0
    });
    assert.equal(lowerBound(level.cells, level.w, level.h, 0), 4);
});

check('impossible limits are rejected before search', () => {
    const level = parseLevel({
        rows: ['012', '012'],
        target: 0,
        maxMoves: 1
    });
    const result = solve(level, { maxMoves: 1 });
    assert.equal(result.status, 'infeasible');
    assert.ok(result.lowerBound > 1);
});

/* -------------------------------------------------------------------------
 * Curated levels
 * ---------------------------------------------------------------------- */

for (const def of LEVELS) {
    check('level "' + def.name + '" is solvable within its declared limit', () => {
        for (const row of def.rows) {
            for (const ch of row) {
                if (ch === '.') continue;
                assert.ok(Number(ch) < PALETTE.length, 'level uses a colour missing from the palette');
            }
        }

        const level = parseLevel({
            rows: def.rows,
            target: def.target,
            maxMoves: def.limit
        });
        const result = solve(level, {
            maxMoves: def.limit,
            maxNodes: 300000,
            timeLimit: 10000
        });

        assert.equal(result.status, 'solved');
        assert.equal(result.moves.length, def.par, 'declared par should be optimal');
        assert.ok(result.moves.length <= def.limit);

        const finalCells = replay(level, result.moves);
        assert.equal(isSolved(finalCells, level.target), true, 'replayed solution reaches the target');
    });
}

/* -------------------------------------------------------------------------
 * Large-board fallback
 * ---------------------------------------------------------------------- */

check('beam fallback returns a replayable solution on a 20×20 board', () => {
    const def = LEVELS.find(function (level) { return level.id === 'boundless'; });
    assert.ok(def, '20×20 level should exist');
    const level = parseLevel({ rows: def.rows, target: def.target, maxMoves: 12 });
    const result = solveFeasible(level, {
        maxMoves: 12,
        beamWidth: 24,
        maxNodes: 80000,
        timeLimit: 1200
    });
    assert.equal(result.status, 'solved');
    assert.equal(result.optimal, false);
    const finalCells = replay(level, result.moves);
    assert.equal(isSolved(finalCells, level.target), true);
});

/* -------------------------------------------------------------------------
 * Random player positions
 * ---------------------------------------------------------------------- */

check('solver stays bounded on random reachable positions', () => {
    const sample = LEVELS[6];
    const level = parseLevel({
        rows: sample.rows,
        target: sample.target,
        maxMoves: sample.limit
    });
    const available = [...new Set(level.cells)].filter(function (color) { return color >= 0; });
    const statuses = new Set();
    const started = Date.now();
    let seed = 0x51ed270b;

    function rand() {
        seed ^= seed << 13;
        seed ^= seed >>> 17;
        seed ^= seed << 5;
        return (seed >>> 0) / 4294967296;
    }
    function randInt(n) {
        return Math.floor(rand() * n);
    }

    for (let trial = 0; trial < 40; trial++) {
        const cells = level.cells.slice();
        let moves = 0;
        const walk = randInt(sample.limit);

        for (let step = 0; step < walk; step++) {
            const comps = componentsCompat(cells, level.w, level.h);
            const comp = comps[randInt(comps.length)];
            const color = available[randInt(available.length)];
            if (comp.color === color) continue;
            for (const index of comp.cells) cells[index] = color;
            moves++;
        }

        const remaining = sample.limit - moves;
        if (remaining <= 0) continue;
        const result = solve({ w: level.w, h: level.h, cells, target: level.target }, {
            maxMoves: remaining,
            maxNodes: 180000,
            timeLimit: 1400
        });
        assert.notEqual(result.status, 'limit', 'solver should not hit its cap on a tiny board');
        statuses.add(result.status);
        if (result.status === 'solved') {
            const finalCells = replay({ w: level.w, h: level.h, cells }, result.moves);
            assert.equal(isSolved(finalCells, level.target), true);
        }
    }

    assert.ok(Date.now() - started < 30000, 'random-position suite should stay fast');
    assert.ok(statuses.size >= 1);
});

// Tiny local BFS helper so the test has an independent component walker.
function componentsCompat(cells, w, h) {
    const seen = new Uint8Array(cells.length);
    const out = [];
    for (let i = 0; i < cells.length; i++) {
        if (seen[i] || cells[i] < 0) continue;
        const color = cells[i];
        const list = [];
        const stack = [i];
        seen[i] = 1;
        while (stack.length) {
            const p = stack.pop();
            list.push(p);
            const x = p % w;
            const y = (p / w) | 0;
            const neighbours = [];
            if (x > 0) neighbours.push(p - 1);
            if (x + 1 < w) neighbours.push(p + 1);
            if (y > 0) neighbours.push(p - w);
            if (y + 1 < h) neighbours.push(p + w);
            for (const q of neighbours) {
                if (cells[q] === color && !seen[q]) {
                    seen[q] = 1;
                    stack.push(q);
                }
            }
        }
        out.push({ color, cells: list });
    }
    return out;
}

console.log('\nAll ' + checks + ' checks passed.');
