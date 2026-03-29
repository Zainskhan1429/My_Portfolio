import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 bg-background border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute bottom-0 right-0 w-64 h-64 border border-primary/20 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-64 h-64 border border-secondary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-orbitron font-bold text-background glow-blue">
                M
              </div>
              <span className="text-xl font-orbitron font-bold tracking-tighter">
                MUDASSIR <span className="text-primary">ALLADATKHAN</span>
              </span>
            </div>
            <p className="text-muted-foreground font-rajdhani text-sm max-w-xs text-center md:text-left">
              Building AI agents, full-stack applications, and algorithmic
              trading systems.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-6">
              <a
                href="https://github.com/mudassiralladatkhan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/mudassir-alladatkhan-113b12313"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:zainskhan587@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email Me"
              >
                <Mail size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter Profile"
              >
                <Twitter size={20} />
              </a>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-white/10 hover:border-primary/50 text-xs font-jetbrains uppercase tracking-widest"
              onClick={scrollToTop}
            >
              Back to top <ChevronUp className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <div className="text-[10px] font-jetbrains text-muted-foreground uppercase tracking-widest">
            Built with React, Three.js, Framer Motion & GSAP
          </div>
          <div className="text-[10px] font-jetbrains text-muted-foreground uppercase tracking-widest">
            © 2026 MUDASSIR ALLADATKHAN. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>

      {/* Background grain */}
      <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
    </footer>
  );
};

export default Footer;
