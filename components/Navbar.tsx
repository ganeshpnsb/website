"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent h-12 flex items-center justify-between px-6 md:px-12 ${
        isScrolled
          ? "bg-charcoal/80 backdrop-blur-md border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent"
      }`}
    >
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <span className="text-white text-xs font-bold tracking-widest uppercase cursor-pointer hover:text-electric-cyan transition-colors">
          SONY
        </span>
        <span className="text-white/40 text-xs font-light">|</span>
        <span className="text-white/90 text-xs font-semibold tracking-tight">
          WH-1000XM6
        </span>
      </div>

      {/* Center: Navigation Links */}
      <div className="hidden md:flex items-center space-x-8">
        {["Overview", "Technology", "Noise Cancelling", "Specs", "Buy", "Contact"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(" ", "-")}`}
            className="text-white/65 hover:text-white text-[11px] uppercase tracking-wider font-medium transition-colors relative group py-2"
          >
            {link}
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-electric-cyan transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>

      {/* Right: CTA Button */}
      <div className="flex items-center">
        <a
          href="#experience-wh-1000xm6"
          className="relative inline-flex items-center justify-center p-[1px] overflow-hidden text-[10px] uppercase tracking-wider font-semibold text-white rounded-full group bg-gradient-to-br from-sony-blue to-electric-cyan hover:text-white transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,214,255,0.4)]"
        >
          <span className="relative px-3 py-1 transition-all ease-in duration-75 bg-charcoal rounded-full group-hover:bg-opacity-0">
            Experience WH-1000XM6
          </span>
        </a>
      </div>
    </nav>
  );
}
