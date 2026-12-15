/*!
 * Prism — curated optical puzzles.
 *
 * Colour masks are additive: R=1, G=2, B=4 (R|G=3 黄, R|B=5 品红, G|B=6 青, 7 白).
 * Directions: 0=上(N), 1=右(E), 2=下(S), 3=左(W).
 */
(function (root) {
    'use strict';

    const N = 0, E = 1, S = 2, W = 3;
    const R = 1, G = 2, B = 4, WHITE = 7;

    const src = function (r, c, color, dir) { return { type: 'source', r: r, c: c, color: color, dir: dir }; };
    const tgt = function (r, c, color) { return { type: 'target', r: r, c: c, color: color }; };
    const mir = function (r, c, o) { return { type: 'mirror', r: r, c: c, o: o }; };
    const fMir = function (r, c, o) { return { type: 'mirror', r: r, c: c, o: o, fixed: true }; };
    const pris = function (r, c, o) { return { type: 'prism', r: r, c: c, o: o }; };
    const fPris = function (r, c, o) { return { type: 'prism', r: r, c: c, o: o, fixed: true }; };
    const filt = function (r, c, color) { return { type: 'filter', r: r, c: c, color: color }; };
    const wall = function (r, c) { return { type: 'wall', r: r, c: c }; };

    const LEVELS = [
        {
            id: 'first-light',
            name: '初光',
            tier: '入门',
            note: '镜面会把光拐向另一条边。点击镜面，让红光爬进灯笼。',
            w: 4,
            h: 4,
            par: 1,
            items: [
                src(1, 0, R, E),
                mir(1, 2, 1),
                tgt(0, 2, R),
                wall(2, 2)
            ]
        },
        {
            id: 'bend',
            name: '折角',
            tier: '入门',
            note: '两面镜子，两次转折。先让光抬头，再让它向右。',
            w: 5,
            h: 5,
            par: 2,
            items: [
                src(2, 0, R, E),
                mir(2, 2, 1),
                mir(0, 2, 1),
                tgt(0, 4, R),
                wall(4, 2)
            ]
        },
        {
            id: 'spectrum',
            name: '分光',
            tier: '入门',
            note: '白光进棱镜会分家：红向左转，绿直行，蓝向右转。转动棱镜，让三束光各回各家。',
            w: 5,
            h: 5,
            par: 1,
            items: [
                src(2, 0, WHITE, E),
                pris(2, 2, 3),
                tgt(0, 2, R),
                tgt(2, 4, G),
                tgt(4, 2, B)
            ]
        },
        {
            id: 'blend',
            name: '合光',
            tier: '轻松',
            note: '红和绿可以在同一盏灯里会合，调出黄色。两束光可以从不同方向进来。',
            w: 5,
            h: 5,
            par: 2,
            items: [
                src(0, 0, R, E),
                src(4, 0, G, E),
                mir(0, 2, 0),
                mir(4, 2, 1),
                tgt(2, 2, R | G)
            ]
        },
        {
            id: 'filter',
            name: '滤色',
            tier: '轻松',
            note: '白色里藏着三种颜色。滤光片只放行一种，其余的都被挡下。',
            w: 6,
            h: 6,
            par: 2,
            items: [
                src(1, 0, WHITE, E),
                filt(1, 1, G),
                mir(1, 3, 1),
                tgt(0, 3, G),
                src(4, 0, WHITE, E),
                filt(4, 1, R),
                mir(4, 4, 0),
                tgt(5, 4, R)
            ]
        },
        {
            id: 'three-steps',
            name: '三色阶',
            tier: '标准',
            note: '先让白光分家，再请两面镜子和棱镜配合，把红、绿、蓝分别送到位。',
            w: 6,
            h: 6,
            par: 4,
            items: [
                src(3, 0, WHITE, E),
                pris(3, 2, 2),
                mir(0, 2, 1),
                mir(3, 4, 0),
                tgt(0, 4, R),
                tgt(5, 4, G),
                tgt(5, 2, B)
            ]
        },
        {
            id: 'confluence',
            name: '汇流',
            tier: '标准',
            note: '黄灯要同时收到红和绿：让红从下方来，绿从东边来。蓝灯则一路直下。',
            w: 7,
            h: 7,
            par: 3,
            items: [
                src(3, 0, WHITE, E),
                pris(3, 2, 3),
                mir(3, 4, 1),
                mir(0, 4, 0),
                tgt(0, 2, R | G),
                tgt(6, 2, B)
            ]
        },
        {
            id: 'cloister',
            name: '回廊',
            tier: '标准',
            note: '一面棱镜，三面镜子。别让哪束光走错岔路。',
            w: 7,
            h: 7,
            par: 5,
            items: [
                src(3, 0, WHITE, E),
                pris(3, 2, 2),
                mir(1, 2, 1),
                mir(3, 4, 0),
                mir(5, 2, 1),
                tgt(1, 6, R),
                tgt(6, 4, G),
                tgt(5, 0, B)
            ]
        },
        {
            id: 'shared-mirror',
            name: '共镜',
            tier: '进阶',
            note: '一束光从上方下、一束光从下方上，中间那面镜子同时接住它们。滤光片会先替你挑出颜色。',
            w: 7,
            h: 7,
            par: 3,
            items: [
                src(0, 0, WHITE, E),
                filt(0, 1, R),
                mir(0, 3, 0),
                mir(4, 3, 1),
                tgt(4, 0, R),
                src(6, 0, WHITE, E),
                filt(6, 1, B),
                mir(6, 3, 1),
                tgt(4, 6, B)
            ]
        },
        {
            id: 'return-white',
            name: '归白',
            tier: '困难',
            note: '红、绿、蓝从三方回到同一盏灯，重新汇成白色。六次旋转，一步都不能少？',
            w: 7,
            h: 7,
            par: 6,
            items: [
                src(3, 0, WHITE, E),
                pris(3, 2, 2),
                mir(0, 2, 1),
                mir(0, 5, 0),
                mir(6, 2, 0),
                mir(6, 5, 1),
                tgt(3, 5, WHITE)
            ]
        },
        {
            id: 'long-night',
            name: '长夜',
            tier: '困难',
            note: '让红与蓝在灯里会合，调出品红；绿则另走一条长路。一次旋转，会改变整条光路。',
            w: 8,
            h: 8,
            par: 7,
            items: [
                src(4, 0, WHITE, E),
                pris(4, 2, 2),
                mir(1, 2, 1),
                mir(1, 6, 0),
                mir(6, 2, 0),
                mir(6, 6, 1),
                mir(4, 4, 0),
                tgt(3, 6, R | B),
                tgt(7, 4, G)
            ]
        },
        {
            id: 'aurora',
            name: '极光',
            tier: '极境',
            note: '两台棱镜、七面镜子、三盏混色灯：黄、青、品红各由两束不同的原色拼成。让六条光路各就各位。',
            w: 9,
            h: 9,
            par: 9,
            items: [
                src(2, 0, WHITE, E),
                pris(2, 2, 1),
                mir(0, 2, 0),
                mir(2, 3, 0),
                mir(4, 2, 0),
                mir(4, 6, 0),
                mir(6, 8, 0),
                mir(0, 8, 0),
                mir(8, 6, 1),
                src(6, 4, WHITE, E),
                pris(6, 6, 3),
                tgt(0, 4, R | G),
                tgt(8, 3, G | B),
                tgt(4, 4, R | B)
            ]
        }
    ];

    if (typeof module === 'object' && module.exports) {
        module.exports = { LEVELS: LEVELS };
    } else {
        root.PRISM_LEVELS = LEVELS;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);
