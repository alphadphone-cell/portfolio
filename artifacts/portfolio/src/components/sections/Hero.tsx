import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";

export function Hero() {
  const titles = [
    "Full Stack Engineer.",
    "Open Source Contributor.",
    "Problem Solver.",
    "Builder of Things.",
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.substring(0, displayText.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      }
    } else {
      if (displayText.length < currentTitle.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.substring(0, displayText.length + 1));
        }, 70);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left - width / 2;
    const y = clientY - top - height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const buttonX = useSpring(useTransform(mouseX, [-100, 100], [-20, 20]), springConfig);
  const buttonY = useSpring(useTransform(mouseY, [-100, 100], [-20, 20]), springConfig);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.15),transparent)]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 flex flex-col items-start pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-primary font-mono text-sm tracking-wider mb-4 uppercase">
            Hi, my name is
          </h2>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-foreground mb-4">
            Alex Rivera.
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-muted-foreground mb-8 min-h-[1.2em]">
            <span className="inline-block">{displayText}</span>
            <span className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle animate-[blink_1s_step-end_infinite]" />
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
            I build exceptional digital experiences that are fast, accessible, and visually compelling. Currently focused on building accessible, human-centered products.
          </p>

          <div
            className="relative p-8 -m-8 inline-block"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.a
              href="#projects"
              style={{ x: buttonX, y: buttonY }}
              className="group relative inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-medium overflow-hidden transition-colors hover:bg-primary/90"
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="hidden md:flex fixed right-10 bottom-0 flex-col items-center gap-6 z-20"
      >
        <div className="w-[1px] h-24 bg-border" />
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200"><Github className="w-5 h-5" /></a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200"><Linkedin className="w-5 h-5" /></a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200"><Twitter className="w-5 h-5" /></a>
        <div className="w-[1px] h-24 bg-border" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowRight className="w-4 h-4 text-muted-foreground rotate-90" />
        </motion.div>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}} />
    </section>
  );
}