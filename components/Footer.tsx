"use client";

import React, { useState } from "react";

/**
 * Premium dark mode footer with links, brand info, and newsletter.
 */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-slate-950 text-white py-12 px-8 left-0 right-0 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand details */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19 10h-6.2c.4-1.2.9-2.5 1.5-3.8.3-.7.1-1.6-.5-2.1-.6-.5-1.5-.5-2.1.1L5.3 12.1c-.5.5-.6 1.3-.3 1.9.3.6.9 1 1.6 1h6.2c-.4 1.2-.9 2.5-1.5 3.8-.3.7-.1 1.6.5 2.1.3.3.7.4 1.1.4.4 0 .7-.1 1-.4l6.4-7.9c.5-.5.6-1.3.3-1.9-.3-.6-.9-1-1.6-1z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white tracking-wider">
              Nano Banana
            </span>
          </div>
          <p className="text-sm leading-relaxed text-gray-500">
            The next generation of juice. Cold-pressed, never heated, HPP treated
            fruit elixirs engineered for active lifestyles.
          </p>
          <div className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Nano Banana. All rights reserved.
          </div>
        </div>

        {/* Shop links */}
        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wider text-sm uppercase">
            Shop Flavors
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#mango" className="hover:text-amber-400 transition-colors">
                Cream Mango
              </a>
            </li>
            <li>
              <a
                href="#chocolate"
                className="hover:text-amber-600 transition-colors"
              >
                Dutch Chocolate
              </a>
            </li>
            <li>
              <a
                href="#pomegranate"
                className="hover:text-red-400 transition-colors"
              >
                Ruby Pomegranate
              </a>
            </li>
          </ul>
        </div>

        {/* Support links */}
        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wider text-sm uppercase">
            Support
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Store Locator
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wider text-sm uppercase">
            Newsletter
          </h4>
          <p className="text-sm mb-4 text-gray-500">
            Subscribe to receive product launches, recipes, and exclusive offers.
          </p>
          {subscribed ? (
            <div className="p-3 bg-white/5 border border-emerald-500/30 text-emerald-400 rounded-lg text-sm">
              Thank you for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-400 transition-colors"
              />
              <button
                type="submit"
                className="bg-white text-black font-semibold text-sm px-4 py-2 rounded-lg hover:bg-amber-400 hover:text-black transition-colors"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>
    </footer>
  );
}
