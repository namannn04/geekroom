"use client";

import { useState, type CSSProperties } from "react";
import * as H from "@lucasmarkes/hairline/react";

type Name = "Slow" | "Hub" | "Relay" | "Lockers" | "Rebuild" | "Branches" | "Terminal" | "Cabinet" | "Settle" | "Stack" | "Sieve" | "Query" | "Riffle" | "Patch" | "Plug" | "Padlock" | "Format" | "Router" | "Dish" | "Exploded";

/**
 * A Hairline figure (hairline.lucasmarkes.com) dressed in the Geek Room palette: the lit stroke is the
 * site's orange, the rest are tints of the text colour, and the plate matches the surface it sits on.
 * Under the figure, its live caption (onRead) is set in the site's mono label style.
 */
export default function Figure({
  name,
  label,
  caption,
  surface = "ink-2",
  play = true,
  intensity = 0.6,
  className = "",
}: {
  name: Name;
  label: string;
  caption?: string;
  surface?: "ink" | "ink-2";
  play?: boolean;
  intensity?: number;
  className?: string;
}) {
  const Comp = H[name];
  const [read, setRead] = useState<string>("");
  const style = {
    "--hairline-plate": `var(--${surface})`,
    "--hairline-hi": "var(--orange)",
    "--hairline-edge": "rgba(var(--paper-rgb), 0.55)",
    "--hairline-mid": "rgba(var(--paper-rgb), 0.3)",
    "--hairline-lo": "rgba(var(--paper-rgb), 0.12)",
    "--hairline-stroke": "1.1",
  } as CSSProperties;
  return (
    <figure className={`group/fig mx-auto w-full max-lg:max-w-[30rem] ${className}`} style={style}>
      <Comp label={label} play={play} intensity={intensity} onRead={setRead} className="w-full cursor-crosshair" />
      <figcaption className="label mt-[0.618rem] flex min-h-[2.66em] items-start gap-[0.618rem]" aria-hidden>
        <span className="mt-[0.6em] h-px w-4 shrink-0 bg-orange transition-all duration-300 group-hover/fig:w-8" />
        <span className="line-clamp-2">{caption ?? read}</span>
      </figcaption>
    </figure>
  );
}
