import React, { useState, useEffect } from 'react';

const FONT_LINK = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap";

type Step = {
  type: 'command' | 'output';
  command?: string;
  output?: React.ReactNode;
  delayBefore?: number;
  typingSpeed?: number;
};

const STEPS: Step[] = [
  { type: 'command', command: 'whoami', delayBefore: 500, typingSpeed: 100 },
  { type: 'output', output: <span className="text-[#9ca3af]">Anh Duy — Full Stack Engineer</span> },
  { type: 'command', command: 'cat about.txt', delayBefore: 800, typingSpeed: 80 },
  { type: 'output', output: (
      <div className="text-[#9ca3af] leading-relaxed">
        Building fast, accessible, and beautifully engineered<br />
        digital experiences. Currently: distributed systems + developer tooling.
      </div>
    )
  },
  { type: 'command', command: 'ls skills/', delayBefore: 800, typingSpeed: 80 },
  { type: 'output', output: (
      <div className="text-[#9ca3af] flex flex-wrap gap-4">
        <span>TypeScript</span>
        <span>React</span>
        <span>Go</span>
        <span>Rust</span>
        <span>PostgreSQL</span>
        <span>Kubernetes</span>
        <span className="text-[#8b5cf6]">+more</span>
      </div>
    )
  },
  { type: 'command', command: 'open portfolio --section projects', delayBefore: 800, typingSpeed: 60 },
];

export function Terminal() {
  const [currentStep, setCurrentStep] = useState(0);
  const [displayedCommand, setDisplayedCommand] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (currentStep >= STEPS.length) return;

    const step = STEPS[currentStep];

    if (step.type === 'command') {
      setIsTyping(true);
      setDisplayedCommand('');
      
      const startTimeout = setTimeout(() => {
        let charIndex = 0;
        const typeInterval = setInterval(() => {
          if (charIndex <= (step.command?.length || 0)) {
            setDisplayedCommand(step.command?.slice(0, charIndex) || '');
            charIndex++;
          } else {
            clearInterval(typeInterval);
            setIsTyping(false);
            setTimeout(() => {
              setCurrentStep(s => s + 1);
            }, 300); // Small pause after typing finishes before showing output
          }
        }, step.typingSpeed || 50);

        return () => clearInterval(typeInterval);
      }, step.delayBefore || 0);

      return () => clearTimeout(startTimeout);
    } else {
      // It's an output, show it immediately and move to next
      setCurrentStep(s => s + 1);
    }
  }, [currentStep]);

  return (
    <div className="min-h-screen w-full bg-[#0d1117] text-[#e5e7eb] flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
      <link href={FONT_LINK} rel="stylesheet" />
      
      {/* CRT Scanline overlay */}
      <div className="pointer-events-none absolute inset-0 z-50 opacity-[0.03] mix-blend-overlay" 
           style={{ backgroundImage: 'linear-gradient(transparent 50%, rgba(0, 0, 0, 1) 50%)', backgroundSize: '100% 4px' }} />
      <div className="pointer-events-none absolute inset-0 z-50 opacity-[0.02]"
           style={{ background: 'radial-gradient(circle, transparent 50%, rgba(0,0,0,0.4) 150%)' }} />

      <div className="w-full max-w-4xl flex flex-col z-10">
        {/* Terminal Window */}
        <div className="bg-[#1a1b26]/80 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
          
          {/* macOS Titlebar */}
          <div className="flex items-center px-4 py-3 bg-white/5 border-b border-white/5">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]"></div>
            </div>
            <div className="flex-1 text-center text-xs text-white/40 font-medium tracking-wide">
              anh-duy@alphad ~ zsh
            </div>
          </div>

          {/* Terminal Content */}
          <div className="p-6 sm:p-8 text-sm sm:text-base space-y-4 min-h-[400px]">
            {STEPS.slice(0, currentStep).map((step, idx) => (
              <div key={idx} className="animate-in fade-in duration-300">
                {step.type === 'command' ? (
                  <div className="flex items-start break-all">
                    <span className="text-[#22c55e] mr-2 shrink-0">alphad@local ~ %</span>
                    <span className="text-white">{step.command}</span>
                  </div>
                ) : (
                  <div className="pl-0 py-1">
                    {step.output}
                  </div>
                )}
              </div>
            ))}
            
            {/* Active typing line */}
            {currentStep < STEPS.length && STEPS[currentStep].type === 'command' && (
              <div className="flex items-start break-all">
                <span className="text-[#22c55e] mr-2 shrink-0">alphad@local ~ %</span>
                <span className="text-white">
                  {displayedCommand}
                  <span className="inline-block w-2.5 h-4 ml-1 bg-white animate-pulse align-middle" style={{ animationDuration: '0.8s' }}></span>
                </span>
              </div>
            )}
            
            {/* Final blinking cursor */}
            {currentStep >= STEPS.length && (
               <div className="flex items-start break-all">
                 <span className="text-[#22c55e] mr-2 shrink-0">alphad@local ~ %</span>
                 <span className="inline-block w-2.5 h-4 ml-1 bg-white animate-pulse align-middle" style={{ animationDuration: '0.8s' }}></span>
               </div>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center sm:justify-start px-2 animate-in slide-in-from-bottom-4 fade-in duration-700 delay-1000 fill-mode-backwards">
          <button className="group relative px-6 py-3 font-medium text-sm text-[#22c55e] hover:text-[#16a34a] transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
            <span className="absolute inset-0 border border-[#22c55e]/30 rounded-lg group-hover:border-[#22c55e] transition-colors"></span>
            <span className="absolute inset-0 bg-[#22c55e]/5 rounded-lg group-hover:bg-[#22c55e]/10 transition-colors"></span>
            <span className="font-bold">{'>'}</span> View Work
          </button>
          
          <button className="group relative px-6 py-3 font-medium text-sm text-white/70 hover:text-white transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
            <span className="absolute inset-0 border border-white/10 rounded-lg group-hover:border-white/30 transition-colors"></span>
            <span className="absolute inset-0 bg-white/0 rounded-lg group-hover:bg-white/5 transition-colors"></span>
            <span className="font-bold text-white/40">{'>'}</span> Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
}
