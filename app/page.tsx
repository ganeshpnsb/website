"use client";

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import CanvasSection from "@/components/CanvasSection";
import ScrollOverlay from "@/components/ScrollOverlay";

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <main
      ref={containerRef}
      className="relative bg-charcoal text-white w-full overflow-x-hidden"
      style={{ minHeight: "450vh" }} // Ensure sufficient scrollable height for 120 frames
    >
      <Navbar />

      {/* Central Sticky Canvas Container (holds the headphones void) */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden z-10 pointer-events-none">
        <CanvasSection containerRef={containerRef} />
      </div>

      {/* Copy overlay panels positioned above the canvas */}
      <div className="relative z-20 -mt-[100vh]">
        <ScrollOverlay />
      </div>

      {/* Premium Contact Section */}
      <section id="contact" className="relative z-20 py-24 bg-[#070709] border-t border-white/[0.02]">
        <div className="max-w-screen-md mx-auto px-6 text-center">
          <span className="inline-block text-[10px] uppercase tracking-[0.3em] text-electric-cyan font-bold mb-3 text-glow">
            Connect
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Putti Poojith <span className="text-gradient">Experience Lab</span>
          </h2>
          <p className="text-sm text-white/50 mb-10 max-w-md mx-auto leading-relaxed">
            Get in touch to learn more about the next-generation audio engineering pipeline or schedule a private demonstration.
          </p>
          <div className="inline-flex p-[1px] bg-gradient-to-r from-sony-blue to-electric-cyan rounded-3xl shadow-[0_0_30px_rgba(0,214,255,0.15)] hover:shadow-[0_0_40px_rgba(0,214,255,0.25)] transition-shadow duration-500">
            <div className="bg-[#0b0b0f] px-10 py-8 rounded-[23px] text-center">
              <span className="block text-[9px] uppercase tracking-[0.25em] text-white/40 font-bold mb-2">Direct Hotline</span>
              <a href="tel:9182738353" className="block text-2xl md:text-3xl font-extrabold text-white hover:text-electric-cyan transition-colors select-text">
                +91 91827 38353
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Luxury tech footer */}
      <footer className="relative z-20 py-10 bg-[#050505] border-t border-white/[0.03] text-center">
        <div className="max-w-screen-xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-[10px] tracking-[0.2em] font-semibold text-white/30 uppercase space-y-4 md:space-y-0">
          <div className="hover:text-white/60 transition-colors cursor-pointer">
            Sony WH-1000XM6 Engineering Lab | Designed by Putti Poojith
          </div>
          <div className="hover:text-white/60 transition-colors cursor-pointer">
            © {new Date().getFullYear()} Sony Electronics Inc. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-white/60 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}