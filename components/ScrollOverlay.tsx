"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ShieldCheck, Cpu, Volume2, HelpCircle } from "lucide-react";

interface ScrollSectionProps {
  children: React.ReactNode;
  align?: "left" | "right" | "center";
}

function ScrollSection({ children, align = "center" }: ScrollSectionProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  
  // Track scroll position relative to the viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Elegant scroll-linked easing transformations
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [80, 0, 0, -80]);

  const alignmentClass =
    align === "left"
      ? "justify-start text-left pl-6 md:pl-20 pr-6 lg:pr-[50%]"
      : align === "right"
      ? "justify-end text-left pr-6 md:pr-20 pl-6 lg:pl-[50%]"
      : "justify-center text-center px-6";

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity, y }}
      className={`h-[90vh] flex flex-col justify-center z-10 relative pointer-events-none ${alignmentClass}`}
    >
      <div className="pointer-events-auto max-w-xl md:max-w-2xl bg-charcoal/40 p-6 md:p-8 rounded-2xl backdrop-blur-[2px] border border-white/[0.02]">
        {children}
      </div>
    </motion.section>
  );
}

export default function ScrollOverlay() {
  return (
    <div className="w-full relative z-20">
      
      {/* 1. HERO INTRO */}
      <ScrollSection align="center">
        <span className="inline-block text-[10px] uppercase tracking-[0.3em] text-electric-cyan font-bold mb-3 text-glow">
          World Premiere
        </span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 leading-none select-text">
          SONY <span className="text-gradient">WH-1000XM6</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/80 font-medium tracking-tight mb-3">
          Silence, perfected.
        </p>
        <p className="text-sm text-white/50 max-w-lg mx-auto leading-relaxed">
          Flagship wireless noise cancelling, re-engineered for a world that never stops.
        </p>
      </ScrollSection>

      {/* 2. ENGINEERING REVEAL */}
      <ScrollSection align="left">
        <div className="flex items-center space-x-2 text-electric-cyan mb-2">
          <Volume2 className="w-4 h-4" />
          <span className="text-[10px] uppercase tracking-widest font-bold">Acoustic Architecture</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
          Precision-engineered <br />
          <span className="text-gradient">for silence.</span>
        </h2>
        <p className="text-sm text-white/60 mb-4 leading-relaxed">
          Custom drivers, sealed acoustic chambers, and optimized internal airflow deliver studio-grade clarity.
        </p>
        <p className="text-sm text-white/60 leading-relaxed">
          Every component is meticulously balanced and tuned for power, spatial depth, and long-session comfort.
        </p>
      </ScrollSection>

      {/* 3. NOISE CANCELLING & MICROPHONES */}
      <ScrollSection align="right">
        <div className="flex items-center space-x-2 text-electric-cyan mb-2">
          <ShieldCheck className="w-4 h-4" />
          <span className="text-[10px] uppercase tracking-widest font-bold">Adaptive Isolation</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
          Adaptive noise <br />
          <span className="text-gradient">cancelling, redefined.</span>
        </h2>
        <div className="space-y-4 text-sm text-white/60">
          <div className="flex items-start space-x-3">
            <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2 shrink-0 shadow-[0_0_8px_#00d6ff]" />
            <p>Multi-microphone array listens in every direction simultaneously.</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2 shrink-0 shadow-[0_0_8px_#00d6ff]" />
            <p>Real-time machine learning adjustments tune block frequencies to your surroundings.</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2 shrink-0 shadow-[0_0_8px_#00d6ff]" />
            <p>Engines, background crowds, and active chatter fade into absolute nothingness.</p>
          </div>
        </div>
      </ScrollSection>

      {/* 4. SOUND & UPSCALING */}
      <ScrollSection align="left">
        <div className="flex items-center space-x-2 text-electric-cyan mb-2">
          <Cpu className="w-4 h-4" />
          <span className="text-[10px] uppercase tracking-widest font-bold">Neural Audio Engine</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
          Immersive, <br />
          <span className="text-gradient">lifelike sound.</span>
        </h2>
        <p className="text-sm text-white/60 mb-4 leading-relaxed">
          High-performance diaphragms unlock transient detail, punchy low-end textures, and wide soundstage presence.
        </p>
        <p className="text-sm text-white/60 leading-relaxed">
          AI-enhanced upscaling automatically reconstructs lost high-frequency details in compressed digital audio, making files feel alive.
        </p>
      </ScrollSection>

      {/* 5. REASSEMBLY & CTA */}
      <ScrollSection align="center">
        <span className="inline-block text-[10px] uppercase tracking-[0.3em] text-electric-cyan font-bold mb-3 text-glow">
          Now Available
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
          Hear everything. <br />
          <span className="text-gradient">Feel nothing else.</span>
        </h2>
        <p className="text-sm text-white/70 max-w-md mx-auto mb-8 leading-relaxed">
          WH-1000XM6. Designed for focus, crafted for comfort. Engineered for airports, offices, and everything in between.
        </p>
        
        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a
            href="#preorder"
            className="w-full sm:w-auto px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-sony-blue to-electric-cyan text-white hover:opacity-95 hover:shadow-[0_0_20px_rgba(0,214,255,0.4)] transition-all duration-300"
          >
            Pre-Order WH-1000XM6
          </a>
          <a
            href="#specs"
            className="w-full sm:w-auto px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white/90 border border-white/10 transition-colors flex items-center justify-center space-x-1"
          >
            <span>See Full Specs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </ScrollSection>

    </div>
  );
}
