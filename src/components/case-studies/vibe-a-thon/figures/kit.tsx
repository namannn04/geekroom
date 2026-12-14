"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { useReduced } from "../ui";

/**
 * A small kit for figures drawn in the Hairline manner (hairline.lucasmarkes.com): a 5:4 plate, isometric
 * line drawings in five tones, one lit stroke in the site orange, and a caption that reads the figure out.
 * The colours come from the same --hairline-* variables Figure.tsx sets, so both kinds sit side by side.
 */

export const W = 500;
export const H = 400;

export const tone = {
  plate: "var(--hairline-plate)",
  hi: "var(--hairline-hi)",
  edge: "var(--hairline-edge)",
  mid: "var(--hairline-mid)",
  lo: "var(--hairline-lo)",
  /** Text: a little stronger than the strokes, so 11px labels stay readable in both themes. */
  text: "var(--hl-text)",
  hiText: "var(--hl-hitext)",
};

/** SVG label size that grows on narrow plates, so text never renders much below ~10px on screen. */
export const fs = (n: number) => ({ fontSize: `calc(${n}px * var(--hl-f, 1))` });

export function vars(surface: "ink" | "ink-2"): CSSProperties {
  return {
    "--hairline-plate": `var(--${surface})`,
    "--hairline-hi": "var(--orange)",
    "--hairline-edge": "rgba(var(--paper-rgb), 0.55)",
    "--hairline-mid": "rgba(var(--paper-rgb), 0.3)",
    "--hairline-lo": "rgba(var(--paper-rgb), 0.12)",
    "--hairline-stroke": "1.1",
  } as CSSProperties;
}

/** Isometric projection: x runs down-right, y down-left, z up. */
const C = Math.cos(Math.PI / 6);
export function iso(x: number, y: number, z: number, ox = W / 2, oy = H / 2): [number, number] {
  return [ox + (x - y) * C, oy + (x + y) * 0.5 - z];
}
export const pts = (p: [number, number][]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

/** Exponential approach: frame-rate independent easing toward a target. */
export const approach = (v: number, target: number, dt: number, k = 10) => v + (target - v) * (1 - Math.exp(-dt * k));
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);

/** A box with its three visible faces filled with the plate, so nearer boxes hide farther ones. */
export function IsoBox({
  x, y, z = 0, w, d, h, lit = false, o, faint = false,
}: { x: number; y: number; z?: number; w: number; d: number; h: number; lit?: boolean; o?: [number, number]; faint?: boolean }) {
  const P = (a: number, b: number, c: number) => iso(a, b, c, o?.[0], o?.[1]);
  const stroke = lit ? tone.hi : faint ? tone.mid : tone.edge;
  const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const left = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const right = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
  return (
    <g stroke={stroke} fill={tone.plate}>
      <polygon points={pts(left)} />
      <polygon points={pts(right)} />
      <polygon points={pts(top)} />
    </g>
  );
}

/** Pointer position in viewBox units, whether the figure is on screen, and the reduced-motion preference. */
export function useFigure(height = H) {
  const box = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: W / 2, y: height / 2, inside: false });
  const [visible, setVisible] = useState(false);
  const reduce = useReduced();
  // With reduced motion no frame loop runs, so pointer moves re-render directly (one per frame at most).
  const [, poke] = useState(0);
  const reduceRef = useRef(reduce);
  useEffect(() => { reduceRef.current = reduce; }, [reduce]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    let raf = 0;
    const repaint = () => {
      if (!reduceRef.current || raf) return;
      raf = requestAnimationFrame(() => { raf = 0; poke((n) => (n + 1) % 1_000_000); });
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.current = { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * height, inside: true };
      repaint();
    };
    const leave = () => { pointer.current = { ...pointer.current, inside: false }; repaint(); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", move); el.removeEventListener("pointerleave", leave); };
  }, [height]);

  return { box, pointer, visible, reduce };
}

/**
 * Runs `step(dt, t)` every animation frame while `run` is true and returns the figure's clock `t` in seconds.
 * One state update per frame. The clock pauses while the figure is off screen and carries on where it left off.
 */
export function useFrame(run: boolean, step: (dt: number, t: number) => void) {
  const ref = useRef(step);
  useEffect(() => { ref.current = step; });
  const [t, setT] = useState(0);
  const clock = useRef(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock.current += dt;
      ref.current(dt, clock.current);
      setT(clock.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [run]);
  return t;
}

/** Arrow keys move a selection through `count` items; returns a handler for the figure's keydown. */
export function arrowKeys(count: number, current: number, set: (i: number) => void) {
  return (e: KeyboardEvent) => {
    if (["ArrowRight", "ArrowDown"].includes(e.key)) { e.preventDefault(); set((current + 1 + count) % count); }
    if (["ArrowLeft", "ArrowUp"].includes(e.key)) { e.preventDefault(); set(current < 0 ? count - 1 : (current - 1 + count) % count); }
  };
}

/** The plate, the svg and the caption, in the same arrangement as Figure.tsx. */
export function HairFigure({
  box, label, caption, surface = "ink-2", className = "", children, onKeyDown, onBlur, aspect = "5 / 4", announce = false,
}: {
  box: RefObject<HTMLDivElement | null>;
  label: string;
  caption: string;
  surface?: "ink" | "ink-2";
  className?: string;
  children: ReactNode;
  onKeyDown?: (e: KeyboardEvent) => void;
  onBlur?: () => void;
  aspect?: string;
  /** True while the keyboard drives the figure: the caption is then read out by a live region. */
  announce?: boolean;
}) {
  // Like Hairline, the box is there on the server and the drawing is not: trig in Node and in the browser
  // can differ in the last digit, so drawing only after mount keeps hydration exact.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Label scale: text grows on narrow plates (see fs()).
  const [f, setF] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setF(Math.min(2, Math.max(1, 432 / e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [box]);
  return (
    <figure className={`group/fig mx-auto w-full max-lg:max-w-[30rem] ${className}`} style={vars(surface)}>
      <div
        ref={box}
        role="img"
        aria-label={onKeyDown ? `${label}. Arrow keys step through it.` : label}
        tabIndex={onKeyDown ? 0 : undefined}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        className="hl relative w-full cursor-crosshair touch-pan-y select-none rounded-[1rem]"
        style={{ aspectRatio: aspect, ["--hl-f" as string]: f } as CSSProperties}
      >
        <svg viewBox={`0 0 ${W} ${aspect === "5 / 4" ? H : Math.round(W / evalAspect(aspect))}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
          {mounted && children}
        </svg>
      </div>
      <figcaption className="label mt-[0.618rem] flex min-h-[2.66em] items-start gap-[0.618rem]" aria-hidden>
        <span aria-hidden className="mt-[0.6em] h-px w-4 shrink-0 bg-orange transition-all duration-300 group-hover/fig:w-8" />
        <span className="line-clamp-2">{caption}</span>
      </figcaption>
      <span className="sr-only" aria-live="polite">{announce ? caption : ""}</span>
    </figure>
  );
}

function evalAspect(a: string) {
  const [w, h] = a.split("/").map((s) => parseFloat(s));
  return w / h;
}
