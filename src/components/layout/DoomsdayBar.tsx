"use client";

import { Radiation, X } from "lucide-react";
import { useEffect, useState } from "react";
import { DOOMSDAY_ENDS_AT, doomsdayActive } from "@/lib/doomsday";

const HIDE_KEY = "gr:doomsday-bar-hidden";

function left(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  const hms = [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return d ? `${d}d ${hms}` : hms;
}

/** The Doomsday limited edition's countdown pill, until 25 December, pointing to the pass on Spaces. */
export default function DoomsdayBar() {
  const [now, setNow] = useState<number | null>(null);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    setHidden(localStorage.getItem(HIDE_KEY) === "1");
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (now === null || hidden || !doomsdayActive(now)) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-full border border-[rgba(46,224,126,0.35)] bg-[rgba(5,12,8,0.9)] py-2 pr-2 pl-4 text-[13px] text-[#e4ece6] shadow-[0_0_40px_-8px_rgba(46,224,126,0.5)] backdrop-blur-md"
    >
      <Radiation className="size-4 shrink-0 text-[#2ee07e]" aria-hidden="true" />
      <p className="min-w-0 flex-1 truncate">
        <span className="font-semibold">Doomsday edition</span>
        <span className="text-[#e4ece6]/60"> · limited, ends in </span>
        <span className="font-mono tabular-nums text-[#2ee07e]">{left(DOOMSDAY_ENDS_AT - now)}</span>
      </p>
      <a
        href="https://spaces.geekroom.co.in/dashboard"
        className="shrink-0 rounded-full bg-[#2ee07e] px-3 py-1 text-[12px] font-semibold text-[#03140a]"
      >
        Get your pass
      </a>
      <button
        type="button"
        aria-label="Hide"
        onClick={() => {
          localStorage.setItem(HIDE_KEY, "1");
          setHidden(true);
        }}
        className="shrink-0 rounded-full p-1 text-[#e4ece6]/60 hover:text-[#e4ece6]"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
