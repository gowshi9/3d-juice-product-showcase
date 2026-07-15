"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { Product } from "@/data/products";

interface ProductBottleScrollProps {
  product: Product;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Interactive scrollytelling canvas engine.
 * Loads 120 image sequence of the product bottle and scrolls through it.
 * If images are missing, it falls back to a highly polished procedural 3D vector bottle
 * with dynamic scroll-interactive fluid physics, condensation, and reflections.
 */
export default function ProductBottleScroll({ product, scrollContainerRef }: ProductBottleScrollProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [useFallback, setUseFallback] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  // Track scroll position changes
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  // Preload image sequence when folderPath changes
  useEffect(() => {
    let active = true;
    const totalFrames = 120;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    let failedCount = 0;

    setLoadingProgress(0);
    setUseFallback(false);

    const checkCompletion = () => {
      if (loadedCount + failedCount === totalFrames) {
        if (active) {
          if (failedCount > totalFrames * 0.5) {
            // If more than 50% of images failed, switch to vector fallback
            setUseFallback(true);
          } else {
            setImages(loadedImages);
          }
        }
      }
    };

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `${product.folderPath}/${i}.webp`;
      img.onload = () => {
        if (!active) return;
        loadedImages[i - 1] = img;
        loadedCount++;
        setLoadingProgress(Math.round((loadedCount / totalFrames) * 100));
        checkCompletion();
      };
      img.onerror = () => {
        if (!active) return;
        failedCount++;
        checkCompletion();
      };
    }

    return () => {
      active = false;
    };
  }, [product.folderPath]);

  // Redraw canvas whenever frame, dimensions, or fallback mode change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      // Resize canvas to be high-DPI friendly
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      const totalFrames = 120;
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.floor(scrollProgress * totalFrames)
      );

      if (!useFallback && images[frameIndex]) {
        // Draw the image sequence
        const img = images[frameIndex];
        const imgRatio = img.width / img.height;
        const canvasRatio = width / height;
        let drawWidth = width;
        let drawHeight = height;
        let dx = 0;
        let dy = 0;

        // "contain" behavior
        if (canvasRatio > imgRatio) {
          drawWidth = height * imgRatio;
          dx = (width - drawWidth) / 2;
        } else {
          drawHeight = width / imgRatio;
          dy = (height - drawHeight) / 2;
        }

        ctx.drawImage(img, dx, dy, drawWidth, drawHeight);
      } else {
        // Draw the beautiful interactive vector fallback bottle
        drawProceduralBottle(ctx, width, height, scrollProgress, product);
      }
    };

    const handleResize = () => {
      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize);
    // Trigger initial render
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [images, useFallback, scrollProgress, product]);

  return (
    <div ref={scrollContainerRef} className="relative w-full h-[300vh]">
      {/* Sticky viewport for canvas */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full max-w-5xl max-h-screen object-contain pointer-events-none"
        />

        {/* Loading Progress Indicator (only shown if loading files and not in fallback) */}
        {!useFallback && loadingProgress < 100 && loadingProgress > 0 && (
          <div className="absolute bottom-10 left-10 glass-panel px-4 py-2.5 rounded-full text-xs font-semibold text-white tracking-wider flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            <span>Preloading sequence: {loadingProgress}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Draws a highly detailed premium bottle using HTML5 Canvas vector instructions.
 * Animates fluid levels, fruit pulp particle motion, ambient condensation,
 * and light reflections matching the flavor themes.
 */
function drawProceduralBottle(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  product: Product
) {
  const bottleWidth = Math.min(w * 0.35, 200);
  const bottleHeight = bottleWidth * 2.8;
  const cx = w / 2;
  const cy = h / 2 + Math.sin(progress * Math.PI * 2) * 10; // Floating micro-animation

  const themeColor = product.themeColor;

  // Rotate the bottle slightly based on scroll progress
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((progress - 0.5) * 0.15); // Slight scroll sway

  // 1. Draw Liquid Reflection / Aura Glow in background
  const glowGrad = ctx.createRadialGradient(0, 0, bottleWidth * 0.5, 0, 0, bottleWidth * 2);
  glowGrad.addColorStop(0, `${themeColor}20`);
  glowGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(0, 0, bottleWidth * 2, 0, Math.PI * 2);
  ctx.fill();

  // 2. Draw Floating Ingredients/Orbs (Explosion effect from prompt)
  const seed = product.id === "mango" ? 1 : product.id === "chocolate" ? 2 : 3;
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 + progress * Math.PI * (seed * 0.3);
    const radius = bottleWidth * (1.2 + Math.sin(progress * Math.PI + i) * 0.3);
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    const size = Math.abs(Math.sin(i * 999)) * 14 + 6;

    const particleGrad = ctx.createRadialGradient(px, py, 0, px, py, size);
    particleGrad.addColorStop(0, themeColor);
    particleGrad.addColorStop(1, `${themeColor}00`);

    ctx.fillStyle = particleGrad;
    ctx.beginPath();
    ctx.arc(px, py, size, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Draw Bottle Silhouette / Glass Body Shadow
  ctx.shadowColor = "rgba(0,0,0,0.4)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 15;

  // Draw Glass Path
  const drawGlassPath = (c: CanvasRenderingContext2D, bw: number, bh: number) => {
    const rx = bw / 2;
    const ry = bh / 2;
    c.beginPath();
    // Cap
    c.moveTo(-rx * 0.4, -ry);
    c.lineTo(rx * 0.4, -ry);
    c.lineTo(rx * 0.45, -ry * 0.88);
    // Neck
    c.lineTo(rx * 0.35, -ry * 0.88);
    c.lineTo(rx * 0.35, -ry * 0.7);
    // Shoulders
    c.bezierCurveTo(rx * 0.5, -ry * 0.6, rx * 0.95, -ry * 0.55, rx, -ry * 0.4);
    // Body
    c.lineTo(rx, ry * 0.85);
    // Base
    c.bezierCurveTo(rx, ry * 0.98, rx * 0.7, ry, 0, ry);
    c.bezierCurveTo(-rx * 0.7, ry, -rx, ry * 0.85, -rx, ry * 0.85);
    c.lineTo(-rx, -ry * 0.4);
    // Shoulders
    c.bezierCurveTo(-rx * 0.95, -ry * 0.55, -rx * 0.5, -ry * 0.6, -rx * 0.35, -ry * 0.7);
    c.lineTo(-rx * 0.35, -ry * 0.88);
    c.lineTo(-rx * 0.45, -ry * 0.88);
    c.closePath();
  };

  drawGlassPath(ctx, bottleWidth, bottleHeight);
  ctx.fillStyle = "rgba(10, 10, 10, 0.65)";
  ctx.fill();
  ctx.shadowColor = "transparent"; // Reset shadow

  // 4. Fill with Liquid (Animate level slightly)
  ctx.save();
  drawGlassPath(ctx, bottleWidth - 6, bottleHeight - 6);
  ctx.clip(); // Keep liquid inside glass

  const fillPercent = 0.76 + Math.sin(progress * 10) * 0.01;
  const liquidTop = bottleHeight / 2 - bottleHeight * fillPercent;

  // Liquid gradient
  const liquidGrad = ctx.createLinearGradient(0, liquidTop, 0, bottleHeight / 2);
  liquidGrad.addColorStop(0, `${themeColor}`);
  liquidGrad.addColorStop(0.3, `${themeColor}ee`);
  liquidGrad.addColorStop(1, `${product.id === "chocolate" ? "#3e2723" : "#800808"}`);

  ctx.fillStyle = liquidGrad;
  ctx.beginPath();
  ctx.rect(-bottleWidth / 2, liquidTop, bottleWidth, bottleHeight);
  ctx.fill();

  // Wave on top of liquid
  ctx.fillStyle = themeColor;
  ctx.beginPath();
  ctx.ellipse(0, liquidTop, bottleWidth * 0.47, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Liquid highlights / bubbles inside
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  for (let i = 0; i < 15; i++) {
    const bx = Math.sin(i * 123) * bottleWidth * 0.35;
    const by = liquidTop + Math.abs(Math.cos(i * 456)) * (bottleHeight * fillPercent) - 10;
    const br = Math.abs(Math.sin(i * 789)) * 3 + 1.5;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // 5. Draw Label

  // 6. Draw Cap (Gold or Silver metallic cap)
  const capGrad = ctx.createLinearGradient(-bottleWidth * 0.2, -bottleHeight / 2, bottleWidth * 0.2, -bottleHeight / 2);
  capGrad.addColorStop(0, "#4a4a4a");
  capGrad.addColorStop(0.3, "#e2e2e2");
  capGrad.addColorStop(0.5, "#ffffff");
  capGrad.addColorStop(0.7, "#a1a1a1");
  capGrad.addColorStop(1, "#333333");

  ctx.fillStyle = capGrad;
  ctx.beginPath();
  ctx.roundRect(
    -bottleWidth * 0.22,
    -bottleHeight / 2 - 8,
    bottleWidth * 0.44,
    14,
    [3, 3, 0, 0]
  );
  ctx.fill();

  // Cap ridges
  ctx.strokeStyle = "rgba(0,0,0,0.3)";
  ctx.lineWidth = 1;
  for (let x = -bottleWidth * 0.18; x <= bottleWidth * 0.18; x += 4) {
    ctx.beginPath();
    ctx.moveTo(x, -bottleHeight / 2 - 8);
    ctx.lineTo(x, -bottleHeight / 2 + 6);
    ctx.stroke();
  }

  // 7. Condensation on glass (Outside)
  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  for (let i = 0; i < 20; i++) {
    const cx_drop = Math.sin(i * 357) * (bottleWidth * 0.44);
    const cy_drop = -bottleHeight * 0.45 + Math.abs(Math.cos(i * 248)) * (bottleHeight * 0.85);
    const cr_drop = Math.abs(Math.sin(i * 963)) * 2 + 1;
    ctx.beginPath();
    ctx.arc(cx_drop, cy_drop, cr_drop, 0, Math.PI * 2);
    ctx.fill();
  }

  // 8. Front Glass Reflections (Highlights)
  const highlightGrad = ctx.createLinearGradient(-bottleWidth * 0.45, 0, bottleWidth * 0.45, 0);
  highlightGrad.addColorStop(0, "rgba(255,255,255,0.25)");
  highlightGrad.addColorStop(0.1, "rgba(255,255,255,0.05)");
  highlightGrad.addColorStop(0.85, "rgba(255,255,255,0.0)");
  highlightGrad.addColorStop(0.95, "rgba(255,255,255,0.25)");

  drawGlassPath(ctx, bottleWidth - 2, bottleHeight - 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = highlightGrad;
  ctx.stroke();

  // Long vertical reflection streak
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.roundRect(
    -bottleWidth * 0.4,
    -bottleHeight * 0.4,
    bottleWidth * 0.06,
    bottleHeight * 0.75,
    3
  );
  ctx.fill();

  ctx.restore();
}
