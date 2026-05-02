import { motion, useReducedMotion } from "framer-motion";

/* ── Production glassmorphism base ──────────────────────── */
const glassBase: React.CSSProperties = {
  background: "rgba(14, 14, 18, 0.5)",
  backdropFilter: "blur(15px)",
  WebkitBackdropFilter: "blur(15px)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
};

/* ── Per-card neon bottom-shadow colours ───────────────── */
const neons: Record<string, string> = {
  yellow:  "rgba(234,179,8,0.85)",
  green:   "rgba(34,197,94,0.75)",
  orange:  "rgba(249,115,22,0.85)",
  blue:    "rgba(59,130,246,0.75)",
  violet:  "rgba(139,92,246,0.75)",
  cyan:    "rgba(6,182,212,0.75)",
};

function cardShadow(neon: keyof typeof neons) {
  return `0 24px 48px rgba(0,0,0,0.55), inset 0 -1px 0 ${neons[neon]}, inset 0 1px 0 rgba(255,255,255,0.04)`;
}

/* ── Entrance variants ──────────────────────────────────── */
const cardVar = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      delay: Math.min(i * 0.08, 0.36),
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

function BentoCard({
  children,
  className = "",
  index = 0,
  neon = "violet",
  hoverNeon,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
  neon?: keyof typeof neons;
  hoverNeon?: keyof typeof neons;
}) {
  const reduced = useReducedMotion();
  const hoverScale = reduced ? 1 : 1.018;

  return (
    <motion.article
      custom={index}
      variants={cardVar}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-56px" }}
      whileHover={{
        scale: hoverScale,
        boxShadow: hoverNeon ? cardShadow(hoverNeon) : cardShadow(neon),
        transition: { duration: 0.22 },
      }}
      className={`rounded-2xl p-6 overflow-hidden relative group ${className}`}
      style={{ ...glassBase, boxShadow: cardShadow(neon) }}
    >
      {children}
    </motion.article>
  );
}

/* ── Section ────────────────────────────────────────────── */
export function Bento() {
  return (
    <section id="stack" className="py-24 relative z-10">
      <div className="container mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-[11px] tracking-[0.35em] text-primary uppercase mb-3">
            Core Stack
          </p>
          <h2
            className="text-foreground"
            style={{
              fontFamily: "var(--app-font-display)",
              fontWeight: 800,
              fontSize: "clamp(2rem,5vw,3.5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Tools I live in.
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(168px,auto)] gap-4">

          {/* ── JavaScript (2×2 hero) ───────────────────── */}
          <BentoCard index={0} neon="yellow" hoverNeon="yellow"
            className="md:col-span-2 md:row-span-2 flex flex-col justify-between">
            <div
              className="absolute inset-0 pointer-events-none rounded-2xl"
              style={{ background: "radial-gradient(ellipse at bottom right, rgba(234,179,8,0.09), transparent 70%)" }}
            />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-6">
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-yellow-400" fill="currentColor">
                  <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
                </svg>
              </div>
              <p className="font-mono text-[11px] text-yellow-400/70 tracking-[0.3em] uppercase mb-3">
                Core Language
              </p>
              <h3
                className="text-foreground mb-3"
                style={{
                  fontFamily: "var(--app-font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(2.25rem,5vw,3.5rem)",
                  letterSpacing: "-0.035em",
                  lineHeight: 1,
                }}
              >
                JavaScript
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                The language that started it all. Runtime internals, async primitives, and the full
                modern toolchain.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {["ES2024", "Node.js", "V8", "Bun"].map((t) => (
                <span key={t}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-yellow-500/10 text-yellow-400/80 border border-yellow-500/20">
                  {t}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* ── Neovim ──────────────────────────────────── */}
          <BentoCard index={1} neon="green" hoverNeon="green"
            className="flex flex-col justify-between">
            <div
              className="absolute inset-0 pointer-events-none rounded-2xl"
              style={{ background: "radial-gradient(ellipse at top right, rgba(34,197,94,0.08), transparent 70%)" }}
            />
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-400" fill="currentColor">
                <path d="M2.2 0L0 2.2V24l2.2-2.2V0zm4.4 0L0 6.6v4.4L11 0H6.6zm11 0H13L0 13v4.4L17.6 0zm4.4 0h-2.2L2.2 17.6V24L22 4.4V0zM24 2.2L6.6 19.8V24h2.2L24 8.8V2.2zm0 8.8l-8.8 8.8V24h2.2l6.6-6.6V11zm0 8.8l-2.2 2.2V24h2.2v-2.2z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-1"
                style={{ fontFamily: "var(--app-font-display)" }}>
                Neovim
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Modal editing, zero latency. Custom Lua config with LSP, Telescope, Tree-sitter, and lazy.nvim.
              </p>
            </div>
            <div className="mt-4 font-mono text-[11px] bg-black/40 rounded-xl p-3 border border-green-500/10">
              <div><span className="text-green-400">:Telescope</span> <span className="text-muted-foreground">live_grep</span></div>
              <div><span className="text-green-400">gg=G</span> <span className="text-muted-foreground">→ format all</span></div>
              <div><span className="text-green-400">gd</span> <span className="text-muted-foreground">→ go to definition</span></div>
            </div>
          </BentoCard>

          {/* ── n8n ─────────────────────────────────────── */}
          <BentoCard index={2} neon="orange" hoverNeon="orange"
            className="flex flex-col justify-between">
            <div
              className="absolute inset-0 pointer-events-none rounded-2xl"
              style={{ background: "radial-gradient(ellipse at bottom left, rgba(249,115,22,0.08), transparent 70%)" }}
            />
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4">
              <span className="font-mono font-black text-orange-400 text-sm tracking-tight">n8n</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-1"
                style={{ fontFamily: "var(--app-font-display)" }}>
                n8n
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Workflow automation at the edge. Self-hosted, composable, endlessly hackable with custom nodes.
              </p>
            </div>
            <div className="mt-4 flex gap-1.5">
              {[0.2, 0.35, 0.5, 0.6, 0.75, 0.9, 1].map((o, i) => (
                <div key={i} className="h-2 flex-1 rounded-full"
                  style={{ background: `rgba(249,115,22,${o})` }} />
              ))}
            </div>
          </BentoCard>

          {/* ── Python ──────────────────────────────────── */}
          <BentoCard index={3} neon="blue" hoverNeon="blue"
            className="flex flex-col justify-between">
            <div
              className="absolute inset-0 pointer-events-none rounded-2xl"
              style={{ background: "radial-gradient(ellipse at top left, rgba(59,130,246,0.08), transparent 70%)" }}
            />
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-400" fill="currentColor">
                <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05L0 11.97l.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05 1.07.13zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09-.33.22zM21.1 6.11l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.31.33-.25.35-.19.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.04zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08-.33.23z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-1"
                style={{ fontFamily: "var(--app-font-display)" }}>
                Python
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Data pipelines, ML tooling, and scripting. FastAPI for APIs, Polars for data, Ruff for everything.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {["FastAPI", "Polars", "Ruff", "uv"].map((t) => (
                <span key={t}
                  className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400/80 border border-blue-500/20">
                  {t}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* ── Open Source (wide) ───────────────────────── */}
          <BentoCard index={4} neon="violet" hoverNeon="violet"
            className="md:col-span-2 flex items-center gap-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-8 h-8 text-primary" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-mono text-[11px] text-primary tracking-[0.3em] uppercase mb-1">
                Community
              </p>
              <h3 className="text-xl font-bold text-foreground mb-1"
                style={{ fontFamily: "var(--app-font-display)" }}>
                Open Source
              </h3>
              <p className="text-muted-foreground text-sm">
                10K+ stars across repos. Building in public, contributing to the ecosystem that made me.
              </p>
            </div>
            <div className="ml-auto hidden md:flex flex-col gap-1.5 shrink-0">
              {[
                [0.08,0.15,0.25,0.38,0.52,0.65,0.80,0.92,1.0,0.85],
                [0.05,0.10,0.18,0.28,0.42,0.55,0.70,0.60,0.45,0.35],
              ].map((row, ri) => (
                <div key={ri} className="flex gap-1">
                  {row.map((o, i) => (
                    <div key={i} className="w-3 h-3 rounded-sm"
                      style={{ background: `rgba(139,92,246,${o})` }} />
                  ))}
                </div>
              ))}
            </div>
          </BentoCard>

          {/* ── TypeScript ──────────────────────────────── */}
          <BentoCard index={5} neon="cyan" hoverNeon="cyan"
            className="flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-cyan-400" fill="currentColor">
                <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-1"
                style={{ fontFamily: "var(--app-font-display)" }}>
                TypeScript
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Strict mode, advanced generics, zero-any tolerance. Types as documentation.
              </p>
            </div>
          </BentoCard>

          {/* ── Philosophy ──────────────────────────────── */}
          <BentoCard index={6} neon="violet" className="flex flex-col justify-center">
            <blockquote
              className="text-lg leading-snug text-foreground/80 italic mb-4"
              style={{ fontFamily: "var(--app-font-display)", fontWeight: 700 }}
            >
              "Ship fast, iterate faster, never compromise on quality."
            </blockquote>
            <p className="font-mono text-[11px] text-muted-foreground tracking-widest uppercase">
              — Engineering Philosophy
            </p>
          </BentoCard>

        </div>
      </div>
    </section>
  );
}
