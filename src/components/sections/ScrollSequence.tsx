"use client";

import {
  MotionValue,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

import { useImagePreloader } from "@/hooks/useImagePreloader";
import { cn } from "@/lib/utils";

type ScrollSequenceProps = {
  id: string;
  framePath: (index: number) => string;
  frameCount: number;
  eyebrow: string;
  title: string;
  description: string;
  accentLabel: string;
  containerClassName?: string;
};

function drawImageToCanvas(
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
  image: HTMLImageElement
) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  context.clearRect(0, 0, width, height);

  const scale = Math.max(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;

  context.drawImage(image, x, y, drawWidth, drawHeight);
}

export function ScrollSequence({
  id,
  framePath,
  frameCount,
  eyebrow,
  title,
  description,
  accentLabel,
  containerClassName
}: ScrollSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameSources = useMemo(
    () => Array.from({ length: frameCount }, (_, index) => framePath(index + 1)),
    [frameCount, framePath]
  );
  const { images, loadedCount, isReady } = useImagePreloader(frameSources);
  const [currentFrame, setCurrentFrame] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.85, 1],
    [0.35, 1, 1, 0.35]
  );

  useMotionValueEvent(frameIndex, "change", (latest) => {
    setCurrentFrame(Math.min(frameCount - 1, Math.max(0, Math.round(latest))));
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = images[currentFrame];

    if (!canvas || !image) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const syncCanvasSize = () => {
      const ratio = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawImageToCanvas(canvas, context, image);
    };

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);
    return () => window.removeEventListener("resize", syncCanvasSize);
  }, [currentFrame, images]);

  return (
    <section
      id={id}
      ref={containerRef}
      className={cn("relative h-[400vh]", containerClassName)}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full bg-ink [transform:translateZ(0)]"
        />
        <div className="absolute inset-0 bg-spotlight-radial" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.72)_0%,rgba(5,5,5,0.1)_35%,rgba(5,5,5,0.72)_100%)]" />

        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative z-10 flex h-full items-end px-6 pb-12 pt-32 md:px-10 md:pb-16"
        >
          <div className="grid max-w-7xl gap-8 md:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-5">
              <p className="text-[11px] uppercase tracking-label text-frost/45">
                {eyebrow}
              </p>
              <h2 className="max-w-4xl text-5xl font-medium tracking-tight text-frost md:text-7xl">
                {title}
              </h2>
            </div>
            <div className="space-y-5 self-end">
              <p className="max-w-xl text-sm leading-7 text-steel md:text-base">
                {description}
              </p>
              <div className="flex items-center gap-4 text-[11px] uppercase tracking-label text-accent">
                <span>{accentLabel}</span>
                <span className="h-px w-16 bg-accent/50" />
              </div>
              <div className="text-xs uppercase tracking-label text-frost/35">
                {isReady
                  ? `Sequence armed · frame ${String(currentFrame + 1).padStart(3, "0")}`
                  : `Caching frames · ${loadedCount}/${frameCount}`}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
