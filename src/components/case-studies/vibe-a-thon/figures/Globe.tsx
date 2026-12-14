"use client";

import { useRef, useState } from "react";
import { HairFigure, approach, arrowKeys, fs, tone, useFigure, useFrame, W, H } from "./kit";
import { places } from "@/data/vibeathon";

const R = 150;
const CX = W / 2;
const CY = H / 2 + 6;
const TILT = (22 * Math.PI) / 180;
const rad = (d: number) => (d * Math.PI) / 180;
const HOST = places.find((p) => p.id === "in")!;
// Label placement per country: PAK, KAZ and IND sit a few degrees apart, so their labels fan out.
const LABEL: Record<string, [number, number, "start" | "end"]> = {
  pk: [-14, -2, "end"], kz: [10, -20, "start"], in: [12, 16, "start"], sg: [10, -14, "start"], us: [10, -16, "start"],
};

type V = [number, number, number];
const unit = (lat: number, lon: number): V => [Math.cos(rad(lat)) * Math.cos(rad(lon)), Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat))];

/** Rotates a unit vector into view space for a centre longitude `l0`, then projects it orthographically. */
function project(v: V, l0: number, lift = 1) {
  const [x0, y0, z0] = v;
  // turn about the polar axis so l0 faces the viewer
  const c = Math.cos(-l0), s = Math.sin(-l0);
  const x1 = x0 * c - y0 * s, y1 = x0 * s + y0 * c;
  // tilt toward the viewer about the screen's horizontal axis
  const ct = Math.cos(TILT), st = Math.sin(TILT);
  const depth = x1 * ct + z0 * st;
  const up = -x1 * st + z0 * ct;
  return { x: CX + y1 * R * lift, y: CY - up * R * lift, front: depth > 0, depth };
}

function slerp(a: V, b: V, t: number): V {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const om = Math.acos(Math.min(1, Math.max(-1, dot)));
  if (om < 1e-4) return a;
  const s1 = Math.sin((1 - t) * om) / Math.sin(om), s2 = Math.sin(t * om) / Math.sin(om);
  return [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
}

/** Builds a path from sampled points, split wherever the line passes behind the sphere. */
function linePaths(samples: { x: number; y: number; front: boolean }[]) {
  const front: string[] = [], back: string[] = [];
  let cur = "", curFront: boolean | null = null;
  for (const p of samples) {
    if (p.front !== curFront) {
      if (cur) (curFront ? front : back).push(cur + `L${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      cur = `M${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      curFront = p.front;
    } else cur += `L${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }
  if (cur) (curFront ? front : back).push(cur);
  return { front: front.join(""), back: back.join("") };
}

/**
 * A wireframe globe that turns slowly on its own. Moving across it turns it toward the pointer; the finalists'
 * countries are lit, and arcs carry each one to India, where the live rounds were run from.
 * The arrow keys step through the countries.
 */
export default function Globe({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const lon = useRef(rad(60));
  const vel = useRef(0);
  const [sel, setSel] = useState<number | null>(null);
  const cache = useRef<{ l0: number; grid: { front: string; back: string; eq?: boolean }[] }>({ l0: NaN, grid: [] });

  const time = useFrame(visible && !reduce, (dt) => {
    if (sel !== null) {
      const target = rad(places[sel].lon);
      let d = target - lon.current;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      lon.current = approach(lon.current, lon.current + d, dt, 5);
      return;
    }
    if (pointer.current.inside) {
      const nx = (pointer.current.x - CX) / R; // -1..1 across the sphere
      vel.current = approach(vel.current, nx * 1.1, dt, 4);
    } else {
      vel.current = approach(vel.current, 0.12, dt, 1.5);
    }
    lon.current += vel.current * dt;
  });

  // Under reduced motion the globe rests facing Asia, and a keyboard pick turns to it at once.
  const l0 = reduce ? (sel !== null ? rad(places[sel].lon) : rad(70)) : lon.current;

  // graticule, rebuilt only when the globe has turned noticeably
  if (Math.abs(cache.current.l0 - l0) > 0.002 || cache.current.grid.length === 0) {
    const grid: { front: string; back: string; eq?: boolean }[] = [];
    for (let m = -180; m < 180; m += 20) {
      const s = [];
      for (let la = -90; la <= 90; la += 5) s.push(project(unit(la, m), l0));
      grid.push(linePaths(s));
    }
    for (let la = -60; la <= 60; la += 20) {
      const s = [];
      for (let m = -180; m <= 180; m += 5) s.push(project(unit(la, m), l0));
      grid.push({ ...linePaths(s), eq: la === 0 });
    }
    cache.current = { l0, grid };
  }
  const grid = cache.current.grid;

  const host = unit(HOST.lat, HOST.lon);
  const marks = places.map((p, i) => ({ p, i, pr: project(unit(p.lat, p.lon), l0) }));

  // hover: the nearest lit country under the pointer
  let hover: number | null = sel;
  if (hover === null && pointer.current.inside) {
    let best = 34;
    for (const m of marks) {
      if (!m.pr.front) continue;
      const d = Math.hypot(m.pr.x - pointer.current.x, m.pr.y - pointer.current.y);
      if (d < best) { best = d; hover = m.i; }
    }
  }

  const caption = hover !== null
    ? `${places[hover].name} · ${places[hover].local} when the rounds began`
    : "Move across to turn the globe. Highlighted: the five finalist countries.";

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="A wireframe globe marking the five countries the finalists came from, with arcs to India"
      caption={caption}
      onKeyDown={arrowKeys(places.length, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      {/* a shadow ellipse under the sphere, in the manner of Hairline's plinths */}
      <ellipse cx={CX} cy={CY + R + 22} rx={R * 0.82} ry={14} fill="none" stroke={tone.lo} />
      {grid.map((g, i) => <path key={`b${i}`} d={g.back} fill="none" stroke={tone.lo} strokeDasharray="2 4" />)}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke={tone.edge} />
      {grid.map((g, i) => <path key={`f${i}`} d={g.front} fill="none" stroke={g.eq ? tone.edge : tone.mid} />)}

      {/* arcs to the host, lifted off the surface */}
      {places.filter((p) => p.id !== "in").map((p, k) => {
        const a = unit(p.lat, p.lon);
        const s = [];
        for (let i = 0; i <= 40; i++) {
          const t = i / 40;
          const v = slerp(a, host, t);
          const lift = 1 + Math.sin(Math.PI * t) * 0.16;
          const pr = project(v, l0, lift);
          // a lifted point shows if it is in front, or outside the sphere's silhouette (nothing can hide it there)
          const outside = Math.hypot(pr.x - CX, pr.y - CY) > R;
          s.push({ ...pr, front: pr.front || outside });
        }
        const { front } = linePaths(s);
        const lit = hover === places.indexOf(p);
        const phase = reduce ? 0.6 : ((time * 0.35 + k * 0.23) % 1);
        const dot = s[Math.round(phase * 40)];
        return (
          <g key={p.id}>
            <path d={front} fill="none" stroke={lit ? tone.hi : tone.edge} strokeDasharray={lit ? undefined : "3 3"} />
            {dot.front && <circle cx={dot.x} cy={dot.y} r={2.2} fill={tone.hi} stroke="none" />}
          </g>
        );
      })}

      {marks.map(({ p, i, pr }) => {
        if (!pr.front) return null;
        const lit = hover === i || p.id === "in";
        const pulse = reduce ? 0 : (time * 0.8 + i * 0.3) % 1;
        const [dx, dy, anchor] = LABEL[p.id];
        return (
          <g key={p.id}>
            {!reduce && <circle cx={pr.x} cy={pr.y} r={4 + pulse * 14} fill="none" stroke={tone.hi} opacity={(1 - pulse) * 0.6} />}
            <circle cx={pr.x} cy={pr.y} r={hover === i ? 6 : 4} fill={lit ? tone.hi : tone.plate} stroke={tone.hi} />
            <line x1={pr.x + Math.sign(dx) * 6} y1={pr.y + Math.sign(dy) * 4} x2={pr.x + dx * 0.8} y2={pr.y + dy * 0.8} stroke={lit ? tone.hi : tone.edge} />
            <text x={pr.x + dx} y={pr.y + dy + (dy > 0 ? 8 : 0)} textAnchor={anchor} style={fs(11)} fill={hover === i ? tone.hiText : tone.text}>{p.code}</text>
          </g>
        );
      })}
    </HairFigure>
  );
}
