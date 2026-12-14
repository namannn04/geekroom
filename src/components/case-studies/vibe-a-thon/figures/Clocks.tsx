"use client";

import { useRef, useState } from "react";
import { HairFigure, approach, arrowKeys, clamp, fs, smooth, tone, useFigure, useFrame, W } from "./kit";
import { places } from "@/data/vibeathon";

const START = 18 * 60; // 6:00 PM IST, in minutes
const LOOP = 9; // seconds: the hands sweep for six, hold, then wind back over the last 0.6
const Y = 128;
const r = 40;
const gap = W / places.length;

const fmt = (mins: number) => {
  const m = ((Math.round(mins) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60), mm = m % 60;
  return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

/**
 * Five clock pucks, one per finalist country, all keeping the same instant. On their own they sweep up to
 * 6:00 PM IST, when both live rounds began, and pulse together. The pointer lifts the clock it is over.
 */
export default function Clocks({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure(300);
  const lift = useRef(places.map(() => 0));
  const [sel, setSel] = useState<number | null>(null);

  const hoverIdx = () => {
    if (sel !== null) return sel;
    if (!pointer.current.inside) return null;
    const i = Math.floor(pointer.current.x / gap);
    return i >= 0 && i < places.length ? i : null;
  };

  const time = useFrame(visible && !reduce, (dt) => {
    const h = hoverIdx();
    lift.current = lift.current.map((v, i) => approach(v, h === i ? 1 : 0, dt, 9));
  });

  const t = time % LOOP;
  const sweep = reduce ? 1 : t < 6 ? smooth(clamp(t / 6)) : t < LOOP - 0.6 ? 1 : 1 - smooth((t - (LOOP - 0.6)) / 0.6);
  const ist = START - 60 + sweep * 60; // 5:00 PM → 6:00 PM IST
  const hold = !reduce && t > 6 && t < LOOP - 0.6;
  const pulse = hold ? (t - 6) / (LOOP - 6.6) : 0;
  const h = hoverIdx();

  const caption = h !== null
    ? `${places[h].city} · ${places[h].local} when the rounds began`
    : hold || reduce || sweep === 1 ? "6:00 PM IST, both rounds." : `${fmt(ist)} IST`;

  return (
    <HairFigure
      box={box}
      surface={surface}
      aspect="5 / 3"
      label="Five clocks showing the local time in each finalist country when the 6 PM IST rounds began"
      caption={caption}
      onKeyDown={arrowKeys(places.length, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      {/* a baseline, like a meridian under the row */}
      <line x1={14} y1={Y + r + 34} x2={W - 14} y2={Y + r + 34} stroke={tone.lo} />
      {places.map((p, i) => {
        const cx = gap * i + gap / 2;
        const L = reduce ? (h === i ? 1 : 0) : lift.current[i];
        const cy = Y - 22 - L * 16;
        const local = ist + p.offset;
        const mAng = ((local % 60) / 60) * Math.PI * 2 - Math.PI / 2;
        const hAng = (((local / 60) % 12) / 12) * Math.PI * 2 - Math.PI / 2;
        const lit = h === i || (hold && pulse < 0.35);
        const stroke = lit ? tone.hi : tone.edge;
        return (
          <g key={p.id}>
            {/* shadow and stem down to the baseline */}
            <line x1={cx} y1={cy + r + 6} x2={cx} y2={Y + r + 34} stroke={tone.lo} />
            <ellipse cx={cx} cy={Y + r + 34} rx={14 - L * 4} ry={3} fill="none" stroke={tone.mid} />
            {/* the puck's depth */}
            <circle cx={cx + 4} cy={cy + 5} r={r} fill={tone.plate} stroke={tone.mid} />
            {/* tangents perpendicular to the (4, 5) offset join the two rims */}
            <line x1={cx - r * 0.78 + 4} y1={cy + r * 0.62 + 5} x2={cx - r * 0.78} y2={cy + r * 0.62} stroke={tone.mid} />
            <line x1={cx + r * 0.78 + 4} y1={cy - r * 0.62 + 5} x2={cx + r * 0.78} y2={cy - r * 0.62} stroke={tone.mid} />
            <circle cx={cx} cy={cy} r={r} fill={tone.plate} stroke={stroke} />
            {Array.from({ length: 12 }, (_, k) => {
              const a = (k / 12) * Math.PI * 2;
              const r1 = k % 3 === 0 ? r - 8 : r - 5;
              return <line key={k} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * (r - 2)} y2={cy + Math.sin(a) * (r - 2)} stroke={tone.mid} />;
            })}
            <line x1={cx} y1={cy} x2={cx + Math.cos(hAng) * (r * 0.5)} y2={cy + Math.sin(hAng) * (r * 0.5)} stroke={stroke} />
            <line x1={cx} y1={cy} x2={cx + Math.cos(mAng) * (r * 0.78)} y2={cy + Math.sin(mAng) * (r * 0.78)} stroke={lit ? tone.hi : tone.edge} />
            <circle cx={cx} cy={cy} r={2} fill={stroke} stroke="none" />
            {hold && <circle cx={cx} cy={cy} r={r + pulse * 22} fill="none" stroke={tone.hi} opacity={(1 - pulse) * 0.7} />}
            <text x={cx} y={Y + r + 56} textAnchor="middle" style={fs(12)} fill={h === i ? tone.hiText : tone.text}>{p.code}</text>
          </g>
        );
      })}
    </HairFigure>
  );
}
