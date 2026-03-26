"use client";

import { ScrollSequence } from "@/components/sections/ScrollSequence";

const getMorphFrame = (index: number) =>
  `/sequence-2/ezgif-frame-${String(index).padStart(3, "0")}.jpg`;

export function PlaneMorph() {
  return (
    <ScrollSequence
      id="morph"
      frameCount={120}
      framePath={getMorphFrame}
      eyebrow="Engineering Exposure"
      title="Blueprint lines, wireframe tension, full-speed intent."
      description="The second sequence shifts from rendered mass into technical anatomy. The pinned canvas keeps the morphology locked to the viewport while the copy stays restrained, giving the frame-to-frame transformation the dominant role."
      accentLabel="Sequence Two"
      containerClassName="border-t border-white/8"
    />
  );
}
