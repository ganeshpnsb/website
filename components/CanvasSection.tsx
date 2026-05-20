"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

interface CanvasSectionProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function CanvasSection({ containerRef }: CanvasSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // Bind to scroll progress of the main parent container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Pre-load the 5 high-fidelity graphics
  useEffect(() => {
    const imageUrls = [
      "/images/hero_assembled.png",
      "/images/engineering_reveal.png",
      "/images/noise_cancelling.png",
      "/images/sound_drivers.png",
      "/images/final_reassembled.png",
    ];

    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    imageUrls.forEach((url, index) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loadedCount++;
        loadedImages[index] = img;
        setLoadProgress(Math.round((loadedCount / imageUrls.length) * 100));

        if (loadedCount === imageUrls.length) {
          setImages(loadedImages);
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        console.error(`Failed to load image: ${url}`);
      };
    });
  }, []);

  // Center-contain helper for canvas rendering (like object-fit: contain)
  const drawImageContain = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    width: number,
    height: number,
    opacity: number
  ) => {
    if (!img) return;
    ctx.save();
    ctx.globalAlpha = opacity;

    const imgWidth = img.width;
    const imgHeight = img.height;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = width / height;

    let renderWidth = width;
    let renderHeight = height;
    let x = 0;
    let y = 0;

    // Standard containment logic
    if (canvasRatio > imgRatio) {
      renderWidth = height * imgRatio;
      renderHeight = height;
      x = (width - renderWidth) / 2;
    } else {
      renderWidth = width;
      renderHeight = width / imgRatio;
      y = (height - renderHeight) / 2;
    }

    ctx.drawImage(img, x, y, renderWidth, renderHeight);
    ctx.restore();
  };

  // Drawing procedural vectors (grid, labels, coordinates)
  const drawTechOverlays = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    progress: number
  ) => {
    const cx = width / 2;
    const cy = height / 2;

    // Draw technical alignment grid in the background
    ctx.save();
    ctx.strokeStyle = "rgba(0, 214, 255, 0.04)";
    ctx.lineWidth = 1;
    const gridSize = 40;
    
    // Slight grid pan based on scroll progress to create depth parallax
    const offset = progress * 80;

    for (let x = offset % gridSize; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = offset % gridSize; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.restore();

    // Technical coordinate ticks at the borders
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.font = "9px monospace";
    ctx.fillText(`FRAME: ${Math.floor(progress * 120)} / 120`, 24, 30);
    ctx.fillText(`SYS.STATUS: OPERATIONAL`, 24, 45);
    ctx.fillText(`COORD.AXIS: Z-ROT [${(progress * 360).toFixed(1)}°]`, width - 160, 30);
    ctx.restore();

    // Helper function to draw glowing laser lines and labels
    const drawLaserCallout = (
      startX: number,
      startY: number,
      endX: number,
      endY: number,
      title: string,
      spec: string,
      side: "left" | "right",
      animProgress: number
    ) => {
      if (animProgress <= 0) return;
      const t = Math.min(animProgress, 1);

      ctx.save();
      // Calculate intermediate points for step-by-step drawing
      const curX = startX + (endX - startX) * t;
      const curY = startY + (endY - startY) * t;

      // Glow style
      ctx.strokeStyle = "rgba(0, 214, 255, 0.4)";
      ctx.shadowColor = "#00d6ff";
      ctx.shadowBlur = 8;
      ctx.lineWidth = 1.5;

      // 1. Draw central anchor circle
      ctx.beginPath();
      ctx.arc(startX, startY, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#00d6ff";
      ctx.fill();
      ctx.stroke();

      // 2. Draw laser line from anchor to callout
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(curX, curY);
      ctx.stroke();

      // 3. Draw horizontal label shelf line if line completed
      if (t >= 0.95) {
        const shelfLength = side === "left" ? -80 : 80;
        ctx.beginPath();
        ctx.moveTo(endX, endY);
        ctx.lineTo(endX + shelfLength, endY);
        ctx.stroke();

        // 4. Draw copywriting labels
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = side === "left" ? "right" : "left";
        ctx.fillText(title.toUpperCase(), endX + (side === "left" ? -5 : 5), endY - 6);

        ctx.fillStyle = "rgba(0, 214, 255, 0.75)";
        ctx.font = "italic 8px monospace";
        ctx.fillText(spec.toUpperCase(), endX + (side === "left" ? -5 : 5), endY + 12);
      }
      ctx.restore();
    };

    // SEGMENT-SPECIFIC VECTOR OVERLAYS
    // Segment 1 (15% - 40% scroll -> progress 0.15 to 0.40)
    if (progress >= 0.15 && progress < 0.4) {
      const localProg = (progress - 0.15) / 0.25;
      
      // Callout 1: Carbon headband (up-right)
      drawLaserCallout(
        cx + 20,
        cy - height * 0.18,
        cx + 140,
        cy - height * 0.24,
        "Carbon-Fiber Arch",
        "Dual-tension lightweight frame",
        "right",
        localProg * 2
      );

      // Callout 2: Ear Cushions (left-down)
      drawLaserCallout(
        cx - width * 0.14,
        cy + height * 0.05,
        cx - width * 0.25,
        cy + height * 0.1,
        "Acoustic Foam Cushions",
        "Pressure-relieving thermo-wrap",
        "left",
        (localProg - 0.3) * 2
      );
    }

    // Segment 2 (40% - 65% scroll -> progress 0.40 to 0.65)
    if (progress >= 0.4 && progress < 0.65) {
      const localProg = (progress - 0.4) / 0.25;

      // Callout 1: V3 Processor (right-down)
      drawLaserCallout(
        cx + width * 0.08,
        cy + height * 0.06,
        cx + width * 0.22,
        cy + height * 0.12,
        "Sony Dual Processor V3",
        "Real-time 192kHz audio engine",
        "right",
        localProg * 2
      );

      // Callout 2: ANC Mic array (left-up)
      drawLaserCallout(
        cx - width * 0.06,
        cy - height * 0.02,
        cx - width * 0.2,
        cy - height * 0.08,
        "Beamforming Mic Array",
        "8-mic spatial sound capture",
        "left",
        (localProg - 0.3) * 2
      );
    }

    // Segment 3 (65% - 85% scroll -> progress 0.65 to 0.85)
    if (progress >= 0.65 && progress < 0.85) {
      const localProg = (progress - 0.65) / 0.2;

      // Callout 1: Speaker driver (left-down)
      drawLaserCallout(
        cx - width * 0.03,
        cy + height * 0.05,
        cx - width * 0.18,
        cy + height * 0.15,
        "40mm Bio-Cellulose Driver",
        "High-compliance dome structure",
        "left",
        localProg * 2
      );

      // Callout 2: Neodymium voice coil (right-up)
      drawLaserCallout(
        cx + width * 0.04,
        cy - height * 0.01,
        cx + width * 0.18,
        cy - height * 0.08,
        "Neodymium Voice Coil",
        "High-flux magnetic motor",
        "right",
        (localProg - 0.3) * 2
      );
    }
  };

  // Main canvas render hook
  const render = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !imagesLoaded || images.length < 5) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear Canvas with matching deep charcoal background #050505
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, width, height);

    // Calculate crossfading images based on 4 ranges
    let imgAIndex = 0;
    let imgBIndex = 0;
    let blend = 0;

    if (progress < 0.22) {
      imgAIndex = 0;
      imgBIndex = 1;
      blend = progress / 0.22;
    } else if (progress < 0.48) {
      imgAIndex = 1;
      imgBIndex = 2;
      blend = (progress - 0.22) / 0.26;
    } else if (progress < 0.74) {
      imgAIndex = 2;
      imgBIndex = 3;
      blend = (progress - 0.48) / 0.26;
    } else {
      imgAIndex = 3;
      imgBIndex = 4;
      blend = Math.min((progress - 0.74) / 0.26, 1);
    }

    // Apply Easing (standard cubic-in-out) for smoother blends
    const easeInOut = (t: number) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };
    const easedBlend = easeInOut(blend);

    // Draw background grid glow behind product
    ctx.save();
    const radialGlow = ctx.createRadialGradient(
      width / 2,
      height / 2,
      50,
      width / 2,
      height / 2,
      Math.max(width, height) * 0.6
    );
    radialGlow.addColorStop(0, "rgba(0, 80, 255, 0.03)");
    radialGlow.addColorStop(0.5, "rgba(0, 214, 255, 0.015)");
    radialGlow.addColorStop(1, "rgba(5, 5, 5, 0)");
    ctx.fillStyle = radialGlow;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    // Draw the crossfaded headphone frames
    drawImageContain(ctx, images[imgAIndex], width, height, 1 - easedBlend);
    drawImageContain(ctx, images[imgBIndex], width, height, easedBlend);

    // Draw technical callout lines, coordinate axes, frame indicators
    drawTechOverlays(ctx, width, height, progress);
  };

  // Monitor the scroll progress of the container
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    render(latest);
  });

  // Resize listener
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.parentElement?.getBoundingClientRect();
      const width = rect?.width || window.innerWidth;
      const height = rect?.height || window.innerHeight;

      // Handle retina/high-DPI screens
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(dpr, dpr);
      }

      // Re-render current frame
      render(scrollYProgress.get());
    };

    window.addEventListener("resize", handleResize);
    // Initial call once images load
    if (imagesLoaded) {
      handleResize();
    }

    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-charcoal select-none">
      {/* Loading state overlay */}
      {!imagesLoaded && (
        <div className="absolute inset-0 z-40 bg-charcoal flex flex-col items-center justify-center transition-opacity duration-700">
          <div className="relative flex flex-col items-center">
            {/* Spinning neon loading bar */}
            <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sony-blue to-electric-cyan transition-all duration-300 ease-out"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            {/* Custom high-end text */}
            <span className="mt-4 text-[10px] uppercase tracking-[0.25em] font-semibold text-white/50 text-glow">
              Loading WH-1000XM6 Asset Pipeline {loadProgress}%
            </span>
          </div>
        </div>
      )}

      {/* Main Canvas Element */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
}
