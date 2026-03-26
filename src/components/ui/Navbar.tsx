"use client";

import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <div className="pointer-events-auto flex items-center gap-4">
          <span className="font-medium uppercase tracking-[0.45em] text-frost/85">
            Jesko Jets
          </span>
        </div>
        <nav className="pointer-events-auto hidden items-center gap-8 text-xs uppercase tracking-label text-frost/45 md:flex">
          <a href="#hero" className="transition hover:text-frost/85">
            Clouds
          </a>
          <a href="#morph" className="transition hover:text-frost/85">
            Blueprint
          </a>
          <a href="#footer" className="transition hover:text-frost/85">
            Orbit
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
