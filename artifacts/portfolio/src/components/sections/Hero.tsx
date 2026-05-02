import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

const TITLES = [
  "Full Stack Engineer.",
  "Open Source Contributor.",
  "Problem Solver.",
  "Builder of Things.",
];

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const currentTitle = TITLES[titleIndex];
    if (isDeleting) {
      if (displayText.length > 0) {
        timeout = setTimeout(() => setDisplayText(currentTitle.substring(0, displayText.length - 1)), 38);
      } else {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % TITLES.length);
      }
    } else {
      if (displayText.length < currentTitle.length) {
        timeout = setTimeout(() => setDisplayText(currentTitle.substring(0, displayText.length + 1)), 68);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2200);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const sectionMouseX = useMotionValue(0.5);
  const sectionMouseY = useMotionValue(0.5);

  const splineX = useSpring(useTransform(sectionMouseX, [0, 1], [-18, 18]), { damping: 30, stiffness: 80 });
  const splineY = useSpring(useTransform(sectionMouseY, [0, 1], [-12, 12]), { damping: 30, stiffness: 80 });
  const splineRotateX = useSpring(useTransform(sectionMouseY, [0, 1], [4, -4]), { damping: 30, stiffness: 80 });
  const splineRotateY = useSpring(useTransform(sectionMouseX, [0, 1], [-6, 6]), { damping: 30, stiffness: 80 });

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    sectionMouseX.set((e.clientX - rect.left) / rect.width);
    sectionMouseY.set((e.clientY - rect.top) / rect.height);
  };

  const magnetMouseX = useMotionValue(0);
  const magnetMouseY = useMotionValue(0);
  const springCfg = { damping: 15, stiffness: 150, mass: 0.1 };
  const buttonX = useSpring(useTransform(magnetMouseX, [-100, 100], [-22, 22]), springCfg);
  const buttonY = useSpring(useTransform(magnetMouseY, [-100, 100], [-22, 22]), springCfg);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      onMouseMove={handleSectionMouseMove}
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_55%_-10%,rgba(139,92,246,0.13),transparent)]" />
        <div className="absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "radial-gradient(circle,rgba(139,92,246,0.8) 1px,transparent 1px)", backgroundSize: "30px 30px" }} />
      </div>

      {/* 3D Geometric Orb — reacts to mouse */}
      <motion.div
        className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[620px] h-[620px] pointer-events-none z-0 hidden md:block"
        style={{
          x: splineX,
          y: splineY,
          rotateX: splineRotateX,
          rotateY: splineRotateY,
          perspective: 900,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent z-10" />
        <motion.div
          className="w-full h-full relative"
          animate={{ rotateZ: [0, 360] }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Outer rings */}
          {[0, 45, 90, 135].map((angle, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-primary/20"
              style={{ transform: `rotateX(${angle}deg) rotateY(${angle * 0.7}deg)` }}
            />
          ))}
          {/* Inner rings */}
          {[20, 65, 110, 155].map((angle, i) => (
            <div
              key={i}
              className="absolute inset-[15%] rounded-full border border-primary/15"
              style={{ transform: `rotateX(${angle}deg) rotateY(${angle * 0.5}deg)` }}
            />
          ))}
          {/* Core glow */}
          <div className="absolute inset-[30%] rounded-full bg-primary/5 blur-2xl" />
          <div className="absolute inset-[38%] rounded-full bg-primary/10 blur-xl" />
          {/* Dot grid overlay */}
          <div
            className="absolute inset-0 rounded-full opacity-30"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(139,92,246,0.6) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 50%, transparent 100%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* NOTE: To use your Spline scene, replace the geometric orb above with:
        <iframe src="https://my.spline.design/YOUR_SCENE_ID/" className="w-full h-full border-0" style={{pointerEvents:"none"}} />
      */}

      {/* Hero content */}
      <div className="container relative z-10 mx-auto px-6 flex flex-col items-start pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.p
            className="text-primary font-mono text-xs tracking-[0.35em] mb-5 uppercase"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hi, my name is
          </motion.p>

          <h1 className="text-[clamp(3.5rem,10vw,7rem)] font-black tracking-tight text-foreground leading-[0.95] mb-4">
            Alex Rivera.
          </h1>

          <h2 className="text-[clamp(2rem,6vw,4.5rem)] font-bold text-muted-foreground/70 leading-tight mb-8 min-h-[1.2em]">
            <span>{displayText}</span>
            <span className="inline-block w-[3px] h-[0.85em] bg-primary ml-1 align-middle"
              style={{ animation: "blink 1s step-end infinite" }} />
          </h2>

          <p className="text-base md:text-lg text-muted-foreground max-w-lg mb-14 leading-relaxed">
            I build exceptional digital experiences — fast, accessible, and visually
            compelling. Currently focused on distributed systems and developer tooling.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <div
              className="relative p-10 -m-10 inline-block"
              onMouseMove={(e) => {
                const { currentTarget, clientX, clientY } = e;
                const { left, top, width, height } = currentTarget.getBoundingClientRect();
                magnetMouseX.set(clientX - left - width / 2);
                magnetMouseY.set(clientY - top - height / 2);
              }}
              onMouseLeave={() => { magnetMouseX.set(0); magnetMouseY.set(0); }}
            >
              <motion.a
                href="#projects"
                style={{ x: buttonX, y: buttonY }}
                className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-semibold text-sm tracking-wide rounded-sm hover:bg-primary/90 transition-colors"
                data-testid="button-view-work"
              >
                View My Work
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
            </div>

            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2 border border-border text-muted-foreground px-7 py-4 font-mono text-sm rounded-sm hover:border-primary hover:text-primary transition-colors"
              data-testid="button-contact"
            >
              Get in touch
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Side social links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="hidden lg:flex fixed left-8 bottom-0 flex-col items-center gap-5 z-20"
      >
        <div className="w-[1px] h-20 bg-border/50" />
        {[
          { Icon: Github, label: "GitHub" },
          { Icon: Linkedin, label: "LinkedIn" },
          { Icon: Twitter, label: "Twitter" },
        ].map(({ Icon, label }) => (
          <a key={label} href="#" aria-label={label}
            className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-0.5 transform duration-200">
            <Icon className="w-4 h-4" />
          </a>
        ))}
        <div className="w-[1px] h-20 bg-border/50" />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] text-muted-foreground tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowRight className="w-3.5 h-3.5 text-muted-foreground rotate-90" />
        </motion.div>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}` }} />
    </section>
  );
}
