import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 bg-background border-t border-border mt-20">
      <div className="container mx-auto px-6 flex flex-col items-center justify-center">
        <div className="flex gap-6 mb-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter">
            <Twitter className="w-5 h-5" />
          </a>
        </div>
        <p className="font-mono text-sm text-muted-foreground text-center">
          <a href="https://github.com/bchiang7/v4" className="hover:text-primary transition-colors">
            Designed & Built by Alex Rivera
          </a>
        </p>
      </div>
    </footer>
  );
}