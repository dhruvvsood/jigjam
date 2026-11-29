"use client";

import { useEffect, useState } from "react";

/** True once the window has scrolled more than `offset` px (or `offset()` px, read on every check). */
export function useScrolledPast(offset: number | (() => number)): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const limit = () => (typeof offset === "function" ? offset() : offset);
    let frame = 0;
    const check = () => {
      frame = 0;
      setPast(window.scrollY > limit());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [offset]);
  return past;
}
