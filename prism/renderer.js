/*!
 * Prism — canvas renderer for the game and the custom puzzle editor.
 * Depends on PrismEngine (global) for direction / colour helpers.
 */
(function (root) {
    'use strict';

    const Eng = root.PrismEngine;
    const TAU = Math.PI * 2;
    const FONT_MONO = '"SFMono-Regular", "Cascadia Code", "Roboto Mono", Consolas, monospace';
    const FONT_SANS = '"Inter", -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';

    /* ---------------------------------------------------------------------
     * Geometry
     * ------------------------------------------------------------------- */

    function layout(size, cols, rows) {
        const pad = Math.max(7, size * 0.032);
        const cell = (size - pad * 2) / Math.max(cols, rows);
        return {
            size: size,
            cols: cols,
            rows: rows,
            pad: pad,
            cell: cell,
            x0: (size - cell * cols) / 2,
            y0: (size - cell * rows) / 2
        };
    }

    function center(lay, r, c) {
        return {
            x: lay.x0 + (c + 0.5) * lay.cell,
            y: lay.y0 + (r + 0.5) * lay.cell
        };
    }

    function cellAt(lay, x, y) {
        const c = Math.floor((x - lay.x0) / lay.cell);
        const r = Math.floor((y - lay.y0) / lay.cell);
        if (c < 0 || c >= lay.cols || r < 0 || r >= lay.rows) return null;
        return { r: r, c: c };
    }

    function tileRect(lay, r, c) {
        const gap = lay.cell * 0.045;
        return {
            x: lay.x0 + c * lay.cell + gap,
            y: lay.y0 + r * lay.cell + gap,
            w: lay.cell - gap * 2,
            h: lay.cell - gap * 2
        };
    }

    function pathRoundRect(ctx, x, y, w, h, r) {
        const radius = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.arcTo(x + w, y, x + w, y + h, radius);
        ctx.arcTo(x + w, y + h, x, y + h, radius);
        ctx.arcTo(x, y + h, x, y, radius);
        ctx.arcTo(x, y, x + w, y, radius);
        ctx.closePath();
    }

    function clamp01(t) {
        return t < 0 ? 0 : t > 1 ? 1 : t;
    }

    function easeOutCubic(t) {
        const u = 1 - clamp01(t);
        return 1 - u * u * u;
    }

    /* ---------------------------------------------------------------------
     * Small shared glyphs
     * ------------------------------------------------------------------- */

    function strokeArcArrow(ctx, x, y, r, start, end, color, width) {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(x, y, r, start, end, false);
        ctx.stroke();
        const ex = x + Math.cos(end) * r;
        const ey = y + Math.sin(end) * r;
        const tx = -Math.sin(end);
        const ty = Math.cos(end);
        const nx = Math.cos(end);
        const ny = Math.sin(end);
        const len = r * 0.72;
        ctx.beginPath();
        ctx.moveTo(ex + tx * len * 0.9, ey + ty * len * 0.9);
        ctx.lineTo(ex - tx * len * 0.35 + nx * len * 0.55, ey - ty * len * 0.35 + ny * len * 0.55);
        ctx.lineTo(ex - tx * len * 0.35 - nx * len * 0.55, ey - ty * len * 0.35 - ny * len * 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function drawRotateHint(ctx, cx, cy, cs) {
        const ix = cx + cs * 0.305;
        const iy = cy - cs * 0.305;
        const r = Math.max(2.6, cs * 0.072);
        strokeArcArrow(ctx, ix, iy, r, Math.PI * 0.72, Math.PI * 2.02, 'rgba(176, 208, 255, .66)', Math.max(1, cs * 0.028));
    }

    function drawFixedPin(ctx, cx, cy, cs) {
        const ix = cx + cs * 0.31;
        const iy = cy - cs * 0.31;
        const r = Math.max(1.8, cs * 0.036);
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, .26)';
        ctx.beginPath();
        ctx.arc(ix, iy, r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, .18)';
        ctx.lineWidth = Math.max(1, cs * 0.018);
        ctx.beginPath();
        ctx.arc(ix, iy, r * 1.9, 0, TAU);
        ctx.stroke();
        ctx.restore();
    }

    /* ---------------------------------------------------------------------
     * Tiles
     * ------------------------------------------------------------------- */

    function drawBaseTile(ctx, lay, r, c, hasPiece) {
        const t = tileRect(lay, r, c);
        pathRoundRect(ctx, t.x, t.y, t.w, t.h, lay.cell * 0.15);
        ctx.fillStyle = hasPiece ? 'rgba(255, 255, 255, .045)' : 'rgba(255, 255, 255, .022)';
        ctx.fill();
        ctx.strokeStyle = hasPiece ? 'rgba(190, 215, 255, .10)' : 'rgba(190, 215, 255, .055)';
        ctx.lineWidth = Math.max(1, lay.cell * 0.012);
        ctx.stroke();
    }

    function drawWall(ctx, cx, cy, cs) {
        const half = cs * 0.43;
        ctx.save();
        pathRoundRect(ctx, cx - half, cy - half, half * 2, half * 2, cs * 0.13);
        ctx.fillStyle = '#070b12';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, .055)';
        ctx.lineWidth = Math.max(1, cs * 0.014);
        ctx.stroke();
        ctx.clip();
        ctx.strokeStyle = 'rgba(160, 190, 230, .075)';
        ctx.lineWidth = Math.max(1, cs * 0.028);
        const step = cs * 0.14;
        for (let k = -half * 3; k < half * 3; k += step) {
            ctx.beginPath();
            ctx.moveTo(cx - half + k, cy + half);
            ctx.lineTo(cx - half + k + half * 2, cy - half);
            ctx.stroke();
        }
        ctx.restore();
        // small dark pin
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI / 4);
        const d = cs * 0.07;
        ctx.strokeStyle = 'rgba(170, 200, 240, .2)';
        ctx.lineWidth = Math.max(1, cs * 0.02);
        ctx.strokeRect(-d, -d, d * 2, d * 2);
        ctx.restore();
    }

    /* ---------------------------------------------------------------------
     * Beams
     * ------------------------------------------------------------------- */

    function drawBeams(ctx, lay, beams, time, reducedMotion) {
        if (!beams || !beams.length) return;
        const cs = lay.cell;
        const period = cs * 0.46;
        const dash = cs * 0.095;
        const flowOffset = reducedMotion ? 0 : -((time * cs * 0.0015) % period);
        const w = lay.cols;
        // Bounds: beams never leave the grid.
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let pass = 0; pass < 3; pass++) {
            for (let i = 0; i < beams.length; i++) {
                const beam = beams[i];
                const from = beam.from;
                const fr = (from / w) | 0;
                const fc = from - fr * w;
                const a = center(lay, fr, fc);
                const d = Eng.DIRS[beam.dir];
                const bx = a.x + d[1] * cs;
                const by = a.y + d[0] * cs;
                let width;
                let alpha;
                if (pass === 0) { width = cs * 0.36; alpha = 0.105; }
                else if (pass === 1) { width = cs * 0.15; alpha = 0.24; }
                else { width = cs * 0.058; alpha = 0.96; }
                ctx.strokeStyle = Eng.beamColor(beam.mask, alpha);
                ctx.lineWidth = Math.max(1.2, width);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(bx, by);
                ctx.stroke();
            }
        }

        if (!reducedMotion) {
            ctx.strokeStyle = 'rgba(255, 255, 255, .72)';
            ctx.lineWidth = Math.max(1, cs * 0.034);
            ctx.setLineDash([dash, Math.max(0.1, period - dash)]);
            ctx.lineDashOffset = flowOffset;
            for (let i = 0; i < beams.length; i++) {
                const beam = beams[i];
                const from = beam.from;
                const fr = (from / w) | 0;
                const fc = from - fr * w;
                const a = center(lay, fr, fc);
                const d = Eng.DIRS[beam.dir];
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(a.x + d[1] * cs, a.y + d[0] * cs);
                ctx.stroke();
            }
            ctx.setLineDash([]);
        }
        ctx.restore();
    }

    /* ---------------------------------------------------------------------
     * Elements
     * ------------------------------------------------------------------- */

    function drawMirror(ctx, cx, cy, cs, angle, opts) {
        opts = opts || {};
        const half = cs * 0.265;
        const barH = cs * 0.15;
        ctx.save();
        if (opts.alpha != null) ctx.globalAlpha = opts.alpha;
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        if (opts.glow) {
            ctx.shadowColor = 'rgba(160, 210, 255, .85)';
            ctx.shadowBlur = cs * 0.24;
        }
        pathRoundRect(ctx, -half, -barH / 2, half * 2, barH, barH * 0.45);
        ctx.fillStyle = 'rgba(198, 224, 255, .14)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(214, 236, 255, .36)';
        ctx.lineWidth = Math.max(1, cs * 0.022);
        ctx.stroke();
        ctx.shadowBlur = 0;

        const grad = ctx.createLinearGradient(-half, 0, half, 0);
        grad.addColorStop(0, 'rgba(232, 244, 255, .58)');
        grad.addColorStop(0.5, 'rgba(255, 255, 255, .98)');
        grad.addColorStop(1, 'rgba(196, 228, 255, .65)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(1.4, cs * 0.05);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-half + barH * 0.22, 0);
        ctx.lineTo(half - barH * 0.22, 0);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(170, 212, 255, .5)';
        ctx.lineWidth = Math.max(1, cs * 0.018);
        ctx.beginPath();
        ctx.moveTo(-half + cs * 0.085, -barH * 0.29);
        ctx.lineTo(half - cs * 0.085, -barH * 0.29);
        ctx.stroke();
        ctx.restore();
    }

    function drawPrism(ctx, cx, cy, cs, angle, opts) {
        opts = opts || {};
        const R = cs * 0.315;
        const pts = [
            [0, -R],
            [R * 0.866, R * 0.5],
            [-R * 0.866, R * 0.5]
        ];
        function tri(scale, dx) {
            ctx.beginPath();
            for (let i = 0; i < 3; i++) {
                const x = pts[i][0] * scale + (dx || 0);
                const y = pts[i][1] * scale;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
        }
        ctx.save();
        if (opts.alpha != null) ctx.globalAlpha = opts.alpha;
        ctx.translate(cx, cy);
        ctx.rotate(angle);

        const fill = ctx.createLinearGradient(-R * 0.87, 0, R * 0.87, 0);
        fill.addColorStop(0, 'rgba(255, 96, 112, .22)');
        fill.addColorStop(0.5, 'rgba(84, 230, 140, .18)');
        fill.addColorStop(1, 'rgba(96, 142, 255, .26)');
        tri(1, 0);
        ctx.fillStyle = fill;
        ctx.fill();

        const stroke = ctx.createLinearGradient(-R * 0.87, 0, R * 0.87, 0);
        stroke.addColorStop(0, 'rgba(255, 112, 126, .92)');
        stroke.addColorStop(0.5, 'rgba(110, 240, 160, .9)');
        stroke.addColorStop(1, 'rgba(112, 158, 255, .95)');
        ctx.strokeStyle = stroke;
        ctx.lineWidth = Math.max(1.4, cs * 0.05);
        ctx.lineJoin = 'round';
        if (opts.glow) {
            ctx.shadowColor = 'rgba(166, 206, 255, .85)';
            ctx.shadowBlur = cs * 0.26;
        } else {
            ctx.shadowColor = 'rgba(150, 190, 255, .45)';
            ctx.shadowBlur = cs * 0.10;
        }
        tri(1, 0);
        ctx.stroke();
        ctx.shadowBlur = 0;

        tri(0.58, 0);
        ctx.strokeStyle = 'rgba(255, 255, 255, .26)';
        ctx.lineWidth = Math.max(1, cs * 0.017);
        ctx.stroke();

        // Specular glint near the apex.
        ctx.beginPath();
        ctx.arc(-R * 0.1, -R * 0.34, Math.max(1.2, cs * 0.026), 0, TAU);
        ctx.fillStyle = 'rgba(255, 255, 255, .72)';
        ctx.fill();
        ctx.restore();
    }

    function drawFilter(ctx, cx, cy, cs, color, opts) {
        opts = opts || {};
        const side = cs * 0.59;
        const half = side / 2;
        const radius = cs * 0.085;
        const tint = Eng.beamColor(color, 0.16);
        const edge = Eng.beamColor(color, 0.92);
        ctx.save();
        if (opts.alpha != null) ctx.globalAlpha = opts.alpha;
        if (opts.glow) {
            ctx.shadowColor = Eng.beamColor(color, 0.85);
            ctx.shadowBlur = cs * 0.24;
        }
        pathRoundRect(ctx, cx - half, cy - half, side, side, radius);
        ctx.fillStyle = 'rgba(6, 10, 16, .62)';
        ctx.fill();
        ctx.fillStyle = tint;
        ctx.fill();
        ctx.strokeStyle = edge;
        ctx.lineWidth = Math.max(1.3, cs * 0.042);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.save();
        pathRoundRect(ctx, cx - half, cy - half, side, side, radius);
        ctx.clip();
        ctx.strokeStyle = Eng.beamColor(color, 0.32);
        ctx.lineWidth = Math.max(1, cs * 0.024);
        const gap = cs * 0.105;
        for (let k = -side * 2; k < side * 2; k += gap) {
            ctx.beginPath();
            ctx.moveTo(cx - half + k, cy + half);
            ctx.lineTo(cx - half + k + side, cy - half);
            ctx.stroke();
        }
        ctx.restore();

        const letter = color === Eng.R ? 'R' : color === Eng.G ? 'G' : 'B';
        ctx.fillStyle = Eng.beamColor(color, 0.98);
        ctx.font = '600 ' + Math.max(8, cs * 0.21) + 'px ' + FONT_MONO;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0, 0, 0, .8)';
        ctx.shadowBlur = cs * 0.08;
        ctx.fillText(letter, cx, cy + cs * 0.015);
        ctx.restore();
    }

    function drawSource(ctx, cx, cy, cs, color, dir, opts) {
        opts = opts || {};
        ctx.save();
        if (opts.alpha != null) ctx.globalAlpha = opts.alpha;
        if (opts.glow) {
            ctx.shadowColor = Eng.beamColor(color, 0.9);
            ctx.shadowBlur = cs * 0.26;
        }
        // Base well
        ctx.beginPath();
        ctx.arc(cx, cy, cs * 0.205, 0, TAU);
        ctx.fillStyle = 'rgba(4, 8, 14, .7)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, .16)';
        ctx.lineWidth = Math.max(1, cs * 0.028);
        ctx.stroke();
        // Emitting core
        ctx.shadowColor = Eng.beamColor(color, 0.9);
        ctx.shadowBlur = cs * 0.3;
        ctx.beginPath();
        ctx.arc(cx, cy, cs * 0.125, 0, TAU);
        ctx.fillStyle = Eng.beamColor(color, 1);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(cx - cs * 0.036, cy - cs * 0.036, cs * 0.038, 0, TAU);
        ctx.fillStyle = 'rgba(255, 255, 255, .7)';
        ctx.fill();

        // Emit direction arrow
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(dir * Math.PI / 2);
        ctx.strokeStyle = Eng.beamColor(color, 0.88);
        ctx.fillStyle = Eng.beamColor(color, 0.95);
        ctx.lineWidth = Math.max(1.4, cs * 0.045);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -cs * 0.245);
        ctx.lineTo(0, -cs * 0.34);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -cs * 0.425);
        ctx.lineTo(-cs * 0.085, -cs * 0.305);
        ctx.lineTo(cs * 0.085, -cs * 0.305);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.restore();
    }

    function drawTarget(ctx, cx, cy, cs, need, got, status, opts) {
        opts = opts || {};
        const R = cs * 0.27;
        const time = opts.time || 0;
        const ok = status === 'ok';
        const wrong = status === 'wrong';
        const pulse = ok ? (0.5 + 0.5 * Math.sin(time / 300)) : 0;
        const glowBoost = opts.won ? 1.5 : 1;
        ctx.save();
        if (opts.alpha != null) ctx.globalAlpha = opts.alpha;

        // Halo when lit
        if (ok) {
            ctx.save();
            ctx.shadowColor = Eng.beamColor(need, 0.9);
            ctx.shadowBlur = cs * (0.24 + 0.12 * pulse) * glowBoost;
            ctx.beginPath();
            ctx.arc(cx, cy, R, 0, TAU);
            ctx.fillStyle = Eng.beamColor(need, 0.18 + 0.08 * pulse);
            ctx.fill();
            ctx.restore();
        }

        // Socket
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.2, 0, TAU);
        ctx.fillStyle = 'rgba(4, 8, 14, .62)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, .1)';
        ctx.lineWidth = Math.max(1, cs * 0.02);
        ctx.stroke();

        // Coloured inner core: what the lamp actually receives.
        const innerR = R * 0.64;
        ctx.save();
        if (got > 0) {
            ctx.shadowColor = Eng.beamColor(got, 0.85);
            ctx.shadowBlur = cs * (ok ? 0.2 : 0.12);
            ctx.beginPath();
            ctx.arc(cx, cy, innerR, 0, TAU);
            ctx.fillStyle = Eng.beamColor(got, ok ? 0.98 : 0.72);
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.arc(cx, cy, innerR, 0, TAU);
            ctx.fillStyle = 'rgba(255, 255, 255, .035)';
            ctx.fill();
        }
        ctx.restore();
        ctx.beginPath();
        ctx.arc(cx, cy, innerR, 0, TAU);
        ctx.strokeStyle = 'rgba(255, 255, 255, .18)';
        ctx.lineWidth = Math.max(1, cs * 0.018);
        ctx.stroke();

        // Required-colour ring
        ctx.save();
        if (ok) {
            ctx.shadowColor = Eng.beamColor(need, 0.95);
            ctx.shadowBlur = cs * (0.16 + 0.12 * pulse) * glowBoost;
        }
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, TAU);
        ctx.strokeStyle = Eng.beamColor(need, ok ? 1 : 0.62);
        ctx.lineWidth = Math.max(1.5, cs * 0.056);
        ctx.stroke();
        ctx.restore();

        // Three channel ticks around the ring (filled when demanded).
        const tickAngles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.5];
        const channels = [Eng.R, Eng.G, Eng.B];
        for (let i = 0; i < 3; i++) {
            const a = tickAngles[i];
            const tx = cx + Math.cos(a) * R * 1.46;
            const ty = cy + Math.sin(a) * R * 1.46;
            const on = !!(need & channels[i]);
            ctx.beginPath();
            ctx.arc(tx, ty, Math.max(1.2, cs * 0.026), 0, TAU);
            ctx.fillStyle = on ? Eng.beamColor(channels[i], 0.95) : 'rgba(255, 255, 255, .12)';
            ctx.fill();
        }

        if (wrong) {
            const bx = cx + cs * 0.3;
            const by = cy - cs * 0.3;
            const br = Math.max(4, cs * 0.095);
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, TAU);
            ctx.fillStyle = '#ffb454';
            ctx.fill();
            ctx.fillStyle = '#211508';
            ctx.font = '700 ' + Math.max(7, cs * 0.14) + 'px ' + FONT_SANS;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('!', bx, by + cs * 0.01);
        }

        if (ok) {
            // Soft rays
            const rays = 4;
            ctx.save();
            ctx.strokeStyle = Eng.beamColor(need, 0.45 + 0.25 * pulse);
            ctx.lineWidth = Math.max(1, cs * 0.022);
            ctx.lineCap = 'round';
            for (let i = 0; i < rays; i++) {
                const a = Math.PI / 4 + i * Math.PI / 2;
                const r1 = R * 1.3;
                const r2 = R * (1.38 + 0.12 * pulse);
                ctx.beginPath();
                ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
                ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
                ctx.stroke();
            }
            ctx.restore();
        }
        ctx.restore();
    }

    function drawItem(ctx, cx, cy, cs, item, opts) {
        opts = opts || {};
        if (!item) return;
        switch (item.type) {
            case 'mirror':
                drawMirror(ctx, cx, cy, cs, item.o === 1 ? Math.PI / 4 : -Math.PI / 4, opts);
                if (!opts.noIndicator) {
                    if (item.fixed) drawFixedPin(ctx, cx, cy, cs);
                    else drawRotateHint(ctx, cx, cy, cs);
                }
                break;
            case 'prism':
                drawPrism(ctx, cx, cy, cs, item.o * Math.PI / 2, opts);
                if (!opts.noIndicator) {
                    if (item.fixed) drawFixedPin(ctx, cx, cy, cs);
                    else drawRotateHint(ctx, cx, cy, cs);
                }
                break;
            case 'filter':
                drawFilter(ctx, cx, cy, cs, item.color, opts);
                break;
            case 'source':
                drawSource(ctx, cx, cy, cs, item.color, item.dir, opts);
                break;
            case 'target':
                drawTarget(ctx, cx, cy, cs, item.color, opts.got || 0, opts.status || 'empty', opts);
                break;
            default:
                break;
        }
    }

    /* ---------------------------------------------------------------------
     * Overlays
     * ------------------------------------------------------------------- */

    function drawCellFrame(ctx, lay, r, c, style, time) {
        const t = tileRect(lay, r, c);
        const cs = lay.cell;
        ctx.save();
        if (style === 'hover') {
            pathRoundRect(ctx, t.x - cs * 0.012, t.y - cs * 0.012, t.w + cs * 0.024, t.h + cs * 0.024, cs * 0.17);
            ctx.strokeStyle = 'rgba(186, 216, 255, .85)';
            ctx.lineWidth = Math.max(1.4, cs * 0.038);
            ctx.shadowColor = 'rgba(150, 200, 255, .65)';
            ctx.shadowBlur = cs * 0.18;
            ctx.stroke();
        } else if (style === 'cursor') {
            const len = cs * 0.16;
            const gap = cs * 0.035;
            const x1 = t.x - gap;
            const y1 = t.y - gap;
            const x2 = t.x + t.w + gap;
            const y2 = t.y + t.h + gap;
            ctx.strokeStyle = 'rgba(255, 255, 255, .9)';
            ctx.lineWidth = Math.max(1.6, cs * 0.042);
            ctx.lineCap = 'square';
            ctx.beginPath();
            ctx.moveTo(x1, y1 + len); ctx.lineTo(x1, y1); ctx.lineTo(x1 + len, y1);
            ctx.moveTo(x2 - len, y1); ctx.lineTo(x2, y1); ctx.lineTo(x2, y1 + len);
            ctx.moveTo(x2, y2 - len); ctx.lineTo(x2, y2); ctx.lineTo(x2 - len, y2);
            ctx.moveTo(x1 + len, y2); ctx.lineTo(x1, y2); ctx.lineTo(x1, y2 - len);
            ctx.stroke();
        } else if (style === 'ghost') {
            pathRoundRect(ctx, t.x, t.y, t.w, t.h, cs * 0.15);
            ctx.fillStyle = 'rgba(190, 220, 255, .10)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(200, 225, 255, .55)';
            ctx.lineWidth = Math.max(1.2, cs * 0.03);
            ctx.setLineDash([Math.max(2, cs * 0.08), Math.max(2, cs * 0.06)]);
            ctx.stroke();
            ctx.setLineDash([]);
        } else if (style === 'erase') {
            pathRoundRect(ctx, t.x, t.y, t.w, t.h, cs * 0.15);
            ctx.fillStyle = 'rgba(255, 120, 100, .12)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 150, 130, .75)';
            ctx.lineWidth = Math.max(1.4, cs * 0.035);
            ctx.stroke();
            const cx = t.x + t.w / 2;
            const cy = t.y + t.h / 2;
            const k = cs * 0.14;
            ctx.beginPath();
            ctx.moveTo(cx - k, cy - k); ctx.lineTo(cx + k, cy + k);
            ctx.moveTo(cx + k, cy - k); ctx.lineTo(cx - k, cy + k);
            ctx.stroke();
        } else if (style === 'hint') {
            const t2 = tileRect(lay, r, c);
            const tNow = time || 0;
            const pulse = 0.5 + 0.5 * Math.sin(tNow / 220);
            ctx.strokeStyle = 'rgba(255, 211, 120, ' + (0.62 + 0.34 * pulse) + ')';
            ctx.lineWidth = Math.max(1.6, cs * 0.05);
            ctx.shadowColor = 'rgba(255, 196, 90, .85)';
            ctx.shadowBlur = cs * (0.16 + 0.16 * pulse);
            pathRoundRect(ctx, t2.x - cs * 0.02, t2.y - cs * 0.02, t2.w + cs * 0.04, t2.h + cs * 0.04, cs * 0.18);
            ctx.stroke();
        }
        ctx.restore();
    }

    /* ---------------------------------------------------------------------
     * Main draw
     * ------------------------------------------------------------------- */

    /**
     * Draw a full board into a 2D context already scaled for CSS pixels.
     * `size` is the CSS width/height of the square canvas.
     *
     * model = {
     *   puzzle, state, sim, time, mode ('play' | 'editor'),
     *   hover, cursor, hint, anims, ghost, reducedMotion,
     *   hideBeams, won
     * }
     */
    function draw(ctx, size, model) {
        const puzzle = model.puzzle;
        if (!puzzle) return;
        const lay = layout(size, puzzle.w, puzzle.h);
        const cs = lay.cell;
        const time = model.time == null ? 0 : model.time;
        const reducedMotion = !!model.reducedMotion;
        const state = model.state || puzzle.initial;
        const anims = model.anims || null;

        ctx.clearRect(0, 0, size, size);

        // 1. base tiles
        for (let idx = 0; idx < puzzle.cells.length; idx++) {
            const cell = puzzle.cells[idx];
            const r = (idx / puzzle.w) | 0;
            const c = idx - r * puzzle.w;
            drawBaseTile(ctx, lay, r, c, !!cell && cell.type !== 'wall');
        }

        // 2. beams
        if (!model.hideBeams && model.sim && model.sim.beams) {
            drawBeams(ctx, lay, model.sim.beams, time, reducedMotion);
        }

        // 3. elements
        const targetMap = new Map();
        if (model.sim && model.sim.targets) {
            for (const t of model.sim.targets) targetMap.set(t.index, t);
        }
        const hover = model.hover || null;
        for (let idx = 0; idx < puzzle.cells.length; idx++) {
            const cell = puzzle.cells[idx];
            if (!cell) continue;
            const r = (idx / puzzle.w) | 0;
            const c = idx - r * puzzle.w;
            const p = center(lay, r, c);
            const hasHover = hover && hover.r === r && hover.c === c;
            const isRotatable = cell.varIndex != null;

            if (cell.type === 'wall') {
                drawWall(ctx, p.x, p.y, cs);
                continue;
            }

            if (cell.type === 'mirror') {
                const o = cell.varIndex != null ? state[cell.varIndex] : cell.o;
                let angle = o === 1 ? Math.PI / 4 : -Math.PI / 4;
                if (cell.varIndex != null && anims && anims.has(idx)) {
                    const a = anims.get(idx);
                    const prog = clamp01((time - a.start) / a.dur);
                    if (prog < 1) {
                        const fromAngle = a.fromO === 1 ? Math.PI / 4 : -Math.PI / 4;
                        const delta = (a.toO === 1 ? Math.PI / 2 : -Math.PI / 2);
                        angle = fromAngle + delta * easeOutCubic(prog);
                    }
                }
                drawMirror(ctx, p.x, p.y, cs, angle, { glow: hasHover && isRotatable });
                if (cell.fixed) drawFixedPin(ctx, p.x, p.y, cs);
                else drawRotateHint(ctx, p.x, p.y, cs);
            } else if (cell.type === 'prism') {
                const o = cell.varIndex != null ? state[cell.varIndex] : cell.o;
                let angle = o * Math.PI / 2;
                if (cell.varIndex != null && anims && anims.has(idx)) {
                    const a = anims.get(idx);
                    const prog = clamp01((time - a.start) / a.dur);
                    if (prog < 1) {
                        const fromAngle = a.fromO * Math.PI / 2;
                        angle = fromAngle + (Math.PI / 2) * easeOutCubic(prog);
                    }
                }
                drawPrism(ctx, p.x, p.y, cs, angle, { glow: hasHover && isRotatable });
                if (cell.fixed) drawFixedPin(ctx, p.x, p.y, cs);
                else drawRotateHint(ctx, p.x, p.y, cs);
            } else if (cell.type === 'filter') {
                drawFilter(ctx, p.x, p.y, cs, cell.color, {});
            } else if (cell.type === 'source') {
                drawSource(ctx, p.x, p.y, cs, cell.color, cell.dir, {});
            } else if (cell.type === 'target') {
                const info = targetMap.get(idx);
                const got = info ? info.got : 0;
                const status = info ? info.state : 'empty';
                drawTarget(ctx, p.x, p.y, cs, cell.color, got, status, {
                    time: time,
                    won: !!model.won
                });
            }
        }

        // 4. hover frame on the hovered cell
        if (hover && model.mode !== 'editor') {
            const hc = puzzle.cells[hover.r * puzzle.w + hover.c];
            if (hc && hc.varIndex != null) {
                drawCellFrame(ctx, lay, hover.r, hover.c, 'hover');
            }
        }

        // 5. hint ring
        if (model.hint) {
            drawCellFrame(ctx, lay, model.hint.r, model.hint.c, 'hint', time);
        }

        // 6. keyboard cursor
        if (model.cursor) {
            drawCellFrame(ctx, lay, model.cursor.r, model.cursor.c, 'cursor');
        }

        // 7. editor ghost preview
        if (model.ghost) {
            const g = model.ghost;
            const gr = g.r;
            const gc = g.c;
            drawCellFrame(ctx, lay, gr, gc, g.erase ? 'erase' : 'ghost');
            if (!g.erase && g.item) {
                const p = center(lay, gr, gc);
                drawItem(ctx, p.x, p.y, cs, g.item, { alpha: 0.58, noIndicator: false });
            }
        }
    }

    const api = {
        layout: layout,
        center: center,
        cellAt: cellAt,
        tileRect: tileRect,
        draw: draw
    };

    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    } else {
        root.PrismRender = api;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);
