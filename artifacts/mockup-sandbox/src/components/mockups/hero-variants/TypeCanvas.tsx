import React from "react";

export function TypeCanvas() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden font-sans selection:bg-[#8b5cf6] selection:text-white flex flex-col justify-center">
      {/* 
        The massive typographic element that acts as the architecture of the page.
        Leading is tight to create a solid block.
      */}
      <div 
        className="pointer-events-none absolute inset-0 flex flex-col justify-center select-none"
        aria-hidden="true"
      >
        <h1 className="text-[35vw] md:text-[38vw] leading-[0.75] font-black tracking-tighter opacity-90 mix-blend-screen whitespace-nowrap ml-[-5vw]">
          ANH
        </h1>
        {/* Outline/stroke effect on the second line for depth */}
        <h1 
          className="text-[35vw] md:text-[38vw] leading-[0.75] font-black tracking-tighter whitespace-nowrap ml-[10vw] text-transparent"
          style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.4)" }}
        >
          DUY
        </h1>
      </div>

      {/* 
        The "annotations" - tiny text that floats in the negative space of the architecture 
      */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-screen flex flex-col justify-between py-12">
        {/* Top annotation */}
        <div className="flex items-center gap-4 text-[#8b5cf6] uppercase tracking-[0.2em] text-[11px] md:text-xs font-bold w-full md:w-1/3 mt-8">
          <span>AlphaD</span>
          <div className="h-[1px] flex-1 bg-[#8b5cf6]/40" />
          <span>v2.0</span>
        </div>

        {/* Bottom annotations */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-8 md:mb-16">
          <div className="w-full md:w-64 space-y-4">
            <div className="flex items-center gap-4 text-[#8b5cf6] uppercase tracking-[0.2em] text-[11px] md:text-xs font-bold">
              <span>Role</span>
              <div className="h-[1px] flex-1 bg-[#8b5cf6]/40" />
            </div>
            <p className="text-sm md:text-base text-white/70 leading-relaxed font-light">
              Full Stack Engineer &amp; Systems Builder. Designing interfaces that feel crafted, engineering systems that scale gracefully.
            </p>
          </div>

          <div className="flex flex-col items-end gap-4 text-right">
            <a 
              href="#work" 
              className="text-xs uppercase tracking-[0.15em] text-white hover:text-[#8b5cf6] transition-colors border-b border-white/20 hover:border-[#8b5cf6] pb-1"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
