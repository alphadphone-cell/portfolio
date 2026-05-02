import React from "react";
import { ArrowRight } from "lucide-react";

export function GridBreak() {
  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;700&display=swap');
      `}} />
      <section className="min-h-screen w-full bg-[#080808] text-white font-sans overflow-hidden grid grid-cols-[3rem_1fr_1fr_1fr_1fr_3rem] grid-rows-[3rem_1fr_auto_1fr_3rem] relative">
        {/* Grid Lines - Vertical */}
        <div className="absolute inset-y-0 left-[3rem] w-[1px] bg-white/5 pointer-events-none z-0"></div>
        <div className="absolute inset-y-0 left-[calc(3rem+25vw-1.5rem)] w-[1px] bg-white/5 pointer-events-none z-0 hidden md:block"></div>
        <div className="absolute inset-y-0 left-[50%] w-[1px] bg-white/5 pointer-events-none z-0 hidden md:block"></div>
        <div className="absolute inset-y-0 right-[calc(3rem+25vw-1.5rem)] w-[1px] bg-white/5 pointer-events-none z-0 hidden md:block"></div>
        <div className="absolute inset-y-0 right-[3rem] w-[1px] bg-white/5 pointer-events-none z-0"></div>

        {/* Grid Lines - Horizontal */}
        <div className="absolute inset-x-0 top-[3rem] h-[1px] bg-white/5 pointer-events-none z-0"></div>
        <div className="absolute inset-x-0 top-[50%] h-[1px] bg-white/5 pointer-events-none z-0 hidden md:block"></div>
        <div className="absolute inset-x-0 bottom-[3rem] h-[1px] bg-white/5 pointer-events-none z-0"></div>

        {/* Row 1, Col 1: Brand Mark */}
        <div className="col-start-1 col-end-2 row-start-2 row-end-5 flex items-center justify-center border-r border-white/5 z-10 relative">
          <div className="transform -rotate-90 origin-center whitespace-nowrap tracking-[0.3em] text-[10px] uppercase font-bold text-white/50 absolute">
            AlphaD © 2024
          </div>
        </div>

        {/* Row 1, Col 2-4: Ordinal & Accent */}
        <div className="col-start-2 col-end-6 md:col-end-4 row-start-2 row-end-3 p-8 border-b border-white/5 z-10 relative overflow-hidden flex flex-col justify-between">
            <span className="text-[20vw] md:text-[15vw] leading-none font-[300] tracking-tighter opacity-20 font-['Space_Grotesk'] mix-blend-overlay">001</span>
            
            <div className="border-t border-b border-white/10 py-2 mt-8 w-fit">
                <span className="text-[10px] tracking-[0.2em] uppercase text-white/70">Full Stack Engineer / Systems Builder</span>
            </div>
        </div>

        {/* Accent block breaking grid */}
        <div className="col-start-4 col-end-6 row-start-2 row-end-4 bg-[#1a0533] z-0 hidden md:block relative overflow-hidden group">
             <div className="absolute inset-0 bg-[#8b5cf6] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-out z-0"></div>
             <div className="absolute bottom-8 right-8 z-10 text-right">
                <span className="block text-[10px] tracking-widest text-white/50 mb-2 uppercase">Current Focus</span>
                <span className="block font-['Space_Grotesk'] text-2xl text-white/90">Design Systems<br/>& Edge Compute</span>
             </div>
        </div>

        {/* Name Part 1: ANH */}
        <div className="col-start-2 col-end-6 md:col-end-5 row-start-3 row-end-4 p-8 flex items-center z-10 relative">
          <h1 className="text-[15vw] md:text-[12vw] leading-none font-['Space_Grotesk'] font-[700] tracking-tighter text-white">
            ANH
          </h1>
        </div>

        {/* Name Part 2: DUY */}
        <div className="col-start-2 col-end-6 row-start-4 row-end-5 p-8 flex items-center justify-between z-10 border-t border-white/5 relative">
          <h1 className="text-[15vw] md:text-[12vw] leading-none font-['Space_Grotesk'] font-[300] tracking-tighter text-white/80">
            DUY
          </h1>

          <button className="hidden md:flex items-center gap-4 border border-white/20 rounded-full py-4 px-8 hover:bg-white hover:text-black transition-colors duration-300 group">
            <span className="text-xs uppercase tracking-widest font-bold">View Work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        {/* Mobile CTA */}
        <div className="col-start-2 col-end-6 row-start-5 row-end-6 flex items-center md:hidden border-t border-white/5">
            <button className="w-full h-full flex items-center justify-between px-8 hover:bg-white/5 transition-colors text-left group">
                <span className="text-xs uppercase tracking-widest font-bold text-white/70 group-hover:text-white">View Work</span>
                <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-transform" />
            </button>
        </div>

        {/* Marquee Strip */}
        <div className="col-start-1 col-end-7 row-start-6 flex items-center h-[3rem] border-t border-white/5 overflow-hidden z-10 relative bg-[#080808]">
            <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
                {[...Array(4)].map((_, i) => (
                    <span key={i} className="text-[10px] tracking-[0.2em] uppercase text-white/30 mx-8 flex items-center gap-8">
                        <span>React</span> <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                        <span>TypeScript</span> <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                        <span>Node.js</span> <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                        <span>Go</span> <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                        <span>PostgreSQL</span> <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                        <span>Figma</span> <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                    </span>
                ))}
            </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </>
  );
}
