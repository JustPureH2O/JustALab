/*!
 * Chroma Fill — palette and curated puzzle set.
 * 0 = target gold in every level.
 */
(function (root) {
    'use strict';

    const PALETTE = [
        { name: '鎏金', short: '金', hex: '#e7b45b', ink: '#3a280b', pattern: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,.32), transparent 45%)' },
        { name: '珊瑚', short: '朱', hex: '#d96752', ink: '#3b1008', pattern: 'repeating-linear-gradient(45deg, rgba(255,255,255,.12) 0 2px, transparent 2px 7px)' },
        { name: '青碧', short: '青', hex: '#319d93', ink: '#042e2a', pattern: 'repeating-linear-gradient(0deg, rgba(255,255,255,.14) 0 1.5px, transparent 1.5px 7px)' },
        { name: '群青', short: '蓝', hex: '#5a7fce', ink: '#0b1c44', pattern: 'repeating-linear-gradient(135deg, rgba(255,255,255,.12) 0 1px, transparent 1px 6px)' },
        { name: '紫藤', short: '紫', hex: '#a279cf', ink: '#24103f', pattern: 'repeating-linear-gradient(90deg, rgba(255,255,255,.1) 0 2px, transparent 2px 6px)' }
    ];

    const LEVELS = [
        {
            id: 'first-tide',
            name: '初潮',
            tier: '入门',
            note: '三两步，把潮湿的色块拢作一片。',
            target: 0,
            par: 4,
            limit: 5,
            rows: [
                '00112',
                '00112',
                '33112',
                '33440',
                '33440'
            ]
        },
        {
            id: 'shallow',
            name: '浅滩',
            tier: '入门',
            note: '颜色不多，先让金色连成岸。',
            target: 0,
            par: 4,
            limit: 6,
            rows: [
                '00120',
                '00120',
                '33120',
                '33440',
                '33440'
            ]
        },
        {
            id: 'wind-erosion',
            name: '风蚀',
            tier: '轻松',
            note: '石柱割开画布，但割不断颜色的回声。',
            target: 0,
            par: 5,
            limit: 7,
            rows: [
                '330001',
                '333400',
                '334111',
                '334.10',
                '334100',
                '221111'
            ]
        },
        {
            id: 'moss-trail',
            name: '苔痕',
            tier: '轻松',
            note: '让零散的金色从边角重新长出。',
            target: 0,
            par: 5,
            limit: 7,
            rows: [
                '212220',
                '223310',
                '2233.2',
                '311000',
                '0111.3',
                '201133'
            ]
        },
        {
            id: 'echo',
            name: '回声',
            tier: '标准',
            note: '一处落色，四面传来同一声回响。',
            target: 0,
            par: 5,
            limit: 7,
            rows: [
                '2211444',
                '1111444',
                '3144444',
                '02.1444',
                '0222222',
                '0240022',
                '0240022'
            ]
        },
        {
            id: 'stone-circle',
            name: '石阵',
            tier: '标准',
            note: '别急着清扫，先找到能把石阵围住的颜色。',
            target: 0,
            par: 5,
            limit: 7,
            rows: [
                '0331111',
                '0331111',
                '033.111',
                '00340.1',
                '0011003',
                '2211133',
                '2222222'
            ]
        },
        {
            id: 'counter-tide',
            name: '逆潮',
            tier: '进阶',
            note: '金色藏在暗流里，逆着它走。',
            target: 0,
            par: 6,
            limit: 8,
            rows: [
                '3333043',
                '33.0043',
                '33422.0',
                '2444210',
                '2220333',
                '2220033',
                '2000033'
            ]
        },
        {
            id: 'long-night',
            name: '长夜',
            tier: '进阶',
            note: '把散落的星子收束成同一束光。',
            target: 0,
            par: 6,
            limit: 8,
            rows: [
                '1111002',
                '1111002',
                '0000223',
                '0000223',
                '1133332',
                '1133332',
                '4444443'
            ]
        },
        {
            id: 'myriad',
            name: '万象',
            tier: '困难',
            note: '颜色越杂，越要相信连通块的引力。',
            target: 0,
            par: 6,
            limit: 8,
            rows: [
                '0334440',
                '0001441',
                '3311330',
                '3.44430',
                '3433111',
                '0003222',
                '0003222'
            ]
        },
        {
            id: 'deep-pupil',
            name: '深瞳',
            tier: '专家',
            note: '最后一眼，看向画布最深处的那点金。',
            target: 0,
            par: 6,
            limit: 8,
            rows: [
                '3344111',
                '33.4111',
                '0000004',
                '0000004',
                '2222111',
                '22221.1',
                '3311222'
            ]
        },
        {
            id: 'long-tide',
            name: '长潮',
            tier: '进阶',
            note: '十乘十的潮水退去后，金色仍留在中央。',
            target: 0,
            par: 5,
            limit: 7,
            rows: [
                '3332241111',
                '3322244111',
                '44422.1111',
                '3312222111',
                '2212200111',
                '22.1200111',
                '3111200113',
                '3111333333',
                '3113333333',
                '1113333333'
            ]
        },
        {
            id: 'boundless',
            name: '无垠',
            tier: '极境',
            note: '二十乘二十，视野尽头仍是同一种金。',
            target: 0,
            par: 5,
            limit: 7,
            rows: [
                '44444444222222222222',
                '444444444222224444.2',
                '44444444000224444422',
                '44404440000004444422',
                '44400444444443222222',
                '44400044444433223322',
                '44402444444333333322',
                '04422444444333333322',
                '00222244114333444322',
                '00222211111134444444',
                '22222211111000044433',
                '22222221100000044333',
                '22222222200004444333',
                '22222222200044444333',
                '00222222000004442333',
                '00222222200001222230',
                '00002222111111222200',
                '0000022411111112.000',
                '00000444411111112000',
                '00000444444111112000'
            ]
        }
    ];

    if (typeof module === 'object' && module.exports) {
        module.exports = { PALETTE: PALETTE, LEVELS: LEVELS };
    } else {
        root.CHROMA_PALETTE = PALETTE;
        root.CHROMA_LEVELS = LEVELS;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);
