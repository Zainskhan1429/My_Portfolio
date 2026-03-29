import React, { useState, Suspense, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import PlanetarySkills from "@/components/portfolio/3d/PlanetarySkills";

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
    const end = typeof value === "number" ? value : parseInt(value);
    if (isNaN(end)) return;

    let start = 0;
    const timer = setInterval(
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

const About: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative min-h-screen py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            ABOUT <span className="text-primary">MUDASSIR</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 3D Card Flip Component */}
          <div className="perspective-1000 flex justify-center items-center">
            <motion.div
              className="group relative w-72 h-96 md:w-96 md:h-[500px] cursor-pointer"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{
                duration: 0.6,
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              onClick={() => setIsFlipped(!isFlipped)}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front Side */}
              <div
                className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border-2 border-primary/30 glow-blue shadow-2xl"
                style={{ backfaceVisibility: "hidden" }}
              >
                <img
                  src="/images/mudassir.jpg"
                  alt="Mudassir Alladatkhan"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-primary font-orbitron">
                    MUDASSIR
                  </h3>
                  <p className="text-xs tracking-widest uppercase font-jetbrains text-muted-foreground">
                    CLICK TO READ BIO
                  </p>
                </div>
              </div>

              {/* Back Side */}
              <div
                className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border-2 border-secondary/30 glow-green shadow-2xl bg-muted/90 p-8 flex flex-col justify-center"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <h3 className="text-2xl font-bold text-secondary font-orbitron mb-4">
                  MISSION
                </h3>
                <p className="text-sm md:text-base font-rajdhani text-foreground/90 leading-relaxed mb-4">
                  AIML undergraduate at VSM's Somashekhar R. Kothiwale Institute
                  of Technology (5th Semester), building at the intersection of
                  AI, security, and quantitative finance.
                </p>
                <p className="text-sm md:text-base font-rajdhani text-foreground/90 leading-relaxed">
                  Specializing in agentic AI systems (LangChain, LangGraph,
                  CrewAI, AutoGen), algorithmic trading EAs in MQL5, and
                  cybersecurity solutions. Turning code into measurable impact.
                </p>
                <div className="mt-8 text-xs font-jetbrains text-muted-foreground uppercase tracking-widest text-center border-t border-white/10 pt-4">
                  Student Coordinator @ Vikram Sarabhai Tech Club
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bio Text & Skills Visualization Intro */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold font-orbitron text-primary mb-4 tracking-tighter uppercase">
                Professional Summary
              </h3>
              <p className="text-muted-foreground leading-relaxed font-rajdhani text-lg">
                Organized HACKAURA 2026, a 24-hour national-level hackathon with
                83+ teams and 300+ participants across 25 institutions.
                Currently developing autonomous trading systems with
                ATR-adaptive risk management. My goal is to build secure,
                intelligent systems that solve real-world problems.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-muted/30 border border-white/5 p-4 rounded-lg">
                <span className="text-3xl font-bold text-primary font-orbitron">
                  <Counter value={31} />
                </span>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  GitHub Repos
                </p>
              </div>
              <div className="bg-muted/30 border border-white/5 p-4 rounded-lg">
                <span className="text-3xl font-bold text-secondary font-orbitron">
                  <Counter value={20} />
                </span>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Certifications
                </p>
              </div>
              <div className="bg-muted/30 border border-white/5 p-4 rounded-lg">
                <span className="text-3xl font-bold text-accent font-orbitron">
                  <Counter value={25} />
                </span>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Institutions Reached
                </p>
              </div>
              <div className="bg-muted/30 border border-white/5 p-4 rounded-lg">
                <span className="text-3xl font-bold text-deep-purple font-orbitron">
                  <Counter value={300} />+
                </span>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Lives Impacted
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Planetary Orbital System */}
        <div className="mt-24 text-center">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl font-bold font-orbitron text-glow-blue uppercase tracking-tighter mb-8"
          >
            Technical Orbital System
          </motion.h3>
          <div className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden border border-white/5 bg-background/30 backdrop-blur-xl">
            <Suspense
              fallback={
                <div className="flex items-center justify-center h-full">
                  Calibrating Orbit...
                </div>
              }
            >
              <Canvas camera={{ position: [0, 10, 20], fov: 45 }}>
                <PlanetarySkills />
              </Canvas>
            </Suspense>
            <div className="absolute bottom-6 left-0 right-0 pointer-events-none">
              <p className="text-xs uppercase font-jetbrains text-muted-foreground tracking-[0.5em] animate-pulse">
                ORBITAL CLASS SKILL VISUALIZATION
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
};

export default About;
