import { motion } from "framer-motion";

const glassStyle = {
  background: "rgba(255,255,255,0.03)",
  backdropFilter: "blur(15px)",
  WebkitBackdropFilter: "blur(15px)",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 8px 32px rgba(139,92,246,0.08), inset 0 1px 0 rgba(255,255,255,0.06)",
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.55, delay: i * 0.07, ease: "easeOut" as const },
  }),
};

function BentoCard({
  children,
  className = "",
  index = 0,
  neonColor = "rgba(139,92,246,0.25)",
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
  neonColor?: string;
}) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={`rounded-2xl p-6 overflow-hidden relative group ${className}`}
      style={{
        ...glassStyle,
        boxShadow: `0 8px 32px ${neonColor}, inset 0 1px 0 rgba(255,255,255,0.06)`,
      }}
      whileHover={{ scale: 1.015, transition: { duration: 0.2 } }}
    >
      {children}
    </motion.div>
  );
}

export function Bento() {
  return (
    <section id="stack" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary/70 uppercase mb-3">Core Stack</p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">
            Tools I live in.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(160px,auto)] gap-3">

          {/* JavaScript — large hero card */}
          <BentoCard
            index={0}
            className="md:col-span-2 md:row-span-2 flex flex-col justify-between"
            neonColor="rgba(234,179,8,0.2)"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom-right,rgba(234,179,8,0.08),transparent_70%)] pointer-events-none" />
            <div>
              <div className="w-14 h-14 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-6">
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-yellow-400" fill="currentColor">
                  <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
                </svg>
              </div>
              <p className="font-mono text-xs text-yellow-400/70 tracking-widest uppercase mb-2">Core Language</p>
              <h3 className="text-4xl md:text-5xl font-black tracking-tight leading-none text-foreground mb-3">JavaScript</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                The language that started it all. From DOM manipulation to async runtime internals — JS is home.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {["ES2024", "Node.js", "V8", "TypeScript"].map((tag) => (
                <span key={tag} className="font-mono text-xs px-2 py-1 rounded-md bg-yellow-500/10 text-yellow-400/80 border border-yellow-500/20">
                  {tag}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* Neovim */}
          <BentoCard index={1} className="flex flex-col justify-between" neonColor="rgba(87,200,120,0.18)">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top-right,rgba(87,200,120,0.07),transparent_70%)] pointer-events-none" />
            <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-400" fill="currentColor">
                <path d="M2.2 0L0 2.2V24l2.2-2.2V0zm4.4 0L0 6.6v4.4L11 0H6.6zm11 0H13L0 13v4.4L17.6 0zm4.4 0h-2.2L2.2 17.6V24L22 4.4V0zM24 2.2L6.6 19.8V24h2.2L24 8.8V2.2zm0 8.8l-8.8 8.8V24h2.2l6.6-6.6V11zm0 8.8l-2.2 2.2V24h2.2v-2.2z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight text-foreground mb-1">Neovim</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">Modal editing, zero latency. Custom config with LSP, Telescope, and Tree-sitter.</p>
            </div>
            <div className="mt-4 font-mono text-xs text-green-400/60 bg-black/30 rounded-lg p-2 border border-green-500/10">
              <span className="text-green-400">i</span> <span className="text-muted-foreground">→ insert mode</span>
              <br /><span className="text-green-400">gg=G</span> <span className="text-muted-foreground">→ format all</span>
            </div>
          </BentoCard>

          {/* n8n */}
          <BentoCard index={2} className="flex flex-col justify-between" neonColor="rgba(255,100,20,0.18)">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom-left,rgba(255,100,20,0.07),transparent_70%)] pointer-events-none" />
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4">
              <span className="font-black text-orange-400 text-sm">n8n</span>
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight text-foreground mb-1">n8n</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">Workflow automation at the edge. Self-hosted, composable, and endlessly hackable.</p>
            </div>
            <div className="mt-4 flex gap-1">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="h-1.5 flex-1 rounded-full bg-orange-500/20 group-hover:bg-orange-500/40 transition-colors" style={{ opacity: 0.3 + i * 0.1 }} />
              ))}
            </div>
          </BentoCard>

          {/* TypeScript */}
          <BentoCard index={3} className="flex flex-col justify-between" neonColor="rgba(59,130,246,0.18)">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-400" fill="currentColor">
                <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight text-foreground mb-1">TypeScript</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">Type-safe everything. Strict mode, advanced generics, and zero any tolerance.</p>
            </div>
          </BentoCard>

          {/* Open Source */}
          <BentoCard index={4} className="md:col-span-2 flex items-center gap-6" neonColor="rgba(139,92,246,0.15)">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-8 h-8 text-primary" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </div>
            <div>
              <p className="font-mono text-xs text-primary/70 tracking-widest uppercase mb-1">Community</p>
              <h3 className="text-xl font-black tracking-tight text-foreground mb-1">Open Source</h3>
              <p className="text-muted-foreground text-sm">10K+ stars. Building in public, contributing to the ecosystem that made me.</p>
            </div>
            <div className="ml-auto hidden md:flex flex-col gap-2 shrink-0">
              <div className="flex gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="w-3 h-3 rounded-sm" style={{ background: `rgba(139,92,246,${0.1 + i * 0.09})` }} />
                ))}
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="w-3 h-3 rounded-sm" style={{ background: `rgba(139,92,246,${0.05 + i * 0.06})` }} />
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Go */}
          <BentoCard index={5} className="flex flex-col justify-between" neonColor="rgba(0,173,216,0.18)">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-cyan-400" fill="currentColor">
                <path d="M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.034.07.081l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.771.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 0 1 .292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 0 1-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 0 1-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.843.06-1.134.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.811-2.384-1.554-1.075.245-1.788 1.146-1.788 2.244 0 1.075.771 1.881 1.834 1.881.07 0 .14 0 .21-.011 1.204-.134 2.128-1.15 2.163-2.173z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight text-foreground mb-1">Go</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">Concurrent, compiled, and blazingly fast. My go-to for backend services and CLIs.</p>
            </div>
          </BentoCard>

          {/* Philosophy */}
          <BentoCard index={6} className="flex flex-col justify-center" neonColor="rgba(139,92,246,0.12)">
            <blockquote className="text-lg font-bold leading-snug text-foreground/80 italic">
              "Ship fast, iterate faster, never compromise on quality."
            </blockquote>
            <p className="mt-4 font-mono text-xs text-primary/60">— Engineering Philosophy</p>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
