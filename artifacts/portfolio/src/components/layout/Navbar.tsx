import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const links = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
    { name: "Blog", href: "#blog" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-xl shadow-sm py-4 border-b border-border/50" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className="text-2xl font-black tracking-tighter transition-colors bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">AR</a>
          <nav className="hidden md:flex items-center gap-8">
            <ol className="flex items-center gap-8 m-0 p-0">
              {links.map((link, i) => (
                <motion.li key={link.name} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.1 }}>
                  <a href={link.href} className={`font-mono text-sm hover:text-primary transition-colors flex items-center gap-1 ${activeSection === link.href.slice(1) ? "text-primary" : "text-foreground"}`}>
                    <span className="text-primary text-xs">0{i + 1}.</span> {link.name}
                  </a>
                </motion.li>
              ))}
            </ol>
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: links.length * 0.1 }}>
              <a href="#" className="relative overflow-hidden group px-4 py-2 border border-primary text-primary font-mono text-sm transition-colors rounded-sm inline-block">
                <span className="relative z-10">Resume</span>
                <motion.div className="absolute inset-0 bg-primary/20 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" style={{ transform: "skewX(-20deg)" }} />
              </a>
            </motion.div>
          </nav>
          <button className="md:hidden text-foreground hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="absolute top-full left-0 right-0 bg-card border-b border-border shadow-lg py-4 md:hidden">
            <nav className="flex flex-col items-center gap-6 py-8">
              {links.map((link, i) => (
                <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="font-mono text-lg text-foreground hover:text-primary flex flex-col items-center gap-1">
                  <span className="text-primary text-sm">0{i + 1}.</span> {link.name}
                </a>
              ))}
              <a href="#" className="px-8 py-3 border border-primary text-primary font-mono hover:bg-primary/10 mt-4 rounded-sm relative overflow-hidden group">
                <span className="relative z-10">Resume</span>
                <motion.div className="absolute inset-0 bg-primary/20 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" style={{ transform: "skewX(-20deg)" }} />
              </a>
            </nav>
          </motion.div>
        )}
      </header>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%) skewX(-20deg); }
        }
      `}} />
    </>
  );
}