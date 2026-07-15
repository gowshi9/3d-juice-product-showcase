"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  product: Product;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
}

interface TextSectionProps {
  title: string;
  subtitle: string;
  progress: MotionValue<number>;
  range: [number, number, number, number]; // [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd]
  align: "left" | "right" | "center";
}

/**
 * Animated individual text section that fades in and out based on scroll checkpoint.
 */
function TextSection({ title, subtitle, progress, range, align }: TextSectionProps) {
  // Translate range checkpoint to opacity and vertical offset
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [40, 0, 0, -40]);
  const scale = useTransform(progress, range, [0.95, 1, 1, 0.95]);

  const alignmentClass =
    align === "left"
      ? "items-start text-left md:max-w-xl mr-auto"
      : align === "right"
      ? "items-end text-right md:max-w-xl ml-auto"
      : "items-center text-center max-w-2xl mx-auto";

  if (!title) return null;

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`absolute inset-0 flex flex-col justify-center px-6 md:px-12 pointer-events-none ${alignmentClass}`}
    >
      <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-md shadow-2xl space-y-4">
        <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
          {title}
        </h2>
        {subtitle && (
          <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}

/**
 * Overlay component rendering 4 key marketing copy sections for the current flavor.
 */
export default function ProductTextOverlays({
  product,
  scrollContainerRef,
}: ProductTextOverlaysProps) {
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-20">
      {/* Container for fixed overlays */}
      <div className="sticky top-0 left-0 w-full h-screen">
        {/* Section 1: Hero Intro (Left) */}
        <TextSection
          title={product.section1.title}
          subtitle={product.section1.subtitle}
          progress={scrollYProgress}
          range={[0, 0.1, 0.2, 0.25]}
          align="left"
        />

        {/* Section 2: Fruit Details (Right) */}
        <TextSection
          title={product.section2.title}
          subtitle={product.section2.subtitle}
          progress={scrollYProgress}
          range={[0.28, 0.38, 0.48, 0.53]}
          align="right"
        />

        {/* Section 3: Benefits (Left) */}
        <TextSection
          title={product.section3.title}
          subtitle={product.section3.subtitle}
          progress={scrollYProgress}
          range={[0.56, 0.66, 0.76, 0.81]}
          align="left"
        />

        {/* Section 4: Pure Juice Callout (Center) */}
        <TextSection
          title={product.section4.title || "100% Raw Juice."}
          subtitle={product.section4.subtitle || "No added sugar. No concentrates. Ever."}
          progress={scrollYProgress}
          range={[0.84, 0.92, 0.98, 1.0]}
          align="center"
        />
      </div>
    </div>
  );
}
