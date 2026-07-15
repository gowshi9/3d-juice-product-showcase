// "use client"
import React from "react";
import { Product } from "@/data/products";

/**
 * Premium glassmorphic hero section displaying main title and subtitle.
 */
export default function HeroSection({ product }: { product: Product }) {
  const overlayMap: Record<string, { title: string; description: string }> = {
    mango: {
      title: "Pure Tropical Bliss",
      description:
        "Sun-ripened, luscious mangoes crafted into a velvety smooth experience that captures the essence of summer.",
    },
    pomegranate: {
      title: "Explosion of Flavor",
      description:
        "Freshly pressed pomegranate arils delivering a perfectly balanced tart and sweet sensation in every drop.",
    },
    chocolate: {
      title: "Indulgent Creamy Swirl",
      description:
        "Rich, decadent cocoa melted to perfection for an ultra-premium, deeply satisfying chocolate escape.",
    },
  };

  const overlay = overlayMap[product.id] || { title: "", description: "" };

  return (
    <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ background: product.gradient }} />
      {/* Text overlay */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 z-40 max-w-lg pointer-events-none">
        <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-xl">
          {overlay.title}
        </h1>
        </h1>
        <p className="text-lg text-gray-200 drop-shadow-sm">{overlay.description}</p>
      </div>
    </section>
  );
}
