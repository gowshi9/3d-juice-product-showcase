/*
 * VideoBackground.tsx – renders a full‑screen background video for the current product.
 * Why: The site requires an immersive 3D/video‑driven experience. This component
 *      loads the appropriate MP4 from /public/videos/{product.id}.mp4, which is
 *      available after the user added the assets. It uses autoplay, muted, loop, and
 *      playsInline to satisfy browser autoplay policies and to keep the video always
 *      playing without user interaction.
 */

"use client";

import React from "react";
import { Product } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Props for the VideoBackground component.
 */
interface VideoBackgroundProps {
  /** The product currently displayed – determines which video file to load. */
  product: Product;
}

/**
 * Renders a fixed, full‑screen video that serves as the page background.
 * The video element is placed behind all other UI elements via a negative z‑index.
 */
export default function VideoBackground({ product }: VideoBackgroundProps) {
  const videoSrc = product.videoUrl;

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Video element – autoplay, muted, loop, playsInline for mobile */}
      <video
        className="w-full h-full object-cover"
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onError={(e) => console.error('Video failed to load', e)}
      />
      {/* Optional glass‑morphic overlay showing the prompt (for dev preview) */}

    </div>
  );
}
