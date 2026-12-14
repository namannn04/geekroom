"use client";

import { useRef, useState } from "react";
import { HairFigure, approach, arrowKeys, fs, pts, tone, useFigure, useFrame, W, H } from "./kit";
import { rubric } from "@/data/vibeathon";

const CX = W / 2;
const CY = H / 2 + 50;
const RO = 175;
const RI = 100;
const K = 0.5;
const GAP = 0.025;

const total = rubric.reduce((s, c) => s + c.points, 0);
const segs = (() => {
  let a = -Math.PI / 2 - Math.PI / 6;
  return rubric.map((c) => {
    const span = (c.points / total) * Math.PI * 2;
    const s = { ...c, a0: a + GAP, a1: a + span - GAP, mid: a + span / 2 };
    a += span;
    return s;
  });
})();

const P = (r: number, a: number, z: number): [number, number] => [CX + r * Math.cos(a), CY + r * Math.sin(a) * K - z];
const arc = (r: number, a0: number, a1: number, z: number, n = 18) => Array.from({ length: n + 1 }, (_, i) => P(r, a0 + ((a1 - a0) * i) / n, z));

/**
 * The judging rubric as a ring of six blocks: each block's arc and height are its share of the 100 points.
 * On their own the blocks rise one by one; the pointer's angle around the ring picks one.
 */
export default function Rubric({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const lift = useRef(segs.map(() => 0));
  const grow = useRef(reduce ? 1 : 0);
  const [sel, setSel] = useState<number | null>(null);

  const pick = () => {
    if (sel !== null) return sel;
    if (pointer.current.inside) {
      const dx = pointer.current.x - CX, dy = (pointer.current.y - CY + 20) / K;
      // only the ring itself picks: the hole and the plate around it fall back to the tour
      const dist = Math.hypot(dx, dy);
      if (dist < RI - 30 || dist > RO + 30) return reduce ? null : (2 + Math.floor(t / 1.6)) % segs.length;
      const ang = Math.atan2(dy, dx);
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i];
        const d = Math.atan2(Math.sin(ang - s.mid), Math.cos(ang - s.mid));
        if (Math.abs(d) <= (s.a1 - s.a0) / 2 + GAP) return i;
      }
      return null;
    }
    // the tour starts on Synapse integration, the criterion the ledger beside it marks
    return reduce ? null : (2 + Math.floor(t / 1.6)) % segs.length;
  };

  const t = useFrame(visible && !reduce, (dt) => {
    grow.current = approach(grow.current, 1, dt, 2.2);
    const p = pick();
    lift.current = lift.current.map((v, i) => approach(v, p === i ? 1 : 0, dt, 8));
  });

  const p = pick();
  const g = reduce ? 1 : grow.current;
  const order = segs.map((s, i) => ({ s, i })).sort((a, b) => Math.sin(a.s.mid) - Math.sin(b.s.mid));
  const caption = p !== null ? `${segs[p].name} · ${segs[p].points} of 100 points` : "Six criteria, 100 points. Point around the ring.";

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="The judging rubric as a ring: technical implementation 25, innovation 20, Synapse integration 20, problem and impact 15, demo 10, presentation 10"
      caption={caption}
      onKeyDown={arrowKeys(segs.length, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      <ellipse cx={CX} cy={CY} rx={RO + 20} ry={(RO + 20) * K} fill="none" stroke={tone.lo} />
      <ellipse cx={CX} cy={CY} rx={RI - 22} ry={(RI - 22) * K} fill="none" stroke={tone.lo} strokeDasharray="2 4" />
      {order.map(({ s, i }) => {
        const lit = p === i;
        const z0 = (reduce ? (p === i ? 1 : 0) : lift.current[i]) * 18;
        const h = s.points * 2.6 * g;
        const z1 = z0 + h;
        const stroke = lit ? tone.hi : tone.edge;
        const outerWall = [...arc(RO, s.a0, s.a1, z0), ...arc(RO, s.a1, s.a0, z1)];
        const innerWall = [...arc(RI, s.a0, s.a1, z0), ...arc(RI, s.a1, s.a0, z1)];
        const end0 = [P(RI, s.a0, z0), P(RO, s.a0, z0), P(RO, s.a0, z1), P(RI, s.a0, z1)];
        const end1 = [P(RI, s.a1, z0), P(RO, s.a1, z0), P(RO, s.a1, z1), P(RI, s.a1, z1)];
        const top = [...arc(RO, s.a0, s.a1, z1), ...arc(RI, s.a1, s.a0, z1)];
        const lbl = P((RO + RI) / 2, s.mid, z1);
        return (
          <g key={s.name} fill={tone.plate} stroke={stroke}>
            {z0 > 0.5 && <polygon points={pts([...arc(RO, s.a0, s.a1, 0), ...arc(RI, s.a1, s.a0, 0)])} stroke={tone.lo} strokeDasharray="2 3" fill="none" />}
            {/* the wall that faces away goes down first, so the one facing the viewer covers it */}
            <polygon points={pts(Math.sin(s.mid) < 0 ? outerWall : innerWall)} />
            <polygon points={pts(end0)} />
            <polygon points={pts(end1)} />
            <polygon points={pts(Math.sin(s.mid) < 0 ? innerWall : outerWall)} />
            <polygon points={pts(top)} />
            <text x={lbl[0]} y={lbl[1] + 4} textAnchor="middle" fill={lit ? tone.hiText : tone.text} stroke="none" style={{ ...fs(13), fontWeight: 600 }}>{s.points}</text>
          </g>
        );
      })}
    </HairFigure>
  );
}
