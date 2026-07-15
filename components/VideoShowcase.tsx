// "use client"

import React from "react";
import { Product } from "@/data/products";

/**
 * Component showcasing placeholder videos for each flavor based on the Google Doc prompts.
 * Uses glassmorphic panels to stay consistent with the site aesthetic.
 */
export default function VideoShowcase({ product }: { product: Product }) {
  // Prompt texts extracted from the design doc
  const prompts = {
    mango: `Sequence: Cinematic product assembly. Visuals: Start with a clean, high-quality vibrant orange gradient background. Smoothly, a dynamic vortex of thick, glossy mango puree swirls into the center of the frame from nothing. As the liquid converges, the RAW Pressery Alphanso Mango bottle dissolves into view at the center, glistening with heavy condensation. Simultaneously, perfectly ripe mango chunks, green leaves, and crystal-clear juice droplets float gently into the frame from the edges, settling into a balanced, suspended composition around the bottle. Lighting & Camera: The lighting transitions from flat ambient light to a dramatic, volumetric "golden hour" glow as the product locks into place. The camera performs a very subtle, slow push‑in. Style: High‑end commercial videography, 4K, slow motion, crisp focus.`,
    pomegranate: `Sequence: Cinematic product assembly. Visuals: Start with a clean, high-quality deep ruby‑red gradient background. Smoothly, a dynamic vortex of translucent, crimson pomegranate juice swirls into the center of the frame from nothing. As the liquid converges, the RAW Pressery Pomegranate Juice bottle dissolves into view at the center, glistening with heavy condensation. Simultaneously, clusters of jewel‑like pomegranate arils (seeds) and splashing droplets float gently into the frame from the edges, settling into a balanced, suspended composition around the bottle. Lighting & Camera: The lighting transitions from flat ambient light to a dramatic, high‑contrast studio glow with backlighting to illuminate the seeds as the product locks into place. The camera performs a very subtle, slow push‑in. Style: High‑end commercial videography, 4K, slow motion, crisp focus.`,
    chocolate: `Sequence: Cinematic product assembly. Visuals: Start with a clean, high-quality rich chocolate‑brown gradient background. Smoothly, a dynamic vortex of velvety chocolate milk swirls into the center of the frame from nothing. As the liquid converges, the Chocolate Almond Drink carton dissolves into view at the center, chilled and covered in fresh condensation. Simultaneously, shards of dark chocolate, whole almonds, and billowing clouds of cocoa powder float gently into the frame from the edges, settling into a balanced, suspended composition around the pack. Lighting & Camera: The lighting transitions from flat ambient light to a warm, soft side‑light that highlights the textures of the chocolate and nuts. The camera performs a very subtle, slow push‑in. Style: High‑end commercial videography, 4K, slow motion, crisp focus.`,
  };

  const getPrompt = () => {
    switch (product.id) {
      case "mango":
        return prompts.mango;
      case "pomegranate":
        return prompts.pomegranate;
      case "chocolate":
        return prompts.chocolate;
      default:
        return "";
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-12">
      <h2 className="text-3xl md:text-5xl font-black text-white text-center tracking-tight mb-8">
        Video Preview
      </h2>
      <div className="glass-panel p-6 md:p-10 rounded-3xl">
        <p className="text-white/70 text-lg leading-relaxed whitespace-pre-wrap">
          {getPrompt()}
        </p>
        {/* Placeholder video box */}
        <div className="mt-6 w-full h-64 bg-black/30 flex items-center justify-center rounded-xl">
          <span className="text-white/50">Video placeholder for {product.name}</span>
        </div>
      </div>
    </section>
  );
}
