"use client";

import React from "react";

/**
 * Premium navigation bar displayed over the hero video.
 *
 * Layout:
 * - Fixed at the top of the viewport with a high z-index.
 * - Semi‑transparent backdrop blur to separate it from the moving background.
 * - Flex row (justify‑between) with generous horizontal padding.
 *
 * Content:
 * - Left: Brand title "THE FUTURE RAW." with tracking for premium feel.
 * - Center: Navigation links (JUICES, OUR STORY, HEALTH BENEFITS, SHOP).
 * - Right: Pill‑shaped "ORDER NOW" button with dark background.
 */
export default function Navbar({ onOrderClick }: { onOrderClick?: () => void }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-12 py-4">
        {/* Left – Brand */}
        <span className="text-xl font-bold tracking-wider text-white">THE FUTURE RAW.</span>

        {/* Center – Navigation links */}
        <ul className="flex space-x-8">
  <li>
    <a href="#juices" className="text-sm uppercase font-semibold text-white/80 hover:text-white transition-colors">
      JUICES
    </a>
  </li>
  <li>
    <a href="#our-story" className="text-sm uppercase font-semibold text-white/80 hover:text-white transition-colors">
      OUR STORY
    </a>
  </li>
  <li>
    <a href="#benefits" className="text-sm uppercase font-semibold text-white/80 hover:text-white transition-colors">
      HEALTH BENEFITS
    </a>
  </li>
  <li>
    <a href="#shop" className="text-sm uppercase font-semibold text-white/80 hover:text-white transition-colors">
      SHOP
    </a>
  </li>
</ul>


        {/* Right – Call to action */}
        <button
          onClick={onOrderClick}
          className="px-6 py-2 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
        >
          ORDER NOW
        </button>
      </div>
    </nav>
  );
}
