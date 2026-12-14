"use client";

import { useCallback } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";

/** Scrolls to an element, through the site's Lenis instance when it is running, natively otherwise. */
export function useScrollTo() {
  const lenis = useLenis();
  return useCallback(
    (target: string) => {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.4 });
        return;
      }
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    },
    [lenis],
  );
}
