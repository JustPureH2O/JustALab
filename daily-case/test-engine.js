'use strict';

const assert = require('node:assert/strict');
const Engine = require('./engine.js');
const { STORIES } = require('./cases.js');

let checks = 0;
function check(name, fn) {
    fn();
    checks++;
    console.log('ok ' + checks + ' — ' + name);
}

/* Independent brute-force verifier (does not use engine bitsets). */
const PERMS = [];
(function buildPerms() {
    const a = [0, 1, 2, 3];
    (function rec(k) {
        if (k === 4) { PERMS.push(a.slice()); return; }
        for (let i = k; i < 4; i++) {
            const t = a[k]; a[k] = a[i]; a[i] = t;
            rec(k + 1);
            const t2 = a[k]; a[k] = a[i]; a[i] = t2;
        }
    })(0);
})();

function countSolutions(puzzle) {
    const oc = puzzle.categories.findIndex(c => c.ordered) + 1;
    function holds(clue, vals) {
        const rowOf = (cat, val) => vals[cat - 1].indexOf(val);
        switch (clue.kind) {
            case 'direct': return vals[clue.cat - 1][clue.person] === clue.value;
            case 'not': return vals[clue.cat - 1][clue.person] !== clue.value;
            case 'link': return rowOf(clue.a, clue.va) === rowOf(clue.b, clue.vb);
            case 'link-not': return rowOf(clue.a, clue.va) !== rowOf(clue.b, clue.vb);
            case 'order': {
                const pos = ent => vals[oc - 1][ent.cat === 0 ? ent.value : rowOf(ent.cat, ent.value)];
                return pos(clue.a) < pos(clue.b);
            }
        }
        return false;
    }
    let count = 0;
    let first = null;
    for (const p1 of PERMS) {
        for (const p2 of PERMS) {
            for (const p3 of PERMS) {
                const vals = [p1, p2, p3];
                let ok = true;
                for (const clue of puzzle.clues) {
                    if (!holds(clue, vals)) { ok = false; break; }
                }
                if (ok) {
                    count++;
                    if (!first) first = vals;
                    if (count > 1) return { count, first };
                }
            }
        }
    }
    return { count, first };
}

function datesFrom(startUtc, count) {
    const out = [];
    for (let i = 0; i < count; i++) {
        out.push(new Date(startUtc + i * 86400000).toISOString().slice(0, 10));
    }
    return out;
}

/* -------------------------------------------------------------------------
 * Dates & stories
 * ---------------------------------------------------------------------- */

check('date helpers compute day indexes and case numbers', () => {
    assert.equal(Engine.isDateString('2026-12-15'), true);
    assert.equal(Engine.isDateString('2026-02-30'), true, 'format only');
    assert.equal(Engine.isDateString('2026-12-5'), false);
    assert.equal(Engine.caseNumberFor('2026-01-01'), 1);
    assert.equal(Engine.caseNumberFor('2026-12-15'), 349);
    assert.equal(Engine.dayIndexFor('2026-03-01') - Engine.dayIndexFor('2026-02-28'), 1);
    assert.equal(Engine.dayIndexFor('2024-03-01') - Engine.dayIndexFor('2024-02-29'), 1, 'leap day');
});

check('invalid dates and missing templates are rejected', () => {
    assert.throws(() => Engine.generate('2026-02-30', STORIES));
    assert.throws(() => Engine.generate('2026-13-01', STORIES));
    assert.throws(() => Engine.generate('2026-12-15', []));
    assert.throws(() => Engine.generate('2026-12-15', [{
        id: 'broken', title: '坏模板', intro: '', people: ['甲', '乙', '丙', '丁'],
        categories: [
            { key: 'a', title: 'A', values: ['1', '2', '3', '4'], subject: v => v, verb: v => v, negVerb: v => v },
            { key: 'b', title: 'B', values: ['1', '2', '3', '4'], subject: v => v, verb: v => v, negVerb: v => v },
            { key: 'c', title: 'C', values: ['1', '2', '3', '4'], subject: v => v, verb: v => v, negVerb: v => v }
        ],
        question: { cat: 'a', value: '1', text: '?', verdict: n => n }
    }]), 'a story needs one ordered category');
});

check('story templates are well-formed and cover six cases', () => {
    assert.equal(STORIES.length, 6);
    assert.equal(new Set(STORIES.map(s => s.id)).size, 6);
    assert.equal(new Set(STORIES.map(s => s.title)).size, 6);
    for (const story of STORIES) {
        assert.equal(story.people.length, 4);
        assert.equal(story.categories.length, 3);
        assert.equal(story.categories.filter(c => c.ordered).length, 1);
        for (const cat of story.categories) {
            assert.equal(cat.values.length, 4);
            for (const v of cat.values) {
                assert.ok(cat.subject(v).includes(v) || cat.key === 'book');
                assert.ok(cat.verb(v));
                assert.ok(cat.negVerb(v));
                assert.notEqual(cat.verb(v), cat.negVerb(v));
            }
        }
        assert.ok(story.question && story.question.text && typeof story.question.verdict === 'function');
        const qCat = story.categories.find(c => c.key === story.question.cat);
        assert.ok(qCat, 'question references an existing category');
        assert.ok(qCat.values.indexOf(story.question.value) !== -1, 'question references an existing value');
    }
});

/* -------------------------------------------------------------------------
 * Generation guarantees
 * ---------------------------------------------------------------------- */

check('the same date always generates the same puzzle', () => {
    for (const date of ['2026-01-01', '2026-12-15', '2028-02-29']) {
        const a = Engine.generate(date, STORIES);
        const b = Engine.generate(date, STORIES);
        assert.deepEqual(a, b);
    }
});

check('different dates differ in story, solution or clues', () => {
    const dates = datesFrom(Date.UTC(2026, 0, 1), 30);
    const signatures = new Set();
    const storyIds = new Set();
    for (const date of dates) {
        const p = Engine.generate(date, STORIES);
        const sig = p.storyId + '|' + JSON.stringify(p.solution.values) + '|' + p.clues.map(c => c.text).join('|');
        assert.equal(signatures.has(sig), false, 'duplicate puzzle on ' + date);
        signatures.add(sig);
        storyIds.add(p.storyId);
        assert.equal(p.caseNo, Engine.caseNumberFor(date));
    }
    assert.equal(storyIds.size, 6, 'all six stories show up within 30 days');
});

check('every sampled puzzle has exactly one solution (independent enumeration)', () => {
    const dates = datesFrom(Date.UTC(2026, 0, 1), 80)
        .concat(datesFrom(Date.UTC(2026, 11, 1), 80))
        .concat(['2024-02-29', '2025-06-15', '2027-07-04', '2030-01-01']);
    const kindTotals = { direct: 0, not: 0, link: 0, 'link-not': 0, order: 0 };
    for (const date of dates) {
        const puzzle = Engine.generate(date, STORIES);
        const uniq = countSolutions(puzzle);
        assert.equal(uniq.count, 1, date + ' should have a unique solution');
        assert.deepEqual(uniq.first, puzzle.solution.values, date + ' unique solution must match stored solution');
        if (puzzle.clues.length < 5 || puzzle.clues.length > 9) {
            assert.fail(date + ' clue count out of range: ' + puzzle.clues.length);
        }
        for (const clue of puzzle.clues) kindTotals[clue.kind]++;
    }
    for (const kind of Object.keys(kindTotals)) {
        assert.ok(kindTotals[kind] > 0, 'clue type should appear: ' + kind);
    }
});

check('puzzle fields, clue texts and answer are consistent', () => {
    const dates = datesFrom(Date.UTC(2026, 11, 1), 40);
    for (const date of dates) {
        const p = Engine.generate(date, STORIES);
        assert.equal(p.date, date);
        assert.ok(p.title && p.intro && p.kicker);
        assert.equal(p.people.length, 4);
        assert.equal(p.categories.length, 3);
        assert.equal(p.categories.filter(c => c.ordered).length, 1);
        assert.equal(p.clues.length, p.clueCount);
        assert.ok(p.clueCount >= 5 && p.clueCount <= 9);

        // Every category is a permutation and every target value is present.
        for (let c = 0; c < 3; c++) {
            const seen = new Set(p.solution.values[c]);
            assert.equal(seen.size, 4, 'permutation for category ' + c);
            for (let v = 0; v < 4; v++) assert.ok(seen.has(v));
        }

        // Answer points at the person paired with the question value.
        const qCatIndex = p.categories.findIndex(c => c.key === p.question.catKey);
        const answerPerson = p.solution.values[qCatIndex].indexOf(p.question.value);
        assert.equal(answerPerson, p.question.answerPerson);
        assert.equal(p.people[answerPerson], p.question.answerName);
        assert.ok(p.question.text.endsWith('？'));
        assert.ok(p.question.verdict.includes(p.question.answerName));

        // Clues are unique, non-empty, never directly reveal the answer.
        const texts = p.clues.map(c => c.text);
        assert.equal(new Set(texts).size, texts.length, date + ' duplicate clue text');
        for (const clue of p.clues) {
            assert.ok(typeof clue.text === 'string' && clue.text.length >= 4);
            assert.ok(clue.id >= 1 && clue.id <= p.clueCount);
            if (clue.kind === 'direct') {
                assert.equal(clue.cat === p.question.cat && clue.value === p.question.value, false,
                    date + ' direct clue must not reveal the answer');
            }
            if (clue.kind === 'order') {
                assert.equal(clue.oc, p.categories.findIndex(c => c.ordered) + 1);
                assert.ok(clue.a && clue.b && clue.a.value >= 0 && clue.a.value < 4);
                assert.ok(clue.a.cat >= 0 && clue.a.cat <= 3);
            }
        }
        // IDs are sequential.
        p.clues.forEach((c, i) => assert.equal(c.id, i + 1));
    }
});

check('solutionMarks builds the full 48-cell answer grid', () => {
    const p = Engine.generate('2026-12-15', STORIES);
    const marks = Engine.solutionMarks(p);
    assert.equal(marks.length, 48);
    let checksCount = 0;
    for (let c = 0; c < 3; c++) {
        for (let person = 0; person < 4; person++) {
            const value = p.solution.values[c][person];
            for (let v = 0; v < 4; v++) {
                const idx = (c * 4 + person) * 4 + v;
                assert.equal(marks[idx], v === value ? 2 : 1);
                if (marks[idx] === 2) checksCount++;
            }
        }
        // Each table has exactly 4 checks and 12 crosses; each row/column one check.
        for (let person = 0; person < 4; person++) {
            assert.equal(marks.slice((c * 4 + person) * 4, (c * 4 + person) * 4 + 4).filter(m => m === 2).length, 1);
        }
        for (let v = 0; v < 4; v++) {
            let columnChecks = 0;
            for (let person = 0; person < 4; person++) {
                if (marks[(c * 4 + person) * 4 + v] === 2) columnChecks++;
            }
            assert.equal(columnChecks, 1);
        }
    }
    assert.equal(checksCount, 12);
});

check('a full year of puzzles is valid, unique and deterministic', () => {
    const dates = datesFrom(Date.UTC(2026, 0, 1), 365);
    const seen = new Set();
    const stories = new Set();
    for (const date of dates) {
        const p = Engine.generate(date, STORIES);
        const uniq = countSolutions(p);
        assert.equal(uniq.count, 1, 'unique solution on ' + date);
        assert.deepEqual(uniq.first, p.solution.values);
        assert.equal(p.clues.some(c => c.kind === 'direct' && c.cat === p.question.cat && c.value === p.question.value), false);
        stories.add(p.storyId);
        const sig = p.storyId + '|' + JSON.stringify(p.solution.values) + '|' + p.clues.map(c => c.text).join('|');
        assert.equal(seen.has(sig), false, 'duplicate puzzle signature on ' + date);
        seen.add(sig);
    }
    assert.equal(stories.size, 6);
});

console.log('\n' + checks + ' checks passed.');
