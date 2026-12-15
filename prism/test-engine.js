'use strict';

const assert = require('node:assert/strict');
const E = require('./engine.js');
const { LEVELS } = require('./levels.js');

const { R, G, B, WHITE, N: DIR_N, E: DIR_E, S: DIR_S, W: DIR_W } = E;
const YELLOW = R | G;

let checks = 0;
function check(name, fn) {
    fn();
    checks++;
    console.log('ok ' + checks + ' — ' + name);
}

function board(w, h, items) {
    return E.parseLevel({ w: w, h: h, items: items });
}

function level(size, items) {
    return E.parseLevel({ w: size, h: size, items: items });
}

function src(r, c, color, dir) {
    return { type: 'source', r: r, c: c, color: color, dir: dir };
}
function tgt(r, c, color) {
    return { type: 'target', r: r, c: c, color: color };
}

/* -------------------------------------------------------------------------
 * Direction & element helpers
 * ---------------------------------------------------------------------- */

check('mirror reflection tables match the drawn slash', () => {
    // "/" : N->E, E->N, S->W, W->S
    assert.equal(E.reflectDir(DIR_N, E.TILT_SLASH), DIR_E);
    assert.equal(E.reflectDir(DIR_E, E.TILT_SLASH), DIR_N);
    assert.equal(E.reflectDir(DIR_S, E.TILT_SLASH), DIR_W);
    assert.equal(E.reflectDir(DIR_W, E.TILT_SLASH), DIR_S);
    // "\" : N->W, W->N, S->E, E->S
    assert.equal(E.reflectDir(DIR_N, E.TILT_BACK), DIR_W);
    assert.equal(E.reflectDir(DIR_W, E.TILT_BACK), DIR_N);
    assert.equal(E.reflectDir(DIR_S, E.TILT_BACK), DIR_E);
    assert.equal(E.reflectDir(DIR_E, E.TILT_BACK), DIR_S);
});

check('prism fans red left, green straight, blue right and rotates', () => {
    const fan0 = E.prismOutputs(DIR_E, WHITE, 0);
    // Beam travels east: red goes north, green east, blue south.
    assert.deepEqual(fan0, [R, G, B, 0]);

    const fan1 = E.prismOutputs(DIR_E, WHITE, 1);
    assert.deepEqual(fan1, [0, R, G, B]);

    const fan3 = E.prismOutputs(DIR_E, WHITE, 3);
    assert.deepEqual(fan3, [G, B, 0, R]);

    const partial = E.prismOutputs(DIR_E, R | G, 0);
    assert.deepEqual(partial, [R, G, 0, 0]);
});

/* -------------------------------------------------------------------------
 * Beam simulation
 * ---------------------------------------------------------------------- */

check('a straight beam reaches its target and records segments', () => {
    const puzzle = board(4, 1, [src(0, 0, R, DIR_E), tgt(0, 3, R)]);
    const sim = E.simulate(puzzle, puzzle.initial, { beams: true });
    assert.equal(sim.solved, true);
    assert.equal(sim.targets[0].got, R);
    assert.equal(sim.targets[0].state, 'ok');
    assert.equal(sim.beams.length, 3);
    assert.deepEqual(sim.beams.map(b => b.dir), [DIR_E, DIR_E, DIR_E]);
    assert.deepEqual(sim.beams.map(b => b.from), [0, 1, 2]);
});

check('a "/" mirror bends a beam north and a "\\" mirror bends it south', () => {
    const slash = level(3, [
        src(1, 0, R, DIR_E),
        { type: 'mirror', r: 1, c: 1, o: 0 },
        tgt(0, 1, R)
    ]);
    const slashSim = E.simulate(slash, slash.initial, { beams: true });
    assert.equal(slashSim.solved, true);
    const north = slashSim.beams.find(b => b.from === 4 && b.dir === DIR_N);
    assert.ok(north, 'mirror emits north');
    assert.equal(north.mask, R);

    const back = level(3, [
        src(1, 0, R, DIR_E),
        { type: 'mirror', r: 1, c: 1, o: 1 },
        tgt(2, 1, R)
    ]);
    const backSim = E.simulate(back, back.initial);
    assert.equal(backSim.solved, true);
});

check('walls absorb light and leave the target dark', () => {
    const puzzle = board(4, 1, [
        src(0, 0, R, DIR_E),
        { type: 'wall', r: 0, c: 2 },
        tgt(0, 3, R)
    ]);
    const sim = E.simulate(puzzle, puzzle.initial, { beams: true });
    assert.equal(sim.solved, false);
    assert.equal(sim.targets[0].state, 'empty');
    assert.equal(sim.beams.some(b => b.from === 2), false, 'beam stops at the wall');
});

check('a white beam through a prism lights red, green and blue targets', () => {
    const puzzle = level(5, [
        src(2, 0, WHITE, DIR_E),
        { type: 'prism', r: 2, c: 2, o: 0 },
        tgt(0, 2, R),
        tgt(2, 4, G),
        tgt(4, 2, B)
    ]);
    const sim = E.simulate(puzzle, puzzle.initial);
    assert.equal(sim.solved, true);
    assert.deepEqual(sim.targets.map(t => t.got), [R, G, B]);
    assert.deepEqual(sim.targets.map(t => t.state), ['ok', 'ok', 'ok']);
});

check('rotating the prism rotates all three colour branches together', () => {
    // Orientation 1: white east → red east, green south, blue west.
    const puzzle = level(5, [
        src(1, 0, WHITE, DIR_E),
        { type: 'prism', r: 1, c: 2, o: 1 },
        tgt(1, 4, R),
        tgt(3, 2, G)
    ]);
    assert.equal(E.simulate(puzzle, puzzle.initial).solved, true);
    assert.equal(E.simulate(puzzle, [0]).solved, false, 'orientation 0 does not fit');
});

check('two primaries merge at a target; extra channels make it wrong', () => {
    const puzzle = board(3, 1, [src(0, 0, R, DIR_E), tgt(0, 1, YELLOW), src(0, 2, G, DIR_W)]);
    const sim = E.simulate(puzzle, puzzle.initial);
    assert.equal(sim.solved, true);
    assert.equal(sim.targets[0].got, YELLOW);

    const wrongTarget = board(3, 1, [src(0, 0, R, DIR_E), tgt(0, 1, R), src(0, 2, G, DIR_W)]);
    const wrongSim = E.simulate(wrongTarget, wrongTarget.initial);
    assert.equal(wrongSim.solved, false);
    assert.equal(wrongSim.targets[0].got, YELLOW);
    assert.equal(wrongSim.targets[0].state, 'wrong');
});

check('a partial target is reported as partial, not ok', () => {
    const puzzle = board(4, 1, [src(0, 0, R, DIR_E), tgt(0, 3, YELLOW)]);
    const sim = E.simulate(puzzle, puzzle.initial);
    assert.equal(sim.targets[0].state, 'partial');
    assert.equal(sim.solved, false);
});

check('a filter strips unwanted channels from white light', () => {
    const puzzle = board(4, 1, [
        src(0, 0, WHITE, DIR_E),
        { type: 'filter', r: 0, c: 1, color: G },
        tgt(0, 3, G)
    ]);
    const sim = E.simulate(puzzle, puzzle.initial, { beams: true });
    assert.equal(sim.solved, true);
    assert.equal(sim.targets[0].got, G);
    const filtered = sim.beams.find(b => b.from === 1);
    assert.equal(filtered.mask, G);

    const redTarget = board(4, 1, [
        src(0, 0, WHITE, DIR_E),
        { type: 'filter', r: 0, c: 1, color: G },
        tgt(0, 3, R)
    ]);
    assert.equal(E.simulate(redTarget, redTarget.initial).solved, false);
});

check('fixed mirrors and prisms ignore the orientation state', () => {
    const puzzle = level(3, [
        src(1, 0, R, DIR_E),
        { type: 'mirror', r: 1, c: 1, o: 1, fixed: true },
        tgt(0, 1, R)
    ]);
    assert.equal(puzzle.vars.length, 0);
    assert.equal(E.simulate(puzzle, []).solved, false);
    const fixedPrism = level(5, [
        src(2, 0, WHITE, DIR_E),
        { type: 'prism', r: 2, c: 2, o: 0, fixed: true },
        tgt(0, 2, R),
        tgt(2, 4, G),
        tgt(4, 2, B)
    ]);
    assert.equal(fixedPrism.vars.length, 0);
    assert.equal(E.simulate(fixedPrism, []).solved, true);
});

check('beams looping back into a source are absorbed safely', () => {
    // The red branch is turned by the prism straight back to the emitter.
    const puzzle = level(3, [
        src(1, 0, WHITE, DIR_E),
        { type: 'prism', r: 1, c: 1, o: 3 },
        tgt(1, 2, B)
    ]);
    const sim = E.simulate(puzzle, puzzle.initial, { beams: true });
    // o=3: red west (into the source), green north, blue east.
    assert.equal(sim.solved, true);
    assert.equal(sim.beams.some(b => b.from === 4 && b.dir === DIR_W), true);
    const fromSource = sim.beams.filter(b => b.from === 3);
    assert.equal(fromSource.length, 1, 'source cell does not re-emit when hit');
    assert.equal(fromSource[0].dir, DIR_E);
});

check('invalid placement and colours are rejected by the parser', () => {
    assert.throws(() => E.parseLevel({ w: 2, h: 2, items: [src(0, 0, R, DIR_E), tgt(2, 0, R)] }));
    assert.throws(() => E.parseLevel({ w: 2, h: 2, items: [{ type: 'filter', r: 0, c: 0, color: R | G }] }));
    assert.throws(() => E.parseLevel({ w: 2, h: 2, items: [{ type: 'source', r: 0, c: 0, color: R, dir: 9 }] }));
    assert.throws(() => E.parseLevel({ w: 2, h: 2, items: [src(0, 0, R, DIR_E), tgt(0, 0, R)] }));
});

/* -------------------------------------------------------------------------
 * State helpers
 * ---------------------------------------------------------------------- */

check('clickState advances orientations with wrap-around and never mutates', () => {
    const puzzle = level(3, [
        { type: 'mirror', r: 0, c: 0, o: 0 },
        { type: 'prism', r: 1, c: 0, o: 2 }
    ]);
    const start = puzzle.initial.slice();
    const a = E.clickState(puzzle, start, 0);
    assert.deepEqual(a, [1, 2]);
    assert.deepEqual(start, [0, 2]);
    assert.deepEqual(E.clickState(puzzle, a, 0), [0, 2]);
    assert.deepEqual(E.clickState(puzzle, start, 1), [0, 3]);
    assert.deepEqual(E.clickState(puzzle, [0, 3], 1), [0, 0]);
    assert.equal(E.encodeState(puzzle, [1, 3]), 1 + 3 * 2);
});

/* -------------------------------------------------------------------------
 * Solver
 * ---------------------------------------------------------------------- */

check('solver finds one mirror click', () => {
    const puzzle = level(3, [
        src(1, 0, R, DIR_E),
        { type: 'mirror', r: 1, c: 1, o: 1 },
        tgt(0, 1, R)
    ]);
    const result = E.solve(puzzle);
    assert.equal(result.status, 'solved');
    assert.equal(result.length, 1);
    assert.equal(result.moves[0].varIndex, 0);
    assert.equal(result.moves[0].from, 1);
    assert.equal(result.moves[0].to, 0);
    let state = puzzle.initial.slice();
    for (const move of result.moves) state = E.clickState(puzzle, state, move.varIndex);
    assert.equal(E.simulate(puzzle, state).solved, true);
});

check('solver counts prism clicks and respects click-only rotation', () => {
    // Prism starts at 2 and must reach 0 for these targets: two clockwise clicks.
    const puzzle = level(5, [
        src(2, 0, WHITE, DIR_E),
        { type: 'prism', r: 2, c: 2, o: 2 },
        tgt(0, 2, R),
        tgt(2, 4, G),
        tgt(4, 2, B)
    ]);
    const result = E.solve(puzzle);
    assert.equal(result.status, 'solved');
    assert.equal(result.length, 2);
    assert.deepEqual(result.moves.map(m => m.from), [2, 3]);
    assert.deepEqual(result.moves.map(m => m.to), [3, 0]);
});

check('solver returns unsolvable when no orientation works', () => {
    const puzzle = level(3, [
        src(1, 0, R, DIR_E),
        { type: 'mirror', r: 1, c: 1, o: 0 },
        tgt(1, 2, R)
    ]);
    // A mirror always turns a horizontal beam, so the target straight ahead can never light.
    const result = E.solve(puzzle);
    assert.equal(result.status, 'unsolvable');
    assert.equal(result.explored, 2);
});

check('solver reports solved with zero moves when already satisfied', () => {
    const puzzle = level(3, [
        src(1, 0, R, DIR_E),
        { type: 'mirror', r: 1, c: 1, o: 1, fixed: true },
        tgt(2, 1, R)
    ]);
    const result = E.solve(puzzle);
    assert.equal(result.status, 'solved');
    assert.equal(result.length, 0);
});

check('solver can start from any intermediate orientation state', () => {
    const puzzle = level(5, [
        src(2, 0, WHITE, DIR_E),
        { type: 'prism', r: 2, c: 2, o: 0 },
        tgt(0, 2, R),
        tgt(2, 4, G),
        tgt(4, 2, B)
    ]);
    const result = E.solve(puzzle, { state: [3] });
    assert.equal(result.status, 'solved');
    assert.equal(result.length, 1);
    assert.equal(result.moves[0].from, 3);
    assert.equal(result.moves[0].to, 0);
});

check('solver refuses enormous state spaces instead of allocating them', () => {
    const items = [];
    for (let i = 0; i < 12; i++) items.push({ type: 'prism', r: 0, c: i, o: 0 });
    items.push(src(1, 0, R, DIR_W), tgt(1, 2, R));
    const puzzle = E.parseLevel({ w: 12, h: 2, items: items });
    assert.equal(puzzle.stateSpace, Math.pow(4, 12));
    const result = E.solve(puzzle, { maxStates: 100000 });
    assert.equal(result.status, 'limit');
    assert.equal(result.reason, 'state-space');
});

check('solver respects the node budget on a large unsolvable space', () => {
    const items = [];
    for (let i = 0; i < 6; i++) items.push({ type: 'prism', r: 0, c: i, o: 0 });
    items.push(src(1, 0, R, DIR_W), tgt(1, 1, G));
    const puzzle = E.parseLevel({ w: 6, h: 2, items: items });
    const result = E.solve(puzzle, { maxNodes: 40, timeLimit: 10000 });
    assert.equal(result.status, 'limit');
    assert.ok(result.explored >= 40);
});

/* -------------------------------------------------------------------------
 * Serialization & curated levels
 * ---------------------------------------------------------------------- */

check('serializeLevel round-trips a board without losing element options', () => {
    const puzzle = E.parseLevel({
        w: 4,
        h: 4,
        items: [
            src(0, 0, WHITE, DIR_E),
            { type: 'mirror', r: 0, c: 1, o: 1, fixed: true },
            { type: 'prism', r: 1, c: 1, o: 3 },
            { type: 'filter', r: 2, c: 2, color: B },
            tgt(1, 3, R | G)
        ]
    });
    const saved = E.serializeLevel({ w: puzzle.w, h: puzzle.h, items: puzzle.items });
    assert.equal(saved.id, 'custom');
    assert.equal(saved.w, 4);
    assert.equal(saved.items.length, 5);
    const mirrorItem = saved.items.find(i => i.type === 'mirror');
    assert.equal(mirrorItem.fixed, true);
    assert.equal(mirrorItem.o, 1);
    const prismItem = saved.items.find(i => i.type === 'prism');
    assert.equal(prismItem.o, 3);
    assert.equal('fixed' in prismItem, false);
    const reparsed = E.parseLevel(saved);
    assert.equal(reparsed.stateSpace, puzzle.stateSpace);
    assert.equal(E.simulate(reparsed, reparsed.initial).solved, E.simulate(puzzle, puzzle.initial).solved);
});

check('curated level metadata is complete and unique', () => {
    assert.equal(LEVELS.length, 12);
    const ids = new Set();
    const names = new Set();
    for (const def of LEVELS) {
        assert.ok(def.id && typeof def.id === 'string');
        assert.equal(ids.has(def.id), false, 'duplicate id ' + def.id);
        ids.add(def.id);
        assert.ok(def.name && !names.has(def.name), 'unique name for ' + def.id);
        names.add(def.name);
        assert.ok(def.tier && def.note);
        assert.ok(Number.isInteger(def.w) && def.w >= 4 && def.w <= 9);
        assert.equal(def.w, def.h);
        assert.ok(Number.isInteger(def.par) && def.par >= 1);
    }
});

for (const def of LEVELS) {
    check('level ' + def.name + ' (' + def.id + ') starts unsolved and solves in par ' + def.par, () => {
        const puzzle = E.parseLevel(def);
        assert.ok(puzzle.sources.length > 0, 'has a light source');
        assert.ok(puzzle.targets.length > 0, 'has a target lamp');
        assert.ok(puzzle.vars.length > 0, 'has at least one rotatable element');
        assert.equal(E.simulate(puzzle, puzzle.initial).solved, false);
        const result = E.solve(puzzle, { maxStates: 1000000, maxNodes: 200000, timeLimit: 2000 });
        assert.equal(result.status, 'solved');
        assert.equal(result.length, def.par);
        let state = puzzle.initial.slice();
        for (const move of result.moves) state = E.clickState(puzzle, state, move.varIndex);
        const finalSim = E.simulate(puzzle, state, { beams: true });
        assert.equal(finalSim.solved, true);
        assert.ok(finalSim.beams.length > 0);
        for (const target of finalSim.targets) {
            assert.equal(target.state, 'ok');
            assert.equal(target.got, target.need);
        }
    });
}

console.log('\n' + checks + ' checks passed.');
