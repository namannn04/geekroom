"use client";

import { useRef, useState } from "react";
import { HairFigure, IsoBox, approach, arrowKeys, clamp, fs, iso, smooth, tone, useFigure, useFrame } from "./kit";

const O: [number, number] = [240, 220];
// Eleven small functions on the left (6 for one tool, 5 for the other), two tools on the right.
const fns = Array.from({ length: 11 }, (_, i) => {
  const col = i % 3, row = Math.floor(i / 3);
  const jx = ((i * 37) % 11) - 5, jy = ((i * 53) % 9) - 4;
  const to = i < 6 ? 0 : 1;
  return { x: -210 + col * 44 + jx, y: -150 + row * 46 + jy, to, rank: to === 0 ? i : i - 6 };
});
const tools = [{ x: 40, y: -150 }, { x: 10, y: 10 }];
const T = 34; // tile size
const TOOL = 70;
const BASE = 18; // a tool's height before anything is composed into it
const STEP = 7; // how much each arriving function adds

/**
 * Eleven small tiles, one per function, and two tool blocks. As the composition runs, each tile lifts off
 * its place and lands on the tool it belongs to, and the tool grows. Moving across scrubs it.
 */
export default function Compose({ surface = "ink-2", labels = ["review_chronology", "resolve_case_duplicates"] }: { surface?: "ink" | "ink-2"; labels?: string[] }) {
  const { box, pointer, visible, reduce } = useFigure();
  const prog = useRef(0);
  // Keyboard: the arrow keys step through 0 to 11 functions composed.
  const [sel, setSel] = useState<number | null>(null);
  const stepTo = (n: number) => (n === 0 ? 0 : (0.95 + 0.055 * (n - 1)) / 1.6);

  useFrame(visible && !reduce, (dt, t) => {
    let target: number;
    if (sel !== null) target = stepTo(sel);
    else if (pointer.current.inside) target = clamp((pointer.current.x - 60) / 380);
    else {
      const c = t % 8; // compose for 4 s, hold, come apart, rest
      target = c < 4 ? c / 4 : c < 5.5 ? 1 : c < 7 ? 1 - (c - 5.5) / 1.5 : 0;
    }
    prog.current = approach(prog.current, target, dt, 6);
  });

  // Under reduced motion the figure rests composed, and the pointer still scrubs it.
  const p = reduce && sel !== null ? stepTo(sel) : reduce ? (pointer.current.inside ? clamp((pointer.current.x - 60) / 380) : 1) : prog.current;
  let arrived = 0;
  const count = [0, 0];
  const moving = fns.map((f, i) => {
    const k = smooth(clamp(p * 1.6 - i * 0.055));
    if (k > 0.98) { arrived++; count[f.to]++; }
    return k;
  });

  const caption = arrived === 0 ? "Eleven small functions, one job each. Move across to compose them." : arrived < 11 ? `${arrived} of 11 functions composed into 2 tools` : "Two tools. The code passes data between steps.";

  return (
    <HairFigure
      box={box}
      surface={surface}
      label="Eleven small function tiles composed into two tools"
      caption={caption}
      onKeyDown={arrowKeys(12, sel ?? -1, setSel)}
      onBlur={() => setSel(null)}
      announce={sel !== null}
    >
      {tools.map((tl, j) => (
        <IsoBox key={j} x={tl.x} y={tl.y} w={TOOL} d={TOOL} h={BASE + count[j] * STEP} lit={count[j] > 0} o={O} />
      ))}

      {fns.map((f, i) => {
        const k = moving[i];
        if (k > 0.98) return null;
        const tl = tools[f.to];
        const home = iso(f.x + T / 2, f.y + T / 2, 0, ...O);
        const x = f.x + (tl.x + TOOL / 2 - T / 2 - f.x) * k;
        const y = f.y + (tl.y + TOOL / 2 - T / 2 - f.y) * k;
        // the tile lands on the tool's top as it stands when this tile arrives
        const z = Math.sin(Math.PI * k) * 60 + k * (BASE + f.rank * STEP);
        const live = iso(x + T / 2, y + T / 2, z, ...O);
        const moved = k > 0.02;
        return (
          <g key={i}>
            {moved && <IsoBox x={f.x} y={f.y} w={T} d={T} h={0.5} faint o={O} />}
            {moved && <line x1={home[0]} y1={home[1]} x2={live[0]} y2={live[1]} stroke={tone.hi} strokeDasharray="2 3" />}
            <IsoBox x={x} y={y} z={z} w={T} d={T} h={6} lit={moved} faint={!moved} o={O} />
          </g>
        );
      })}

      {tools.map((tl, j) => {
        // under the tool's nearest corner, centred, so long names stay on the plate
        const [lx, ly] = iso(tl.x + TOOL, tl.y + TOOL, 0, ...O);
        return <text key={j} x={lx} y={ly + 20} textAnchor="middle" style={fs(10.5)} fill={count[j] > 0 ? tone.hiText : tone.text}>{labels[j]}</text>;
      })}
    </HairFigure>
  );
}
