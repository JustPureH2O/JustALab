/* 生成器 / 求解器的自检：node test-engine.js */
const E = require('./engine.js');

const SIZES = [[8, 5], [10, 7], [12, 9], [14, 12]];

function checkPuzzle(r) {
    const owner = new Int16Array(r.grid.cells.length).fill(-1);
    for (const p of r.paths) {
        if (p.length < 3) return 'short';
        for (let i = 0; i < p.length; i++) {
            if (owner[p[i]] !== -1) return 'overlap';
            owner[p[i]] = 1;
            if (i) {
                const a = r.grid.cells[p[i - 1]], b = r.grid.cells[p[i]];
                if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) !== 1) return 'geom';
            }
        }
    }
    return owner.includes(-1) ? 'uncovered' : null;
}

function checkSolution(grid, pairs, sol) {
    if (!sol || !sol.paths) return 'null';
    const owner = new Int16Array(grid.cells.length).fill(-1);
    for (let k = 0; k < sol.paths.length; k++) {
        const p = sol.paths[k], e = pairs[k];
        const endsOk = (p[0] === e.a && p[p.length - 1] === e.b) ||
            (p[0] === e.b && p[p.length - 1] === e.a);
        if (!endsOk) return 'ends';
        for (let i = 0; i < p.length; i++) {
            if (owner[p[i]] !== -1) return 'overlap';
            owner[p[i]] = k;
            if (i) {
                const a = grid.cells[p[i - 1]], b = grid.cells[p[i]];
                if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) !== 1) return 'geom';
            }
        }
    }
    return owner.includes(-1) ? 'uncovered' : null;
}

for (const [n] of SIZES) console.log(`n=${n} cells=${E.buildGrid(n).cells.length}`);

let genFail = 0, solveFail = 0, worst = 0;
const t0 = Date.now();
for (let s = 0; s < 50; s++) {
    for (const [n, k] of SIZES) {
        const r = E.generatePuzzle(n, k, s * 101 + n);
        if (checkPuzzle(r)) { genFail++; continue; }
        const pairs = r.paths.map(p => ({ a: p[0], b: p[p.length - 1] }));
        const t = Date.now();
        const sol = E.solveAny(r.grid, pairs, { attempts: 8, budget: 80000, seed: s + 1 });
        worst = Math.max(worst, Date.now() - t);
        if (checkSolution(r.grid, pairs, sol)) solveFail++;
    }
}
console.log(`200 puzzles · 生成失败 ${genFail} · 求解失败 ${solveFail} · 最慢求解 ${worst}ms · 总耗时 ${Date.now() - t0}ms`);

const demo = E.generatePuzzle(10, 7, 2026);
const n = demo.grid.n;
const rows = Array.from({ length: n }, () => Array(n).fill('·'));
demo.paths.forEach((p, k) => {
    const ch = String.fromCharCode(65 + k);
    const a = demo.grid.cells[p[0]], b = demo.grid.cells[p[p.length - 1]];
    rows[a.y][a.x] = ch;
    rows[b.y][b.x] = ch;
});
console.log(rows.map((row, y) => row.map((ch, x) => (demo.grid.index.has(y * n + x) ? ch : ' ')).join(' ')).join('\n'));
