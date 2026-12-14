"use client";

import { useRef, useState } from "react";
import { HairFigure, IsoBox, approach, arrowKeys, iso, pts, tone, useFigure, useFrame } from "./kit";
import { podium } from "@/data/vibeathon";

const O: [number, number] = [250, 250];
const S = 92; // block footprint
const blocks = [
  { x: -150, h: 70 },  // 2nd, left
  { x: -46, h: 112 },  // 1st, centre
  { x: 58, h: 46 },    // 3rd, right
];
const Y0 = -46;

/**
 * Three blocks on a floor plate, in the order a podium stands: 2nd, 1st, 3rd. On their own they rise one at a
 * time with a marker over the top; the pointer lifts the block it is over.
 */
export default function Podium({ surface = "ink-2" }: { surface?: "ink" | "ink-2" }) {
  const { box, pointer, visible, reduce } = useFigure();
  const lift = useRef(blocks.map(() => 0));
  const [sel, setSel] = useState<number | null>(null);

  const pick = () => {
    if (sel !== null) return sel;
    if (pointer.current.inside) {
      let best = 0, d = Infinity;
      blocks.forEach((b, i) => {
        const [sx] = iso(b.x + S / 2, Y0 + S / 2, 0, ...O);
        const dd = Math.abs(sx - pointer.current.x);
        if (dd < d) { d = dd; best = i; }
      });
      return best;
    }
    // 1st, then 2nd, then 3rd
    return reduce ? 1 : [1, 0, 2][Math.floor(t / 2) % 3];
  };

  const t = useFrame(visible && !reduce, (dt) => {
    const p = pick();
    lift.current = lift.current.map((v, i) => approach(v, p === i ? 1 : 0, dt, 7));
  });

  const p = pick();
  const w = podium[p];
  const suffix = w.place === 1 ? "st" : w.place === 2 ? "nd" : "rd";
  const caption = `${w.place}${suffix} · ${w.name} · ${w.builder}, ${w.country}`;

  // floor plate with a grid
  const fl = (x: number, y: number) => iso(x, y, 0, ...O);
  const floor = [fl(-190, -90), fl(190, -90), fl(190, 90), fl(-190, 90)];
  const gridLines = [] as [number, number][][];
  for (let x = -190; x <= 190; x += 38) gridLines.push([fl(x, -90), fl(x, 90)]);
  for (let y = -90; y <= 90; y += 36) gridLines.push([fl(-190, y), fl(190, y)]);

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="A podium: Barnaby first, EmailChrono second, SynapseIQ third"
      caption={caption}
      onKeyDown={arrowKeys(3, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      <polygon points={pts(floor)} fill="none" stroke={tone.mid} />
      {gridLines.map((l, i) => <line key={i} x1={l[0][0]} y1={l[0][1]} x2={l[1][0]} y2={l[1][1]} stroke={tone.lo} />)}

      {blocks.map((b, i) => {
        const L = reduce ? (i === p ? 1 : 0) : lift.current[i];
        const h = b.h + L * 22;
        const lit = i === p;
        // the place number, set on the block's front-left face (the plane y = Y0 + S)
        const [fx, fy] = iso(b.x + S * 0.5, Y0 + S, h * 0.5, ...O);
        const top = iso(b.x + S / 2, Y0 + S / 2, h, ...O);
        const bob = reduce ? 0 : Math.sin(t * 2.4) * 3;
        return (
          <g key={i}>
            <IsoBox x={b.x} y={Y0} w={S} d={S} h={h} lit={lit} o={O} />
            <text
              transform={`matrix(0.866 0.5 0 1 ${fx} ${fy})`}
              textAnchor="middle"
              fontSize={30}
              fill={lit ? tone.hiText : tone.text}
              dy={10}
              style={{ fontWeight: 700 }}
            >
              {podium[i].place}
            </text>
            {lit && (
              <g opacity={L}>
                <line x1={top[0]} y1={top[1] - 6} x2={top[0]} y2={top[1] - 40 + bob} stroke={tone.hi} />
                <polygon
                  points={pts([[top[0], top[1] - 62 + bob], [top[0] + 11, top[1] - 51 + bob], [top[0], top[1] - 40 + bob], [top[0] - 11, top[1] - 51 + bob]])}
                  fill={tone.plate}
                  stroke={tone.hi}
                />
                <line x1={top[0] - 11} y1={top[1] - 51 + bob} x2={top[0] + 11} y2={top[1] - 51 + bob} stroke={tone.hi} />
              </g>
            )}
          </g>
        );
      })}
    </HairFigure>
  );
}
