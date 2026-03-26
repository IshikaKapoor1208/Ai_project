"use client";

import { ScrollSequence } from "@/components/sections/ScrollSequence";

const getHeroFrame = (index: number) =>
  `/sequence-1/ezgif-frame-${String(index).padStart(3, "0")}.jpg`;

export function HeroScroll() {
  return (
    <ScrollSequence
      id="hero"
      frameCount={120}
      framePath={getHeroFrame}
      eyebrow="Atmospheric Ascent"
      title="Cloud matter parts. The Jesko silhouette cuts through."
      description="The opening scroll holds the car inside a storm-banked horizon, letting the frame sequence breathe before the chassis resolves into focus. Motion is scrubbed directly to scroll progress so the transition feels mechanical, not autoplayed."
      accentLabel="Sequence One"
    />
  );
}
