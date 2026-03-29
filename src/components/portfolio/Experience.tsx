import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase, Award, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExperienceNode {
  id: number;
  title: string;
  date: string;
  content: string;
  metrics: string[];
  tech?: string[];
  color: string;
  glow: string;
}

const experience: ExperienceNode[] = [
  {
    id: 1,
    title: "HACKAURA 2026 Coordinator",
    date: "March 12–13, 2026",
    content:
      "Organized HACKAURA 2026, a 24-hour national-level hackathon at VSMSRKIT Nipani. Led team coordination for 83+ teams and 300+ participants across 5 institutions. Managed registrations, CSV analysis, event logistics, and post-event documentation.",
    metrics: ["300+ Participants", "83 Teams", "5 Institutions", "24 Hours"],
    color: "#9D4EDD",
    glow: "rgba(157, 78, 221, 0.4)",
  },
  {
    id: 2,
    title: "Vikram Sarabhai Tech Club — Student Coordinator",
    date: "2024 – Present",
    content:
      "Student Coordinator at Vikram Sarabhai Tech Club, VSMSRKIT. Organizing technical workshops, hackathons, and skill development programs for students.",
    metrics: ["Club Leadership", "Technical Outreach"],
    color: "#00F0FF",
    glow: "rgba(0, 240, 255, 0.4)",
  },
  {
    id: 3,
    title: "Algorithmic Trading Development",
    date: "2025 – Present",
    content:
      "Developed multiple Expert Advisors (EAs) in MQL5 for MetaTrader 5. Built autonomous trading systems with EMA/RSI/Bollinger Band confluence, ATR-adaptive risk management, and multi-symbol support.",
    tech: ["MQL5", "MT5", "Quantitative Analysis"],
    metrics: ["Prop Trading Challenges", "Risk Management EAs"],
    color: "#39FF14",
    glow: "rgba(57, 255, 20, 0.4)",
  },
  {
    id: 4,
    title: "Certification Sprint",
    date: "February 10–15, 2026",
    content:
      "Completed 20 professional certifications in 70 days across AWS, Azure, AI/ML, Agentic AI, Frontend Development, and Computer Science fundamentals.",
    metrics: ["20 Certs", "70 Days"],
    color: "#FF6B35",
    glow: "rgba(255, 107, 53, 0.4)",
  },
  {
    id: 5,
    title: "AIML Undergraduate",
    date: "2022 – Present (5th Semester)",
    content:
      "Pursuing B.Tech in Artificial Intelligence and Machine Learning at VSM's Somashekhar R. Kothiwale Institute of Technology, Nipani, Karnataka.",
    metrics: ["5th Sem", "B.Tech AIML"],
    color: "#FF6B35",
    glow: "rgba(255, 107, 53, 0.4)",
  },
];

const Experience: React.FC = () => {
  return (
    <div className="relative py-24 bg-background overflow-hidden">
      {/* 3D Helix Placeholder Path */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-primary via-deep-purple to-secondary opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tighter">
            EXPERIENCE{" "}
            <span className="text-glow-blue text-primary">HELIX</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-muted-foreground font-rajdhani">
            A chronological progression of my technical journey and professional
            achievements.
          </p>
        </motion.div>

        <div className="space-y-24 relative">
          {experience.map((node, idx) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                idx % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Content Card */}
              <div className="flex-1 w-full">
                <div
                  className="relative group p-8 rounded-2xl bg-muted/20 border-2 border-white/5 hover:border-white/10 transition-all duration-500 hover:shadow-2xl overflow-hidden"
                  style={{ boxShadow: `0 0 30px ${node.glow}22` }}
                >
                  {/* Decorative number background */}
                  <div className="absolute top-2 right-4 text-8xl font-bold font-orbitron text-white opacity-[0.02] pointer-events-none group-hover:opacity-[0.05] transition-opacity">
                    {idx + 1}
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                        style={{
                          backgroundColor: node.color,
                          boxShadow: `0 0 15px ${node.color}`,
                        }}
                      >
                        <Zap size={20} className="text-background" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold font-orbitron group-hover:text-primary transition-colors">
                          {node.title}
                        </h3>
                        <div className="flex items-center text-muted-foreground text-xs uppercase tracking-widest mt-1">
                          <Calendar size={12} className="mr-2" /> {node.date}
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed font-rajdhani text-lg mb-6">
                      {node.content}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {node.metrics.map((m) => (
                        <Badge
                          key={m}
                          variant="secondary"
                          className="bg-white/5 border-white/10 text-[10px] uppercase font-jetbrains tracking-widest text-muted-foreground"
                        >
                          {m}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Node Connector Line */}
                  <div
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-8 h-[2px] ${
                      idx % 2 === 0 ? "-right-8" : "-left-8"
                    }`}
                    style={{ backgroundColor: node.color }}
                  />
                </div>
              </div>

              {/* Central Orb */}
              <div className="relative z-20 flex-shrink-0">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    delay: idx * 0.5,
                  }}
                  className="w-12 h-12 rounded-full border-4 border-background shadow-xl flex items-center justify-center"
                  style={{
                    backgroundColor: node.color,
                    boxShadow: `0 0 30px ${node.color}`,
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                </motion.div>
              </div>

              {/* Spacer for centering */}
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Helix Parallax Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary"
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              x: [0, Math.sin(i) * 50, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Experience;
