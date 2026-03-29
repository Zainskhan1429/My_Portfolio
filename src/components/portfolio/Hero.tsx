import React, { useState, useEffect, Suspense, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import HeroScene from "@/components/portfolio/3d/HeroScene";
import { Button } from "@/components/ui/button";
import { FileText, Github, Mail, ArrowRight } from "lucide-react";

const Counter = ({
  value,
  duration = 2,
}: {
  value: number | string;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = typeof value === "number" ? value : parseInt(value);
    if (start === end) return;

    let timer = setInterval(
      () => {
        start += Math.ceil(end / 50);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      },
      (duration * 1000) / 50,
    );

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {typeof value === "string" && isNaN(parseInt(value)) ? value : count}
    </span>
  );
};

const roles = [
  "Full-Stack Developer",
  "AI/ML Engineer",
  "Agentic AI Specialist",
  "Algorithmic Trader",
  "Prompt Engineer",
];

const Hero: React.FC = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIdx];
    const typeSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1),
        );
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIdx]);

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 10], fov: 35 }}>
            <HeroScene />
          </Canvas>
        </Suspense>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-2">
            MUDASSIR{" "}
            <span className="text-primary text-glow-blue">ALLADATKHAN</span>
          </h1>
          <div className="h-8 md:h-12 flex items-center justify-center">
            <span className="text-xl md:text-3xl font-jetbrains text-secondary text-glow-green">
              {displayText}
              <span className="animate-pulse">_</span>
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-2xl mx-auto text-muted-foreground text-lg mb-8"
        >
          Building AI agents, full-stack applications, and algorithmic trading
          systems. Certified in AWS, Azure, React, and Prompt Engineering for
          LLMs.
        </motion.p>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12 bg-background/40 backdrop-blur-sm border border-white/5 p-4 rounded-xl"
        >
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold font-orbitron text-primary">
              <Counter value={31} />
            </span>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              GitHub Repos
            </span>
          </div>
          <div className="flex flex-col items-center border-l border-white/10 pl-4 md:pl-0">
            <span className="text-2xl font-bold font-orbitron text-secondary">
              <Counter value={20} />
            </span>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Certifications
            </span>
          </div>
          <div className="hidden md:flex flex-col items-center border-l border-white/10">
            <span className="text-2xl font-bold font-orbitron text-accent">
              5th
            </span>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Sem AIML
            </span>
          </div>
          <div className="hidden md:flex flex-col items-center border-l border-white/10">
            <span className="text-2xl font-bold font-orbitron text-deep-purple">
              1st
            </span>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              HACKAURA '26
            </span>
          </div>
          <div className="flex flex-col items-center border-l border-white/10 col-span-2 md:col-span-1">
            <span className="text-2xl font-bold font-orbitron text-white">
              <Counter value={300} />+
            </span>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Participants
            </span>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/80 text-primary-foreground font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 glow-blue group"
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects{" "}
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-secondary text-secondary hover:bg-secondary/10 font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 group"
            onClick={() => window.open("/resume.pdf", "_blank")}
          >
            <FileText className="mr-2" /> Download Resume
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-accent text-accent hover:bg-accent/10 font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 group"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <Mail className="mr-2" /> Contact Me
          </Button>
        </motion.div>
      </div>

      {/* Background scan lines and grain */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="absolute inset-0 h-full w-full bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      </div>
    </div>
  );
};

export default Hero;
