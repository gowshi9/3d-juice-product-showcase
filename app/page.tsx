"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import VideoBackground from "@/components/VideoBackground";

/**
 * Home page component rendering the hero video background and product details.
 * The video occupies the full viewport and is fixed behind all UI elements.
 * Subsequent sections scroll naturally below the video.
 */
export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const buySectionRef = useRef<HTMLDivElement>(null);

  const product = products[currentIndex];

  const nextIndex = (currentIndex + 1) % products.length;
  const prevIndex = (currentIndex - 1 + products.length) % products.length;

  // Sync background colors & reset scroll on product change
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--bg-gradient", product.gradient);
    root.style.setProperty("--theme-color", product.themeColor);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentIndex, product]);

  const handleNextFlavor = () => setCurrentIndex(nextIndex);
  const handlePrevFlavor = () => setCurrentIndex(prevIndex);
  const handleSelectFlavor = (index: number) => setCurrentIndex(index);
  const scrollToBuySection = () => buySectionRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Fixed full‑screen video background */}
      <VideoBackground product={product} />

      {/* Fixed Navigation Header */}
      <Navbar onOrderClick={scrollToBuySection} />

      {/* Flavor Cycling Fixed Controls */}
      <div className="fixed inset-y-0 left-6 z-40 flex items-center">
        <button
          onClick={handlePrevFlavor}
          className="w-12 h-12 rounded-full border border-white/10 bg-black/25 backdrop-blur-md flex items-center justify-center hover:bg-white/10 hover:border-white/30 text-white transition-all hover:scale-105 active:scale-95"
          aria-label="Previous Flavor"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>
      <div className="fixed inset-y-0 right-6 z-40 flex items-center">
        <button
          onClick={handleNextFlavor}
          className="w-12 h-12 rounded-full border border-white/10 bg-black/25 backdrop-blur-md flex items-center justify-center hover:bg-white/10 hover:border-white/30 text-white transition-all hover:scale-105 active:scale-95"
          aria-label="Next Flavor"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Bottom Center Pill Navigation */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <div className="glass-panel px-6 py-3 rounded-full flex items-center space-x-3 shadow-xl">
          {products.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => handleSelectFlavor(idx)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                idx === currentIndex
                  ? "bg-white text-black shadow-md scale-105"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {p.name.split(" ")[1] || p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main scrollable content */}
      <div className="w-full flex-1 mt-0">
        
        {/* Product Details Section */}
        <section id="juices" className="block relative w-full pt-8 pb-12 px-6 md:px-16 bg-white border-b border-slate-100 mt-0">
          <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Editorial Features Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Column: Detailed Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-slate-600">
                {product.name} Profile
              </span>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                {product.detailsSection.title}
              </h3>
              <p className="text-slate-700 leading-relaxed text-lg font-light">
                {product.detailsSection.description}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {product.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-slate-100 border border-slate-200 text-slate-800"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Freshness Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-4 relative overflow-hidden"
            >
              {/* Background Accent Sphere */}
              <div
                className="absolute -right-16 -top-16 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ backgroundColor: product.themeColor }}
              />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-600">
                Quality Assurance
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                {product.freshnessSection.title}
              </h3>
              <p className="text-slate-700 leading-relaxed font-light">
                {product.freshnessSection.description}
              </p>
            </motion.div>
          </div>

          {/* Stat Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-3 gap-6 md:gap-8"
          >
            {product.stats.map((stat, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl text-center p-6 space-y-2">
                <div className="text-3xl md:text-5xl font-black text-slate-900">{stat.val}</div>
                <div className="text-xs md:text-sm font-semibold tracking-wider text-slate-700 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
          
        </div>
        </section>

        {/* Our Story Section */}
        <section id="our-story" className="block relative w-full py-16 px-6 bg-white border-b border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto my-12">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Story</h2>
              <p className="text-slate-800 font-medium text-lg leading-relaxed">
                Born from a passion for pure, unadulterated nature, THE FUTURE RAW brings you 100% cold-pressed juices crafted without added sugars, water, or preservatives. We source fresh, ethically grown fruits directly from sustainable farms to bottle high-vibe nutrition for your daily lifestyle.
              </p>
            </div>
            <img 
              src={product.storyImage} 
              alt="Our Story Fresh Fruits" 
              className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-md" 
            />
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="block relative w-full py-16 px-6 bg-white border-b border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto my-12">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Health Benefits</h2>
              <p className="text-slate-800 font-medium text-lg leading-relaxed">
                Rich in natural antioxidants, essential vitamins, and active enzymes. Our cold-pressed process preserves 100% of the raw nutrients, boosting immunity, enhancing skin radiance, and providing clean, natural energy without energy crashes.
              </p>
            </div>
            <img 
              src={product.benefitsImage} 
              alt="Cold-pressed Juice Benefits" 
              className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-md" 
            />
          </div>
        </section>

        {/* Buy Now Commerce Section */}
        <section id="shop" ref={buySectionRef} className="block relative w-full py-16 px-6 bg-white">
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 max-w-5xl mx-auto text-white shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Commerce Pricing & Info */}
            <div className="space-y-6">
              <span className="text-xs font-bold tracking-widest uppercase text-white/50">
                Ready to experience the future?
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white">
                {product.name}
              </h2>
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl md:text-5xl font-black text-white">
                  {product.buyNowSection.price}
                </span>
                <span className="text-white/50 text-sm font-medium">
                  {product.buyNowSection.unit}
                </span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed font-light">
                {product.buyNowSection.deliveryPromise}
              </p>
              <div className="text-xs text-white/40 italic">
                {product.buyNowSection.returnPolicy}
              </div>
            </div>

            {/* Action Buttons & Process Tags */}
            <div className="space-y-6">
              <div className="space-y-3">
                {product.buyNowSection.processingParams.map((param, i) => (
                  <div key={i} className="flex items-center space-x-3 text-white text-sm">
                    <svg
                      className="w-5 h-5 text-emerald-400 fill-current"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="font-medium">{param}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 rounded-xl font-bold bg-white text-black hover:bg-amber-400 transition-colors shadow-lg hover:scale-[1.01] active:scale-[0.99] duration-200">
                Add to Cart
              </button>
            </div>
          </div>
        </section>

        {/* Next Flavor CTA Button */}
        <section className="w-full relative overflow-hidden h-[30vh] min-h-[250px] cursor-pointer group" onClick={handleNextFlavor}>
          <div className="absolute inset-0 bg-black/60 transition-colors duration-500 group-hover:bg-black/30 z-10" />
          <div
            className="absolute inset-0 scale-105 origin-center transition-all duration-700 ease-out group-hover:scale-110"
            style={{
              background: products[nextIndex].gradient,
              clipPath: "polygon(0 15%, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 relative z-20 pt-8">
            <span className="text-xs font-bold tracking-widest uppercase text-white/60 group-hover:text-white transition-colors duration-300">
              Continue the Journey
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mt-2 flex items-center space-x-3 group-hover:scale-105 transition-transform duration-500">
              <span>Explore {products[nextIndex].name}</span>
              <svg
                className="w-6 h-6 md:w-8 md:h-8 transform group-hover:translate-x-3 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </h2>
          </div>
        </section>
      </div>

      {/* Global Footer */}
      <Footer />
    </>
  );
}
