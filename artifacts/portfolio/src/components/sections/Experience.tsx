import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    id: "stripe",
    role: "Senior Software Engineer",
    company: "Stripe",
    date: "2022 - Present",
    description: "Leading the core payments team. Architected a distributed ledger system reducing latency by 40%. Mentored 5 mid-level engineers.",
  },
  {
    id: "cloudflare",
    role: "Software Engineer",
    company: "Cloudflare",
    date: "2019 - 2022",
    description: "Developed features for the Edge Computing platform. Built Rust services handling millions of requests per second.",
  },
  {
    id: "twilio",
    role: "Junior Engineer",
    company: "Twilio",
    date: "2017 - 2019",
    description: "Contributed to the Voice API. Improved test coverage by 30% and participated in the on-call rotation.",
  },
  {
    id: "github",
    role: "Intern",
    company: "GitHub",
    date: "Summer 2016",
    description: "Worked on GitHub Actions prototype. Implemented internal tooling for CI/CD pipelines.",
  },
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-32 bg-background relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="text-primary font-mono text-xl font-normal">03.</span> Where I've Worked
            <div className="h-[1px] bg-border flex-1 max-w-xs ml-4" />
          </h2>
        </motion.div>

        <div className="relative pl-8 md:pl-0" ref={containerRef}>
          {/* Timeline background line */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-border md:-translate-x-1/2" />
          
          {/* Animated fill line */}
          <motion.div 
            className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-primary md:-translate-x-1/2 origin-top"
            style={{ scaleY }}
          />

          <div className="space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className="relative md:flex items-center justify-between group"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[-45px] md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary md:-translate-x-1/2 z-10 transition-colors group-hover:bg-primary" />

                  {/* Content */}
                  <div className={`md:w-5/12 ${isEven ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'}`}>
                    <h3 className="text-xl font-bold text-foreground">
                      {exp.role} <span className="text-primary">@ {exp.company}</span>
                    </h3>
                    <div className="font-mono text-sm text-muted-foreground mt-1 mb-4">
                      {exp.date}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                  
                  {/* Empty space for the other side */}
                  <div className={`hidden md:block md:w-5/12 ${isEven ? 'md:order-2' : ''}`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}