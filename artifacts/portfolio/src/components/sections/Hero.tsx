import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const titles = [
    "Full Stack Engineer",
    "Open Source Contributor",
    "Problem Solver",
    "Builder of Things",
  ];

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
      <div className="absolute inset-0 z-0">
        {/* Floating 3D Geometric Shape CSS/SVG */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10">
          <motion.div
            className="w-full h-full"
            animate={{
              rotateX: [0, 360],
              rotateY: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 border-[1px] border-primary/40 rounded-full" style={{ transform: "rotateX(45deg) translateZ(100px)" }} />
            <div className="absolute inset-0 border-[1px] border-primary/40 rounded-full" style={{ transform: "rotateY(45deg) translateZ(-100px)" }} />
            <div className="absolute inset-0 border-[1px] border-primary/40 rounded-full" style={{ transform: "rotateZ(45deg) translateZ(100px)" }} />
          </motion.div>
        </div>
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
          <h2 className="text-4xl md:text-6xl font-bold text-muted-foreground mb-8">
            <span className="inline-block min-w-[20ch]">Full Stack Engineer.</span>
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
    </section>
  );
}