/*!
 * Daily Case — story templates.
 *
 * Every story has four people and three attribute categories (four values each).
 * Exactly one attribute category is `ordered` (its values are listed in ascending
 * order) and supplies the comparison phrase used by ordering clues.
 *
 * Category phrase contract:
 *   subject(v)  — noun phrase for the person holding value v   ("喝美式的人")
 *   verb(v)     — predicate after a person / subject phrase     ("喝美式")
 *   negVerb(v)  — negated predicate                             ("没喝美式")
 */
(function (root) {
    'use strict';

    // Add a typographic space before values that start with a digit ("带着 07 号种子管").
    function unit(v) {
        return /^\d/.test(v) ? ' ' + v : v;
    }

    const STORIES = [
        {
            id: 'lab-coffee',
            title: '实验室的失窃咖啡',
            kicker: 'LAB / 冷藏柜失窃',
            intro: '早上八点，生物楼 3 号实验室的冷藏柜被人打开，贴着手写标签的那杯「特调咖啡」不翼而飞。门禁记录显示，只有四个人在 08:10 到 09:40 之间刷卡进过实验室。',
            people: ['林夏', '周野', '许澄', '陈默'],
            categories: [
                {
                    key: 'place',
                    title: '地点',
                    values: ['档案室', '显微室', '资料库', '休息间'],
                    subject: function (v) { return '在' + v + '的人'; },
                    verb: function (v) { return '在' + v; },
                    negVerb: function (v) { return '不在' + v; }
                },
                {
                    key: 'drink',
                    title: '饮品',
                    values: ['特调咖啡', '冰美式', '乌龙茶', '热可可'],
                    subject: function (v) { return '喝' + v + '的人'; },
                    verb: function (v) { return '喝' + v; },
                    negVerb: function (v) { return '没喝' + v; }
                },
                {
                    key: 'time',
                    title: '到达时间',
                    ordered: true,
                    values: ['08:10', '08:40', '09:10', '09:40'],
                    earlier: '到得早',
                    later: '到得晚',
                    subject: function (v) { return v + ' 到的人'; },
                    verb: function (v) { return '在 ' + v + ' 到达'; },
                    negVerb: function (v) { return '不是 ' + v + ' 到的'; }
                }
            ],
            question: {
                cat: 'drink',
                value: '特调咖啡',
                text: '谁喝掉了那杯特调咖啡？',
                verdict: function (name) { return name + '喝掉了那杯特调咖啡，杯底还留着一点没化开的方糖。'; }
            }
        },
        {
            id: 'library-atlas',
            title: '闭馆后的图书馆',
            kicker: 'LIBRARY / 闭馆失窃',
            intro: '闭馆铃响过之后，还书箱里多了一张没有登记的借阅卡，那本珍贵的《植物图鉴》也不在架上。当晚只有四位读者留到了最后。',
            people: ['苏禾', '沈砚', '顾遥', '陆川'],
            categories: [
                {
                    key: 'zone',
                    title: '阅览区',
                    values: ['古籍区', '期刊区', '自习区', '电子区'],
                    subject: function (v) { return '在' + v + '的人'; },
                    verb: function (v) { return '在' + v; },
                    negVerb: function (v) { return '不在' + v; }
                },
                {
                    key: 'book',
                    title: '借阅的书',
                    values: ['植物图鉴', '星图年鉴', '推理小说', '旧诗集'],
                    subject: function (v) { return '借了《' + v + '》的人'; },
                    verb: function (v) { return '借了《' + v + '》'; },
                    negVerb: function (v) { return '没借《' + v + '》'; }
                },
                {
                    key: 'time',
                    title: '离馆时间',
                    ordered: true,
                    values: ['17:10', '17:40', '18:10', '18:40'],
                    earlier: '走得早',
                    later: '走得晚',
                    subject: function (v) { return v + ' 离馆的人'; },
                    verb: function (v) { return '在 ' + v + ' 离馆'; },
                    negVerb: function (v) { return '不是 ' + v + ' 离馆的'; }
                }
            ],
            question: {
                cat: 'book',
                value: '植物图鉴',
                text: '谁拿走了那本《植物图鉴》？',
                verdict: function (name) { return name + '把《植物图鉴》夹在大衣里带出了图书馆。'; }
            }
        },
        {
            id: 'theatre-watch',
            title: '午夜剧场的黄铜怀表',
            kicker: 'THEATRE / 后台失物',
            intro: '彩排结束，道具间里那枚用来压轴的黄铜怀表不见了。舞台上刚熄灯，后台只剩四位演职人员还在收拾。',
            people: ['程雾', '白露', '唐棠', '闻舟'],
            categories: [
                {
                    key: 'spot',
                    title: '位置',
                    values: ['化妆间', '道具间', '灯光台', '侧幕'],
                    subject: function (v) { return '在' + v + '的人'; },
                    verb: function (v) { return '在' + v; },
                    negVerb: function (v) { return '不在' + v; }
                },
                {
                    key: 'prop',
                    title: '随身道具',
                    values: ['黄铜怀表', '折扇', '面具', '旧票根'],
                    subject: function (v) { return '带着' + v + '的人'; },
                    verb: function (v) { return '带着' + v; },
                    negVerb: function (v) { return '没带' + v; }
                },
                {
                    key: 'time',
                    title: '到场时间',
                    ordered: true,
                    values: ['18:20', '18:50', '19:20', '19:50'],
                    earlier: '到得早',
                    later: '到得晚',
                    subject: function (v) { return v + ' 到场的人'; },
                    verb: function (v) { return '在 ' + v + ' 到场'; },
                    negVerb: function (v) { return '不是 ' + v + ' 到场的'; }
                }
            ],
            question: {
                cat: 'prop',
                value: '黄铜怀表',
                text: '谁拿走了那枚黄铜怀表？',
                verdict: function (name) { return name + '把黄铜怀表揣进了演出服口袋。'; }
            }
        },
        {
            id: 'observatory-film',
            title: '天文台的星空底片',
            kicker: 'OBSERVATORY / 观测室',
            intro: '山顶观测站夜里起了雾，装订好的那卷星空底片却不见了。四位值守的人都说自己没进过底片库。',
            people: ['叶澄', '纪南', '安和', '宋岚'],
            categories: [
                {
                    key: 'place',
                    title: '位置',
                    values: ['观测室', '底片库', '控制室', '休息舱'],
                    subject: function (v) { return '在' + v + '的人'; },
                    verb: function (v) { return '在' + v; },
                    negVerb: function (v) { return '不在' + v; }
                },
                {
                    key: 'gear',
                    title: '随身物品',
                    values: ['星空底片', '星图册', '录音笔', '计时器'],
                    subject: function (v) { return '带着' + v + '的人'; },
                    verb: function (v) { return '带着' + v; },
                    negVerb: function (v) { return '没带' + v; }
                },
                {
                    key: 'shift',
                    title: '值守班次',
                    ordered: true,
                    values: ['上半夜', '下半夜', '凌晨', '拂晓'],
                    earlier: '接班更早',
                    later: '接班更晚',
                    subject: function (v) { return '值' + v + '班的人'; },
                    verb: function (v) { return '值' + v + '班'; },
                    negVerb: function (v) { return '不值' + v + '班'; }
                }
            ],
            question: {
                cat: 'gear',
                value: '星空底片',
                text: '谁拿走了那卷星空底片？',
                verdict: function (name) { return name + '带走了那卷星空底片，说自己只是想“再看一眼真正的星空”。'; }
            }
        },
        {
            id: 'gallery-sketch',
            title: '美术馆的失窃画稿',
            kicker: 'GALLERY / 闭馆之后',
            intro: '大展前夜，一幅尚未公开的速写原作从画室消失，画架上只留下一枚沾了炭笔灰的指纹。四位布展人员都留到了最后。',
            people: ['姜予', '闻溪', '裴照', '黎安'],
            categories: [
                {
                    key: 'place',
                    title: '位置',
                    values: ['主展厅', '装裱间', '画室', '仓库'],
                    subject: function (v) { return '在' + v + '的人'; },
                    verb: function (v) { return '在' + v; },
                    negVerb: function (v) { return '不在' + v; }
                },
                {
                    key: 'item',
                    title: '随身物品',
                    values: ['速写原作', '颜料箱', '裁纸刀', '照度计'],
                    subject: function (v) { return '带着' + v + '的人'; },
                    verb: function (v) { return '带着' + v; },
                    negVerb: function (v) { return '没带' + v; }
                },
                {
                    key: 'time',
                    title: '离馆时间',
                    ordered: true,
                    values: ['20:10', '20:40', '21:10', '21:40'],
                    earlier: '走得早',
                    later: '走得晚',
                    subject: function (v) { return v + ' 离馆的人'; },
                    verb: function (v) { return '在 ' + v + ' 离馆'; },
                    negVerb: function (v) { return '不是 ' + v + ' 离馆的'; }
                }
            ],
            question: {
                cat: 'item',
                value: '速写原作',
                text: '谁拿走了那幅速写原作？',
                verdict: function (name) { return name + '把速写原作卷进画筒带走了。'; }
            }
        },
        {
            id: 'garden-seed',
            title: '植物园的种子库',
            kicker: 'GARDEN / 种子库',
            intro: '温室夜班交接时，编号 07 的种子管不见了。门禁记录显示，只有四位研究员在夜里进过温室。',
            people: ['乔木', '温言', '林栖', '时雨'],
            categories: [
                {
                    key: 'place',
                    title: '区域',
                    values: ['育苗区', '温室', '种子库', '工具间'],
                    subject: function (v) { return '在' + v + '的人'; },
                    verb: function (v) { return '在' + v; },
                    negVerb: function (v) { return '不在' + v; }
                },
                {
                    key: 'item',
                    title: '物品',
                    values: ['07 号种子管', '培养皿', '记录板', '喷壶'],
                    subject: function (v) { return '带着' + unit(v) + '的人'; },
                    verb: function (v) { return '带着' + unit(v); },
                    negVerb: function (v) { return '没带' + unit(v); }
                },
                {
                    key: 'time',
                    title: '到达时间',
                    ordered: true,
                    values: ['21:20', '21:50', '22:20', '22:50'],
                    earlier: '来得早',
                    later: '来得晚',
                    subject: function (v) { return v + ' 来的人'; },
                    verb: function (v) { return '在 ' + v + ' 来到温室'; },
                    negVerb: function (v) { return '不是 ' + v + ' 到的'; }
                }
            ],
            question: {
                cat: 'item',
                value: '07 号种子管',
                text: '谁拿走了 07 号种子管？',
                verdict: function (name) { return name + '把 07 号种子管藏进了实验服口袋。'; }
            }
        }
    ];

    if (typeof module === 'object' && module.exports) {
        module.exports = { STORIES: STORIES };
    } else {
        root.DAILY_CASE_STORIES = STORIES;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);
