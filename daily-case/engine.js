/*!
 * Daily Case — deterministic logic-grid puzzle generator.
 *
 * Model
 * -----
 * Four people (rows) and three attribute categories (4 values each) form a
 * 4×4×3 Latin-style assignment where every category is a permutation of its
 * values. There are (4!)^3 = 13,824 possible assignments; they are enumerated
 * once and every clue is a bitset over that assignment space.
 *
 * A daily puzzle is generated from its date string:
 *   1. pick a story template (hash of the date),
 *   2. pick one solution assignment with a seeded PRNG,
 *   3. list every true clue statement of five kinds over the solution,
 *   4. greedily intersect clue bitsets until only the solution remains,
 *   5. prune redundant clues (keeping a varied clue mix),
 *   6. shuffle and return the clue texts.
 *
 * Everything is pure & deterministic: the same date always produces the same
 * puzzle, with no network or storage involved.
 */
(function (root) {
    'use strict';

    const PEOPLE = 4;
    const CATS = 3; // attribute categories (people is category 0)
    const PERM_COUNT = 24;
    const TOTAL = 24 * 24 * 24; // 13,824 assignments
    const WORDS = (TOTAL + 31) >>> 5; // 432 uint32 words, exact
    const EPOCH_DAY = Math.floor(Date.UTC(2026, 0, 1) / 86400000);

    const ALL_BITS = new Uint32Array(WORDS);
    ALL_BITS.fill(0xffffffff);

    /* ---------------------------------------------------------------------
     * Assignment space
     * ------------------------------------------------------------------- */

    function buildPermutations() {
        const result = [];
        const a = [0, 1, 2, 3];
        function rec(k) {
            if (k === 4) {
                result.push(a.slice());
                return;
            }
            for (let i = k; i < 4; i++) {
                const tmp = a[k]; a[k] = a[i]; a[i] = tmp;
                rec(k + 1);
                const t2 = a[k]; a[k] = a[i]; a[i] = t2;
            }
        }
        rec(0);
        return result;
    }

    const PERMS = buildPermutations();
    // V[c][assignment*4 + person] = value index (c = 1..3)
    // INV[c][assignment*4 + value] = person row
    const V = [null, new Uint8Array(TOTAL * PEOPLE), new Uint8Array(TOTAL * PEOPLE), new Uint8Array(TOTAL * PEOPLE)];
    const INV = [null, new Uint8Array(TOTAL * PEOPLE), new Uint8Array(TOTAL * PEOPLE), new Uint8Array(TOTAL * PEOPLE)];

    (function fillAssignments() {
        let idx = 0;
        for (let i1 = 0; i1 < PERM_COUNT; i1++) {
            const p1 = PERMS[i1];
            for (let i2 = 0; i2 < PERM_COUNT; i2++) {
                const p2 = PERMS[i2];
                for (let i3 = 0; i3 < PERM_COUNT; i3++) {
                    const p3 = PERMS[i3];
                    const base = idx * PEOPLE;
                    for (let person = 0; person < PEOPLE; person++) {
                        const v1 = p1[person];
                        const v2 = p2[person];
                        const v3 = p3[person];
                        V[1][base + person] = v1; INV[1][base + v1] = person;
                        V[2][base + person] = v2; INV[2][base + v2] = person;
                        V[3][base + person] = v3; INV[3][base + v3] = person;
                    }
                    idx++;
                }
            }
        }
    })();

    /* ---------------------------------------------------------------------
     * Bitset helpers
     * ------------------------------------------------------------------- */

    function popcount32(x) {
        x = x - ((x >>> 1) & 0x55555555);
        x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
        return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
    }

    function andPopcount(a, b) {
        let count = 0;
        for (let w = 0; w < WORDS; w++) count += popcount32(a[w] & b[w]);
        return count;
    }

    function countBits(bits) {
        let count = 0;
        for (let w = 0; w < WORDS; w++) count += popcount32(bits[w]);
        return count;
    }

    function intersectionOf(clues, skip) {
        const out = new Uint32Array(ALL_BITS);
        for (let i = 0; i < clues.length; i++) {
            const clue = clues[i];
            if (clue === skip) continue;
            const bits = clue.bits;
            for (let w = 0; w < WORDS; w++) out[w] &= bits[w];
        }
        return out;
    }

    /* ---------------------------------------------------------------------
     * Seeded randomness
     * ------------------------------------------------------------------- */

    function hashString(str) {
        let h = 2166136261 >>> 0;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }

    function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
            a = (a + 0x6d2b79f5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function pickRandom(list, rng) {
        return list[Math.floor(rng() * list.length)];
    }

    function shuffle(list, rng) {
        for (let i = list.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            const tmp = list[i]; list[i] = list[j]; list[j] = tmp;
        }
        return list;
    }

    /* ---------------------------------------------------------------------
     * Dates
     * ------------------------------------------------------------------- */

    function isDateString(value) {
        return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
    }

    function parseDateParts(dateStr) {
        if (!isDateString(dateStr)) throw new Error('日期格式应为 YYYY-MM-DD');
        const year = Number(dateStr.slice(0, 4));
        const month = Number(dateStr.slice(5, 7));
        const day = Number(dateStr.slice(8, 10));
        if (year < 2000 || year > 2200) throw new Error('日期超出范围');
        const ms = Date.UTC(year, month - 1, day);
        const dt = new Date(ms);
        if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) {
            throw new Error('日期不存在');
        }
        return { year: year, month: month, day: day, dayIndex: Math.floor(ms / 86400000) };
    }

    function dayIndexFor(dateStr) {
        return parseDateParts(dateStr).dayIndex;
    }

    /** Case number shown on the case file (2026-01-01 is No. 1). */
    function caseNumberFor(dateStr) {
        return dayIndexFor(dateStr) - EPOCH_DAY + 1;
    }

    /* ---------------------------------------------------------------------
     * Story preparation
     * ------------------------------------------------------------------- */

    const preparedCache = new WeakMap();

    function prepareStory(story) {
        if (!story || typeof story !== 'object') throw new Error('案件模板为空');
        if (preparedCache.has(story)) return preparedCache.get(story);
        if (!Array.isArray(story.people) || story.people.length !== PEOPLE) {
            throw new Error('案件模板需要 4 个人物：' + (story.id || '?'));
        }
        if (new Set(story.people).size !== PEOPLE) throw new Error('人物姓名需要互不相同');
        if (!Array.isArray(story.categories) || story.categories.length !== CATS) {
            throw new Error('案件模板需要 3 个属性类别：' + (story.id || '?'));
        }
        let orderedIndex = -1;
        for (let i = 0; i < CATS; i++) {
            const cat = story.categories[i];
            if (!cat || !cat.title || !Array.isArray(cat.values) || cat.values.length !== PEOPLE) {
                throw new Error('属性类别需要 4 个选项：' + (story.id || '?'));
            }
            if (new Set(cat.values).size !== PEOPLE) throw new Error('选项需要互不相同：' + cat.title);
            if (typeof cat.subject !== 'function' || typeof cat.verb !== 'function' || typeof cat.negVerb !== 'function') {
                throw new Error('属性类别缺少措辞函数：' + cat.title);
            }
            if (cat.ordered) {
                if (orderedIndex !== -1) throw new Error('只能有一个有序类别');
                if (!cat.earlier) throw new Error('有序类别缺少比较词');
                orderedIndex = i + 1;
            }
        }
        if (orderedIndex === -1) throw new Error('需要一个有序类别');
        if (!story.question || typeof story.question.text !== 'string' || typeof story.question.verdict !== 'function') {
            throw new Error('缺少问题或结案文案');
        }
        let questionCat = -1;
        for (let i = 0; i < CATS; i++) {
            if (story.categories[i].key === story.question.cat) questionCat = i + 1;
        }
        if (questionCat === -1) throw new Error('问题指向的类别不存在');
        const questionValue = story.categories[questionCat - 1].values.indexOf(story.question.value);
        if (questionValue === -1) throw new Error('问题指向的选项不存在');

        const prepared = {
            story: story,
            people: story.people,
            cats: story.categories, // index 0..2 ↔ category index 1..3
            orderedIndex: orderedIndex,
            orderedCat: story.categories[orderedIndex - 1],
            questionCat: questionCat,
            questionValue: questionValue
        };
        preparedCache.set(story, prepared);
        return prepared;
    }

    function valueName(prep, cat, value) {
        return prep.cats[cat - 1].values[value];
    }
    function subjectOf(prep, cat, value) {
        return prep.cats[cat - 1].subject(valueName(prep, cat, value));
    }
    function verbOf(prep, cat, value) {
        return prep.cats[cat - 1].verb(valueName(prep, cat, value));
    }
    function negVerbOf(prep, cat, value) {
        return prep.cats[cat - 1].negVerb(valueName(prep, cat, value));
    }

    /* ---------------------------------------------------------------------
     * Clue bitsets
     * ------------------------------------------------------------------- */

    function buildBitsForClue(clue) {
        const bits = new Uint32Array(WORDS);
        const kind = clue.kind;
        if (kind === 'direct' || kind === 'not') {
            const vc = V[clue.cat];
            const p = clue.person;
            const value = clue.value;
            const wantEqual = kind === 'direct';
            for (let a = 0; a < TOTAL; a++) {
                const ok = (vc[(a << 2) + p] === value) === wantEqual;
                if (ok) {
                    const word = a >>> 5;
                    bits[word] |= 1 << (a & 31);
                }
            }
            return bits;
        }
        if (kind === 'link' || kind === 'link-not') {
            const ia = INV[clue.a];
            const ib = INV[clue.b];
            const va = clue.va;
            const vb = clue.vb;
            const wantEqual = kind === 'link';
            for (let a = 0; a < TOTAL; a++) {
                const base = a << 2;
                const ok = (ia[base + va] === ib[base + vb]) === wantEqual;
                if (ok) {
                    const word = a >>> 5;
                    bits[word] |= 1 << (a & 31);
                }
            }
            return bits;
        }
        if (kind === 'order') {
            const vo = V[clue.oc];
            const ea = clue.a;
            const eb = clue.b;
            const ia = ea.cat ? INV[ea.cat] : null;
            const ib = eb.cat ? INV[eb.cat] : null;
            for (let a = 0; a < TOTAL; a++) {
                const base = a << 2;
                const rowA = ea.cat ? ia[base + ea.value] : ea.value;
                const rowB = eb.cat ? ib[base + eb.value] : eb.value;
                if (vo[base + rowA] < vo[base + rowB]) {
                    const word = a >>> 5;
                    bits[word] |= 1 << (a & 31);
                }
            }
            return bits;
        }
        throw new Error('未知线索类别：' + kind);
    }

    /* ---------------------------------------------------------------------
     * Candidate clues for one solution
     * ------------------------------------------------------------------- */

    function buildCandidates(prep, solutionIndex) {
        const sol = [null, new Array(PEOPLE), new Array(PEOPLE), new Array(PEOPLE)];
        const rowOf = [null, new Array(PEOPLE), new Array(PEOPLE), new Array(PEOPLE)];
        for (let c = 1; c <= CATS; c++) {
            for (let p = 0; p < PEOPLE; p++) {
                const val = V[c][(solutionIndex << 2) + p];
                sol[c][p] = val;
                rowOf[c][val] = p;
            }
        }

        const candidates = [];
        const seenText = new Set();
        const seenKey = new Set();

        function add(clue, text) {
            if (seenText.has(text)) return;
            if (clue.key) {
                if (seenKey.has(clue.key)) return;
                seenKey.add(clue.key);
            }
            seenText.add(text);
            clue.text = text;
            clue.bits = buildBitsForClue(clue);
            candidates.push(clue);
        }

        // 1. Direct: person has value.
        for (let c = 1; c <= CATS; c++) {
            for (let p = 0; p < PEOPLE; p++) {
                const value = sol[c][p];
                if (c === prep.questionCat && value === prep.questionValue) continue; // never reveal the answer directly
                add(
                    { kind: 'direct', cat: c, person: p, value: value, key: 'direct:' + c + ':' + p + ':' + value },
                    prep.people[p] + verbOf(prep, c, value)
                );
            }
        }

        // 2. Direct negation: person does not have value.
        for (let c = 1; c <= CATS; c++) {
            for (let p = 0; p < PEOPLE; p++) {
                for (let value = 0; value < PEOPLE; value++) {
                    if (value === sol[c][p]) continue;
                    add(
                        { kind: 'not', cat: c, person: p, value: value, key: 'not:' + c + ':' + p + ':' + value },
                        prep.people[p] + negVerbOf(prep, c, value)
                    );
                }
            }
        }

        // 3. Positive links between two attribute categories.
        const pairs = [[1, 2], [1, 3], [2, 3]];
        for (let pi = 0; pi < pairs.length; pi++) {
            const a = pairs[pi][0];
            const b = pairs[pi][1];
            for (let p = 0; p < PEOPLE; p++) {
                const va = sol[a][p];
                const vb = sol[b][p];
                add(
                    { kind: 'link', a: a, va: va, b: b, vb: vb, key: 'link:' + a + ':' + va + ':' + b + ':' + vb },
                    subjectOf(prep, a, va) + verbOf(prep, b, vb)
                );
            }
        }

        // 4. Negative links between two attribute categories.
        for (let pi = 0; pi < pairs.length; pi++) {
            const a = pairs[pi][0];
            const b = pairs[pi][1];
            for (let va = 0; va < PEOPLE; va++) {
                for (let vb = 0; vb < PEOPLE; vb++) {
                    if (rowOf[a][va] === rowOf[b][vb]) continue;
                    add(
                        { kind: 'link-not', a: a, va: va, b: b, vb: vb, key: 'link-not:' + a + ':' + va + ':' + b + ':' + vb },
                        subjectOf(prep, a, va) + negVerbOf(prep, b, vb)
                    );
                }
            }
        }

        // 5. Ordering clues on the ordered category (at least one side is a person).
        const oc = prep.orderedIndex;
        const orderedCat = prep.orderedCat;
        const entities = [];
        for (let p = 0; p < PEOPLE; p++) {
            entities.push({
                cat: 0,
                value: p,
                label: prep.people[p],
                pos: sol[oc][p]
            });
        }
        for (let c = 1; c <= CATS; c++) {
            if (c === oc) continue;
            for (let value = 0; value < PEOPLE; value++) {
                entities.push({
                    cat: c,
                    value: value,
                    label: subjectOf(prep, c, value),
                    pos: sol[oc][rowOf[c][value]]
                });
            }
        }
        for (let i = 0; i < entities.length; i++) {
            for (let j = i + 1; j < entities.length; j++) {
                const ea = entities[i];
                const eb = entities[j];
                if (ea.cat !== 0 && eb.cat !== 0) continue;
                if (ea.pos === eb.pos) continue;
                const earlier = ea.pos < eb.pos ? ea : eb;
                const later = ea.pos < eb.pos ? eb : ea;
                const key = 'order:' + earlier.cat + ':' + earlier.value + '<' + later.cat + ':' + later.value;
                add(
                    {
                        kind: 'order',
                        oc: oc,
                        a: { cat: earlier.cat, value: earlier.value },
                        b: { cat: later.cat, value: later.value },
                        key: key
                    },
                    earlier.label + '比' + later.label + orderedCat.earlier
                );
            }
        }

        return { candidates: candidates, sol: sol, rowOf: rowOf };
    }

    /* ---------------------------------------------------------------------
     * Clue selection
     * ------------------------------------------------------------------- */

    const TYPE_WEIGHTS = {
        direct: 0.78,
        not: 1.0,
        link: 1.18,
        'link-not': 1.05,
        order: 1.12
    };

    function selectClues(candidates, baseSeed) {
        const pools = { direct: [], not: [], link: [], 'link-not': [], order: [] };
        for (let i = 0; i < candidates.length; i++) pools[candidates[i].kind].push(candidates[i]);
        if (!pools.direct.length || !pools.order.length || !pools.link.length || (!pools.not.length && !pools['link-not'].length)) {
            throw new Error('可选线索不足，无法生成谜题');
        }
        const negativePool = pools.not.concat(pools['link-not']);
        const ATTEMPTS = 22;
        let best = null;
        let fallback = null;

        for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
            const rng = mulberry32((baseSeed + Math.imul(attempt + 1, 0x9e3779b1)) >>> 0);
            const used = new Set();
            const chosen = [];
            const counts = { direct: 0, not: 0, link: 0, 'link-not': 0, order: 0 };
            let inter = new Uint32Array(ALL_BITS);
            let count = TOTAL;

            function addCand(cand) {
                if (!cand || used.has(cand)) return;
                used.add(cand);
                chosen.push(cand);
                counts[cand.kind]++;
                let total = 0;
                const bits = cand.bits;
                for (let w = 0; w < WORDS; w++) {
                    const v = inter[w] & bits[w];
                    inter[w] = v;
                    total += popcount32(v);
                }
                count = total;
            }

            // Seed with a varied starting set.
            if (rng() < 0.82) addCand(pickRandom(pools.direct, rng));
            addCand(pickRandom(pools.order, rng));
            addCand(pickRandom(pools.link, rng));
            addCand(pickRandom(negativePool, rng));

            let failed = false;
            while (count > 1) {
                if (chosen.length >= 14) { failed = true; break; }
                const scored = [];
                for (let i = 0; i < candidates.length; i++) {
                    const cand = candidates[i];
                    if (used.has(cand)) continue;
                    if (cand.kind === 'direct' && counts.direct >= 2) continue;
                    const c = andPopcount(inter, cand.bits);
                    if (c >= count) continue;
                    let weight = TYPE_WEIGHTS[cand.kind];
                    if (counts[cand.kind] >= 3) weight *= 0.72;
                    scored.push({ cand: cand, score: (count - c) * weight });
                }
                if (!scored.length) { failed = true; break; }
                scored.sort(function (a, b) { return b.score - a.score; });
                const top = scored.slice(0, Math.min(6, scored.length));
                let totalWeight = 0;
                for (let i = 0; i < top.length; i++) totalWeight += top[i].score;
                let roll = rng() * totalWeight;
                let chosenPick = top[top.length - 1];
                for (let i = 0; i < top.length; i++) {
                    roll -= top[i].score;
                    if (roll <= 0) { chosenPick = top[i]; break; }
                }
                addCand(chosenPick.cand);
            }
            if (failed || count !== 1) continue;

            // Remove redundant clues while keeping a varied minimum.
            const shuffled = shuffle(chosen.slice(), rng);
            for (let i = 0; i < shuffled.length; i++) {
                const cand = shuffled[i];
                const nextCounts = {
                    direct: counts.direct,
                    not: counts.not,
                    link: counts.link,
                    'link-not': counts['link-not'],
                    order: counts.order
                };
                nextCounts[cand.kind]--;
                if (cand.kind === 'order' && nextCounts.order < 1) continue;
                if (cand.kind === 'link' && nextCounts.link < 1) continue;
                if (nextCounts.not + nextCounts['link-not'] < 1) continue;
                if (nextCounts.direct > 2) continue;
                const test = intersectionOf(chosen, cand);
                if (countBits(test) === 1) {
                    chosen.splice(chosen.indexOf(cand), 1);
                    inter = test;
                    count = 1;
                    counts.direct = nextCounts.direct;
                    counts.not = nextCounts.not;
                    counts.link = nextCounts.link;
                    counts['link-not'] = nextCounts['link-not'];
                    counts.order = nextCounts.order;
                }
            }

            const total = chosen.length;
            const directCount = counts.direct;
            const kindTypes = (counts.direct ? 1 : 0) + (counts.not ? 1 : 0) + (counts.link ? 1 : 0) +
                (counts['link-not'] ? 1 : 0) + (counts.order ? 1 : 0);
            let score = 0;
            score -= Math.abs(total - 7) * 7;
            if (total < 5 || total > 9) score -= 30;
            if (directCount > 2) score -= 20;
            if (directCount === 1) score += 5;
            else if (directCount === 2) score += 1;
            score += kindTypes * 2;
            if (counts.not > 0 && counts['link-not'] > 0) score += 3;
            if (counts.order >= 1 && counts.order <= 2) score += 2;
            if (counts.link >= 1) score += 2;
            const maxKind = Math.max(counts.direct, counts.not, counts.link, counts['link-not'], counts.order);
            score -= Math.max(0, maxKind - 3) * 4;

            const result = { clues: chosen.slice(), score: score, counts: counts, total: total };
            if (!fallback || result.score > fallback.score) fallback = result;
            const valid = total >= 5 && total <= 9 && directCount <= 2 &&
                counts.order >= 1 && counts.link >= 1 && (counts.not + counts['link-not']) >= 1;
            if (valid && (!best || result.score > best.score)) best = result;
        }

        const picked = best || fallback;
        if (!picked) throw new Error('无法生成唯一解线索');
        return shuffle(picked.clues.slice(), mulberry32((baseSeed ^ 0x85ebca6b) >>> 0));
    }

    /* ---------------------------------------------------------------------
     * Public generation API
     * ------------------------------------------------------------------- */

    function generate(dateStr, stories) {
        const parts = parseDateParts(dateStr);
        if (!Array.isArray(stories) || !stories.length) throw new Error('缺少案件模板');
        const storyIndex = hashString('daily-case-story-v1|' + dateStr) % stories.length;
        const story = stories[storyIndex];
        const prep = prepareStory(story);

        const seed = hashString('daily-case-v1|' + dateStr + '|' + story.id) >>> 0;
        const solutionIndex = Math.floor(mulberry32(seed)() * TOTAL);
        const built = buildCandidates(prep, solutionIndex);
        const clueSeed = hashString('daily-case-clues-v1|' + dateStr + '|' + story.id) >>> 0;
        const selected = selectClues(built.candidates, clueSeed);

        const answerPerson = built.rowOf[prep.questionCat][prep.questionValue];
        const answerName = prep.people[answerPerson];

        const categories = prep.cats.map(function (cat) {
            return {
                key: cat.key,
                title: cat.title,
                values: cat.values.slice(),
                ordered: !!cat.ordered
            };
        });

        const solutionValues = [];
        for (let c = 1; c <= CATS; c++) solutionValues.push(built.sol[c].slice());

        const clues = selected.map(function (clue, i) {
            const out = { id: i + 1, kind: clue.kind, text: clue.text };
            if (clue.kind === 'direct' || clue.kind === 'not') {
                out.cat = clue.cat;
                out.person = clue.person;
                out.value = clue.value;
            } else if (clue.kind === 'link' || clue.kind === 'link-not') {
                out.a = clue.a;
                out.va = clue.va;
                out.b = clue.b;
                out.vb = clue.vb;
            } else if (clue.kind === 'order') {
                out.oc = clue.oc;
                out.a = { cat: clue.a.cat, value: clue.a.value };
                out.b = { cat: clue.b.cat, value: clue.b.value };
            }
            return out;
        });

        const clueCount = clues.length;
        const difficulty = clueCount <= 6 ? '轻量' : clueCount <= 7 ? '标准' : '进阶';

        return {
            date: dateStr,
            caseNo: parts.dayIndex - EPOCH_DAY + 1,
            storyId: story.id,
            storyIndex: storyIndex,
            title: story.title,
            kicker: story.kicker,
            intro: story.intro,
            people: prep.people.slice(),
            categories: categories,
            orderedKey: prep.orderedCat.key,
            question: {
                text: story.question.text,
                cat: prep.questionCat,
                catKey: prep.cats[prep.questionCat - 1].key,
                catTitle: prep.cats[prep.questionCat - 1].title,
                value: prep.questionValue,
                valueName: prep.cats[prep.questionCat - 1].values[prep.questionValue],
                answerPerson: answerPerson,
                answerName: answerName,
                verdict: story.question.verdict(answerName)
            },
            solution: {
                values: solutionValues, // values[c-1][person] = valueIndex
                answerPerson: answerPerson
            },
            clues: clues,
            clueCount: clueCount,
            difficulty: difficulty
        };
    }

    /**
     * Full marks array for the three 4×4 grids:
     * index = (cat * 4 + person) * 4 + value; 2 = ✓, 1 = ✗.
     */
    function solutionMarks(puzzle) {
        const marks = new Array(CATS * PEOPLE * PEOPLE).fill(1);
        for (let c = 0; c < CATS; c++) {
            for (let p = 0; p < PEOPLE; p++) {
                const v = puzzle.solution.values[c][p];
                marks[(c * PEOPLE + p) * PEOPLE + v] = 2;
            }
        }
        return marks;
    }

    const api = {
        PEOPLE: PEOPLE,
        CATS: CATS,
        ASSIGNMENTS: TOTAL,
        isDateString: isDateString,
        dayIndexFor: dayIndexFor,
        caseNumberFor: caseNumberFor,
        generate: generate,
        solutionMarks: solutionMarks,
        // exported for tests
        _hashString: hashString,
        _mulberry32: mulberry32
    };

    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    } else {
        root.DailyCaseEngine = api;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);
