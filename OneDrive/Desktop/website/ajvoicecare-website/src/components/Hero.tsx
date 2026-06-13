"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId: number;
    let t = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!canvas) return;
      const W = canvas.width,
        H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const waves = [
        { amp: 22, freq: 0.012, speed: 0.018, alpha: 0.55, yOff: H * 0.5 },
        { amp: 14, freq: 0.02, speed: 0.025, alpha: 0.3, yOff: H * 0.6 },
        { amp: 30, freq: 0.008, speed: 0.012, alpha: 0.18, yOff: H * 0.45 },
      ];

      waves.forEach((w) => {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 2) {
          const y =
            w.yOff +
            Math.sin(x * w.freq + t * w.speed * 60) * w.amp +
            Math.sin(x * w.freq * 1.7 + t * w.speed * 40) * (w.amp * 0.5);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(0,201,167,${w.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      t += 1;
      animId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-center text-center px-[5vw] pt-8 pb-2 overflow-hidden bg-[#0D1B2A]">
      {/* radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 60%, rgba(0,201,167,0.08) 0%, transparent 70%)",
        }}
      />

      {/* animated waveform */}
      <canvas
        ref={canvasRef}
        className="absolute bottom-0 left-0 right-0 h-32 opacity-35 pointer-events-none"
      />

      {/* eyebrow — reduced top gap */}
      <div className="relative z-10 inline-flex items-center gap-1.5 bg-[#00C9A7]/10 border border-[#00C9A7]/30 rounded-full px-3 py-[5px] text-[10px] font-semibold tracking-[0.07em] uppercase text-[#00C9A7] mb-4">
        <span className="w-1 h-1 rounded-full bg-[#00C9A7] animate-pulse" />
        Trusted BPO Partner
      </div>

      {/* headline */}
      <h1 className="relative z-10 font-display text-[clamp(34px,5.5vw,64px)] font-extrabold leading-[1.06] tracking-[-1.5px] text-white max-w-[740px] mb-4">
        Your Business Runs Better <br className="hidden md:block" />
        When We <em className="not-italic text-[#00C9A7]">Handle the Rest</em>
      </h1>

      {/* sub */}
      <p className="relative z-10 text-[clamp(15px,1.6vw,17px)] text-[#8DA3B5] max-w-[460px] leading-relaxed mb-8">
        AJvoicecare delivers end-to-end outsourcing — from customer support to
        back-office operations — so your team can focus on what matters.
      </p>

      {/* actions */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 mb-14">
        <Link
          href="/contact"
          className="bg-[#00C9A7] text-[#0D1B2A] font-semibold text-[14px] px-7 py-3 rounded-[9px] hover:bg-[#00b898] transition-colors"
        >
          Start a Conversation
        </Link>
        <Link
          href="/services"
          className="text-white font-medium text-[14px] px-7 py-3 rounded-[9px] border border-white/15 hover:border-[#8DA3B5] hover:bg-white/[0.04] transition-all"
        >
          View Our Services
        </Link>
      </div>
    </section>
  );
}
