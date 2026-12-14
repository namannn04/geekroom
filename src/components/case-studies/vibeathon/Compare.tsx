"use client";

import { GrowBar } from "./ui";

type Row = { metric: string; unit: string; one: number; many: number; max: number; log?: boolean };

/** One composed tool against many small tools, as paired bars. Log rows scale by order of magnitude. */
export default function Compare({ rows, oneLabel = "One composed tool", manyLabel = "Separate tools" }: { rows: Row[]; oneLabel?: string; manyLabel?: string }) {
  const scale = (r: Row, v: number) => (r.log ? Math.log10(v) / Math.log10(r.max) : v / r.max);
  return (
    <div>
      <div className="mb-[1rem] flex flex-wrap gap-x-[1.618rem] gap-y-[0.618rem]" aria-hidden>
        <span className="label inline-flex items-center gap-[0.618rem]"><span className="h-2 w-6 rounded-full bg-orange" /> {oneLabel}</span>
        <span className="label inline-flex items-center gap-[0.618rem]"><span className="h-2 w-6 rounded-full bg-paper/35" /> {manyLabel}</span>
      </div>
      <ul className="grid gap-[1.618rem]">
        {rows.map((r) => (
          <li key={r.metric}>
            <p className="flex items-baseline justify-between gap-[1rem] text-[1rem]/[1.618]">
              <span>{r.metric}</span>
              <span className="label shrink-0 whitespace-nowrap">{r.unit}</span>
            </p>
            {[
              { v: r.one, cls: "bg-orange", who: oneLabel },
              { v: r.many, cls: "bg-paper/35", who: manyLabel },
            ].map((b, i) => (
              <div key={i} className="mt-[0.618rem] grid grid-cols-[1fr_5.5rem] items-center gap-[0.618rem]">
                <GrowBar value={Math.max(scale(r, b.v), 0.02)} trackClassName="h-2.5 bg-ink-3" className={b.cls} delay={i * 140} />
                <span className="text-right font-mono text-[0.786rem]/[1.5] tnum">
                  {b.v.toLocaleString("en-US")}
                  <span className="sr-only"> with {b.who}</span>
                </span>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}
