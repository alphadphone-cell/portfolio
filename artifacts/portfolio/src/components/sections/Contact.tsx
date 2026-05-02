import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Github, Linkedin, Twitter, Mail, MapPin } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 5000);
  };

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
          <div className="h-[1px] bg-border max-w-xs mt-4 hidden" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-foreground tracking-tight">Get In Touch</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md">
              Although I'm not currently looking for any new opportunities, my inbox is always open. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <span className="font-mono">alex@example.com</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="font-mono">San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-5 h-5 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
                <span className="font-mono">Open to remote worldwide</span>
              </div>
            </div>

            <div className="flex gap-6">
              <a href="#" className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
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
                  >
                    <div className="relative">
                      <input
                        {...register("name", { required: true })}
                        id="name"
                        type="text"
                        className="peer w-full bg-background border border-border rounded-md px-4 pt-6 pb-2 text-foreground focus:outline-none focus:border-primary transition-colors placeholder-transparent shadow-sm"
                        placeholder="Name"
                      />
                      <label
                        htmlFor="name"
                        className="absolute left-4 top-4 text-muted-foreground text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs font-mono"
                      >
                        Name
                      </label>
                    </div>

                    <div className="relative">
                      <input
                        {...register("email", { required: true })}
                        id="email"
                        type="email"
                        className="peer w-full bg-background border border-border rounded-md px-4 pt-6 pb-2 text-foreground focus:outline-none focus:border-primary transition-colors placeholder-transparent shadow-sm"
                        placeholder="Email"
                      />
                      <label
                        htmlFor="email"
                        className="absolute left-4 top-4 text-muted-foreground text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs font-mono"
                      >
                        Email
                      </label>
                    </div>

                    <div className="relative flex-1">
                      <textarea
                        {...register("message", { required: true })}
                        id="message"
                        rows={6}
                        className="peer w-full h-full bg-background border border-border rounded-md px-4 pt-6 pb-2 text-foreground focus:outline-none focus:border-primary transition-colors placeholder-transparent resize-none shadow-sm"
                        placeholder="Message"
                      />
                      <label
                        htmlFor="message"
                        className="absolute left-4 top-4 text-muted-foreground text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs font-mono"
                      >
                        Message
                      </label>
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center bg-gradient-to-r from-primary to-purple-500 text-primary-foreground px-8 py-4 font-mono font-medium hover:opacity-90 transition-opacity rounded-md shadow-md"
                      >
                        Say Hello
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                    >
                      <CheckCircle2 className="w-20 h-20 text-primary mb-6" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent</h3>
                    <p className="text-muted-foreground">Thanks for reaching out. I'll get back to you soon.</p>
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