"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CustomCursor() {
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const x = useSpring(pointerX, { stiffness: 500, damping: 40, mass: 0.3 });
  const y = useSpring(pointerY, { stiffness: 500, damping: 40, mass: 0.3 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      pointerX.set(event.clientX - 12);
      pointerY.set(event.clientY - 12);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [pointerX, pointerY]);

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-6 w-6 rounded-full border border-accent/70 bg-accent/10 mix-blend-screen md:block"
    />
  );
}
