"use client";

import { motion } from "framer-motion";

export function GlobeFooter() {
  return (
    <section
      id="footer"
      className="relative min-h-screen overflow-hidden border-t border-white/8 bg-ink"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/globe-loop.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,5,0.08)_0%,rgba(5,5,5,0.68)_58%,rgba(5,5,5,0.92)_100%)]" />
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 pb-12 pt-32 md:px-10 md:pb-16"
      >
        <p className="text-[11px] uppercase tracking-label text-frost/45">
          Orbital Closure
        </p>
        <div className="mt-6 max-w-5xl">
          <h2 className="text-5xl font-medium tracking-tight text-frost md:text-7xl">
            From cloud cover to global orbit, velocity stays the language.
          </h2>
        </div>
        <div className="mt-8 flex flex-col gap-6 text-sm leading-7 text-steel md:max-w-2xl md:text-base">
          <p>
            The footer releases the scroll into a continuous video loop, keeping the last beat alive after the frame sequences finish.
          </p>
          <p className="text-xs uppercase tracking-label text-accent">
            Video loop / persistent motion / premium dark treatment
          </p>
        </div>
      </motion.div>
    </section>
  );
}
