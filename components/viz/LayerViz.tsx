"use client";

import { useEffect, useRef } from "react";
import type { VizKind } from "@/lib/systems";
import { mulberry32 } from "@/lib/rng";

/**
 * Procedural, physics-flavoured canvas animations — one per layer type.
 * All scenes draw in a fixed 560 × 260 logical space and are scaled to the container.
 */

const W = 560;
const H = 260;
let MONO = "500 10px ui-monospace, monospace";
const NAVY = "#0b132b";
const TERRA = "#d94e34";

type Ctx = CanvasRenderingContext2D;
type Scene = (ctx: Ctx, t: number) => void;

function label(ctx: Ctx, text: string, x: number, y: number, color = "#94a3b8", align: CanvasTextAlign = "left") {
  ctx.font = MONO;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.textAlign = "left";
}

function tag(ctx: Ctx, text: string, x: number, y: number, color = TERRA) {
  ctx.font = MONO;
  const w = ctx.measureText(text).width + 14;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y - 12, w, 18, 9);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillText(text, x + 7, y + 1);
}

function background(ctx: Ctx) {
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(255,255,255,0.045)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 20) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 20) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
    ctx.stroke();
  }
}

type Stone = { x: number; y: number; r: number; pts: number[]; shade: number };

function makeStones(seed: number, x0: number, y0: number, w: number, h: number, n: number, rmin: number, rmax: number): Stone[] {
  const r = mulberry32(seed);
  return Array.from({ length: n }, () => ({
    x: x0 + r() * w,
    y: y0 + r() * h,
    r: rmin + r() * (rmax - rmin),
    pts: Array.from({ length: 7 }, () => 0.7 + r() * 0.45),
    shade: r(),
  }));
}

function drawStone(ctx: Ctx, s: Stone, fill: string, sy = 1) {
  ctx.beginPath();
  s.pts.forEach((k, i) => {
    const a = (i / s.pts.length) * Math.PI * 2;
    const px = s.x + Math.cos(a) * s.r * k;
    const py = s.y + Math.sin(a) * s.r * k * sy;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function concreteBlock(ctx: Ctx, stones: Stone[], y0: number, y1: number) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, "#9aa0a8");
  g.addColorStop(1, "#6b7079");
  ctx.fillStyle = g;
  ctx.fillRect(0, y0, W, y1 - y0);
  stones.forEach((s) => drawStone(ctx, s, `rgba(${70 + s.shade * 60},${72 + s.shade * 60},${78 + s.shade * 60},0.9)`));
}

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ───────────────────────────── scenes ─────────────────────────────

function substrateScene(): Scene {
  const stones = makeStones(11, 0, 120, W, 140, 90, 4, 12);
  return (ctx, t) => {
    background(ctx);
    // slope 1:100 exaggerated
    const yL = 112;
    const yR = 128;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, yL);
    ctx.lineTo(W, yR);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.clip();
    concreteBlock(ctx, stones, 100, H);
    ctx.restore();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, yL);
    ctx.lineTo(W, yR);
    ctx.stroke();
    // rolling water droplets
    for (let k = 0; k < 3; k++) {
      const p = ((t * 0.18 + k / 3) % 1) * 1;
      const x = p * W;
      const y = yL + (yR - yL) * p - 6;
      ctx.fillStyle = "rgba(96,165,250,0.9)";
      ctx.beginPath();
      ctx.ellipse(x, y, 7, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // straight-edge
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = TERRA;
    ctx.beginPath();
    ctx.moveTo(60, yL + 1 - 18);
    ctx.lineTo(380, yL + (yR - yL) * (380 / W) - 18);
    ctx.stroke();
    ctx.setLineDash([]);
    tag(ctx, "SLOPE 1:100 → DRAINAGE", 18, 34);
    label(ctx, "3 m STRAIGHT-EDGE · ≤ 6 mm DEVIATION", 64, 82, "#e2e8f0");
    label(ctx, "M25 CONCRETE · 28-DAY CURE · BROOM FINISH", 18, H - 14, "#f8fafc");
  };
}

function primerScene(color: string): Scene {
  const stones = makeStones(21, 0, 110, W, 150, 70, 5, 13);
  const r = mulberry32(5);
  const capillaries = Array.from({ length: 9 }, (_, i) => ({ x: 40 + i * 60 + r() * 20, depth: 50 + r() * 60, wob: r() * 6 }));
  const vapour = Array.from({ length: 24 }, () => ({ x: r() * W, phase: r(), speed: 0.15 + r() * 0.15 }));
  return (ctx, t) => {
    background(ctx);
    concreteBlock(ctx, stones, 100, H);
    const cycle = (t % 7) / 7;
    const fill = ease(clamp(cycle / 0.6));
    // capillaries
    capillaries.forEach((c) => {
      ctx.strokeStyle = "rgba(15,23,42,0.85)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (let y = 100; y <= 100 + c.depth; y += 4) {
        const x = c.x + Math.sin(y * 0.12) * c.wob;
        if (y === 100) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      // primer penetration
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      const d = c.depth * fill;
      for (let y = 100; y <= 100 + d; y += 4) {
        const x = c.x + Math.sin(y * 0.12) * c.wob;
        if (y === 100) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    // primer film
    const filmH = 4 + 6 * (1 - fill);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.95;
    ctx.fillRect(0, 100 - filmH, W, filmH);
    ctx.globalAlpha = 1;
    // molecules (dots) falling into film at start of cycle
    for (let i = 0; i < 40; i++) {
      const x = (i * 37) % W;
      const y = 30 + ((i * 53 + t * 60) % 60);
      if (cycle < 0.55) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // vapour bubbles rising and being stopped by sealed pores
    const front = 100 + 30 * (1 - fill);
    vapour.forEach((v) => {
      const p = (t * v.speed + v.phase) % 1;
      let y = H - p * (H - 60);
      const blocked = y < front + 6 && fill > 0.35;
      if (blocked) y = front + 6 + Math.sin(t * 6 + v.x) * 2;
      ctx.fillStyle = blocked ? "rgba(217,78,52,0.8)" : "rgba(147,197,253,0.85)";
      ctx.beginPath();
      ctx.arc(v.x, y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    });
    tag(ctx, `CAPILLARY PENETRATION ${Math.round(fill * 100)} %`, 16, 30);
    label(ctx, "RISING VAPOUR BLOCKED AT PRIMER FRONT", 16, 54, "#fca5a5");
    label(ctx, "PULL-OFF ≥ 1.5 MPa · ASTM D4541", W - 16, 54, "#e2e8f0", "right");
  };
}

function fillerScene(color: string): Scene {
  const r = mulberry32(33);
  const profile = Array.from({ length: 71 }, (_, i) => 140 + (i % 3 === 0 ? 10 : 0) + r() * 16 - (r() < 0.12 ? -12 : 0));
  const sand = Array.from({ length: 180 }, () => ({ x: r() * W, y: r(), s: 1 + r() * 1.6 }));
  const stones = makeStones(41, 0, 160, W, 100, 50, 5, 12);
  return (ctx, t) => {
    background(ctx);
    concreteBlock(ctx, stones, 150, H);
    // rough profile
    ctx.fillStyle = "#7c828c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    profile.forEach((y, i) => ctx.lineTo(i * 8, y));
    ctx.lineTo(W, H);
    ctx.fill();
    const p = ease(((t % 6) / 6) * 1.15 > 1 ? 1 : ((t % 6) / 6) * 1.15);
    const sx = p * (W + 40) - 20;
    // filled region behind squeegee
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, Math.max(0, sx), H);
    ctx.clip();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 132);
    ctx.lineTo(W, 132);
    profile.slice().reverse().forEach((y, i) => ctx.lineTo(W - i * 8, y));
    ctx.closePath();
    ctx.fill();
    sand.forEach((g) => {
      const y = 133 + g.y * 20;
      ctx.fillStyle = "rgba(226,232,240,0.55)";
      ctx.fillRect(g.x, y, g.s, g.s);
    });
    ctx.restore();
    // squeegee
    ctx.save();
    ctx.translate(sx, 132);
    ctx.rotate(-0.35);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(-4, -70, 8, 70);
    ctx.fillStyle = "#111827";
    ctx.fillRect(-20, -6, 40, 8);
    ctx.restore();
    // material bead in front of blade
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(sx + 18, 128, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    tag(ctx, "VOIDS CLOSED · UNIFORM 0.30 mm FILM", 16, 30);
    label(ctx, "60/80 MESH SILICA + HIGH-SOLIDS ACRYLIC", 16, 54, "#e2e8f0");
    label(ctx, "SQUEEGEE →", W - 16, 54, "#94a3b8", "right");
  };
}

function cushionScene(color: string, fine: boolean): Scene {
  const r = mulberry32(fine ? 77 : 55);
  const top = 120;
  const bottom = 210;
  const n = fine ? 360 : 140;
  const granules = Array.from({ length: n }, () => ({
    x: r() * W,
    y: top + 6 + r() * (bottom - top - 12),
    r: fine ? 2 + r() * 2.2 : 4.5 + r() * 4.5,
    shade: r(),
  }));
  const stones = makeStones(61, 0, 212, W, 50, 30, 5, 10);
  return (ctx, t) => {
    background(ctx);
    concreteBlock(ctx, stones, bottom, H);
    const period = 2.2;
    const ph = (t % period) / period;
    const cx = W / 2;
    // ball: falls 0→0.45, contact 0.45→0.6, rebounds 0.6→1
    let by: number;
    let comp = 0;
    if (ph < 0.45) by = 20 + ease(ph / 0.45) * (top - 20 - 22);
    else if (ph < 0.6) {
      const k = Math.sin(((ph - 0.45) / 0.15) * Math.PI);
      comp = k;
      by = top - 22 + k * (fine ? 5 : 9);
    } else by = top - 22 - ease((ph - 0.6) / 0.4) * (top - 42 - 22 + 20) * (fine ? 0.9 : 0.86);
    // matrix
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, top);
    for (let x = 0; x <= W; x += 6) {
      const d = Math.exp(-Math.pow((x - cx) / 60, 2)) * comp * (fine ? 5 : 9);
      ctx.lineTo(x, top + d);
    }
    ctx.lineTo(W, bottom);
    ctx.lineTo(0, bottom);
    ctx.closePath();
    ctx.fill();
    // granules
    granules.forEach((g) => {
      const fall = Math.exp(-Math.pow((g.x - cx) / 70, 2)) * comp;
      const depthK = 1 - (g.y - top) / (bottom - top);
      const dy = fall * (fine ? 5 : 9) * depthK;
      const sy = 1 - fall * 0.35 * depthK;
      ctx.fillStyle = `rgb(${20 + g.shade * 30},${20 + g.shade * 30},${24 + g.shade * 30})`;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y + dy, g.r * (1 + fall * 0.15 * depthK), g.r * sy, 0, 0, Math.PI * 2);
      ctx.fill();
      if (fall > 0.2 && depthK > 0.5) {
        ctx.strokeStyle = `rgba(217,78,52,${fall * 0.7})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });
    // ball
    const squash = 1 + comp * 0.18;
    ctx.fillStyle = "#d9f99d";
    ctx.beginPath();
    ctx.ellipse(cx, by, 22 * squash, 22 / squash, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx - 26, by, 22, -0.8, 0.8);
    ctx.stroke();
    // force trace
    const gx = W - 170;
    const gy = 30;
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.strokeRect(gx, gy, 150, 60);
    const curve = (k: number, amp: number) => {
      ctx.beginPath();
      for (let i = 0; i <= 150; i++) {
        const x = i / 150;
        const y = Math.exp(-Math.pow((x - 0.5) / (0.07 * k), 2)) * amp;
        if (i === 0) ctx.moveTo(gx + i, gy + 58 - y);
        else ctx.lineTo(gx + i, gy + 58 - y);
      }
      ctx.stroke();
    };
    ctx.strokeStyle = "rgba(148,163,184,0.6)";
    ctx.lineWidth = 1;
    curve(1, 52);
    ctx.strokeStyle = TERRA;
    ctx.lineWidth = 2;
    curve(fine ? 1.15 : 1.35, fine ? 48 : 40);
    label(ctx, "CONCRETE", gx + 4, gy + 12, "#94a3b8");
    label(ctx, "CUSHIONED", gx + 4, gy + 24, TERRA);
    tag(ctx, fine ? "0.2 – 0.5 mm MICRO-RUBBER" : "0.5 – 1.0 mm SBR/EPDM GRANULES", 16, 30);
    label(ctx, comp > 0.05 ? "IMPACT → COMPRESSION → REBOUND" : "EN 14808 FORCE REDUCTION", 16, 54, "#e2e8f0");
  };
}

function colorScene(color: string): Scene {
  const r = mulberry32(91);
  const top = 170;
  const grit = Array.from({ length: 70 }, () => ({ x: r() * W, h: 2 + r() * 4, w: 3 + r() * 4 }));
  const tio2 = Array.from({ length: 120 }, () => ({ x: r() * W, y: top + 4 + r() * 18 }));
  return (ctx, t) => {
    background(ctx);
    // cushion below
    ctx.fillStyle = "#3f4248";
    ctx.fillRect(0, top + 24, W, H - top - 24);
    // colour coat with grit
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, top);
    grit.forEach((g) => {
      ctx.lineTo(g.x - g.w, top);
      ctx.lineTo(g.x, top - g.h);
      ctx.lineTo(g.x + g.w, top);
    });
    ctx.lineTo(W, top);
    ctx.lineTo(W, H);
    ctx.fill();
    ctx.fillRect(0, top, W, 24);
    tio2.forEach((p) => {
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
      ctx.fill();
    });
    // UV rays reflecting
    for (let k = 0; k < 5; k++) {
      const ph = ((t * 0.5 + k * 0.2) % 1);
      const sx = 20 + k * 40;
      const hitX = sx + 120;
      const p1 = clamp(ph * 2);
      const p2 = clamp(ph * 2 - 1);
      ctx.strokeStyle = `rgba(167,139,250,${0.9 - p2 * 0.7})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(sx, 20);
      ctx.lineTo(sx + (hitX - sx) * p1, 20 + (top - 20) * p1);
      if (p2 > 0) ctx.lineTo(hitX + 90 * p2, top - (top - 40) * p2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // ball bounce at regulated angle
    const ph = (t % 2.4) / 2.4;
    const x0 = 280;
    const x1 = 400;
    const x2 = 540;
    let bx;
    let by;
    if (ph < 0.5) {
      const k = ph / 0.5;
      bx = x0 + (x1 - x0) * k;
      by = 40 + (top - 12 - 40) * (k * k);
    } else {
      const k = (ph - 0.5) / 0.5;
      bx = x1 + (x2 - x1) * k;
      by = top - 12 - (top - 12 - 60) * (1 - (1 - k) * (1 - k));
    }
    ctx.strokeStyle = "rgba(217,249,157,0.35)";
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(x0, 40);
    ctx.quadraticCurveTo((x0 + x1) / 2, 40, x1, top - 12);
    ctx.quadraticCurveTo((x1 + x2) / 2, 70, x2, 60);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#d9f99d";
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fill();
    // angle arc
    ctx.strokeStyle = TERRA;
    ctx.beginPath();
    ctx.arc(x1, top - 2, 26, Math.PI + 0.3, Math.PI * 2 - 0.55);
    ctx.stroke();
    label(ctx, "COF-CONTROLLED SPIN", x1 - 40, top - 36, TERRA);
    tag(ctx, "ITF PACE CAT. 1 – 5 · SILICA-TUNED", 16, 30);
    label(ctx, "UV REFLECTED BY RUTILE TiO₂ · ΔE < 3 / 1000 h", 16, 54, "#c4b5fd");
  };
}

function lineScene(color: string): Scene {
  return (ctx, t) => {
    background(ctx);
    ctx.fillStyle = color === "#f8fafc" ? "#1c4f9c" : color;
    ctx.fillRect(0, 70, W, 150);
    const r = mulberry32(3);
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(r() * W, 70 + r() * 150, 1.4, 1.4);
    }
    const ph = (t % 6) / 6;
    const paint = clamp(ph / 0.55);
    const lift = clamp((ph - 0.62) / 0.25);
    const y0 = 125;
    const lw = 40;
    // painted line
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, y0, W * paint, lw);
    // tapes
    const tapeAlpha = 1 - lift;
    ctx.fillStyle = `rgba(245,222,179,${tapeAlpha})`;
    ctx.fillRect(0, y0 - 18 - lift * 40, W, 18);
    ctx.fillRect(0, y0 + lw + lift * 40, W, 18);
    // roller
    if (paint < 1) {
      const rx = W * paint;
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(rx - 3, 30, 6, y0 - 30);
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.roundRect(rx - 12, y0 - 4, 24, lw + 8, 6);
      ctx.fill();
    }
    // edge quality callout
    if (lift > 0.5) {
      ctx.strokeStyle = TERRA;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(420, y0, 18, 0, Math.PI * 2);
      ctx.stroke();
      label(ctx, "RAZOR EDGE · NO BLEED", 440, y0 - 22, "#fecaca");
    }
    tag(ctx, "50 mm LINE · ≥ 98 % OPACITY", 16, 30);
    label(ctx, "NON-SLIP MICRO-SILICA · MATCHES COURT SKID VALUE", 16, 54, "#e2e8f0");
  };
}

function sbrScene(): Scene {
  const r = mulberry32(101);
  const top = 90;
  const granules = Array.from({ length: 150 }, () => ({ x: r() * W, y: top + 10 + r() * 140, rr: 6 + r() * 7, pts: Array.from({ length: 6 }, () => 0.7 + r() * 0.5), s: r() }));
  const links: [number, number][] = [];
  for (let i = 0; i < granules.length; i++)
    for (let j = i + 1; j < granules.length; j++) {
      const a = granules[i];
      const b = granules[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < a.rr + b.rr + 4) links.push([i, j]);
    }
  return (ctx, t) => {
    background(ctx);
    const ph = (t % 7) / 7;
    const cure = clamp(ph / 0.5);
    const spike = clamp((ph - 0.55) / 0.35);
    const press = Math.sin(spike * Math.PI);
    const sx = 300;
    // binder bridges
    ctx.strokeStyle = `rgba(217,164,65,${0.25 + cure * 0.7})`;
    ctx.lineWidth = 2 + cure * 2;
    links.forEach(([i, j], k) => {
      if (k / links.length > cure) return;
      const a = granules[i];
      const b = granules[j];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y + displacement(a.x, a.y));
      ctx.lineTo(b.x, b.y + displacement(b.x, b.y));
      ctx.stroke();
    });
    function displacement(x: number, y: number) {
      return Math.exp(-Math.pow((x - sx) / 40, 2)) * press * 14 * (1 - (y - top) / 170);
    }
    granules.forEach((g) => {
      const dy = displacement(g.x, g.y);
      ctx.beginPath();
      g.pts.forEach((k, i) => {
        const a = (i / g.pts.length) * Math.PI * 2;
        const px = g.x + Math.cos(a) * g.rr * k;
        const py = g.y + dy + Math.sin(a) * g.rr * k;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fillStyle = `rgb(${24 + g.s * 26},${24 + g.s * 26},${28 + g.s * 26})`;
      ctx.fill();
    });
    // spike shoe
    if (spike > 0) {
      const y = top - 50 + press * 30;
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.roundRect(sx - 50, y - 24, 100, 22, 8);
      ctx.fill();
      ctx.fillStyle = "#94a3b8";
      for (let k = -2; k <= 2; k++) {
        ctx.beginPath();
        ctx.moveTo(sx + k * 18 - 3, y - 2);
        ctx.lineTo(sx + k * 18 + 3, y - 2);
        ctx.lineTo(sx + k * 18, y + 10);
        ctx.fill();
      }
    }
    tag(ctx, `MOISTURE-CURE BINDER BRIDGES ${Math.round(cure * 100)} %`, 16, 30);
    label(ctx, "1–4 mm SBR · 18–20 % 1K MDI BINDER · 10 mm MAT", 16, 54, "#fde68a");
    label(ctx, spike > 0 ? "SPIKE LOAD → ELASTIC RECOVERY" : "", W - 16, 54, "#e2e8f0", "right");
  };
}

function poreSealScene(color: string): Scene {
  const r = mulberry32(131);
  const top = 120;
  const granules = Array.from({ length: 120 }, () => ({ x: r() * W, y: top + r() * 110, rr: 7 + r() * 7 }));
  return (ctx, t) => {
    background(ctx);
    ctx.fillStyle = "#0f1116";
    ctx.fillRect(0, top - 6, W, H - top + 6);
    const ph = (t % 6) / 6;
    const sx = ease(clamp(ph / 0.8)) * (W + 40) - 20;
    // voids appear as dark, sealed region becomes resin
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, Math.max(0, sx), H);
    ctx.clip();
    ctx.fillStyle = color;
    ctx.fillRect(0, top - 10, W, 48);
    ctx.restore();
    granules.forEach((g) => {
      ctx.fillStyle = "#26282c";
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.rr, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, Math.max(0, sx), H);
    ctx.clip();
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.92;
    ctx.fillRect(0, top - 14, W, 14);
    ctx.globalAlpha = 1;
    ctx.restore();
    // trowel
    ctx.save();
    ctx.translate(sx, top - 14);
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(-30, 0);
    ctx.lineTo(30, 0);
    ctx.lineTo(18, -10);
    ctx.lineTo(-18, -10);
    ctx.fill();
    ctx.fillRect(-3, -50, 6, 40);
    ctx.restore();
    // escaping air dots before seal
    for (let i = 0; i < 18; i++) {
      const x = (i * 71) % W;
      if (x < sx) continue;
      const y = top - 20 - ((t * 30 + i * 13) % 50);
      ctx.fillStyle = "rgba(148,197,253,0.6)";
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    tag(ctx, "PORES SEALED — NO RESIN DRAIN-DOWN", 16, 30);
    label(ctx, "THIXOTROPIC 2K SLURRY · PINHOLE-FREE TOP LAYER", 16, 54, "#e2e8f0");
  };
}

function castScene(color: string): Scene {
  const r = mulberry32(151);
  const surface = 140;
  const drops = Array.from({ length: 90 }, () => ({ x: r() * W, delay: r(), c: r() < 0.85 ? color : "#f1f5f9", s: 3 + r() * 3 }));
  return (ctx, t) => {
    background(ctx);
    ctx.fillStyle = "#3a3b3f";
    ctx.fillRect(0, surface + 26, W, H);
    const ph = (t % 6) / 6;
    const level = clamp(ph / 0.4);
    const amp = 16 * (1 - ease(level));
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 4) ctx.lineTo(x, surface + Math.sin(x * 0.03 + t * 3) * amp * Math.exp(-Math.pow((x - 200) / 160, 2)));
    ctx.lineTo(W, H);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.fillRect(0, surface + 8, W, 20);
    // EPDM broadcast
    const b = clamp((ph - 0.4) / 0.5);
    drops.forEach((d) => {
      const k = clamp((b - d.delay * 0.7) / 0.3);
      if (k <= 0) return;
      const y = 20 + (surface - 20 + 4) * ease(k);
      ctx.fillStyle = d.c === color ? shadeHex(color, -30) : d.c;
      ctx.beginPath();
      ctx.arc(d.x, y, d.s, 0, Math.PI * 2);
      ctx.fill();
    });
    tag(ctx, amp > 1 ? "SELF-LEVELLING 100 % SOLIDS PU" : "EPDM 1–3.5 mm BROADCAST TO REFUSAL", 16, 30);
    label(ctx, "TENSILE ≥ 1.0 MPa · ELONGATION ≥ 100 % · SHORE A 55–60", 16, 54, "#e2e8f0");
  };
}

function shadeHex(hex: string, amt: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  const c = (v: number) => Math.max(0, Math.min(255, v + amt));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
}

function shockpadScene(): Scene {
  const r = mulberry32(171);
  const top = 130;
  const bot = 200;
  const g = Array.from({ length: 260 }, () => ({ x: r() * W, y: top + r() * (bot - top), rr: 2 + r() * 3.4, s: r() }));
  return (ctx, t) => {
    background(ctx);
    const ph = (t % 3) / 3;
    const load = Math.pow(Math.sin(Math.min(1, ph / 0.6) * Math.PI), 2);
    const cx = 280;
    const dmax = 18;
    // PU top
    ctx.fillStyle = "#2b6cb0";
    ctx.beginPath();
    ctx.moveTo(0, top - 14);
    for (let x = 0; x <= W; x += 6) ctx.lineTo(x, top - 14 + Math.exp(-Math.pow((x - cx) / 110, 2)) * load * dmax);
    ctx.lineTo(W, top);
    for (let x = W; x >= 0; x -= 6) ctx.lineTo(x, top + Math.exp(-Math.pow((x - cx) / 110, 2)) * load * dmax);
    ctx.fill();
    // pad
    ctx.fillStyle = "#1a1b1f";
    ctx.beginPath();
    ctx.moveTo(0, bot);
    for (let x = 0; x <= W; x += 6) ctx.lineTo(x, top + Math.exp(-Math.pow((x - cx) / 110, 2)) * load * dmax);
    ctx.lineTo(W, bot);
    ctx.fill();
    g.forEach((p) => {
      const k = Math.exp(-Math.pow((p.x - cx) / 110, 2)) * load;
      const rel = (bot - p.y) / (bot - top);
      ctx.fillStyle = `rgb(${40 + p.s * 30},${40 + p.s * 30},${44 + p.s * 30})`;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + k * dmax * rel, p.rr * (1 + k * 0.2), p.rr * (1 - k * 0.3), 0, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#8b8f98";
    ctx.fillRect(0, bot, W, H - bot);
    // foot / load cell
    const fy = top - 14 - 60 + load * (60 + dmax);
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(cx - 60, fy - 40, 120, 40, 12);
    ctx.fill();
    ctx.fillStyle = TERRA;
    ctx.fillRect(cx - 4, fy - 90, 8, 50);
    // area-elastic deflection callout
    ctx.strokeStyle = TERRA;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - 220, top - 14);
    ctx.lineTo(cx + 220, top - 14);
    ctx.stroke();
    ctx.setLineDash([]);
    tag(ctx, `VERTICAL DEFORMATION ${(load * 2.6).toFixed(1)} mm`, 16, 30);
    label(ctx, "FORCE REDUCTION 30 – 35 % · EN 14808 / 14809", 16, 54, "#e2e8f0");
  };
}

function selfLevelScene(color: string): Scene {
  const base = 170;
  return (ctx, t) => {
    background(ctx);
    ctx.fillStyle = "#1a1b1f";
    ctx.fillRect(0, base + 6, W, H);
    const ph = (t % 6) / 6;
    const k = ease(clamp(ph / 0.7));
    const sigma = 30 + k * 400;
    const amp = 70 * (1 - k) + 8;
    const vol = amp * sigma;
    const h = vol / sigma;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, base + 6);
    for (let x = 0; x <= W; x += 4) {
      const y = base - Math.max(2, h * Math.exp(-Math.pow((x - W / 2) / sigma, 2)));
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, base + 6);
    ctx.fill();
    // pour stream
    if (ph < 0.25) {
      ctx.fillStyle = color;
      ctx.fillRect(W / 2 - 5, 0, 10, base - amp);
    }
    // spike roller after levelling
    if (ph > 0.72) {
      const rk = (ph - 0.72) / 0.28;
      const rx = rk * W;
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rx, base - 22, 14, 0, Math.PI * 2);
      ctx.stroke();
      for (let s = 0; s < 10; s++) {
        const a = (s / 10) * Math.PI * 2 + rk * 20;
        ctx.beginPath();
        ctx.moveTo(rx + Math.cos(a) * 14, base - 22 + Math.sin(a) * 14);
        ctx.lineTo(rx + Math.cos(a) * 22, base - 22 + Math.sin(a) * 22);
        ctx.stroke();
      }
      for (let b = 0; b < 8; b++) {
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.beginPath();
        ctx.arc(rx - 20 - b * 14, base - 14 - ((t * 40 + b * 9) % 30), 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    tag(ctx, ph < 0.72 ? "4 : 1 A+B · SELF-LEVELLING TO 2.0 mm" : "SPIKE-ROLLER DE-AERATION", 16, 30);
    label(ctx, "SHORE A 55 – 65 · SEAMLESS · EN 14904", 16, 54, "#e2e8f0");
  };
}

function matteScene(color: string): Scene {
  return (ctx, t) => {
    background(ctx);
    const y = 180;
    ctx.fillStyle = shadeHex(color, 20);
    ctx.fillRect(0, y, W / 2 - 4, 60);
    ctx.fillStyle = color;
    ctx.fillRect(W / 2 + 4, y, W / 2, 60);
    // matte micro-roughness
    const r = mulberry32(7);
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.fillRect(W / 2 + 4 + r() * (W / 2 - 4), y + r() * 4, 2, 2);
    }
    const ph = (t % 2.5) / 2.5;
    const inK = clamp(ph * 2);
    const outK = clamp(ph * 2 - 1);
    // gloss side — specular
    const lx = 40;
    const ly = 40;
    const hx = 160;
    ctx.strokeStyle = "#fde68a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx + (hx - lx) * inK, ly + (y - ly) * inK);
    if (outK > 0) ctx.lineTo(hx + (hx - lx) * outK, y - (y - ly) * outK);
    ctx.stroke();
    // matte side — diffuse fan
    const mx = W / 2 + 40;
    const mh = W / 2 + 160;
    ctx.beginPath();
    ctx.moveTo(mx, ly);
    ctx.lineTo(mx + (mh - mx) * inK, ly + (y - ly) * inK);
    ctx.stroke();
    if (outK > 0) {
      for (let a = -1.2; a <= 1.2; a += 0.3) {
        ctx.strokeStyle = `rgba(253,230,138,${0.5 - Math.abs(a) * 0.2})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(mh, y);
        ctx.lineTo(mh + Math.sin(a) * 60 * outK, y - Math.cos(a) * 60 * outK);
        ctx.stroke();
      }
    }
    label(ctx, "GLOSS FINISH · GLARE", 20, y + 30, "#0b132b");
    label(ctx, "SOSICO-MATTE · < 10 GU @ 60°", W / 2 + 20, y + 30, "#ffffff");
    tag(ctx, "SPECULAR REFLECTION ≤ 30 % @ 85° · EN 13745", 16, 30);
  };
}

function sceneFor(kind: VizKind, color: string): Scene {
  switch (kind) {
    case "substrate":
      return substrateScene();
    case "primer":
      return primerScene(color);
    case "filler":
      return fillerScene(color);
    case "cushion-coarse":
      return cushionScene(color, false);
    case "cushion-fine":
      return cushionScene(color, true);
    case "color":
      return colorScene(color);
    case "line":
      return lineScene(color);
    case "sbr-base":
      return sbrScene();
    case "pore-seal":
      return poreSealScene(color);
    case "cast-epdm":
      return castScene(color);
    case "shockpad":
      return shockpadScene();
    case "self-level":
      return selfLevelScene(color);
    case "matte":
      return matteScene(color);
  }
}

export default function LayerViz({ kind, color, surfaceColor }: { kind: VizKind; color: string; surfaceColor?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const tint = kind === "line" ? (surfaceColor ?? "#1c4f9c") : color;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Canvas can't resolve CSS variables, so read the actual font family once.
    const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim();
    if (fam) MONO = `500 10px ${fam}, ui-monospace, monospace`;
    const scene = sceneFor(kind, tint);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * (H / W) * dpr);
      ctx.setTransform((w * dpr) / W, 0, 0, (w * dpr) / W, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const start = performance.now();
    const loop = (now: number) => {
      if (visible) scene(ctx, reduce ? 2.6 : (now - start) / 1000);
      if (!reduce) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [kind, tint]);

  return <canvas ref={ref} className="block aspect-[56/26] w-full rounded-xl" role="img" aria-label={`Animated technical visualisation: ${kind}`} />;
}
