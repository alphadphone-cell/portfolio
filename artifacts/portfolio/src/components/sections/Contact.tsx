import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Mail, MapPin, ExternalLink, MessageSquare, Share2 } from "lucide-react";
import { socials } from "../../config/socials";
import { SocialIcon } from "../SocialIcon";

type FormData = {
  name: string;
  email: string;
  message: string;
};

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p role="alert" id={id} className="mt-1.5 text-xs font-mono text-red-400 flex items-center gap-1.5">
      <span aria-hidden="true">✕</span>
      {message}
    </p>
  );
}

type Tab = "message" | "socials";

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("message");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ mode: "onBlur" });

  const onSubmit = (_data: FormData) => {
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 5000);
  };

  const inputBase =
    "peer w-full bg-background border border-border rounded-md px-4 pt-6 pb-2 text-foreground " +
    "transition-colors placeholder-transparent shadow-sm " +
    "focus:outline-none focus:border-primary " +
    "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
    "aria-[invalid=true]:border-red-500/70 aria-[invalid=true]:focus:border-red-400";

  const labelBase =
    "absolute left-4 top-4 text-muted-foreground text-sm transition-all " +
    "peer-placeholder-shown:text-base peer-placeholder-shown:top-4 " +
    "peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary " +
    "peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs font-mono pointer-events-none";

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "message", label: "Message Me", icon: <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" /> },
    { id: "socials", label: "Social Accounts", icon: <Share2 className="w-3.5 h-3.5" aria-hidden="true" /> },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-32 bg-background relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-mono mb-4 text-sm tracking-widest">04. What's Next?</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 id="contact-heading" className="text-4xl md:text-6xl font-bold mb-6 text-foreground tracking-tight">
              Get In Touch
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md">
              Although I'm not currently looking for any new opportunities, my inbox is always open.
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <address className="not-italic space-y-6 mb-12">
              <div className="flex items-center gap-4 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <a href="mailto:anhd@example.com" className="font-mono hover:text-primary transition-colors">
                  anhd@example.com
                </a>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <span className="font-mono">San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-5 h-5 flex items-center justify-center shrink-0" aria-hidden="true">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
                <span className="font-mono">
                  <span className="text-green-400 mr-1" aria-hidden="true">●</span>
                  <span className="sr-only">Status: </span>
                  Open to remote worldwide
                </span>
              </div>
            </address>
          </motion.div>

          {/* Right column — tabbed card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-card to-background border border-card-border rounded-2xl shadow-xl overflow-hidden">

              {/* Tab bar */}
              <div className="flex border-b border-border" role="tablist" aria-label="Contact options">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={activeTab === tab.id}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => { setActiveTab(tab.id); setIsSubmitted(false); }}
                    className={`
                      flex-1 flex items-center justify-center gap-2 py-4 px-4 text-sm font-mono transition-colors
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary
                      ${activeTab === tab.id
                        ? "text-primary border-b-2 border-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground border-b-2 border-transparent"
                      }
                    `}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab panels */}
              <div className="p-8">

                {/* ── Message Me ── */}
                <div
                  role="tabpanel"
                  id="panel-message"
                  aria-labelledby="tab-message"
                  hidden={activeTab !== "message"}
                >
                  <AnimatePresence mode="wait">
                    {activeTab === "message" && !isSubmitted && (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6"
                        aria-label="Contact form"
                        noValidate
                      >
                        <div>
                          <div className="relative">
                            <input
                              {...register("name", { required: "Name is required" })}
                              id="name"
                              type="text"
                              className={inputBase}
                              placeholder="Name"
                              aria-invalid={errors.name ? "true" : undefined}
                              aria-describedby={errors.name ? "name-error" : undefined}
                              aria-required="true"
                              autoComplete="name"
                            />
                            <label htmlFor="name" className={labelBase}>Name</label>
                          </div>
                          {errors.name && <FieldError id="name-error" message={errors.name.message!} />}
                        </div>

                        <div>
                          <div className="relative">
                            <input
                              {...register("email", {
                                required: "Email is required",
                                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                              })}
                              id="email"
                              type="email"
                              className={inputBase}
                              placeholder="Email"
                              aria-invalid={errors.email ? "true" : undefined}
                              aria-describedby={errors.email ? "email-error" : undefined}
                              aria-required="true"
                              autoComplete="email"
                            />
                            <label htmlFor="email" className={labelBase}>Email</label>
                          </div>
                          {errors.email && <FieldError id="email-error" message={errors.email.message!} />}
                        </div>

                        <div>
                          <div className="relative">
                            <textarea
                              {...register("message", {
                                required: "Message is required",
                                minLength: { value: 10, message: "Please write at least 10 characters" },
                              })}
                              id="message"
                              rows={5}
                              className={`${inputBase} resize-none`}
                              placeholder="Message"
                              aria-invalid={errors.message ? "true" : undefined}
                              aria-describedby={errors.message ? "message-error" : undefined}
                              aria-required="true"
                            />
                            <label htmlFor="message" className={labelBase}>Message</label>
                          </div>
                          {errors.message && <FieldError id="message-error" message={errors.message.message!} />}
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full inline-flex items-center justify-center bg-gradient-to-r from-primary to-purple-500 text-primary-foreground px-8 py-4 font-mono font-medium hover:opacity-90 transition-opacity rounded-md shadow-md disabled:opacity-60 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                          aria-busy={isSubmitting}
                        >
                          {isSubmitting ? "Sending…" : "Say Hello"}
                        </button>
                      </motion.form>
                    )}

                    {activeTab === "message" && isSubmitted && (
                      <motion.div
                        key="success"
                        role="status"
                        aria-live="polite"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col items-center justify-center text-center py-12"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                          aria-hidden="true"
                        >
                          <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                        </motion.div>
                        <h3 className="text-xl font-bold text-foreground mb-2">Message Sent</h3>
                        <p className="text-muted-foreground text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* ── Social Accounts ── */}
                <div
                  role="tabpanel"
                  id="panel-socials"
                  aria-labelledby="tab-socials"
                  hidden={activeTab !== "socials"}
                >
                  {activeTab === "socials" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="text-xs font-mono text-muted-foreground mb-5 leading-relaxed">
                        Edit <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-[11px]">src/config/socials.ts</code> to add your links — they'll appear here automatically.
                      </p>
                      <ul className="grid grid-cols-2 gap-3 m-0 p-0 list-none">
                        {socials.map((s) => {
                          const hasLink = s.href.trim() !== "";
                          const Wrapper = hasLink ? "a" : "div";
                          const wrapperProps = hasLink
                            ? { href: s.href, target: "_blank", rel: "noopener noreferrer", "aria-label": `${s.platform}${s.handle ? ` — ${s.handle}` : ""}` }
                            : { "aria-label": `${s.platform} — not configured` };

                          return (
                            <li key={s.platform}>
                              <Wrapper
                                {...(wrapperProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
                                className={`
                                  group flex items-center gap-3 p-3 rounded-xl border transition-all duration-200
                                  ${hasLink
                                    ? "border-border hover:border-primary/40 hover:bg-primary/5 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                                    : "border-border/40 opacity-40 cursor-default select-none"
                                  }
                                `}
                              >
                                {/* Icon bubble */}
                                <div
                                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                                  style={{
                                    background: hasLink ? `${s.color}18` : "rgba(255,255,255,0.05)",
                                    color: hasLink ? s.color : "currentColor",
                                  }}
                                >
                                  <SocialIcon icon={s.icon} className="w-4 h-4" />
                                </div>

                                {/* Text */}
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs font-mono font-semibold text-foreground truncate">{s.platform}</p>
                                  <p className="text-[10px] font-mono text-muted-foreground truncate">
                                    {hasLink && s.handle ? s.handle : hasLink ? "Connected" : "Add URL"}
                                  </p>
                                </div>

                                {/* Arrow */}
                                {hasLink && (
                                  <ExternalLink
                                    className="w-3 h-3 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                    aria-hidden="true"
                                  />
                                )}
                              </Wrapper>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
