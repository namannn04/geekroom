"use client";

import { useRef, useState } from "react";
import { HairFigure, approach, arrowKeys, fs, tone, useFigure, useFrame } from "./kit";
import { funnel } from "@/data/vibeathon";

const CX = 200;
const K = 0.36; // ellipse squash, the isometric look
const levels = [
  { r: 150, y: 70 },
  { r: 98, y: 160 },
  { r: 56, y: 240 },
  { r: 24, y: 310 },
];
// How far each falling grain gets: most stop at the first ring, a few reach the last.
const GRAINS = 36;
// Of 36 grains: 3 reach the winners' ring, 6 the finalists', 12 the projects'; 15 stay at the top.
const reach = (i: number) => (i % 12 === 0 ? 3 : i % 6 === 3 ? 2 : i % 3 === 1 ? 1 : 0);

/**
 * Four rings stacked as a funnel, one per stage, from everyone who registered to the three winners.
 * Grains fall through it on their own. The pointer's height picks a ring; it lifts clear and its figure lights.
 */
export default function Funnel({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const lift = useRef(levels.map(() => 0));
  const [sel, setSel] = useState<number | null>(null);

  const pick = () => {
    if (sel !== null) return sel;
    if (!pointer.current.inside) return null;
    const y = pointer.current.y;
    let best = 0, d = Infinity;
    levels.forEach((l, i) => { const dd = Math.abs(l.y - y); if (dd < d) { d = dd; best = i; } });
    return best;
  };

  const t = useFrame(visible && !reduce, (dt) => {
    const p = pick();
    lift.current = lift.current.map((v, i) => approach(v, p === i ? 1 : 0, dt, 9));
  });

  const p = pick();
  const ly = (i: number) => levels[i].y - (reduce ? (p === i ? 1 : 0) : lift.current[i]) * 14;
  const caption = p !== null ? `${funnel[p].value} ${funnel[p].label.toLowerCase()} · ${funnel[p].note}` : "Point at a ring: each stage, from sign-up to the winners.";

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="A funnel of four rings: 300+ participants, 60+ projects, 14 finalists, 3 winners"
      caption={caption}
      onKeyDown={arrowKeys(levels.length, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      {/* the walls between rings */}
      {levels.slice(0, -1).map((l, i) => {
        const n = levels[i + 1];
        return (
          <g key={`w${i}`} stroke={tone.mid}>
            <line x1={CX - l.r} y1={ly(i)} x2={CX - n.r} y2={ly(i + 1)} />
            <line x1={CX + l.r} y1={ly(i)} x2={CX + n.r} y2={ly(i + 1)} />
          </g>
        );
      })}

      {/* grains: fall from the top ring, stop at the ring they reach, fade, repeat */}
      {!reduce && Array.from({ length: GRAINS }, (_, i) => {
        const period = 4.2;
        const ph = ((t + (i / GRAINS) * period) % period) / period; // 0..1
        const stop = reach(i);
        const fall = Math.min(ph * 1.6, 1) * (stop + 0.0001);
        const k = Math.floor(fall), f = fall - k;
        const a = levels[Math.min(k, 3)], b = levels[Math.min(k + 1, 3)];
        const ang = (i * 137.5 * Math.PI) / 180;
        const rr = (a.r + (b.r - a.r) * f) * 0.7;
        const y = ly(Math.min(k, 3)) + (ly(Math.min(k + 1, 3)) - ly(Math.min(k, 3))) * f;
        const x = CX + Math.cos(ang) * rr;
        const yy = y + Math.sin(ang) * rr * K;
        const fade = ph > 0.75 ? 1 - (ph - 0.75) / 0.25 : 1;
        return <circle key={i} cx={x} cy={yy} r={stop === 3 ? 2.6 : 1.6} fill={stop >= 2 ? tone.hi : tone.edge} stroke="none" opacity={fade} />;
      })}

      {levels.map((l, i) => {
        const lit = p === i;
        const y = ly(i);
        return (
          <g key={i}>
            <ellipse cx={CX} cy={y + 5} rx={l.r} ry={l.r * K} fill="none" stroke={tone.lo} />
            <ellipse cx={CX} cy={y} rx={l.r} ry={l.r * K} fill="none" stroke={lit ? tone.hi : tone.edge} strokeDasharray={!lit && i === 3 ? "3 2" : undefined} />
            <line x1={CX + l.r + 6} y1={y} x2={404} y2={y} stroke={lit ? tone.hi : tone.lo} strokeDasharray={lit ? undefined : "2 3"} />
            <text x={410} y={y - 2} fill={lit ? tone.hiText : tone.text} style={{ ...fs(18), fontWeight: 600 }}>{funnel[i].value}</text>
            <text x={410} y={y + 14} fill={tone.text} style={fs(11)}>{funnel[i].label.toUpperCase()}</text>
          </g>
        );
      })}
    </HairFigure>
  );
}
