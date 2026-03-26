"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      lerp: 0.08
    });

    let frame = 0;

    const onFrame = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(onFrame);
    };

    frame = window.requestAnimationFrame(onFrame);

    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
}
