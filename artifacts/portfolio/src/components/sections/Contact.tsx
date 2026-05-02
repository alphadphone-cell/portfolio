import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Github, Linkedin, Twitter, Mail, MapPin } from "lucide-react";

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

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  return (
    <section id="contact" className="py-32 bg-background relative z-10">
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
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-foreground tracking-tight">
              Get In Touch
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md">
              Although I'm not currently looking for any new opportunities, my inbox is always open.
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <address className="not-italic space-y-6 mb-12">
              <div className="flex items-center gap-4 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <a href="mailto:alex@example.com" className="font-mono hover:text-primary transition-colors">
                  alex@example.com
                </a>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <span className="font-mono">San Francisco, CA</span>
              </div>
              {/* Fixed: green dot now has text alternative, not colour-only */}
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

            <nav aria-label="Social links">
              <ul className="flex gap-6 m-0 p-0 list-none">
                {[
                  { href: "#", icon: Github, label: "GitHub" },
                  { href: "#", icon: Linkedin, label: "LinkedIn" },
                  { href: "#", icon: Twitter, label: "Twitter" },
                ].map(({ href, icon: Icon, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      aria-label={label}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative min-h-[500px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-card to-background border border-card-border rounded-2xl p-8 shadow-xl">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 text-left h-full flex flex-col"
                    aria-label="Contact form"
                    noValidate
                  >
                    {/* Name */}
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
                        <label htmlFor="name" className={labelBase}>
                          Name
                        </label>
                      </div>
                      {errors.name && (
                        <FieldError id="name-error" message={errors.name.message!} />
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <div className="relative">
                        <input
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Enter a valid email address",
                            },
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
                        <label htmlFor="email" className={labelBase}>
                          Email
                        </label>
                      </div>
                      {errors.email && (
                        <FieldError id="email-error" message={errors.email.message!} />
                      )}
                    </div>

                    {/* Message */}
                    <div className="flex-1 flex flex-col">
                      <div className="relative flex-1">
                        <textarea
                          {...register("message", {
                            required: "Message is required",
                            minLength: { value: 10, message: "Please write at least 10 characters" },
                          })}
                          id="message"
                          rows={6}
                          className={`${inputBase} h-full resize-none`}
                          placeholder="Message"
                          aria-invalid={errors.message ? "true" : undefined}
                          aria-describedby={errors.message ? "message-error" : undefined}
                          aria-required="true"
                        />
                        <label htmlFor="message" className={labelBase}>
                          Message
                        </label>
                      </div>
                      {errors.message && (
                        <FieldError id="message-error" message={errors.message.message!} />
                      )}
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center bg-gradient-to-r from-primary to-purple-500 text-primary-foreground px-8 py-4 font-mono font-medium hover:opacity-90 transition-opacity rounded-md shadow-md disabled:opacity-60 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        aria-busy={isSubmitting}
                      >
                        {isSubmitting ? "Sending…" : "Say Hello"}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                      aria-hidden="true"
                    >
                      <CheckCircle2 className="w-20 h-20 text-primary mb-6" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent</h3>
                    <p className="text-muted-foreground">
                      Thanks for reaching out. I'll get back to you soon.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
